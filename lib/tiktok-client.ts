// File: lib/tiktok-client.ts
/**
 * Client-side media and API controller.
 * - Zero server media bandwidth: all videos, covers, slides, avatars, and MP4/MP3 downloads
 *   load directly in the visitor browser with referrerPolicy="no-referrer" and no /api/proxy.
 * - Client-first JSON lookups: uses a paced sequential TikWM request queue (POST form-urlencoded
 *   for zero CORS preflight + 8000ms timeout) with edge-cached /api/tiktok and /api/resolve fallbacks.
 * - Strictly filters out session-locked webapp-prime / tt_chain_token URLs that fail CORS and
 *   direct browser playback outside tiktok.com.
 */

export interface TikTokVideoItem {
  video_id: string;
  id: string;
  title: string;
  duration: number;
  cover: string;
  origin_cover: string;
  play: string;
  hdplay?: string;
  wmplay: string;
  music: string;
  images?: string[];
  music_info: {
    id: string;
    title: string;
    author: string;
    play: string;
    cover: string;
  };
  play_count: number;
  digg_count: number;
  comment_count: number;
  share_count: number;
  download_count: number;
  create_time: number;
  author: {
    id: string;
    unique_id: string;
    nickname: string;
    avatar: string;
    signature: string;
    verified: boolean;
  };
}

export interface TikTokUserSummary {
  id: string;
  secUid?: string;
  unique_id: string;
  nickname: string;
  avatar: string;
  signature: string;
  verified: boolean;
  status: 'active' | 'private' | 'not_found';
}

export interface TikTokStatsSummary {
  followerCount: number | null;
  followingCount: number | null;
  heartCount: number | null;
  videoCount: number;
}

export interface TikTokProfileApiResponse {
  code: number;
  msg: string;
  rateLimited?: boolean;
  data?: {
    user: TikTokUserSummary;
    stats: TikTokStatsSummary;
    videos: TikTokVideoItem[];
    cursor: string | null;
    hasMore: boolean;
  };
}

export interface ResolvedStreamResult {
  id?: string;
  title?: string;
  play: string;
  hdplay?: string;
  wmplay: string;
  music: string;
  cover: string;
  origin_cover?: string;
  images?: string[];
  duration?: number;
  play_count?: number;
  digg_count?: number;
  comment_count?: number;
  share_count?: number;
  author?: {
    unique_id: string;
    nickname: string;
    avatar: string;
  };
  rateLimited?: boolean;
}

export type ParsedTikTokTarget =
  | { kind: 'empty' }
  | { kind: 'profile'; username: string }
  | {
      kind: 'post';
      url: string;
      username?: string;
      videoId?: string;
      isPhoto?: boolean;
    };

export type MediaPrefetchResult =
  | { ok: true; objectUrl: string; resolvedUrl?: string }
  | { ok: false };

type JsonRecord = Record<string, unknown>;

const MAX_PROFILE_CACHE_ENTRIES = 50;
const PROFILE_CACHE_TTL_MS = 120_000;
const MAX_RESOLVED_CACHE_ENTRIES = 80;
const RESOLVED_CACHE_TTL_MS = 300_000;
const TIKWM_MIN_INTERVAL_MS = 1150;
const TIKWM_BROWSER_TIMEOUT_MS = 8000;

const profileCache = new Map<
  string,
  { data: TikTokProfileApiResponse; expiresAt: number }
>();

const resolvedCache = new Map<
  string,
  { data: ResolvedStreamResult; expiresAt: number }
>();

let tikwmQueueTail: Promise<void> = Promise.resolve();
let lastTikwmRequestAt = 0;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function scheduleTikwmTask<T>(task: () => Promise<T>): Promise<T> {
  const run = async () => {
    const elapsed = Date.now() - lastTikwmRequestAt;
    if (elapsed < TIKWM_MIN_INTERVAL_MS) {
      await sleep(TIKWM_MIN_INTERVAL_MS - elapsed);
    }
    lastTikwmRequestAt = Date.now();
    return task();
  };

  const resultPromise = tikwmQueueTail.then(run, run);
  tikwmQueueTail = resultPromise.then(
    () => undefined,
    () => undefined
  );
  return resultPromise;
}

