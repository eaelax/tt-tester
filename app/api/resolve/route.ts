// File: app/api/resolve/route.ts
import { NextRequest, NextResponse } from 'next/server';
import {
  API_SECURITY_HEADERS,
  checkDistributedRateLimit,
  getClientIp,
  isAllowedTikTokUrl,
  safeFetchTikTokWithRedirects,
} from '@/lib/security';

type JsonRecord = Record<string, unknown>;

export interface ResolvedPostPayload {
  id: string;
  title: string;
  cover: string;
  origin_cover: string;
  play: string;
  hdplay: string;
  wmplay: string;
  music: string;
  images: string[];
  duration: number;
  play_count: number;
  digg_count: number;
  comment_count: number;
  share_count: number;
  author: {
    unique_id: string;
    nickname: string;
    avatar: string;
  };
}

const BROWSER_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const MOBILE_APP_UA =
  'com.zhiliaoapp.musically/2023501030 (Linux; U; Android 13; en_US; Pixel 7; Build/TQ3A.230901.001; Cronet/58.0.2991.0)';

const UPSTREAM_TIMEOUT_MS = 3500;
const TIKWM_RETRY_DELAY_MS = 1150;
const EDGE_CACHE_HEADER = 'public, s-maxage=300, stale-while-revalidate=900';
const MAX_REQUESTS_PER_MINUTE = 40;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;

function asObj(val: unknown): JsonRecord {
  return val && typeof val === 'object' ? (val as JsonRecord) : {};
}

function asStr(val: unknown, fallback = ''): string {
  if (typeof val === 'string') return val;
  if (typeof val === 'number') return String(val);
  return fallback;
}

