// File: lib/i18n/legal-docs-en.ts
import type { LegalSlugMap } from './legal-types';

const LAST_UPDATED_ISO = '2026-11-06T00:00:00.000Z';

export const EN_LEGAL_DOCS: LegalSlugMap = {
  'terms-of-service': {
    slug: 'terms-of-service',
    navKey: 'legal.nav.terms',
    title: 'Terms of Service',
    metaTitle: 'Terms of Service',
    metaDescription:
      'Terms of Service and clear rules for using Tik Profiles Viewer on TikProfilesViewer.com.',
    subtitle:
      'The binding terms, rules, and conditions for visiting and using Tik Profiles Viewer on TikProfilesViewer.com.',
    summary:
      'By visiting or using Tik Profiles Viewer, you agree to these Terms of Service. Our tool lets visitors view public creator profiles and save public media for personal, non-commercial use under applicable law.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Acceptance of Terms',
        blocks: [
          {
            type: 'p',
            text: 'Welcome to Tik Profiles Viewer at TikProfilesViewer.com. These Terms of Service form a binding agreement between you and the operators of Tik Profiles Viewer.',
          },
          {
            type: 'p',
            text: 'By visiting or using any feature of this website, you agree to follow these Terms of Service, along with our Privacy Policy, Cookie Policy, Acceptable Use Policy, and Copyright Policy. If you do not agree, please stop using the website.',
          },
        ],
      },
      {
        heading: '2. Description of the Service',
        blocks: [
          {
            type: 'p',
            text: 'Tik Profiles Viewer is a free web tool that lets visitors check publicly available information from the TikTok network. Features on the website include:',
          },
          {
            type: 'list',
            items: [
              'Viewing public creator avatars, display names, bios, follower numbers, following counts, and total likes.',
              'Watching publicly posted short videos in your browser without logging into an account.',
              'Saving public HD video files (MP4), individual slideshow photos (JPG), and audio tracks (MP3) for personal offline use.',
              'Using free creator calculators for engagement rates and estimated metrics.',
            ],
          },
          {
            type: 'p',
            text: 'Our service only reads data that is already visible to the public internet. We never access private accounts, deleted clips, or posts hidden behind login walls.',
          },
        ],
      },
      {
        heading: '3. Permitted and Non-Commercial Use',
        blocks: [
          {
            type: 'p',
            text: 'You receive a limited, personal, non-exclusive license to use the website for lawful, non-commercial purposes. You agree not to sell, republish, broadcast, or commercially exploit any downloaded videos, photos, or audio tracks without permission from the original owner.',
          },
        ],
      },
      {
        heading: '4. Prohibited Activities',
        blocks: [
          {
            type: 'p',
            text: 'When using Tik Profiles Viewer, you agree that you will not:',
          },
          {
            type: 'list',
            items: [
              'Use the site for any unlawful, harmful, defamatory, or harassing activity.',
              'Attempt to bypass security controls, rate limits, or network protections.',
              'Run automated scrapers, bots, or heavy request scripts that overload our servers.',
              'Download or share copyrighted content for commercial gain without permission from the rights holder.',
              'Impersonate another person or falsely claim an affiliation with TikTok, ByteDance, or Tik Profiles Viewer.',
            ],
          },
        ],
      },
      {
        heading: '5. Intellectual Property Rights',
        blocks: [
          {
            type: 'p',
            text: 'All site branding, software code, layouts, and text created by Tik Profiles Viewer belong to Tik Profiles Viewer.',
          },
          {
            type: 'p',
            text: 'All TikTok names, logos, soundtracks, and creator videos belong to their respective owners and ByteDance Ltd. We do not claim ownership over any third-party media.',
          },
        ],
      },
      {
        heading: '6. Third-Party Networks',
        blocks: [
          {
            type: 'p',
            text: 'Our website retrieves public data from external content networks. We do not control the uptime, content, or policies of third-party services and are not responsible for changes or outages caused by external platforms.',
          },
        ],
      },
      {
        heading: '7. Disclaimer of Warranties and Liability',
        blocks: [
          {
            type: 'p',
            text: 'The service is provided on an "as is" and "as available" basis without warranties of any kind. To the extent permitted by law, Tik Profiles Viewer is not liable for indirect, incidental, or consequential damages arising from your use of the website.',
          },
        ],
      },
      {
        heading: '8. Updates and Governing Standards',
        blocks: [
          {
            type: 'p',
            text: 'We may update these Terms of Service or modify site features at any time. Continuing to use the website after updates means you accept the revised terms. If any clause is held invalid, the remaining terms remain in effect.',
          },
        ],
      },
    ],
  },

  'privacy-policy': {
    slug: 'privacy-policy',
    navKey: 'legal.nav.privacy',
    title: 'Privacy Policy',
    metaTitle: 'Privacy Policy',
    metaDescription:
      'Read the Privacy Policy of Tik Profiles Viewer on TikProfilesViewer.com.',
    subtitle:
      'How Tik Profiles Viewer protects your privacy, handles temporary technical logs, and explains advertising cookies in plain language.',
    summary:
      'Tik Profiles Viewer does not ask you to sign up, log in, or share personal details. We only process temporary technical logs needed to run the site safely, and you control your cookie and ad choices.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Overview',
        blocks: [
          {
            type: 'p',
            text: 'Welcome to Tik Profiles Viewer at TikProfilesViewer.com. We built this site so anyone can view public TikTok profiles and save public media without creating an account. This policy explains what limited technical data is processed and how you control your privacy choices.',
          },
        ],
      },
      {
        heading: '2. Information We Do Not Collect',
        blocks: [
          {
            type: 'p',
            text: 'We do not ask for or store personal account details. In particular, we do not collect:',
          },
          {
            type: 'list',
            items: [
              {
                lead: 'Personal Identity Details:',
                text: 'We never ask for your name, home address, or phone number to use the viewer.',
              },
              {
                lead: 'TikTok Logins:',
                text: 'We never ask for your TikTok username, password, or private account tokens.',
              },
              {
                lead: 'Personal Search Profiles:',
                text: 'We do not build personal profiles of the creators you search for or the files you save.',
              },
            ],
          },
        ],
      },
      {
        heading: '3. Temporary Server Logs and Support Emails',
        blocks: [
          {
            type: 'p',
            text: 'Like most websites, our edge servers create short-term technical logs to keep the site fast and safe from heavy bot traffic. These logs may include your IP address (cleared on a rolling schedule), browser type, device type, requested page, date, time, and HTTP status code.',
          },
          {
            type: 'p',
            text: 'If you email us directly for support or a removal request, we only use your email address and message to reply and resolve your request.',
          },
        ],
      },
      {
        heading: '4. Cookies and Browser Storage',
        blocks: [
          {
            type: 'pParts',
            parts: [
              {
                type: 'text',
                value:
                  'We use local browser storage on your device to remember your language and simple display choices. This data stays in your browser. Read the full breakdown in our ',
              },
              { type: 'link', label: 'Cookie Policy', href: '/cookie-policy' },
              { type: 'text', value: '.' },
            ],
          },
        ],
      },
      {
        heading: '5. Google AdSense and Advertising Cookies',
        blocks: [
          {
            type: 'p',
            text: 'To keep our tools free for everyone, we may display ads through Google AdSense and approved advertising partners.',
          },
          {
            type: 'list',
            items: [
              {
                text: 'Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.',
              },
              {
                text: 'Google uses advertising cookies to serve personalized or non-personalized ads depending on your consent choice and region.',
              },
              {
                lead: 'Manage Google Ad Choices:',
                text: 'You can turn off personalized ads at any time in ',
                link: {
                  label: 'Google Ads Settings',
                  href: 'https://adssettings.google.com',
                  external: true,
                },
                suffix: '.',
              },
              {
                lead: 'Industry Opt-Out:',
                text: 'You can also manage third-party advertising cookies at ',
                link: {
                  label: 'www.aboutads.info',
                  href: 'https://www.aboutads.info/choices/',
                  external: true,
                },
                suffix: '.',
              },
            ],
          },
        ],
      },
      {
        heading: '6. Direct Browser Media Loading',
        blocks: [
          {
            type: 'p',
            text: 'When you watch a video or download a file, your browser connects directly to public third-party media delivery networks without routing video bytes through our servers. Those external networks operate under their own privacy policies.',
          },
        ],
      },
      {
        heading: '7. Data Retention, Rights, and Children',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Access, Correction & Deletion:',
                text: 'You may ask us to review or delete any email correspondence you sent us, or clear cookies and LocalStorage directly in your browser.',
              },
              {
                lead: 'No Sale of Personal Data:',
                text: 'We never sell personal information to data brokers.',
              },
              {
                lead: 'Children Under 13:',
                text: 'This website is meant for general audiences and is not designed for children under 13. Contact us if a child sent personal information by email so we can delete it immediately.',
              },
            ],
          },
        ],
      },
      {
        heading: '8. Operator Details',
        blocks: [
          {
            type: 'callout',
            rows: [
              { label: 'Site Operator', value: 'Tik Profiles Viewer Operations Team' },
              {
                label: 'Official Contact Email',
                value: 'legal@tikprofilesviewer.com',
                href: 'mailto:legal@tikprofilesviewer.com',
              },
              { label: 'Effective Date', value: 'November 2026' },
            ],
          },
        ],
      },
    ],
  },

  'cookie-policy': {
    slug: 'cookie-policy',
    navKey: 'legal.nav.cookies',
    title: 'Cookie Policy',
    metaTitle: 'Cookie Policy',
    metaDescription: 'Cookie Policy for Tik Profiles Viewer on TikProfilesViewer.com.',
    subtitle:
      'Clear details about how cookies and browser storage work on TikProfilesViewer.com and how you can control them.',
    summary:
      'Tik Profiles Viewer uses basic browser storage to remember your preferences and keep the site safe. If ads are shown, advertising partners such as Google AdSense may also place cookies based on your browser and consent settings.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. What Are Cookies and Local Storage?',
        blocks: [
          {
            type: 'p',
            text: 'Cookies are small text files that a website saves on your phone, tablet, or computer when you visit a page. Modern browsers also include LocalStorage and SessionStorage, which save simple settings inside your browser without creating a user account.',
          },
        ],
      },
      {
        heading: '2. Cookie Categories Used on This Site',
        blocks: [
          {
            type: 'p',
            text: 'The table below shows each storage category, why it is used, and how long data stays stored:',
          },
          {
            type: 'table',
            headers: ['Category', 'Purpose', 'Retention'],
            rows: [
              [
                'Strictly Necessary',
                'Keeps page routing, basic security checks, and authenticated admin sessions working properly.',
                'Session',
              ],
              [
                'Preferences (LocalStorage)',
                'Remembers your chosen language and display settings on your own device.',
                'Until cleared',
              ],
              [
                'Analytics',
                'Helps measure page speed and fix technical errors using aggregated traffic data.',
                'Up to 12 months',
              ],
              [
                'Advertising (Google AdSense)',
                'Helps Google and approved ad partners show ads, limit repeat ads, and measure ad clicks.',
                'Per partner rules',
              ],
            ],
          },
        ],
      },
      {
        heading: '3. Google AdSense Advertising Choices',
        blocks: [
          {
            type: 'pParts',
            parts: [
              {
                type: 'text',
                value:
                  'When ads are active on this site, Google and third-party vendors may use cookies to show ads based on your visits to this and other websites. You can turn off personalized ads in ',
              },
              {
                type: 'link',
                label: 'Google Ads Settings',
                href: 'https://adssettings.google.com',
                external: true,
              },
              { type: 'text', value: ' or manage third-party ad cookies at ' },
              {
                type: 'link',
                label: 'www.aboutads.info',
                href: 'https://www.aboutads.info/choices/',
                external: true,
              },
              { type: 'text', value: '.' },
            ],
          },
        ],
      },
      {
        heading: '4. How to Control Cookies in Your Browser',
        blocks: [
          {
            type: 'p',
            text: 'You can block or delete cookies anytime in your browser settings:',
          },
          {
            type: 'list',
            items: [
              {
                lead: 'Google Chrome:',
                text: 'Settings > Privacy and security > Third-party cookies',
              },
              {
                lead: 'Apple Safari:',
                text: 'Settings or Preferences > Privacy > Manage Website Data',
              },
              {
                lead: 'Mozilla Firefox:',
                text: 'Settings > Privacy & Security > Cookies and Site Data',
              },
              {
                lead: 'Microsoft Edge:',
                text: 'Settings > Cookies and site permissions',
              },
            ],
          },
          {
            type: 'pParts',
            parts: [
              {
                type: 'text',
                value:
                  'Turning off essential storage may prevent site preferences from saving. Read more in our ',
              },
              { type: 'link', label: 'Privacy Policy', href: '/privacy-policy' },
              { type: 'text', value: '.' },
            ],
          },
        ],
      },
      {
        heading: '5. Policy Contact',
        blocks: [
          {
            type: 'pParts',
            parts: [
              {
                type: 'text',
                value:
                  'We may update this Cookie Policy as browser rules or site tools change. For cookie questions on TikProfilesViewer.com, email ',
              },
              {
                type: 'link',
                label: 'legal@tikprofilesviewer.com',
                href: 'mailto:legal@tikprofilesviewer.com',
              },
              { type: 'text', value: '.' },
            ],
          },
        ],
      },
    ],
  },

  disclaimer: {
    slug: 'disclaimer',
    navKey: 'legal.nav.disclaimer',
    title: 'General Disclaimer',
    metaTitle: 'General Disclaimer',
    metaDescription:
      'General and technical disclaimer for Tik Profiles Viewer on TikProfilesViewer.com.',
    subtitle:
      'Important details about data accuracy, metric estimates, and third-party platform limits.',
    summary:
      'All profile data, follower counts, and video stats shown on Tik Profiles Viewer come from public endpoints for informational use only. We cannot guarantee real-time accuracy, completeness, or constant uptime.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Informational Purpose Only',
        blocks: [
          {
            type: 'p',
            text: 'The information and tools on Tik Profiles Viewer (TikProfilesViewer.com) are provided strictly for general information, education, and personal archival use. Nothing on this site is professional marketing advice, financial advice, or a guarantee of creator earnings.',
          },
        ],
      },
      {
        heading: '2. Accuracy of Public Data',
        blocks: [
          {
            type: 'p',
            text: 'Follower counts, like totals, video captions, view counts, and engagement figures come from public third-party endpoints. Because social media numbers change constantly:',
          },
          {
            type: 'list',
            items: [
              'Counts may be delayed, rounded, or temporarily different from the mobile app.',
              'Accounts that recently switched to private or changed usernames may return cached or empty results.',
              'Engagement rates and earnings calculator figures are math estimates, not audited financial records.',
            ],
          },
        ],
      },
      {
        heading: '3. Independence Notice',
        blocks: [
          {
            type: 'p',
            text: 'Tik Profiles Viewer is an independent web utility. We are not owned by, endorsed by, or affiliated with TikTok, ByteDance Ltd., or Musical.ly. All "TikTok" marks belong to their respective owners.',
          },
        ],
      },
      {
        heading: '4. Third-Party Media Ownership',
        blocks: [
          {
            type: 'p',
            text: 'Tik Profiles Viewer does not own, produce, or claim copyright over third-party videos, photos, or audio tracks. All rights stay with the original creators and rights holders. Visitors are responsible for following copyright rules in their country.',
          },
        ],
      },
      {
        heading: '5. Use at Your Own Risk',
        blocks: [
          {
            type: 'p',
            text: 'You use Tik Profiles Viewer at your own risk. The service is provided as-is without warranties of uninterrupted operation, accuracy, or fitness for a specific purpose.',
          },
        ],
      },
    ],
  },

  'legal-notice': {
    slug: 'legal-notice',
    navKey: 'legal.nav.notice',
    title: 'Legal Notice',
    metaTitle: 'Legal Notice (Impressum)',
    metaDescription:
      'Legal Notice and operator disclosures for Tik Profiles Viewer on TikProfilesViewer.com.',
    subtitle:
      'Service provider identification, hosting overview, and official contact channels for TikProfilesViewer.com.',
    summary:
      'Official legal notice for Tik Profiles Viewer explaining site ownership, technical hosting, content responsibility, and direct contact details.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Service Provider Identification',
        blocks: [
          {
            type: 'p',
            text: 'Provider details under standard digital service transparency practices:',
          },
          {
            type: 'callout',
            rows: [
              { label: 'Web Service Name', value: 'Tik Profiles Viewer' },
              {
                label: 'Official Domain',
                value: 'https://tikprofilesviewer.com',
                href: 'https://tikprofilesviewer.com',
              },
              {
                label: 'Service Type',
                value: 'Free online viewer and browser tool for public TikTok profile information',
              },
              {
                label: 'Support Email',
                value: 'support@tikprofilesviewer.com',
                href: 'mailto:support@tikprofilesviewer.com',
              },
              {
                label: 'Legal & DMCA Email',
                value: 'legal@tikprofilesviewer.com',
                href: 'mailto:legal@tikprofilesviewer.com',
              },
            ],
          },
        ],
      },
      {
        heading: '2. Technical Hosting and Infrastructure',
        blocks: [
          {
            type: 'p',
            text: 'Tik Profiles Viewer runs on distributed cloud hosting and edge content delivery networks (CDNs) housed in ISO/IEC 27001 certified data centers across North America and Europe.',
          },
        ],
      },
      {
        heading: '3. Content Responsibility',
        blocks: [
          {
            type: 'p',
            text: 'Tik Profiles Viewer acts as a technical viewer interface. We do not write, edit, or host third-party creator videos or bios. All displayed media is fetched directly from public networks when a user submits a search. Original creators remain responsible for the content they publish publicly.',
          },
        ],
      },
      {
        heading: '4. Contact and Resolution',
        blocks: [
          {
            type: 'p',
            text: 'We respond to legal inquiries, copyright notices, and support emails promptly, usually within 24 to 48 business hours.',
          },
          {
            type: 'list',
            items: [
              { lead: 'General Support:', text: 'support@tikprofilesviewer.com' },
              { lead: 'Copyright & DMCA:', text: 'legal@tikprofilesviewer.com' },
              {
                lead: 'Profile Removal:',
                text: 'Submit requests via our ',
                link: {
                  label: 'Content Removal Policy',
                  href: '/content-removal-policy',
                },
                suffix: ' page.',
              },
            ],
          },
        ],
      },
    ],
  },

  'copyright-policy': {
    slug: 'copyright-policy',
    navKey: 'legal.nav.copyright',
    title: 'Copyright & DMCA Policy',
    metaTitle: 'Copyright & DMCA Policy',
    metaDescription:
      'Copyright and DMCA policy for Tik Profiles Viewer on TikProfilesViewer.com.',
    subtitle:
      'Our respect for creator ownership and formal steps for submitting copyright removal notices.',
    summary:
      'Tik Profiles Viewer respects creator intellectual property rights. We do not store media files on our servers. Copyright owners can request search exclusion by following our DMCA notice steps below.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Statement of Principle',
        blocks: [
          {
            type: 'p',
            text: 'Tik Profiles Viewer respects the intellectual property rights of creators, musicians, and publishers worldwide. We respond promptly to valid copyright notices under the Digital Millennium Copyright Act (DMCA, 17 U.S.C. 512) and international copyright rules.',
          },
        ],
      },
      {
        heading: '2. No Media File Hosting',
        blocks: [
          {
            type: 'list',
            items: [
              'Tik Profiles Viewer operates solely as a search index and browser viewer tool.',
              'We do not store video files, audio tracks, or photos on our own servers.',
              'All previews and downloads load directly from public third-party content delivery networks.',
              'When an author deletes a post or sets an account to private on TikTok, it stops loading here as caches clear.',
            ],
          },
        ],
      },
      {
        heading: '3. How to Submit a DMCA Notice',
        blocks: [
          {
            type: 'p',
            text: 'If you own a copyright (or act on behalf of the owner) and want specific URLs excluded from TikProfilesViewer.com, email legal@tikprofilesviewer.com with all six items below:',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              {
                lead: 'Signature:',
                text: 'A physical or electronic signature of the copyright owner or authorized agent.',
              },
              {
                lead: 'Copyrighted Work:',
                text: 'A clear description of the copyrighted work claimed to be infringed.',
              },
              {
                lead: 'Specific URLs:',
                text: 'The exact TikProfilesViewer.com or TikTok URLs so our team can locate the item.',
              },
              {
                lead: 'Contact Details:',
                text: 'Your full name, mailing address, phone number, and email address.',
              },
              {
                lead: 'Good Faith Statement:',
                text: 'A statement that you believe in good faith the disputed use is not authorized by the owner, agent, or law.',
              },
              {
                lead: 'Accuracy Statement:',
                text: 'A statement under penalty of perjury that the notice is accurate and you are authorized to act for the owner.',
              },
            ],
          },
        ],
      },
      {
        heading: '4. Processing Timeline & Contact',
        blocks: [
          {
            type: 'p',
            text: 'We review valid DMCA notices within 24 to 48 business hours, block the identified URLs from our index, and reply with written confirmation.',
          },
          {
            type: 'callout',
            rows: [
              { label: 'Designated Agent', value: 'Copyright & IP Compliance Officer' },
              {
                label: 'Email Address',
                value: 'legal@tikprofilesviewer.com',
                href: 'mailto:legal@tikprofilesviewer.com',
              },
              {
                label: 'Recommended Subject',
                value: '[DMCA Notice] - Copyright Claim - <URL>',
                code: true,
              },
            ],
          },
        ],
      },
    ],
  },

  'tiktok-independence-disclaimer': {
    slug: 'tiktok-independence-disclaimer',
    navKey: 'legal.nav.independence',
    title: 'TikTok Independence Disclaimer',
    metaTitle: 'TikTok Independence Disclaimer',
    metaDescription:
      'Official statement of independence confirming no affiliation with TikTok Inc. or ByteDance Ltd.',
    subtitle:
      'Clear disclosure confirming that Tik Profiles Viewer operates independently from TikTok and ByteDance.',
    summary:
      'Tik Profiles Viewer is an independent web service. We are not owned, operated, authorized, sponsored, or endorsed by TikTok Inc., ByteDance Ltd., or any of their subsidiaries.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Formal Statement of Independence',
        blocks: [
          {
            type: 'p',
            text: 'Tik Profiles Viewer (TikProfilesViewer.com) is an independent web service built and maintained by independent web engineers. Our website, software, and operations have no partnership, sponsorship, or official link with TikTok Inc., ByteDance Ltd., or Musical.ly.',
          },
        ],
      },
      {
        heading: '2. Trademark Ownership',
        blocks: [
          {
            type: 'p',
            text: 'The name "TikTok", the TikTok music note logo, and related brand marks belong solely to ByteDance Ltd. Any mention of "TikTok" on TikProfilesViewer.com is purely descriptive so visitors know which public network the viewer supports.',
          },
        ],
      },
      {
        heading: '3. Official TikTok Channels',
        blocks: [
          {
            type: 'p',
            text: 'For official TikTok account support, creator program help, or mobile app downloads, visit TikTok directly:',
          },
          {
            type: 'callout',
            rows: [
              {
                label: 'Official Website',
                value: 'https://www.tiktok.com',
                href: 'https://www.tiktok.com',
              },
              {
                label: 'Official Newsroom',
                value: 'https://newsroom.tiktok.com',
                href: 'https://newsroom.tiktok.com',
              },
              {
                label: 'Help & Support',
                value: 'https://support.tiktok.com',
                href: 'https://support.tiktok.com',
              },
            ],
          },
        ],
      },
      {
        heading: '4. Contact',
        blocks: [
          {
            type: 'p',
            text: 'For questions about this independence statement, contact legal@tikprofilesviewer.com.',
          },
        ],
      },
    ],
  },

  'public-content-policy': {
    slug: 'public-content-policy',
    navKey: 'legal.nav.publicContent',
    title: 'Public Content Policy',
    metaTitle: 'Public Content Policy',
    metaDescription:
      'How Tik Profiles Viewer accesses and displays only publicly available social media data.',
    subtitle:
      'How Tik Profiles Viewer finds, reads, and shows only publicly visible social media content.',
    summary:
      'Tik Profiles Viewer works strictly with content that creators set to Public on the open web. We never bypass private accounts, login walls, or security controls.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Public Availability Standard',
        blocks: [
          {
            type: 'p',
            text: 'When a creator sets their profile to Public and posts videos, captions, and photos to the web, that media is openly reachable by standard web browsers without an account. Tik Profiles Viewer reads this public information on demand when a visitor runs a search.',
          },
        ],
      },
      {
        heading: '2. Strict Access Boundaries',
        blocks: [
          {
            type: 'p',
            text: 'We enforce clear limits on what our viewer can access:',
          },
          {
            type: 'list',
            items: [
              {
                lead: 'Private Accounts:',
                text: 'If an account is set to Private on TikTok, our system never accesses or displays its videos or stats.',
              },
              {
                lead: 'Deleted Content:',
                text: 'When a creator removes a video, it stops loading as soon as public CDN caches update.',
              },
              {
                lead: 'Restricted Posts:',
                text: 'We cannot access friends-only posts, direct messages, or age-restricted content behind logins.',
              },
              {
                lead: 'No Bypassing:',
                text: 'We never bypass DRM, authentication tokens, or privacy controls.',
              },
            ],
          },
        ],
      },
      {
        heading: '3. Creator Privacy Options',
        blocks: [
          {
            type: 'p',
            text: 'Creators remain in full control of their public visibility. You can keep your profile off our viewer in two ways:',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              {
                text: 'Switch your account to Private inside the official TikTok app to stop public access immediately.',
              },
              {
                text: 'Request profile exclusion under our ',
                link: {
                  label: 'Content Removal Policy',
                  href: '/content-removal-policy',
                },
                suffix: '.',
              },
            ],
          },
        ],
      },
      {
        heading: '4. Policy Contact',
        blocks: [
          {
            type: 'p',
            text: 'For questions about public data handling, email legal@tikprofilesviewer.com.',
          },
        ],
      },
    ],
  },

  'content-removal-policy': {
    slug: 'content-removal-policy',
    navKey: 'legal.nav.removal',
    title: 'Content Review & Removal Policy',
    metaTitle: 'Content Review & Removal Policy',
    metaDescription:
      'Content removal policy and steps for requesting profile exclusion on TikProfilesViewer.com.',
    subtitle:
      'Clear, fair procedures for creators and rights holders requesting profile exclusion or content removal.',
    summary:
      'We provide a straightforward way for creators and individuals to request that their profile handle or video IDs be excluded from Tik Profiles Viewer search results.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Commitment to Fair Removal',
        blocks: [
          {
            type: 'p',
            text: 'Every creator deserves a simple way to request exclusion from third-party viewer tools. Although we only read content that is already public, we honor valid requests to block specific profiles or video identifiers from our search tool.',
          },
        ],
      },
      {
        heading: '2. Valid Grounds for Removal',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Creator Profile Exclusion:',
                text: 'You own the public TikTok account and do not want it searchable here.',
              },
              {
                lead: 'Copyright Claims:',
                text: 'Valid notices submitted under our ',
                link: {
                  label: 'Copyright & DMCA Policy',
                  href: '/copyright-policy',
                },
                suffix: '.',
              },
              {
                lead: 'Privacy & Safety:',
                text: 'Material involving minors, non-consensual content, or accidental exposure of private contact details.',
              },
              {
                lead: 'Legal Orders:',
                text: 'Formal court orders or regulatory directives.',
              },
            ],
          },
        ],
      },
      {
        heading: '3. How to Submit a Request',
        blocks: [
          {
            type: 'p',
            text: 'Email legal@tikprofilesviewer.com with the details below so we can verify and process your request quickly:',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              {
                lead: 'TikTok Handle or URLs:',
                text: 'Your exact @username or specific video URLs.',
              },
              {
                lead: 'Ownership Proof:',
                text: 'Email from an address listed in your public bio, or place a temporary verification code in your bio.',
              },
              {
                lead: 'Reason:',
                text: 'A short note explaining whether this is a privacy, exclusion, or copyright request.',
              },
              {
                lead: 'Contact Info:',
                text: 'Your name and reply email address.',
              },
            ],
          },
        ],
      },
      {
        heading: '4. Processing Time & Important Note',
        blocks: [
          {
            type: 'p',
            text: 'Verified requests are typically completed within 24 to 48 business hours. Once added to our blocklist, searches for that handle return an unavailable notice.',
          },
          {
            type: 'p',
            text: 'Note: Excluding your profile from Tik Profiles Viewer blocks access on TikProfilesViewer.com only. To remove a video permanently from the internet, delete it or set your account to Private on TikTok directly.',
          },
        ],
      },
    ],
  },

  'acceptable-use-policy': {
    slug: 'acceptable-use-policy',
    navKey: 'legal.nav.acceptableUse',
    title: 'Acceptable Use Policy',
    metaTitle: 'Acceptable Use Policy',
    metaDescription:
      'Acceptable Use Policy for Tik Profiles Viewer outlining prohibited conduct and scraping bans.',
    subtitle:
      'Rules of conduct and prohibited technical behavior for all visitors on TikProfilesViewer.com.',
    summary:
      'Tik Profiles Viewer is built for respectful, lawful browsing of public social media content. We strictly forbid harassment, automated scraping, denial-of-service attacks, and ad fraud.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Purpose and Scope',
        blocks: [
          {
            type: 'p',
            text: 'This Acceptable Use Policy applies to all visitors, scripts, and network connections interacting with Tik Profiles Viewer (TikProfilesViewer.com). Violations may lead to immediate IP blocking and reporting to authorities where unlawful acts occur.',
          },
        ],
      },
      {
        heading: '2. Prohibited Personal Conduct',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Harassment & Stalking:',
                text: 'Using the viewer to bully, threaten, dox, or harass any creator or individual.',
              },
              {
                lead: 'Impersonation:',
                text: 'Pretending to be another person, brand, or public figure.',
              },
              {
                lead: 'Hate Speech:',
                text: 'Downloading or sharing media to promote violence or discrimination.',
              },
              {
                lead: 'Zero Tolerance for Child Exploitation:',
                text: 'Any attempt to access or distribute abusive material involving minors is blocked immediately and reported to authorities.',
              },
            ],
          },
        ],
      },
      {
        heading: '3. Prohibited Technical Activity',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'Automated Scraping:',
                text: 'Running headless browsers, spiders, or bots to harvest profiles or media in bulk.',
              },
              {
                lead: 'Service Disruption:',
                text: 'Sending flood traffic, DDoS requests, or load tests against our servers.',
              },
              {
                lead: 'Security Probing:',
                text: 'Scanning or trying to bypass our firewall, admin routes, or rate limits.',
              },
              {
                lead: 'Ad Fraud:',
                text: 'Generating automated clicks or fake impressions on advertising slots.',
              },
            ],
          },
        ],
      },
      {
        heading: '4. Monitoring and Abuse Reporting',
        blocks: [
          {
            type: 'p',
            text: 'Our edge firewall and rate limiters monitor abnormal traffic automatically to keep the site fast for genuine visitors. Report any abuse or policy violations to legal@tikprofilesviewer.com.',
          },
        ],
      },
    ],
  },

  'security-policy': {
    slug: 'security-policy',
    navKey: 'legal.nav.security',
    title: 'Security Policy',
    metaTitle: 'Security Policy',
    metaDescription:
      'Security Policy for Tik Profiles Viewer covering HTTPS/TLS encryption, edge defense, and reporting.',
    subtitle:
      'Technical protections, encryption standards, and vulnerability disclosure guidelines for TikProfilesViewer.com.',
    summary:
      'Tik Profiles Viewer protects visitor privacy and system uptime with TLS encryption, cloud edge firewalls, zero personal account databases, and prompt security patching.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Transport Encryption (HTTPS/TLS)',
        blocks: [
          {
            type: 'p',
            text: 'All traffic between your browser and TikProfilesViewer.com is encrypted with modern TLS 1.2 / TLS 1.3 protocols and HTTP Strict Transport Security (HSTS) so requests cannot be intercepted over unencrypted connections.',
          },
        ],
      },
      {
        heading: '2. Cloud Edge Defense',
        blocks: [
          {
            type: 'list',
            items: [
              {
                lead: 'DDoS Protection:',
                text: 'Edge filtering absorbs traffic spikes before they reach application servers.',
              },
              {
                lead: 'Strict Security Headers:',
                text: 'Content Security Policy, no-referrer headers, and frame protections guard against XSS and clickjacking.',
              },
              {
                lead: 'API Rate Limiting:',
                text: 'Automated limits protect API endpoints from brute-force abuse.',
              },
            ],
          },
        ],
      },
      {
        heading: '3. Minimal Attack Surface',
        blocks: [
          {
            type: 'p',
            text: 'We do not maintain visitor account tables, password lists, or payment card databases. Site settings stay lightweight and isolated from public pages.',
          },
        ],
      },
      {
        heading: '4. Responsible Vulnerability Reporting',
        blocks: [
          {
            type: 'p',
            text: 'Security researchers who discover a potential issue are encouraged to report it privately so we can fix it quickly:',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              'Email details to legal@tikprofilesviewer.com with [Security Vulnerability Report] in the subject.',
              'Include clear reproduction steps and affected URLs.',
              'Allow reasonable time for our team to investigate and patch before public disclosure.',
              'Do not disrupt service availability or access non-public data during testing.',
            ],
          },
        ],
      },
    ],
  },

  'service-availability-policy': {
    slug: 'service-availability-policy',
    navKey: 'legal.nav.availability',
    title: 'Service Availability Policy',
    metaTitle: 'Service Availability Policy',
    metaDescription:
      'Service Availability and uptime policy for Tik Profiles Viewer on TikProfilesViewer.com.',
    subtitle:
      'Information about service uptime goals, maintenance updates, and external network limits.',
    summary:
      'We aim to keep Tik Profiles Viewer fast and available 24/7. Because our tool depends on public third-party networks, temporary delays or rate limits can sometimes occur outside our control.',
    lastUpdatedIso: LAST_UPDATED_ISO,
    sections: [
      {
        heading: '1. Availability Goal',
        blocks: [
          {
            type: 'p',
            text: 'We run Tik Profiles Viewer on globally distributed cloud hosting and edge caches to deliver round-the-clock uptime. Because this is a free utility, we do not offer a formal Service Level Agreement (SLA) or financial uptime guarantees.',
          },
        ],
      },
      {
        heading: '2. External Network Factors',
        blocks: [
          {
            type: 'p',
            text: 'Availability depends in part on external public social media networks and content delivery endpoints:',
          },
          {
            type: 'list',
            items: [
              {
                lead: 'Upstream Format Changes:',
                text: 'Updates to third-party web pages or media CDNs may briefly interrupt stream lookups until our parser is updated.',
              },
              {
                lead: 'Rate Limits:',
                text: 'During peak global traffic, upstream endpoints may temporarily slow down requests.',
              },
              {
                lead: 'Regional Rules:',
                text: 'Some accounts or clips may be restricted by region on the source network.',
              },
            ],
          },
        ],
      },
      {
        heading: '3. Maintenance and Outages',
        blocks: [
          {
            type: 'p',
            text: 'We deploy updates using rolling releases to avoid downtime whenever possible. We are not liable for delays caused by internet routing failures, cloud outages, or events beyond reasonable control.',
          },
        ],
      },
      {
        heading: '4. Quick Troubleshooting',
        blocks: [
          {
            type: 'list',
            items: [
              'Check that the username is spelled right and the account is set to Public.',
              'Wait a few moments and retry if an upstream feed is temporarily busy.',
              'Report persistent bugs to support@tikprofilesviewer.com.',
            ],
          },
        ],
      },
    ],
  },
};