function pruneExpiredProfileCache(now = Date.now()): void {
  profileCache.forEach((entry, key) => {
    if (entry.expiresAt <= now) {
      profileCache.delete(key);
    }
  });
}

function getCachedProfile(cleanUser: string): TikTokProfileApiResponse | null {
  const now = Date.now();
  pruneExpiredProfileCache(now);

  const cached = profileCache.get(cleanUser);
  if (!cached) {
    return null;
  }

  profileCache.delete(cleanUser);
  profileCache.set(cleanUser, cached);
  return cached.data;
}

function setCachedProfile(
  cleanUser: string,
  data: TikTokProfileApiResponse
): void {
  const now = Date.now();
  pruneExpiredProfileCache(now);

  if (profileCache.has(cleanUser)) {
    profileCache.delete(cleanUser);
  }

  while (profileCache.size >= MAX_PROFILE_CACHE_ENTRIES) {
    const oldestKey = profileCache.keys().next().value;
    if (oldestKey === undefined) break;
    profileCache.delete(oldestKey);
  }

  profileCache.set(cleanUser, {
    data,
    expiresAt: now + PROFILE_CACHE_TTL_MS,
  });
}

function getCachedResolved(key: string): ResolvedStreamResult | null {
  const now = Date.now();
  resolvedCache.forEach((entry, storedKey) => {
    if (entry.expiresAt <= now) {
      resolvedCache.delete(storedKey);
    }
  });

  const cached = resolvedCache.get(key);
  if (!cached) return null;

  resolvedCache.delete(key);
  resolvedCache.set(key, cached);
  return cached.data;
}

function setCachedResolved(key: string, data: ResolvedStreamResult): void {
  const now = Date.now();
  if (resolvedCache.has(key)) {
    resolvedCache.delete(key);
  }

  while (resolvedCache.size >= MAX_RESOLVED_CACHE_ENTRIES) {
    const oldestKey = resolvedCache.keys().next().value;
    if (oldestKey === undefined) break;
    resolvedCache.delete(oldestKey);
  }

  resolvedCache.set(key, {
    data,
    expiresAt: now + RESOLVED_CACHE_TTL_MS,
  });
}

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

export function normalizeMediaUrl(
  url?: string,
  base = 'https://www.tikwm.com'
): string {
  if (!url) return '';
  let cleaned = url.replace(/\\u0026/g, '&').replace(/\\u002F/g, '/').trim();
  if (!cleaned) return '';
  if (cleaned.startsWith('//')) {
    cleaned = `https:${cleaned}`;
  } else if (cleaned.startsWith('/')) {
    cleaned = `${base}${cleaned}`;
  } else if (cleaned.startsWith('http://')) {
    cleaned = cleaned.replace(/^http:\/\//i, 'https://');
  }
  return cleaned;
}

export function isSessionLockedTikTokUrl(rawUrl?: string): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith('/')) return false;

  try {
    const parsed = new URL(
      trimmed.startsWith('//') ? `https:${trimmed}` : trimmed
    );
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
    return /webapp-prime/i.test(trimmed) || /tk=tt_chain_token/i.test(trimmed);
  }
}

export function sanitizeStreamUrl(
  url?: string,
  base = 'https://www.tikwm.com'
): string {
  const normalized = normalizeMediaUrl(url, base);
  if (!normalized) return '';
  if (isSessionLockedTikTokUrl(normalized)) return '';
  return normalized;
}

export function isUsableStreamUrl(url?: string): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  if (!/^https?:\/\//i.test(trimmed)) return false;
  return !isSessionLockedTikTokUrl(trimmed);
}

export function isTikwmMediaHost(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    return host === 'tikwm.com' || host.endsWith('.tikwm.com');
  } catch {
    return false;
  }
}

export function dedupeStreamCandidates(
  urls: (string | undefined | null)[]
): string[] {
  const seen = new Set<string>();
  const out: string[] = [];

  for (const item of urls) {
    if (!item || typeof item !== 'string') continue;
    const normalized = item.startsWith('/')
      ? item.trim()
      : normalizeMediaUrl(item);
    if (!isUsableStreamUrl(normalized)) continue;
    if (seen.has(normalized)) continue;
    seen.add(normalized);
    out.push(normalized);
  }

  return out;
}

