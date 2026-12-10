// File: app/profile/[username]/page.tsx
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Breadcrumbs from '@/components/Breadcrumbs';
import TikTokProfileViewer from '@/components/TikTokProfileViewer';
import ProfileSeoSection from '@/components/ProfileSeoSection';
import ProfileFaqBand from '@/components/ProfileFaqBand';
import {
  getCreatorByUsername,
  getCreatorTikTokUrl,
  getRelatedCreators,
} from '@/lib/creators-data';
import { UI_DICTIONARIES } from '@/lib/i18n/dictionaries-ui';
import { PAGE_DICTIONARIES } from '@/lib/i18n/dictionaries-pages';
import {
  CATEGORY_NICHE_KEY_MAP,
  getLocalizedCreatorFaqs,
  getLocalizedCreatorProfile,
} from '@/lib/i18n/category-faqs';
import { localizeHref } from '@/lib/i18n/types';
import {
  SITE_LAST_UPDATED_ISO,
  buildLocalizedMetadata,
  getRequestLanguage,
  interpolateTemplate,
} from '@/lib/seo/metadata';
import {
  assessCreatorProfileQuality,
  buildCreatorSeoMeta,
  isValidTikTokHandle,
  normalizeProfileHandle,
  safeDecodeRouteParam,
} from '@/lib/seo/quality';
import {
  getCanonicalBaseUrl,
  getSeoPageDefinitionById,
} from '@/lib/seo/registry';

interface Props {
  params: Promise<{
    username: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const rawDecoded = safeDecodeRouteParam(username);
  if (rawDecoded === null) {
    return {
      title: 'Profile Not Found - Tik Profiles Viewer',
      robots: { index: false, follow: false },
    };
  }

  const normalizedUsername = normalizeProfileHandle(rawDecoded);
  if (!isValidTikTokHandle(normalizedUsername)) {
    return {
      title: 'Invalid Profile - Tik Profiles Viewer',
      robots: { index: false, follow: false },
    };
  }

  const lang = await getRequestLanguage();
  const uiDict = UI_DICTIONARIES[lang] || UI_DICTIONARIES.en;
  const pageDict = PAGE_DICTIONARIES[lang] || PAGE_DICTIONARIES.en;
  const brandName = uiDict['brand.name'] || 'Tik Profiles Viewer';

  const creator = getCreatorByUsername(normalizedUsername);
  const quality = assessCreatorProfileQuality(normalizedUsername, lang);
  const profileDef = getSeoPageDefinitionById('creator-profile');
  const routePath = `/profile/${encodeURIComponent(normalizedUsername)}`;

  if (creator) {
    const entityMeta = buildCreatorSeoMeta(
      creator,
      lang,
      profileDef?.metadataRequirements.maxTitleLength ?? 65,
      profileDef?.metadataRequirements.maxDescriptionLength ?? 160
    );

    const snapshotIso = creator.snapshotDate
      ? `${creator.snapshotDate}T00:00:00.000Z`
      : SITE_LAST_UPDATED_ISO;

    return buildLocalizedMetadata({
      pageId: 'creator-profile',
      path: routePath,
      canonicalPathOverride: routePath,
      rawTitle: entityMeta.title,
      rawDescription: entityMeta.description,
      ogTitle: `${creator.displayName} (@${creator.username})`,
      ogBadge: entityMeta.localizedCategory,
      type: 'profile',
      appendBrand: false,
      supportedLanguages: profileDef?.supportedLanguages,
      includeHreflang: quality.includeHreflang,
      dateModified: snapshotIso,
      robots: quality.indexable
        ? { index: true, follow: true }
        : { index: false, follow: quality.follow },
    });
  }

  const fallbackTitle = interpolateTemplate(
    pageDict['page.profile.heroTitleFallback'] ||
      '@{username} TikTok Profile',
    { username: normalizedUsername }
  );

  const fallbackDescription = interpolateTemplate(
    pageDict['page.profile.heroSubtitleFallback'] ||
      'Watch and download @{username} public TikTok videos anonymously in free HD MP4 without watermark and MP3 audio.',
    { username: normalizedUsername }
  );

  return buildLocalizedMetadata({
    pageId: 'creator-profile',
    path: routePath,
    canonicalPathOverride: routePath,
    rawTitle: fallbackTitle,
    rawDescription: fallbackDescription,
    ogTitle: `@${normalizedUsername} TikTok Profile`,
    ogBadge: brandName,
    type: 'profile',
    appendBrand: true,
    includeHreflang: false,
    robots: { index: false, follow: quality.follow },
  });
}

export default async function CreatorProfilePage({ params }: Props) {
  const { username } = await params;
  const rawDecoded = safeDecodeRouteParam(username);
  if (rawDecoded === null) {
    notFound();
  }

  const normalizedUsername = normalizeProfileHandle(rawDecoded);
  if (!isValidTikTokHandle(normalizedUsername)) {
    notFound();
  }

  const lang = await getRequestLanguage();
  if (rawDecoded !== normalizedUsername) {
    permanentRedirect(localizeHref(`/profile/${normalizedUsername}`, lang));
  }

  const creator = getCreatorByUsername(normalizedUsername);
  const localizedCreator = creator
    ? getLocalizedCreatorProfile(creator, lang)
    : undefined;
  const quality = assessCreatorProfileQuality(normalizedUsername, lang);
  const relatedCreators = getRelatedCreators(
    normalizedUsername,
    creator?.categorySlug,
    6
  );

  const uiDict = UI_DICTIONARIES[lang] || UI_DICTIONARIES.en;
  const baseUrl = getCanonicalBaseUrl();
  const routePath = `/profile/${encodeURIComponent(normalizedUsername)}`;
  const canonicalUrl = `${baseUrl}${localizeHref(routePath, lang)}`;

  const entityMeta = creator ? buildCreatorSeoMeta(creator, lang) : null;
  const snapshotIso =
    creator?.snapshotDate
      ? `${creator.snapshotDate}T00:00:00.000Z`
      : SITE_LAST_UPDATED_ISO;
  const externalTikTokUrl = creator
    ? getCreatorTikTokUrl(creator.username)
    : '';

  const buildMainEntitySchema = () => {
    if (!creator || !localizedCreator) return null;

    const baseEntity: Record<string, unknown> = {
      name: creator.displayName,
      alternateName: `@${creator.username}`,
      identifier: creator.username,
      url: canonicalUrl,
      description: localizedCreator.bio,
      ...(externalTikTokUrl ? { sameAs: [externalTikTokUrl] } : {}),
    };

    if (creator.entityType === 'pet') {
      return {
        '@type': 'Thing',
        ...baseEntity,
      };
    }

    return {
      '@type':
        creator.entityType === 'organization' ? 'Organization' : 'Person',
      ...baseEntity,
      interactionStatistic: [
        {
          '@type': 'InteractionCounter',
          interactionType: 'https://schema.org/FollowAction',
          userInteractionCount: creator.followerCount,
        },
        {
          '@type': 'InteractionCounter',
          interactionType: 'https://schema.org/LikeAction',
          userInteractionCount: creator.heartCount,
        },
      ],
    };
  };

  const mainEntity = buildMainEntitySchema();
  const profilePageSchema =
    quality.includeEntitySchema && creator && entityMeta && mainEntity
      ? {
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          name: entityMeta.title,
          url: canonicalUrl,
          inLanguage: lang,
          dateModified: snapshotIso,
          description: entityMeta.description,
          mainEntity,
        }
      : null;

  const creatorFaqs =
    quality.includeEntitySchema && creator
      ? getLocalizedCreatorFaqs(creator, lang)
      : null;

  const faqSchema = creatorFaqs
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: lang,
        dateModified: snapshotIso,
        mainEntity: creatorFaqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      }
    : null;