function asNum(val: unknown, fallback = 0): number {
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  if (typeof val === 'string') {
    const parsed = Number(val);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

function normalizeUrl(url?: string, base = 'https://www.tikwm.com'): string {
  if (!url) return '';
  let cleaned = url.replace(/\\u0026/g, '&').replace(/\\u002F/g, '/').trim();
  if (!cleaned) return '';
  if (cleaned.startsWith('//')) cleaned = `https:${cleaned}`;
  else if (cleaned.startsWith('/')) cleaned = `${base}${cleaned}`;
  else if (cleaned.startsWith('http://')) {
    cleaned = cleaned.replace(/^http:\/\//i, 'https://');
  }
  return cleaned;
}

function isSessionLockedTikTokUrl(rawUrl: string): boolean {
  if (!rawUrl) return false;
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.toLowerCase();
    if (
      host.includes('webapp-prime') ||
      /^v\d+-web\.tiktok\.com$/i.test(host) ||
      /^v\d+-webapp[^.]*\.tiktok\.com$/i.test(host)
    ) {
      return true;
    }
    if (parsed.searchParams.get('tk') === 'tt_chain_token') {
      return true;
    }
    return false;
  } catch {
    return /webapp-prime/i.test(rawUrl) || /tk=tt_chain_token/i.test(rawUrl);
  }
}

function sanitizeStreamUrl(
  url?: string,
  base = 'https://www.tikwm.com'
): string {
  const normalized = normalizeUrl(url, base);
  if (!normalized) return '';
  if (isSessionLockedTikTokUrl(normalized)) return '';
  return normalized;
}

function extractUrlField(val: unknown): string {
  if (typeof val === 'string') return val;
  if (val && typeof val === 'object') {
    const obj = val as JsonRecord;
    const list =
      (Array.isArray(obj.UrlList) && obj.UrlList) ||
      (Array.isArray(obj.urlList) && obj.urlList) ||
      (Array.isArray(obj.url_list) && obj.url_list) ||
      null;
    if (list && typeof list[0] === 'string') {
      return list[0];
    }
    if (typeof obj.src === 'string') {
      return obj.src;
    }
  }
  return '';
}

function extractNonLockedStreamFromField(val: unknown): string {
  if (typeof val === 'string') {
    return sanitizeStreamUrl(val);
  }
  if (val && typeof val === 'object') {
    const obj = val as JsonRecord;
    const candidates: unknown[] = [
      ...(Array.isArray(obj.UrlList) ? obj.UrlList : []),
      ...(Array.isArray(obj.urlList) ? obj.urlList : []),
      ...(Array.isArray(obj.url_list) ? obj.url_list : []),
      obj.src,
    ];
    for (const candidate of candidates) {
      if (typeof candidate === 'string') {
        const clean = sanitizeStreamUrl(candidate);
        if (clean) return clean;
      }
    }
  }
  return '';
}

function extractImagesArray(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const urls: string[] = [];
  for (const entry of raw) {
    if (typeof entry === 'string') {
      const norm = normalizeUrl(entry);
      if (norm) urls.push(norm);
    } else if (entry && typeof entry === 'object') {
      const obj = entry as JsonRecord;
      const candidate =
        extractUrlField(obj.displayImage) ||
        extractUrlField(obj.display_image) ||
        extractUrlField(obj.imageURL) ||
        extractUrlField(obj.thumbnail) ||
        asStr(obj.url);
      const norm = normalizeUrl(candidate);
      if (norm) urls.push(norm);
    }
  }
  return urls;
}

function extractVideoIdFromUrl(rawUrl: string): string {
  const match = rawUrl.match(/\/(?:video|photo)\/(\d{10,25})/i);
  return match?.[1] || '';
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isRateLimitPayload(status: number, msg: string): boolean {
  if (status === 429) return true;
  const lower = msg.toLowerCase();
  return (
    lower.includes('limit') ||
    lower.includes('too many') ||
    lower.includes('frequent') ||
    lower.includes('1 req')
  );
}

function hasResolvedMedia(payload: ResolvedPostPayload | null): boolean {
  if (!payload) return false;
  return Boolean(
    payload.play ||
      payload.hdplay ||
      payload.music ||
      (payload.images && payload.images.length > 0)
  );
}

function parseTikwmPayload(
  text: string
): { data: ResolvedPostPayload | null; rateLimited: boolean } {
  if (!text || !text.trim().startsWith('{')) {
    return { data: null, rateLimited: false };
  }

  try {
    const json = JSON.parse(text) as JsonRecord;
    const code = asNum(json.code, -1);
    const msg = asStr(json.msg);

    if (code !== 0 || !json.data) {
      return {
        data: null,
        rateLimited: isRateLimitPayload(200, msg),
      };
    }

    const d = asObj(json.data);
    const musicInfo = asObj(d.music_info);
    const author = asObj(d.author);

    const images = extractImagesArray(d.images);
    const hdplay = sanitizeStreamUrl(asStr(d.hdplay));
    const play = sanitizeStreamUrl(asStr(d.play) || hdplay || asStr(d.wmplay));
    const wmplay = sanitizeStreamUrl(asStr(d.wmplay) || play || hdplay);
    const music = sanitizeStreamUrl(asStr(d.music) || asStr(musicInfo.play));
    const cover = normalizeUrl(
      asStr(d.cover) || asStr(d.origin_cover) || images[0]
    );
    const originCover = normalizeUrl(asStr(d.origin_cover) || cover);

    const candidate: ResolvedPostPayload = {
      id: asStr(d.id) || asStr(d.video_id),
      title: asStr(d.title),
      cover,
      origin_cover: originCover,
      play,
      hdplay,
      wmplay,
      music,
      images,
      duration: asNum(d.duration),
      play_count: asNum(d.play_count),
      digg_count: asNum(d.digg_count),
      comment_count: asNum(d.comment_count),
      share_count: asNum(d.share_count),
      author: {
        unique_id: asStr(author.unique_id),
        nickname: asStr(author.nickname),
        avatar: normalizeUrl(asStr(author.avatar)),
      },
    };

    if (!hasResolvedMedia(candidate)) {
      return { data: null, rateLimited: false };
    }

    return {
      rateLimited: false,
      data: candidate,
    };
  } catch {
    return { data: null, rateLimited: false };
  }
}

async function resolveFromTikwm(
  tiktokUrl: string
): Promise<{ data: ResolvedPostPayload | null; rateLimited: boolean }> {
  let sawRateLimit = false;

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch('https://www.tikwm.com/api/', {
        method: 'POST',
        headers: {
          'User-Agent': BROWSER_UA,
          Accept: 'application/json, text/javascript, */*; q=0.01',
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          Origin: 'https://www.tikwm.com',
          Referer: 'https://www.tikwm.com/',
          Cookie: 'current_language=en',
        },
        body: new URLSearchParams({ url: tiktokUrl, hd: '1' }).toString(),
        cache: 'no-store',
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      });

      const text = await res.text();
      const parsed = parseTikwmPayload(text);
      if (parsed.data) {
        return { data: parsed.data, rateLimited: false };
      }

      if (res.status === 429 || parsed.rateLimited) {
        sawRateLimit = true;
        if (attempt === 0) {
          await sleep(TIKWM_RETRY_DELAY_MS);
          continue;
        }
      }
      break;
    } catch {
      break;
    }
  }

  try {
    const res = await fetch(
      `https://www.tikwm.com/api/?url=${encodeURIComponent(tiktokUrl)}&hd=1`,
      {
        method: 'GET',
        headers: {
          'User-Agent': BROWSER_UA,
          Accept: 'application/json, text/javascript, */*; q=0.01',
          Referer: 'https://www.tikwm.com/',
          Cookie: 'current_language=en',
        },
        cache: 'no-store',
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      }
    );

    const text = await res.text();
    const parsed = parseTikwmPayload(text);
    if (parsed.data) {
      return { data: parsed.data, rateLimited: false };
    }
    if (res.status === 429 || parsed.rateLimited) {
      sawRateLimit = true;
    }
  } catch {
    // Fall through to secondary public JSON fallbacks
  }

  return { data: null, rateLimited: sawRateLimit };
}

function parseAwemeItem(
  aweme: JsonRecord,
  expectedId: string
): ResolvedPostPayload | null {
  const itemId = asStr(aweme.aweme_id);
  if (!itemId || (expectedId && itemId !== expectedId)) {
    return null;
  }

  const v = asObj(aweme.video);
  const m = asObj(aweme.music);
  const s = asObj(aweme.statistics);
  const a = asObj(aweme.author);
  const imagePost = asObj(aweme.image_post_info);
  const images = extractImagesArray(imagePost.images);

  const bitRates = Array.isArray(v.bit_rate) ? v.bit_rate : [];
  let bitRateUrl = '';
  for (const br of bitRates) {
    const brObj = asObj(br);
    const candidate = extractNonLockedStreamFromField(brObj.play_addr);
    if (candidate) {
      bitRateUrl = candidate;
      break;
    }
  }

  const play =
    extractNonLockedStreamFromField(v.play_addr) ||
    bitRateUrl ||
    extractNonLockedStreamFromField(v.play_addr_h264) ||
    extractNonLockedStreamFromField(v.download_addr);

  const hdplay =
    bitRateUrl || extractNonLockedStreamFromField(v.play_addr) || play;

  const wmplay =
    extractNonLockedStreamFromField(v.download_addr) || play || hdplay;

  const music = extractNonLockedStreamFromField(m.play_url);
  const cover = normalizeUrl(
    extractUrlField(v.cover) ||
      extractUrlField(v.origin_cover) ||
      images[0]
  );
  const originCover = normalizeUrl(extractUrlField(v.origin_cover) || cover);

  const candidate: ResolvedPostPayload = {
    id: itemId,
    title: asStr(aweme.desc),
    cover,
    origin_cover: originCover,
    play,
    hdplay,
    wmplay,
    music,
    images,
    duration: Math.round(asNum(v.duration) / 1000) || asNum(v.duration),
    play_count: asNum(s.play_count),
    digg_count: asNum(s.digg_count),
    comment_count: asNum(s.comment_count),
    share_count: asNum(s.share_count),
    author: {
      unique_id: asStr(a.unique_id),
      nickname: asStr(a.nickname),
      avatar: normalizeUrl(extractUrlField(a.avatar_medium || a.avatar_thumb)),
    },
  };

  return hasResolvedMedia(candidate) ? candidate : null;
}

async function resolveFromMobileFeedApi(
  awemeId: string
): Promise<ResolvedPostPayload | null> {
  if (!/^\d{10,25}$/.test(awemeId)) return null;

  const endpoints = [
    `https://api16-normal-c-useast1a.tiktokv.com/aweme/v1/feed/?aweme_id=${encodeURIComponent(awemeId)}`,
    `https://api22-normal-c-useast2a.tiktokv.com/aweme/v1/multi/aweme/detail/?aweme_ids=${encodeURIComponent(`[${awemeId}]`)}`,
  ];

  for (const endpoint of endpoints) {
    try {
      const res = await fetch(endpoint, {
        method: 'GET',
        headers: {
          'User-Agent': MOBILE_APP_UA,
          Accept: 'application/json',
        },
        cache: 'no-store',
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      });

      if (!res.ok) continue;
      const text = await res.text();
      if (!text || !text.trim().startsWith('{')) continue;

      const json = JSON.parse(text) as JsonRecord;
      const list =
        (Array.isArray(json.aweme_list) && json.aweme_list) ||
        (Array.isArray(json.aweme_details) && json.aweme_details) ||
        [];

      for (const entry of list) {
        const parsed = parseAwemeItem(asObj(entry), awemeId);
        if (parsed) return parsed;
      }
    } catch {
      // Try next public mobile endpoint
    }
  }

  return null;
}

async function resolveFromPublicHtmlFallback(
  tiktokUrl: string,
  knownVideoId: string
): Promise<{
  payload: ResolvedPostPayload | null;
  discoveredId: string;
}> {
  let discoveredId = knownVideoId;

  try {
    const res = await safeFetchTikTokWithRedirects(
      tiktokUrl,
      {
        'User-Agent': BROWSER_UA,
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      UPSTREAM_TIMEOUT_MS
    );

    if (res?.url) {
      const fromRedirect = extractVideoIdFromUrl(res.url);
      if (fromRedirect) discoveredId = fromRedirect;
    }

    if (res && res.ok) {
      const html = await res.text();
      const match = html.match(
        /<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>([\s\S]*?)<\/script>/
      );
      if (match?.[1]) {
        const json = JSON.parse(match[1]) as JsonRecord;
        const defaultScope = asObj(json['__DEFAULT_SCOPE__']);
        const videoDetail = asObj(defaultScope['webapp.video-detail']);
        const itemInfo = asObj(videoDetail.itemInfo);
        const itemStruct = asObj(itemInfo.itemStruct);

        if (itemStruct.id) {
          discoveredId = asStr(itemStruct.id);
        }

        if (itemStruct.id || itemStruct.video || itemStruct.imagePost) {
          const v = asObj(itemStruct.video);
          const m = asObj(itemStruct.music);
          const s = asObj(itemStruct.stats || itemStruct.statsV2);
          const a = asObj(itemStruct.author);
          const imagePost = asObj(itemStruct.imagePost);
          const images = extractImagesArray(imagePost.images);

          const bitrateArr = Array.isArray(v.bitrateInfo) ? v.bitrateInfo : [];
          let bitrateUrl = '';
          for (const entry of bitrateArr) {
            const br = asObj(entry);
            const candidate = extractNonLockedStreamFromField(br.PlayAddr);
            if (candidate) {
              bitrateUrl = candidate;
              break;
            }
          }

          const play =
            extractNonLockedStreamFromField(v.playAddr) ||
            bitrateUrl ||
            extractNonLockedStreamFromField(v.downloadAddr);
          const hdplay = bitrateUrl || play;
          const wmplay =
            extractNonLockedStreamFromField(v.downloadAddr) || play || hdplay;
          const music = sanitizeStreamUrl(
            asStr(m.playUrl) || asStr(m.play)
          );
          const cover = normalizeUrl(
            extractUrlField(v.cover) ||
              extractUrlField(v.originCover) ||
              images[0]
          );
          const originCover = normalizeUrl(
            extractUrlField(v.originCover) || cover
          );

          const payload: ResolvedPostPayload = {
            id: discoveredId || asStr(itemStruct.id),
            title: asStr(itemStruct.desc),
            cover,
            origin_cover: originCover,
            play,
            hdplay,
            wmplay,
            music,
            images,
            duration: asNum(v.duration),
            play_count: asNum(s.playCount),
            digg_count: asNum(s.diggCount),
            comment_count: asNum(s.commentCount),
            share_count: asNum(s.shareCount),
            author: {
              unique_id: asStr(a.uniqueId),
              nickname: asStr(a.nickname),
              avatar: normalizeUrl(asStr(a.avatarMedium || a.avatarThumb)),
            },
          };

          return { payload, discoveredId };
        }
      }
    }
  } catch {
    // Ignore HTML parse failure
  }

  return { payload: null, discoveredId };
}

function mergeResolvedPayloads(
  primary: ResolvedPostPayload | null,
  secondary: ResolvedPostPayload | null
): ResolvedPostPayload | null {
  if (!primary && !secondary) return null;
  if (!primary) return hasResolvedMedia(secondary) ? secondary : null;
  if (!secondary) return hasResolvedMedia(primary) ? primary : null;

  const merged: ResolvedPostPayload = {
    id: primary.id || secondary.id,
    title: primary.title || secondary.title,
    cover: primary.cover || secondary.cover,
    origin_cover: primary.origin_cover || secondary.origin_cover,
    play: primary.play || secondary.play,
    hdplay: primary.hdplay || secondary.hdplay,
    wmplay: primary.wmplay || secondary.wmplay,
    music: primary.music || secondary.music,
    images:
      primary.images && primary.images.length > 0
        ? primary.images
        : secondary.images || [],
    duration: primary.duration || secondary.duration,
    play_count: primary.play_count || secondary.play_count,
    digg_count: primary.digg_count || secondary.digg_count,
    comment_count: primary.comment_count || secondary.comment_count,
    share_count: primary.share_count || secondary.share_count,
    author: {
      unique_id: primary.author.unique_id || secondary.author.unique_id,
      nickname: primary.author.nickname || secondary.author.nickname,
      avatar: primary.author.avatar || secondary.author.avatar,
    },
  };

  return hasResolvedMedia(merged) ? merged : null;
}

export async function GET(req: NextRequest) {
  const clientIp = getClientIp(req.headers);
  const limit = await checkDistributedRateLimit(
    `api_resolve:${clientIp}`,
    MAX_REQUESTS_PER_MINUTE,
    RATE_LIMIT_WINDOW_MS
  );

  if (!limit.allowed) {
    return NextResponse.json(
      {
        success: false,
        rateLimited: true,
        error: 'Too many requests. Please wait a moment and try again.',
      },
      {
        status: 429,
        headers: {
          ...API_SECURITY_HEADERS,
          'Cache-Control': 'no-store',
          'Retry-After': String(limit.retryAfterSeconds),
        },
      }
    );
  }

  const { searchParams } = new URL(req.url);
  const rawUrlParam = searchParams.get('url');
  const videoIdParam = searchParams.get('id');
  const username = searchParams.get('username') || 'tiktok';

  let targetUrl = '';
  let knownVideoId = '';

  if (rawUrlParam) {
    const trimmed = rawUrlParam.trim();
    if (trimmed.length > 512 || !isAllowedTikTokUrl(trimmed)) {
      return NextResponse.json(
        { success: false, error: 'Invalid TikTok URL.' },
        {
          status: 400,
          headers: { ...API_SECURITY_HEADERS, 'Cache-Control': 'no-store' },
        }
      );
    }
    targetUrl = trimmed;
    knownVideoId = extractVideoIdFromUrl(trimmed);
  } else if (videoIdParam) {
    const cleanId = videoIdParam.replace(/[^0-9a-zA-Z_-]/g, '').slice(0, 64);
    const cleanUser =
      username
        .replace(/^@+/, '')
        .replace(/[^a-zA-Z0-9._]/g, '')
        .slice(0, 32) || 'tiktok';
    if (!cleanId) {
      return NextResponse.json(
        { success: false, error: 'Missing video id' },
        {
          status: 400,
          headers: { ...API_SECURITY_HEADERS, 'Cache-Control': 'no-store' },
        }
      );
    }
    knownVideoId = cleanId;
    targetUrl = `https://www.tiktok.com/@${encodeURIComponent(cleanUser)}/video/${encodeURIComponent(cleanId)}`;
  } else {
    return NextResponse.json(
      { success: false, error: 'Missing url or video id' },
      {
        status: 400,
        headers: { ...API_SECURITY_HEADERS, 'Cache-Control': 'no-store' },
      }
    );
  }

  const tikwmResult = await resolveFromTikwm(targetUrl);
  if (tikwmResult.data) {
    return NextResponse.json(
      {
        success: true,
        ...tikwmResult.data,
      },
      {
        status: 200,
        headers: {
          ...API_SECURITY_HEADERS,
          'Cache-Control': EDGE_CACHE_HEADER,
        },
      }
    );
  }

  let resolved: ResolvedPostPayload | null = null;

  if (knownVideoId) {
    resolved = await resolveFromMobileFeedApi(knownVideoId);
  }

  if (!resolved) {
    const htmlFallback = await resolveFromPublicHtmlFallback(
      targetUrl,
      knownVideoId
    );
    const mobileFromDiscovered =
      htmlFallback.discoveredId && htmlFallback.discoveredId !== knownVideoId
        ? await resolveFromMobileFeedApi(htmlFallback.discoveredId)
        : null;

    resolved = mergeResolvedPayloads(mobileFromDiscovered, htmlFallback.payload);
  }

  if (resolved) {
    return NextResponse.json(
      {
        success: true,
        ...resolved,
      },
      {
        status: 200,
        headers: {
          ...API_SECURITY_HEADERS,
          'Cache-Control': EDGE_CACHE_HEADER,
        },
      }
    );
  }

  if (tikwmResult.rateLimited) {
    return NextResponse.json(
      {
        success: false,
        rateLimited: true,
        error: 'Upstream service is temporarily busy. Please retry in a moment.',
      },
      {
        status: 429,
        headers: {
          ...API_SECURITY_HEADERS,
          'Cache-Control': 'no-store',
        },
      }
    );
  }

  return NextResponse.json(
    { success: false, error: 'Could not resolve media stream.' },
    {
      status: 404,
      headers: {
        ...API_SECURITY_HEADERS,
        'Cache-Control': 'no-store',
      },
    }
  );
}