function extractImagesFromRaw(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const out: string[] = [];
  for (const item of raw) {
    if (typeof item === 'string') {
      const norm = normalizeMediaUrl(item);
      if (norm) out.push(norm);
    } else if (item && typeof item === 'object') {
      const obj = item as JsonRecord;
      const candidate = asStr(obj.url) || asStr(obj.src);
      const norm = normalizeMediaUrl(candidate);
      if (norm) out.push(norm);
    }
  }
  return out;
}

export function parseTikTokTarget(rawInput: string): ParsedTikTokTarget {
  const trimmed = (rawInput || '').trim();
  if (!trimmed) return { kind: 'empty' };

  const normalizedInput = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : /(?:^|\.)tiktok\.com\//i.test(trimmed)
    ? `https://${trimmed}`
    : '';

  if (normalizedInput) {
    try {
      const parsed = new URL(normalizedInput);
      const host = parsed.hostname.toLowerCase();
      if (host === 'tiktok.com' || host.endsWith('.tiktok.com')) {
        if (
          host === 'vm.tiktok.com' ||
          host === 'vt.tiktok.com' ||
          /^\/t\/[a-zA-Z0-9]+/i.test(parsed.pathname)
        ) {
          return { kind: 'post', url: parsed.toString() };
        }

        const postMatch = parsed.pathname.match(
          /^\/@?([a-zA-Z0-9._]+)\/(video|photo)\/(\d+)/i
        );
        if (postMatch?.[1] && postMatch?.[3]) {
          return {
            kind: 'post',
            url: `https://www.tiktok.com/@${postMatch[1]}/${postMatch[2].toLowerCase()}/${postMatch[3]}`,
            username: postMatch[1].toLowerCase(),
            videoId: postMatch[3],
            isPhoto: postMatch[2].toLowerCase() === 'photo',
          };
        }

        const profileMatch = parsed.pathname.match(/^\/@?([a-zA-Z0-9._]+)/);
        if (profileMatch?.[1]) {
          return {
            kind: 'profile',
            username: profileMatch[1].replace(/^@+/, '').toLowerCase(),
          };
        }
      }
    } catch {
      // Fall through to plain username handling
    }
  }

  const cleanUser = trimmed.replace(/^@+/, '').trim().toLowerCase();
  if (!cleanUser) return { kind: 'empty' };
  return { kind: 'profile', username: cleanUser };
}

export function sanitizeUsername(rawInput: string): string {
  const target = parseTikTokTarget(rawInput);
  if (target.kind === 'profile') return target.username;
  if (target.kind === 'post') return target.username || '';
  return '';
}

function mapTikwmVideoToItem(
  raw: unknown,
  fallbackUser: TikTokUserSummary
): TikTokVideoItem {
  const item = asObj(raw);
  const m = asObj(item.music_info);
  const a = asObj(item.author);
  const images = extractImagesFromRaw(item.images);

  const hdplay = sanitizeStreamUrl(asStr(item.hdplay));
  const play = sanitizeStreamUrl(
    asStr(item.play) || hdplay || asStr(item.wmplay)
  );
  const wmplay = sanitizeStreamUrl(asStr(item.wmplay) || play || hdplay);
  const music = sanitizeStreamUrl(asStr(item.music) || asStr(m.play));
  const musicInfoPlay = sanitizeStreamUrl(asStr(m.play) || asStr(item.music));
  const cover = normalizeMediaUrl(
    asStr(item.cover) || asStr(item.origin_cover) || images[0]
  );
  const originCover = normalizeMediaUrl(asStr(item.origin_cover) || cover);
  const videoId = asStr(item.video_id) || asStr(item.id);

  return {
    video_id: videoId,
    id: videoId,
    title: asStr(item.title),
    duration: asNum(item.duration),
    cover,
    origin_cover: originCover,
    play,
    hdplay,
    wmplay,
    music,
    images,
    music_info: {
      id: asStr(m.id),
      title: asStr(m.title) || 'Original Sound',
      author: asStr(m.author) || fallbackUser.nickname,
      play: musicInfoPlay,
      cover: normalizeMediaUrl(asStr(m.cover)),
    },
    play_count: asNum(item.play_count),
    digg_count: asNum(item.digg_count),
    comment_count: asNum(item.comment_count),
    share_count: asNum(item.share_count),
    download_count: asNum(item.download_count ?? item.collect_count),
    create_time: asNum(item.create_time),
    author: {
      id: asStr(a.id, fallbackUser.id),
      unique_id: asStr(a.unique_id, fallbackUser.unique_id),
      nickname: asStr(a.nickname, fallbackUser.nickname),
      avatar: normalizeMediaUrl(asStr(a.avatar)) || fallbackUser.avatar,
      signature: fallbackUser.signature,
      verified: fallbackUser.verified,
    },
  };
}