  const heroTitle = creator
    ? `${creator.displayName} (@${creator.username})`
    : undefined;

  const heroSubtitle = localizedCreator?.bio ? localizedCreator.bio : undefined;

  const categoryNameKey = creator
    ? CATEGORY_NICHE_KEY_MAP[creator.categorySlug]?.nameKey
    : undefined;
  const localizedCategoryName = creator
    ? (categoryNameKey ? uiDict[categoryNameKey] : undefined) ||
      creator.category
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <Navbar />

      <main id="main-content" className="flex-1 w-full flex flex-col">
        {profilePageSchema ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(profilePageSchema),
            }}
          />
        ) : null}
        {faqSchema ? (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
        ) : null}

        <TikTokProfileViewer
          initialUsername={normalizedUsername}
          autoSearch={true}
          heroVariant="workbench"
          title={heroTitle}
          subtitle={heroSubtitle}
          titleKey={heroTitle ? undefined : 'page.profile.heroTitleFallback'}
          subtitleKey={
            heroSubtitle ? undefined : 'page.profile.heroSubtitleFallback'
          }
          titleVars={{ username: normalizedUsername }}
          subtitleVars={{ username: normalizedUsername }}
          breadcrumbs={
            creator && localizedCategoryName ? (
              <Breadcrumbs
                items={[
                  {
                    label: 'Categories',
                    href: '/categories',
                    translationKey: 'breadcrumb.categories',
                  },
                  {
                    label: localizedCategoryName,
                    href: `/category/${creator.categorySlug}`,
                  },
                  { label: `@${normalizedUsername}` },
                ]}
              />
            ) : (
              <Breadcrumbs
                items={[
                  {
                    label: 'Creators',
                    href: '/creators',
                    translationKey: 'breadcrumb.creators',
                  },
                  { label: `@${normalizedUsername}` },
                ]}
              />
            )
          }
        />

        <ProfileSeoSection
          username={normalizedUsername}
          creator={creator}
          relatedCreators={relatedCreators}
          lang={lang}
        />

        <ProfileFaqBand username={normalizedUsername} creator={creator} />
      </main>

      <Footer />
    </div>
  );
}