async function fetchTikwmEndpointInBrowser(
  endpointUrl: string,
  formParams?: Record<string, string>,
  timeoutMs = TIKWM_BROWSER_TIMEOUT_MS
): Promise<JsonRecord | null> {
  if (formParams) {
    const postJson = await scheduleTikwmTask(async () => {
      try {
        const res = await fetch(endpointUrl, {
          method: 'POST',
          mode: 'cors',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          },
          body: new URLSearchParams(formParams).toString(),
          referrerPolicy: 'no-referrer',
          credentials: 'omit',
          signal: AbortSignal.timeout(timeoutMs),
        });
        if (!res.ok) return null;
        return (await res.json()) as JsonRecord;
      } catch {
        return null;
      }
    });

    if (postJson && postJson.code === 0 && postJson.data) {
      return postJson;
    }
  }

  return scheduleTikwmTask(async () => {
    try {
      const getUrl = formParams
        ? `${endpointUrl}?${new URLSearchParams(formParams).toString()}`
        : endpointUrl;
      const res = await fetch(getUrl, {
        method: 'GET',
        mode: 'cors',
        referrerPolicy: 'no-referrer',
        credentials: 'omit',
        signal: AbortSignal.timeout(timeoutMs),
      });

      if (!res.ok) return null;
      return (await res.json()) as JsonRecord;
    } catch {
      return null;
    }
  });
}

async function fetchProfileInfoOnlyServer(
  cleanUser: string
): Promise<TikTokProfileApiResponse | null> {
  try {
    const res = await fetch(
      `/api/tiktok?username=${encodeURIComponent(cleanUser)}&infoOnly=1`,
      {
        method: 'GET',
        headers: { Accept: 'application/json' },
      }
    );
    if (!res.ok) return null;
    const json = (await res.json()) as TikTokProfileApiResponse;
    if (json.code === 0 && json.data?.user) {
      return json;
    }
  } catch {
    // Ignore infoOnly metadata error; posts feed or full fallback still proceeds
  }
  return null;
}

async function tryBrowserDirectProfileFetch(
  cleanUser: string
): Promise<TikTokProfileApiResponse | null> {
  try {
    const [infoRes, postsJson] = await Promise.all([
      fetchProfileInfoOnlyServer(cleanUser),
      fetchTikwmEndpointInBrowser('https://www.tikwm.com/api/user/posts', {
        unique_id: cleanUser,
        count: '30',
        cursor: '0',
      }),
    ]);

    if (infoRes?.data?.user?.status === 'private') {
      return infoRes;
    }

    if (!postsJson || postsJson.code !== 0 || !postsJson.data) {
      return null;
    }

    const postsData = asObj(postsJson.data);
    const rawVideos = Array.isArray(postsData.videos) ? postsData.videos : [];

    let userSummary: TikTokUserSummary = infoRes?.data?.user
      ? {
          id: infoRes.data.user.id || cleanUser,
          secUid: infoRes.data.user.secUid || '',
          unique_id: infoRes.data.user.unique_id || cleanUser,
          nickname: infoRes.data.user.nickname || cleanUser,
          avatar: infoRes.data.user.avatar || '',
          signature: infoRes.data.user.signature || '',
          verified: Boolean(infoRes.data.user.verified),
          status: infoRes.data.user.status || 'active',
        }
      : {
          id: cleanUser,
          unique_id: cleanUser,
          nickname: cleanUser,
          avatar: '',
          signature: '',
          verified: false,
          status: 'active',
        };

    if (!infoRes?.data?.user && rawVideos.length > 0) {
      const firstAuthor = asObj(asObj(rawVideos[0]).author);
      if (firstAuthor.unique_id || firstAuthor.nickname) {
        userSummary = {
          ...userSummary,
          id: asStr(firstAuthor.id, cleanUser),
          unique_id: asStr(firstAuthor.unique_id, cleanUser),
          nickname: asStr(firstAuthor.nickname, cleanUser),
          avatar: normalizeMediaUrl(asStr(firstAuthor.avatar)),
        };
      }
    }

    const statsSummary: TikTokStatsSummary = infoRes?.data?.stats
      ? {
          followerCount: infoRes.data.stats.followerCount ?? null,
          followingCount: infoRes.data.stats.followingCount ?? null,
          heartCount: infoRes.data.stats.heartCount ?? null,
          videoCount:
            infoRes.data.stats.videoCount > 0
              ? infoRes.data.stats.videoCount
              : rawVideos.length,
        }
      : {
          followerCount: null,
          followingCount: null,
          heartCount: null,
          videoCount: rawVideos.length,
        };

    const mappedVideos = rawVideos.map((item) =>
      mapTikwmVideoToItem(item, userSummary)
    );

    if (mappedVideos.length === 0 && userSummary.status !== 'private') {
      return null;
    }

    return {
      code: 0,
      msg: 'success',
      data: {
        user: userSummary,
        stats: statsSummary,
        videos: mappedVideos,
        cursor: postsData.cursor ? asStr(postsData.cursor) : null,
        hasMore: Boolean(postsData.hasMore && postsData.cursor),
      },
    };
  } catch {
    return null;
  }
}

/**
 * Fetches profile metadata + initial video feed.
 * Uses paced browser-first TikWM lookup + infoOnly stats, falling back to /api/tiktok.
 */
export async function fetchProfileDirect(
  username: string
): Promise<TikTokProfileApiResponse> {
  const clean = sanitizeUsername(username);
  if (!clean) {
    throw new Error('Please enter a valid TikTok username.');
  }

  const cached = getCachedProfile(clean);
  if (cached) {
    return cached;
  }

  const directResult = await tryBrowserDirectProfileFetch(clean);
  if (directResult && directResult.code === 0 && directResult.data) {
    setCachedProfile(clean, directResult);
    return directResult;
  }

  const serverRes = await fetch(
    `/api/tiktok?username=${encodeURIComponent(clean)}`,
    {
      method: 'GET',
      headers: { Accept: 'application/json' },
    }
  );

  const serverJson = (await serverRes.json()) as TikTokProfileApiResponse;
  if (serverRes.status === 429) {
    serverJson.rateLimited = true;
  }

  if (serverJson.data?.videos) {
    serverJson.data.videos = serverJson.data.videos.map((v) => ({
      ...v,
      play: sanitizeStreamUrl(v.play),
      hdplay: sanitizeStreamUrl(v.hdplay),
      wmplay: sanitizeStreamUrl(v.wmplay),
      music: sanitizeStreamUrl(v.music),
      music_info: {
        ...v.music_info,
        play: sanitizeStreamUrl(v.music_info?.play),
      },
    }));
  }

  if (
    serverJson.code === 0 &&
    serverJson.data &&
    (serverJson.data.videos.length > 0 || serverJson.data.user?.status === 'private')
  ) {
    setCachedProfile(clean, serverJson);
  }

  return serverJson;
}

/**
 * Paginates more videos cleanly: tries paced browser-first JSON fetch, then /api/tiktok.
 */
export async function fetchMoreVideosDirect(
  username: string,
  cursor: string,
  count = 15,
  secUid = ''
): Promise<{
  videos: TikTokVideoItem[];
  cursor: string | null;
  hasMore: boolean;
  rateLimited?: boolean;
}> {
  const clean = sanitizeUsername(username);
  if (!clean || !cursor) {
    return { videos: [], cursor: null, hasMore: false };
  }

  const dummyUser: TikTokUserSummary = {
    id: clean,
    unique_id: clean,
    nickname: clean,
    avatar: '',
    signature: '',
    verified: false,
    status: 'active',
  };

  try {
    const directJson = await fetchTikwmEndpointInBrowser(
      'https://www.tikwm.com/api/user/posts',
      {
        unique_id: clean,
        count: String(count),
        cursor,
      }
    );

    if (directJson && directJson.code === 0 && directJson.data) {
      const payload = asObj(directJson.data);
      const rawVideos = Array.isArray(payload.videos) ? payload.videos : [];
      if (rawVideos.length > 0) {
        return {
          videos: rawVideos.map((v) => mapTikwmVideoToItem(v, dummyUser)),
          cursor: payload.cursor ? asStr(payload.cursor) : null,
          hasMore: Boolean(payload.hasMore && payload.cursor),
        };
      }
    }
  } catch {
    // Fall back to /api/tiktok
  }

  try {
    const params = new URLSearchParams({
      username: clean,
      cursor,
      count: String(count),
    });
    if (secUid) {
      params.set('secUid', secUid);
    }

    const res = await fetch(`/api/tiktok?${params.toString()}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });

    const data = (await res.json()) as TikTokProfileApiResponse;
    if (res.status === 429) {
      return { videos: [], cursor: null, hasMore: false, rateLimited: true };
    }
    if (res.ok && data && data.code === 0 && data.data) {
      const cleanedVideos = (data.data.videos || []).map((v) => ({
        ...v,
        play: sanitizeStreamUrl(v.play),
        hdplay: sanitizeStreamUrl(v.hdplay),
        wmplay: sanitizeStreamUrl(v.wmplay),
        music: sanitizeStreamUrl(v.music),
        music_info: {
          ...v.music_info,
          play: sanitizeStreamUrl(v.music_info?.play),
        },
      }));
      return {
        videos: cleanedVideos,
        cursor: data.data.cursor || null,
        hasMore: Boolean(data.data.hasMore && data.data.cursor),
      };
    }
  } catch {
    // Fall through
  }

  return { videos: [], cursor: null, hasMore: false };
}

function parseBrowserTikwmPost(json: JsonRecord): ResolvedStreamResult | null {
  if (json.code !== 0 || !json.data) return null;
  const d = asObj(json.data);
  const m = asObj(d.music_info);
  const a = asObj(d.author);
  const images = extractImagesFromRaw(d.images);

  const hdplay = sanitizeStreamUrl(asStr(d.hdplay));
  const play = sanitizeStreamUrl(asStr(d.play) || hdplay || asStr(d.wmplay));
  const wmplay = sanitizeStreamUrl(asStr(d.wmplay) || play || hdplay);
  const music = sanitizeStreamUrl(asStr(d.music) || asStr(m.play));
  const cover = normalizeMediaUrl(
    asStr(d.cover) || asStr(d.origin_cover) || images[0]
  );
  const originCover = normalizeMediaUrl(asStr(d.origin_cover) || cover);

  if (!play && !hdplay && images.length === 0 && !music) return null;

  return {
    id: asStr(d.id) || asStr(d.video_id),
    title: asStr(d.title),
    play,
    hdplay,
    wmplay,
    music,
    cover,
    origin_cover: originCover,
    images,
    duration: asNum(d.duration),
    play_count: asNum(d.play_count),
    digg_count: asNum(d.digg_count),
    comment_count: asNum(d.comment_count),
    share_count: asNum(d.share_count),
    author: {
      unique_id: asStr(a.unique_id),
      nickname: asStr(a.nickname),
      avatar: normalizeMediaUrl(asStr(a.avatar)),
    },
  };
}

function sanitizeResolvedPayload(data: JsonRecord): ResolvedStreamResult {
  const hdplay = sanitizeStreamUrl(asStr(data.hdplay));
  const play = sanitizeStreamUrl(asStr(data.play) || hdplay);
  const wmplay = sanitizeStreamUrl(asStr(data.wmplay) || play || hdplay);
  const music = sanitizeStreamUrl(asStr(data.music));

  return {
    id: asStr(data.id),
    title: asStr(data.title),
    play,
    hdplay,
    wmplay,
    music,
    cover: normalizeMediaUrl(asStr(data.cover)),
    origin_cover: normalizeMediaUrl(asStr(data.origin_cover)),
    images: extractImagesFromRaw(data.images),
    duration: asNum(data.duration),
    play_count: asNum(data.play_count),
    digg_count: asNum(data.digg_count),
    comment_count: asNum(data.comment_count),
    share_count: asNum(data.share_count),
    author: data.author
      ? {
          unique_id: asStr(asObj(data.author).unique_id),
          nickname: asStr(asObj(data.author).nickname),
          avatar: normalizeMediaUrl(asStr(asObj(data.author).avatar)),
        }
      : undefined,
  };
}

/**
 * Resolves a single post by full/short TikTok URL (supports video, photo slideshow, vm.tiktok.com).
 * Attempts paced browser-first POST/GET lookup before falling back to /api/resolve.
 */
export async function resolvePostByUrlDirect(
  rawUrl: string
): Promise<ResolvedStreamResult | null> {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) return null;

  const cacheKey = `url:${trimmed}`;
  const cached = getCachedResolved(cacheKey);
  if (cached) return cached;

  const directJson = await fetchTikwmEndpointInBrowser(
    'https://www.tikwm.com/api/',
    { url: trimmed, hd: '1' }
  );
  if (directJson) {
    const parsed = parseBrowserTikwmPost(directJson);
    if (parsed) {
      setCachedResolved(cacheKey, parsed);
      return parsed;
    }
  }

  try {
    const res = await fetch(
      `/api/resolve?url=${encodeURIComponent(trimmed)}`,
      {
        method: 'GET',
        headers: { Accept: 'application/json' },
      }
    );
    const data = (await res.json()) as JsonRecord;
    if (res.status === 429 || data.rateLimited) {
      return {
        play: '',
        hdplay: '',
        wmplay: '',
        music: '',
        cover: '',
        rateLimited: true,
      };
    }
    if (res.ok && data?.success) {
      const sanitized = sanitizeResolvedPayload(data);
      if (
        sanitized.play ||
        sanitized.hdplay ||
        sanitized.music ||
        (sanitized.images && sanitized.images.length > 0)
      ) {
        setCachedResolved(cacheKey, sanitized);
        return sanitized;
      }
    }
  } catch {
    // Ignore
  }

  return null;
}

/**
 * Resolves fresh playable and downloadable MP4/MP3 stream URLs by video id + username.
 * Attempts paced browser-first POST/GET lookup, then falls back to /api/resolve.
 */
export async function resolveVideoStreamDirect(
  videoId: string,
  username: string
): Promise<ResolvedStreamResult | null> {
  if (!videoId) return null;
  const clean = sanitizeUsername(username) || 'tiktok';
  const cacheKey = `id:${clean}:${videoId}`;
  const cached = getCachedResolved(cacheKey);
  if (cached) return cached;

  const postUrl = `https://www.tiktok.com/@${encodeURIComponent(clean)}/video/${encodeURIComponent(videoId)}`;

  const directJson = await fetchTikwmEndpointInBrowser(
    'https://www.tikwm.com/api/',
    { url: postUrl, hd: '1' }
  );
  if (directJson) {
    const parsed = parseBrowserTikwmPost(directJson);
    if (parsed) {
      setCachedResolved(cacheKey, parsed);
      return parsed;
    }
  }

  try {
    const res = await fetch(
      `/api/resolve?id=${encodeURIComponent(videoId)}&username=${encodeURIComponent(clean)}`,
      {
        method: 'GET',
        headers: { Accept: 'application/json' },
      }
    );
    if (res.ok) {
      const data = (await res.json()) as JsonRecord;
      if (data?.success) {
        const sanitized = sanitizeResolvedPayload(data);
        if (
          sanitized.play ||
          sanitized.hdplay ||
          sanitized.music ||
          (sanitized.images && sanitized.images.length > 0)
        ) {
          setCachedResolved(cacheKey, sanitized);
          return sanitized;
        }
      }
    }
  } catch {
    // Ignore
  }

  return null;
}

export function triggerObjectUrlSave(objectUrl: string, filename: string): void {
  const tempLink = document.createElement('a');
  tempLink.style.display = 'none';
  tempLink.href = objectUrl;
  tempLink.download = filename;
  tempLink.rel = 'noreferrer noopener';
  document.body.appendChild(tempLink);
  tempLink.click();

  setTimeout(() => {
    if (tempLink.parentNode) {
      tempLink.parentNode.removeChild(tempLink);
    }
  }, 1500);
}

function triggerBlobSave(blob: Blob, filename: string): void {
  const objectUrl = window.URL.createObjectURL(blob);
  triggerObjectUrlSave(objectUrl, filename);

  setTimeout(() => {
    window.URL.revokeObjectURL(objectUrl);
  }, 2000);
}

function triggerDirectLink(url: string, filename: string): void {
  const tempLink = document.createElement('a');
  tempLink.style.display = 'none';
  tempLink.href = url;
  tempLink.download = filename;
  tempLink.target = '_blank';
  tempLink.rel = 'noreferrer noopener';
  tempLink.referrerPolicy = 'no-referrer';
  document.body.appendChild(tempLink);
  tempLink.click();

  setTimeout(() => {
    if (tempLink.parentNode) {
      tempLink.parentNode.removeChild(tempLink);
    }
  }, 1500);
}

async function fetchCandidateBlob(
  candidateUrl: string,
  signal?: AbortSignal
): Promise<Blob | null> {
  if (signal?.aborted || !isUsableStreamUrl(candidateUrl)) {
    return null;
  }

  if (candidateUrl.startsWith('/')) {
    try {
      const res = await fetch(candidateUrl, { signal });
      if (!res.ok) return null;
      const blob = await res.blob();
      if (signal?.aborted) return null;
      return blob.size > 0 ? blob : null;
    } catch {
      return null;
    }
  }

  const corsFriendlyUrl = candidateUrl.includes('p16-va-default.akamaized.net')
    ? candidateUrl.replace('p16-va-default.akamaized.net', 'p16.tiktokcdn.com')
    : candidateUrl;

  try {
    const res = await fetch(corsFriendlyUrl, {
      method: 'GET',
      mode: 'cors',
      referrerPolicy: 'no-referrer',
      credentials: 'omit',
      signal,
    });

    if (!res.ok) return null;
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (
      contentType.includes('text/html') ||
      contentType.includes('application/json')
    ) {
      return null;
    }

    const blob = await res.blob();
    if (signal?.aborted) return null;
    return blob.size > 0 ? blob : null;
  } catch {
    return null;
  }
}

/**
 * Attempts CORS Blob prefetching sequentially across multiple candidate CDN URLs.
 * Never touches session-locked webapp-prime URLs and never routes bytes through our server.
 */
export async function prefetchMediaBlobFromCandidates(
  candidates: (string | undefined | null)[],
  signal?: AbortSignal
): Promise<MediaPrefetchResult> {
  const uniqueUrls = dedupeStreamCandidates(candidates);
  for (const url of uniqueUrls) {
    if (signal?.aborted) return { ok: false };
    const blob = await fetchCandidateBlob(url, signal);
    if (blob) {
      return {
        ok: true,
        objectUrl: window.URL.createObjectURL(blob),
        resolvedUrl: url,
      };
    }
  }
  return { ok: false };
}

/**
 * Single-URL wrapper kept for compatibility with existing callers.
 */
export async function prefetchMediaBlob(
  cdnUrl: string,
  signal?: AbortSignal
): Promise<MediaPrefetchResult> {
  if (!cdnUrl) return { ok: false };
  return prefetchMediaBlobFromCandidates([cdnUrl], signal);
}

/**
 * Executes direct client-side Blob/link download from CDN ($0 server media bandwidth).
 * Accepts a single URL or an ordered list of candidate URLs.
 */
export async function executeDirectCdnDownload(
  cdnUrlOrCandidates: string | (string | undefined | null)[],
  filename: string
): Promise<void> {
  const rawList = Array.isArray(cdnUrlOrCandidates)
    ? cdnUrlOrCandidates
    : [cdnUrlOrCandidates];
  const uniqueUrls = dedupeStreamCandidates(rawList);

  if (uniqueUrls.length === 0) {
    throw new Error('Media URL is unavailable for download.');
  }

  for (const url of uniqueUrls) {
    const blob = await fetchCandidateBlob(url);
    if (blob) {
      triggerBlobSave(blob, filename);
      return;
    }
  }

  triggerDirectLink(uniqueUrls[0], filename);
}

/**
 * Prepares direct HTML5 video playback without server proxying.
 * Never sets crossOrigin="anonymous" so non-CORS CDNs play cleanly.
 */
export function configureDirectPlayback(
  videoElement: HTMLVideoElement,
  directCdnUrl: string
): void {
  if (!videoElement || !directCdnUrl || !isUsableStreamUrl(directCdnUrl)) {
    return;
  }

  videoElement.setAttribute('referrerpolicy', 'no-referrer');
  videoElement.removeAttribute('crossorigin');
  videoElement.src = normalizeMediaUrl(directCdnUrl);
  videoElement.preload = 'metadata';
}