import type { LegalDocumentMap } from './legal-types';

export const LEGAL_EN: LegalDocumentMap = {
  'terms-of-service': {
    title: 'Terms of Service',
    subtitle:
      'The binding terms, rules, and conditions governing access to and use of Tik Profiles Viewer on TikProfilesViewer.com.',
    summary:
      'By accessing or using Tik Profiles Viewer, you agree to these Terms of Service. Our service allows users to inspect public creator profiles and download public media for personal, non-commercial use in compliance with applicable laws.',
    metaDescription:
      'Terms of Service and conditions for using Tik Profiles Viewer on TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Acceptance of Terms',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Welcome to Tik Profiles Viewer, accessible at ' },
              { type: 'strong', text: 'TikProfilesViewer.com' },
              {
                type: 'text',
                text: ' ("Website", "Service", "we", "us", or "our"). These Terms of Service constitute a legally binding agreement between you ("User", "you", or "your") and the operators of Tik Profiles Viewer.',
              },
            ],
          },
          {
            kind: 'p',
            content:
              'By visiting, accessing, browsing, or utilizing any features of our Website, you explicitly acknowledge that you have read, understood, and agreed to be bound by these Terms of Service, as well as our Privacy Policy, Cookie Policy, Acceptable Use Policy, and Copyright Policy. If you do not agree to all terms and conditions set forth herein, you must immediately cease all access and use of the Service.',
          },
        ],
      },
      {
        heading: '2. Description of the Service',
        blocks: [
          {
            kind: 'p',
            content:
              'Tik Profiles Viewer is a web-based educational and utility platform designed to allow visitors to view publicly accessible information from the TikTok social media network. The features offered on the Website include:',
          },
          {
            kind: 'ul',
            items: [
              'Viewing publicly available creator profile avatars, display names, bios, follower figures, following statistics, and total likes.',
              'Streaming publicly published short-form video content without logging into an account.',
              'Saving original high-definition video files (MP4), individual slideshow photos (JPG), and audio soundtracks (MP3) for personal, offline, and archival use.',
              'Viewing public video engagement counts such as plays, likes, comments, and shares directly in your browser.',
            ],
          },
          {
            kind: 'p',
            content:
              'Our Service only indexes and resolves data that is already publicly visible on the open internet. We do not provide access to private accounts, deleted videos, geo-restricted media, or content behind account authentication walls.',
          },
        ],
      },
      {
        heading: '3. Permitted and Non-Commercial Use',
        blocks: [
          {
            kind: 'p',
            content:
              'You are granted a limited, revocable, non-exclusive, non-transferable license to access and use the Website solely for personal, non-commercial, and lawful purposes. You agree that any videos, audios, images, or metrics retrieved through our Service will not be resold, repackaged, redistributed, broadcast, or commercially exploited in violation of third-party intellectual property rights.',
          },
        ],
      },
      {
        heading: '4. User Covenants and Prohibited Activities',
        blocks: [
          {
            kind: 'p',
            content:
              'When using Tik Profiles Viewer, you expressly warrant and agree that you will not:',
          },
          {
            kind: 'ul',
            items: [
              'Use the Service for any unlawful, fraudulent, defamatory, harassing, or malicious purpose.',
              'Attempt to bypass, disable, circumvent, or compromise the technical infrastructure, rate limits, or security controls of the Website.',
              'Deploy automated scrapers, bots, crawlers, or high-concurrency request engines that disrupt server performance or impose an unreasonable load on our infrastructure.',
              'Download or distribute copyright-protected media for commercial monetization without explicit authorization from the original content owner.',
              'Impersonate any person or entity, or falsely claim affiliation with TikTok, ByteDance, or Tik Profiles Viewer.',
            ],
          },
        ],
      },
      {
        heading: '5. Intellectual Property Rights and Ownership',
        blocks: [
          {
            kind: 'p',
            content:
              'All trademarks, logos, brand names, service marks, software code, site layout, designs, text, and graphics created by Tik Profiles Viewer are the exclusive intellectual property of Tik Profiles Viewer.',
          },
          {
            kind: 'p',
            content:
              'All TikTok trademarks, logos, sound recordings, and creator videos displayed or streamed via the Website remain the property of their respective creators and ByteDance Ltd. We do not claim any proprietary rights over content published by third parties.',
          },
        ],
      },
      {
        heading: '6. Third-Party Links, APIs, and External Infrastructure',
        blocks: [
          {
            kind: 'p',
            content:
              'The Service may retrieve information from third-party networks and APIs. We have no direct control over the content, uptime, availability, privacy policies, or practices of third-party platforms. You acknowledge that we shall not be responsible or liable, directly or indirectly, for any damage or loss caused by your interaction with external third-party services.',
          },
        ],
      },
      {
        heading: '7. Disclaimer of Warranties',
        blocks: [
          {
            kind: 'p',
            content:
              'THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE. TO THE FULLEST EXTENT PERMISSIBLE UNDER APPLICABLE LAW, WE DISCLAIM ALL WARRANTIES, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT. WE DO NOT GUARANTEE THAT THE SERVICE WILL BE UNINTERRUPTED, TIMELY, ERROR-FREE, OR VIRUS-FREE.',
          },
        ],
      },
      {
        heading: '8. Limitation of Liability',
        blocks: [
          {
            kind: 'p',
            content:
              'IN NO EVENT SHALL TIK PROFILES VIEWER, ITS OPERATORS, DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE TO YOU OR ANY THIRD PARTY FOR ANY INDIRECT, CONSEQUENTIAL, EXEMPLARY, INCIDENTAL, SPECIAL, OR PUNITIVE DAMAGES, INCLUDING LOST PROFITS, LOST REVENUE, DATA LOSS, OR SYSTEM DAMAGE ARISING FROM YOUR USE OF THE SERVICE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.',
          },
        ],
      },
      {
        heading: '9. Modifications to the Service and Terms',
        blocks: [
          {
            kind: 'p',
            content:
              'We reserve the right to modify, alter, suspend, or discontinue any aspect of the Service at our sole discretion without prior notice. We may update these Terms of Service periodically to reflect changes in our legal obligations, service enhancements, or regulatory requirements. Continued use of the Website after any revision constitutes your full acceptance of the updated terms.',
          },
        ],
      },
      {
        heading: '10. Governing Law and Severability',
        blocks: [
          {
            kind: 'p',
            content:
              'These Terms of Service shall be governed by and construed in accordance with applicable general commercial laws, without regard to conflict of law principles. If any provision of these Terms is determined by a court of competent jurisdiction to be invalid or unenforceable, that provision shall be severed, and the remaining provisions shall continue in full force and effect.',
          },
        ],
      },
    ],
  },

  'privacy-policy': {
    title: 'Privacy Policy',
    subtitle:
      'How Tik Profiles Viewer protects your privacy, handles server logs, and explains advertising cookies in clear Plain English.',
    summary:
      'Tik Profiles Viewer does not ask you to sign up, log in, or share personal details. We only process temporary technical logs needed to run the site safely, and you control your cookie and ad choices.',
    metaDescription: 'Read the Privacy Policy of Tik Profiles Viewer on TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Overview',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Welcome to ' },
              { type: 'strong', text: 'Tik Profiles Viewer' },
              { type: 'text', text: ' at ' },
              { type: 'strong', text: 'TikProfilesViewer.com' },
              {
                type: 'text',
                text: '. We built this website so anyone can view public TikTok profiles and download public media without creating an account.',
              },
            ],
          },
          {
            kind: 'p',
            content:
              'This policy explains what information is processed when you visit our site, how cookies work, and how you can control your privacy choices.',
          },
        ],
      },
      {
        heading: '2. Information We Do Not Collect',
        blocks: [
          {
            kind: 'p',
            content:
              'We do not ask for or store personal account details. In particular, we do not collect:',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'strong', text: 'Personal Identity Details: ' },
                {
                  type: 'text',
                  text: 'We do not ask for your name, home address, or phone number to use the viewer.',
                },
              ],
              [
                { type: 'strong', text: 'TikTok Logins: ' },
                {
                  type: 'text',
                  text: 'We never ask for your TikTok username, password, or private account tokens.',
                },
              ],
              [
                { type: 'strong', text: 'Personal Search History: ' },
                {
                  type: 'text',
                  text: 'We do not build personal profiles of the creators you search for or the files you download.',
                },
              ],
            ],
          },
        ],
      },
      {
        heading: '3. Temporary Server Logs and Contact Emails',
        blocks: [
          {
            kind: 'p',
            content:
              'Like most websites, our edge infrastructure automatically creates short-term technical logs to keep the site fast and safe from abuse or heavy bot traffic. These logs may include:',
          },
          {
            kind: 'ul',
            items: [
              'Your IP address (used for security rate limits and removed on a rolling schedule).',
              'Your browser type, device type, and screen size.',
              'The page you requested, date, time, and HTTP status code.',
            ],
          },
          {
            kind: 'p',
            content:
              'If you email us directly for support or a removal request, we only use your email address and message to reply to you and handle your request.',
          },
        ],
      },
      {
        heading: '4. Cookies and Browser Storage',
        blocks: [
          {
            kind: 'p',
            content:
              'We use browser LocalStorage on your device to remember your simple site settings, such as your selected language or theme preferences. This data stays entirely in your browser.',
          },
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'You can read the full breakdown in our ' },
              { type: 'link', text: 'Cookie Policy', href: '/cookie-policy' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '5. Google AdSense and Advertising Cookies',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'To keep our tools free for everyone, we may show ads through ' },
              { type: 'strong', text: 'Google AdSense' },
              { type: 'text', text: ' and approved third-party ad partners.' },
            ],
          },
          {
            kind: 'ul',
            items: [
              'Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.',
              'Google uses advertising cookies to show either personalized ads or non-personalized ads depending on your consent choice and region.',
              [
                {
                  type: 'text',
                  text: 'You can opt out of personalized advertising at any time by visiting ',
                },
                {
                  type: 'external',
                  text: 'Google Ads Settings',
                  href: 'https://adssettings.google.com',
                },
                { type: 'text', text: '.' },
              ],
              [
                {
                  type: 'text',
                  text: 'You can also opt out of third-party vendor cookies for personalized ads by visiting ',
                },
                {
                  type: 'external',
                  text: 'www.aboutads.info',
                  href: 'https://www.aboutads.info/choices/',
                },
                { type: 'text', text: '.' },
              ],
            ],
          },
        ],
      },
      {
        heading: '6. Third-Party Media Networks',
        blocks: [
          {
            kind: 'p',
            content:
              'When you watch a video or save a file, your browser loads public media directly from third-party content delivery networks without routing video bytes through our servers. Those external delivery networks operate under their respective privacy policies.',
          },
        ],
      },
      {
        heading: '7. Data Retention and Your Privacy Rights',
        blocks: [
          {
            kind: 'p',
            content:
              'We keep temporary security logs only as long as needed to protect the service. Depending on where you live (including the EEA, UK, or California), you have the right to:',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'strong', text: 'Access and Correction: ' },
                {
                  type: 'text',
                  text: 'Ask what personal data we hold from any email you sent us, and ask us to fix it.',
                },
              ],
              [
                { type: 'strong', text: 'Deletion: ' },
                {
                  type: 'text',
                  text: 'Ask us to delete emails you sent us, or clear cookies and LocalStorage directly in your browser.',
                },
              ],
              [
                { type: 'strong', text: 'Withdraw Consent: ' },
                {
                  type: 'text',
                  text: 'Turn off non-essential or personalized ad cookies at any time through your browser or Google Ads Settings.',
                },
              ],
              [
                { type: 'strong', text: 'No Sale of Data: ' },
                {
                  type: 'text',
                  text: 'We do not sell your personal information to data brokers.',
                },
              ],
            ],
          },
        ],
      },
      {
        heading: '8. Children Under 13',
        blocks: [
          {
            kind: 'p',
            content:
              'This website is meant for general audiences and is not designed for children under 13. We do not knowingly collect personal information from children under 13. If you think a child sent us personal details by email, contact us so we can remove them right away.',
          },
        ],
      },
      {
        heading: '9. Operator Details and Policy Updates',
        blocks: [
          {
            kind: 'p',
            content:
              'We may update this Privacy Policy when our tools or legal rules change. The latest published version will always be posted here on TikProfilesViewer.com.',
          },
          {
            kind: 'box',
            items: [
              { label: 'Site Operator', value: 'Tik Profiles Viewer Operations Team' },
              {
                label: 'Official Contact Email',
                value: { type: 'email', email: 'legal@tikprofilesviewer.com' },
              },
              {
                label: 'Jurisdiction',
                value: 'International E-Commerce & Internet Public Access Standards',
              },
              { label: 'Effective Date', value: 'November 2026' },
            ],
          },
        ],
      },
    ],
  },

  'cookie-policy': {
    title: 'Cookie Policy',
    subtitle:
      'Clear information about how cookies and browser storage work on TikProfilesViewer.com and how you can control them.',
    summary:
      'Tik Profiles Viewer uses basic browser storage to remember your preferences and keep the site safe. If ads are shown, advertising partners such as Google AdSense may also place cookies based on your browser and consent settings.',
    metaDescription: 'Cookie Policy for Tik Profiles Viewer on TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. What Are Cookies and Local Storage?',
        blocks: [
          {
            kind: 'p',
            content:
              'Cookies are small text files that a website saves on your phone, tablet, or computer when you visit a page. They help the site remember settings and stay secure.',
          },
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'Modern browsers also provide ' },
              { type: 'strong', text: 'LocalStorage' },
              { type: 'text', text: ' and ' },
              { type: 'strong', text: 'SessionStorage' },
              {
                type: 'text',
                text: '. These tools save your settings directly inside your browser so your choices stay ready without creating a user account.',
              },
            ],
          },
        ],
      },
      {
        heading: '2. Cookie Categories Used on This Site',
        blocks: [
          {
            kind: 'p',
            content:
              'Below is a simple table showing each category, what it does, and how long data stays stored:',
          },
          {
            kind: 'table',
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
                'Helps measure page speed and fix technical errors using aggregated site traffic data.',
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
            kind: 'p',
            content:
              'If ads are active on this site, Google and third-party vendors may use cookies to display ads based on your visits to this website and other websites.',
          },
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'You can opt out of personalized advertising in ' },
              {
                type: 'external',
                text: 'Google Ads Settings',
                href: 'https://adssettings.google.com',
              },
              { type: 'text', text: ' or manage third-party ad cookies at ' },
              {
                type: 'external',
                text: 'www.aboutads.info',
                href: 'https://www.aboutads.info/choices/',
              },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '4. How to Control Cookies in Your Browser',
        blocks: [
          {
            kind: 'p',
            content: 'You can block or delete cookies at any time using your browser settings:',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'strong', text: 'Google Chrome: ' },
                { type: 'text', text: 'Settings > Privacy and security > Third-party cookies' },
              ],
              [
                { type: 'strong', text: 'Apple Safari: ' },
                { type: 'text', text: 'Settings or Preferences > Privacy > Manage Website Data' },
              ],
              [
                { type: 'strong', text: 'Mozilla Firefox: ' },
                { type: 'text', text: 'Settings > Privacy & Security > Cookies and Site Data' },
              ],
              [
                { type: 'strong', text: 'Microsoft Edge: ' },
                { type: 'text', text: 'Settings > Cookies and site permissions' },
              ],
            ],
          },
          {
            kind: 'p',
            content: [
              {
                type: 'text',
                text: 'Turning off strictly necessary storage may prevent some site preferences from saving. For more details, read our ',
              },
              { type: 'link', text: 'Privacy Policy', href: '/privacy-policy' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '5. Updates to This Policy',
        blocks: [
          {
            kind: 'p',
            content: [
              {
                type: 'text',
                text: 'We may update this Cookie Policy when browser rules or site tools change. For any inquiries or notices regarding cookies on TikProfilesViewer.com, contact our operations team at ',
              },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  disclaimer: {
    title: 'General Disclaimer',
    subtitle:
      'Important legal clarification regarding information accuracy, metrics estimates, and third-party platform limitations.',
    summary:
      'All profile data, follower counts, and video metrics displayed on Tik Profiles Viewer are retrieved from public endpoints for informational purposes only. We cannot guarantee real-time accuracy, completeness, or uninterrupted availability.',
    metaDescription:
      'General and technical disclaimer for Tik Profiles Viewer on TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Informational Purpose Only',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'The information and utility services provided by ' },
              { type: 'strong', text: 'Tik Profiles Viewer' },
              { type: 'text', text: ' (accessible at ' },
              { type: 'strong', text: 'TikProfilesViewer.com' },
              {
                type: 'text',
                text: ') are intended exclusively for general informational, educational, and personal archival purposes.',
              },
            ],
          },
          {
            kind: 'p',
            content:
              'Nothing contained on this Website constitutes professional social media marketing consulting, investment advice, brand endorsement, or binding contractual guarantees of creator reach, earnings, or performance.',
          },
        ],
      },
      {
        heading: '2. Accuracy and Timeliness of Public Data',
        blocks: [
          {
            kind: 'p',
            content:
              'The metrics displayed on our Website including follower tallies, following numbers, aggregate like counts, video titles, view counts, and engagement percentages are retrieved from publicly accessible third-party network endpoints.',
          },
          {
            kind: 'p',
            content:
              'Because social media metrics fluctuate continuously and can be affected by API caching cycles, algorithm adjustments, or third-party rate limits:',
          },
          {
            kind: 'ul',
            items: [
              'Statistics may occasionally be delayed, estimated, rounded, or temporarily inaccurate compared to real-time mobile app telemetry.',
              'Accounts that have recently switched privacy settings, changed usernames, or been suspended by the platform may return cached or blank results.',
              'Calculated engagement rates and creator earnings figures represent mathematical estimates based on industry benchmarks, not audited financial records.',
            ],
          },
        ],
      },
      {
        heading: '3. Non-Affiliation and Independence',
        blocks: [
          {
            kind: 'p',
            content:
              'Tik Profiles Viewer is an independent online web utility. We are not affiliated, associated, authorized, endorsed by, or in any way officially connected with TikTok, ByteDance Ltd., Musical.ly, or any of their subsidiaries or corporate affiliates.',
          },
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'The official TikTok website is accessible at ' },
              { type: 'code', text: 'www.tiktok.com' },
              {
                type: 'text',
                text: '. The name "TikTok" as well as related names, marks, emblems, and logos are registered trademarks of their respective owners.',
              },
            ],
          },
        ],
      },
      {
        heading: '4. Third-Party Content and Copyright Responsibility',
        blocks: [
          {
            kind: 'p',
            content:
              'Tik Profiles Viewer does not own, produce, monitor, or claim copyright over third-party videos, photographs, audio tracks, or captions displayed via our service.',
          },
          {
            kind: 'p',
            content:
              'All intellectual property rights in published media remain with the respective creators and content owners. Users of our service are solely responsible for ensuring that their downloading, viewing, and personal use of any media complies with applicable local and international copyright regulations.',
          },
        ],
      },
      {
        heading: '5. "Use at Your Own Risk" Clause',
        blocks: [
          {
            kind: 'p',
            content:
              'YOU EXPRESSLY UNDERSTAND AND AGREE THAT YOUR USE OF TIK PROFILES VIEWER IS AT YOUR SOLE RISK. THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS. WE EXPRESSLY DISCLAIM ALL WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.',
          },
          {
            kind: 'p',
            content:
              'WE MAKE NO WARRANTY THAT THE SERVICE WILL MEET YOUR REQUIREMENTS, BE UNINTERRUPTED, SECURE, ACCURATE, OR ERROR-FREE, OR THAT ANY DEFECTS WILL BE PROMPTLY CORRECTED.',
          },
        ],
      },
    ],
  },

  'legal-notice': {
    title: 'Legal Notice',
    subtitle:
      'Statutory provider identification, editorial responsibility, and official contact information for TikProfilesViewer.com.',
    summary:
      'Official legal notice and corporate identification for Tik Profiles Viewer, outlining service ownership, technical hosting, designated legal representatives, and contact avenues.',
    metaDescription:
      'Legal Notice and operator disclosures for Tik Profiles Viewer on TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Service Provider Identification',
        blocks: [
          {
            kind: 'p',
            content:
              'Information provided pursuant to international electronic commerce and digital services disclosure standards:',
          },
          {
            kind: 'box',
            items: [
              { label: 'Web Service Name', value: 'Tik Profiles Viewer' },
              {
                label: 'Official Domain',
                value: {
                  type: 'external',
                  text: 'https://tikprofilesviewer.com',
                  href: 'https://tikprofilesviewer.com',
                },
              },
              {
                label: 'Nature of Service',
                value:
                  'Free online utility and anonymous viewer for publicly available social media profile information and content.',
              },
              {
                label: 'Primary Support Email',
                value: { type: 'email', email: 'support@tikprofilesviewer.com' },
              },
              {
                label: 'Legal & DMCA Inquiries',
                value: { type: 'email', email: 'legal@tikprofilesviewer.com' },
              },
            ],
          },
        ],
      },
      {
        heading: '2. Technical Hosting and Infrastructure',
        blocks: [
          {
            kind: 'p',
            content:
              'Tik Profiles Viewer is deployed across globally distributed cloud hosting infrastructure and edge content delivery networks (CDNs). Cloud hosting providers maintain physical server hardware in secure, ISO/IEC 27001-certified data center facilities across North America and Europe.',
          },
        ],
      },
      {
        heading: '3. Editorial and Content Responsibility',
        blocks: [
          {
            kind: 'p',
            content:
              'As an automated technical search index and viewer interface, Tik Profiles Viewer does not create, originate, edit, or curate third-party video uploads or creator profile biographies. All published media displayed on the service is retrieved on-demand from publicly accessible content distribution networks in direct response to user queries.',
          },
          {
            kind: 'p',
            content:
              'The original creators who choose to publish their content publicly on third-party networks retain full editorial, civil, and criminal responsibility for their publications under applicable national laws.',
          },
        ],
      },
      {
        heading: '4. Dispute Resolution and Contact Procedures',
        blocks: [
          {
            kind: 'p',
            content:
              'We are committed to resolving any legal concerns, copyright notices, or questions in a prompt and cooperative manner. If you believe any aspect of our service infringes your rights or violates applicable standards, please reach out directly:',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'strong', text: 'General Inquiries: ' },
                { type: 'code', text: 'support@tikprofilesviewer.com' },
              ],
              [
                { type: 'strong', text: 'Copyright & DMCA Takedown: ' },
                { type: 'code', text: 'legal@tikprofilesviewer.com' },
              ],
              [
                { type: 'strong', text: 'Content Removal Requests: ' },
                { type: 'text', text: 'Submit via our ' },
                {
                  type: 'link',
                  text: 'Content Removal Policy',
                  href: '/content-removal-policy',
                },
                { type: 'text', text: ' channel.' },
              ],
            ],
          },
          {
            kind: 'p',
            content:
              'Our administrative compliance team aims to review and respond to formal legal correspondence within 24 to 48 business hours.',
          },
        ],
      },
    ],
  },

  'copyright-policy': {
    title: 'Copyright & DMCA Policy',
    subtitle:
      'Our intellectual property principles, respect for creator ownership, and formal procedures for submitting copyright infringement notices.',
    summary:
      'Tik Profiles Viewer respects creator intellectual property rights. We do not host media on our own storage servers. If you are a copyright owner and wish to request removal of content from our search index, follow our formal DMCA procedure below.',
    metaDescription:
      'Copyright and Digital Millennium Copyright Act (DMCA) policy for Tik Profiles Viewer on TikProfilesViewer.com. Learn our intellectual property policies and how to submit copyright notices.',
    sections: [
      {
        heading: '1. Statement of Principle',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'strong', text: 'Tik Profiles Viewer' },
              {
                type: 'text',
                text: ' ("we", "us", "our") strongly respects the intellectual property rights of content creators, authors, musicians, and rights holders worldwide. It is our strict policy to respond promptly to clear, valid notices of alleged copyright infringement in compliance with the Digital Millennium Copyright Act (DMCA, 17 U.S.C. 512), the European Union Copyright Directive, and international intellectual property treaties.',
              },
            ],
          },
        ],
      },
      {
        heading: '2. Technical Nature of Our Service (No File Hosting)',
        blocks: [
          {
            kind: 'p',
            content: 'To understand our copyright framework, please note our technical architecture:',
          },
          {
            kind: 'ul',
            items: [
              'Tik Profiles Viewer operates as an automated index, client-side player, and browser utility.',
              [
                { type: 'text', text: 'We do ' },
                { type: 'strong', text: 'not' },
                {
                  type: 'text',
                  text: ' maintain permanent file storage, media servers, or video databases hosting creator media on our servers.',
                },
              ],
              'All videos, audio tracks, and images previewed or downloaded originate directly from third-party public content delivery networks (CDNs) where the content was published by the original TikTok user.',
              'When a video is deleted or set to private on TikTok by its original author, it naturally becomes inaccessible through our tool once CDN caches expire.',
            ],
          },
        ],
      },
      {
        heading: '3. Requirements for Submitting a Formal DMCA Takedown Notice',
        blocks: [
          {
            kind: 'p',
            content: [
              {
                type: 'text',
                text: 'If you are the copyright owner, or an authorized agent designated to act on behalf of the owner of an exclusive right, and you believe that content accessible through TikProfilesViewer.com infringes upon your copyright, you may submit a formal written notice to our Designated Copyright Agent at ',
              },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
          {
            kind: 'p',
            content:
              'To be effective under 17 U.S.C. 512(c)(3), your notice must include ALL of the following:',
          },
          {
            kind: 'ol',
            items: [
              [
                { type: 'strong', text: 'Physical or Electronic Signature: ' },
                {
                  type: 'text',
                  text: 'A physical or electronic signature of a person authorized to act on behalf of the owner of an exclusive copyright right that is allegedly infringed.',
                },
              ],
              [
                { type: 'strong', text: 'Identification of the Copyrighted Work: ' },
                {
                  type: 'text',
                  text: 'A clear description of the copyrighted work claimed to have been infringed (or if multiple works are covered by a single notification, a representative list of such works).',
                },
              ],
              [
                { type: 'strong', text: 'Identification of the Infringing Material: ' },
                {
                  type: 'text',
                  text: 'Specific URLs or precise identifiers on TikProfilesViewer.com or TikTok that allow our technical team to locate and verify the material in question.',
                },
              ],
              [
                { type: 'strong', text: 'Contact Information: ' },
                {
                  type: 'text',
                  text: 'Information reasonably sufficient to permit us to contact you, such as your full legal name, physical address, telephone number, and official email address.',
                },
              ],
              [
                { type: 'strong', text: 'Good Faith Statement: ' },
                {
                  type: 'text',
                  text: 'A statement that you have a good faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law (such as fair use).',
                },
              ],
              [
                { type: 'strong', text: 'Accuracy and Perjury Statement: ' },
                {
                  type: 'text',
                  text: 'A statement made under penalty of perjury that the information in the notification is accurate, and that you are authorized to act on behalf of the owner of an exclusive right that is allegedly infringed.',
                },
              ],
            ],
          },
        ],
      },
      {
        heading: '4. Processing and Response Timelines',
        blocks: [
          {
            kind: 'p',
            content: 'Upon receipt of a substantially compliant DMCA notice, our legal team will:',
          },
          {
            kind: 'ul',
            items: [
              'Review the request within 24 to 48 business hours.',
              'Block or remove the identified URLs from our search indexing and caching layers.',
              'Provide written confirmation of the action taken to the notifying rights holder.',
            ],
          },
        ],
      },
      {
        heading: '5. Designated Copyright Agent Contact',
        blocks: [
          {
            kind: 'box',
            items: [
              { label: 'Designated Agent', value: 'Copyright & IP Compliance Officer' },
              { label: 'Service', value: 'Tik Profiles Viewer' },
              {
                label: 'Email Address',
                value: { type: 'email', email: 'legal@tikprofilesviewer.com' },
              },
              {
                label: 'Subject Line Requirement',
                value: {
                  type: 'code',
                  text: '[DMCA Notice] - Copyright Claim - <Title/URL>',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  'tiktok-independence-disclaimer': {
    title: 'TikTok Independence Disclaimer',
    subtitle:
      'Clear and unambiguous disclosure regarding our autonomous operational status and lack of corporate affiliation with ByteDance or TikTok.',
    summary:
      'Tik Profiles Viewer is an entirely independent web platform. We are not owned, operated, authorized, endorsed, sponsored, or affiliated with TikTok Inc., ByteDance Ltd., or any of their global subsidiaries.',
    metaDescription:
      'Official statement of non-affiliation and independence regarding TikTok Inc., ByteDance Ltd., and third-party trademarks on TikProfilesViewer.com.',
    sections: [
      {
        heading: '1. Formal Statement of Independence',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'strong', text: 'Tik Profiles Viewer' },
              { type: 'text', text: ' (accessible at ' },
              { type: 'strong', text: 'TikProfilesViewer.com' },
              {
                type: 'text',
                text: ') is an autonomous web service engineered and maintained by an independent group of web developers and enthusiasts.',
              },
            ],
          },
          {
            kind: 'p',
            content: [
              {
                type: 'text',
                text: 'We explicitly affirm that our Website, software, brand identity, and operations are ',
              },
              {
                type: 'strong',
                text: 'not affiliated with, associated with, authorized by, endorsed by, or in any way officially connected with TikTok Inc., ByteDance Ltd., Musical.ly, or any of their subsidiary corporate entities',
              },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
      {
        heading: '2. Trademark and Brand Ownership',
        blocks: [
          {
            kind: 'p',
            content:
              'The word mark "TikTok", the stylized music note logo, and all related brand assets, trade dress, product names, and company emblems are registered trademarks owned exclusively by ByteDance Ltd. and its affiliates.',
          },
          {
            kind: 'p',
            content: [
              {
                type: 'text',
                text: 'Any use of the word "TikTok" on TikProfilesViewer.com is made strictly for ',
              },
              { type: 'strong', text: 'descriptive, nominative, and identification purposes' },
              {
                type: 'text',
                text: ' to truthfully indicate the third-party platform whose publicly accessible profile information our utility is engineered to display. Such nominative usage constitutes protected fair use and does not suggest any corporate partnership, sponsorship, or licensing arrangement.',
              },
            ],
          },
        ],
      },
      {
        heading: '3. Official Channels and Inquiries',
        blocks: [
          {
            kind: 'p',
            content:
              'For official TikTok customer support, safety inquiries, creator program enrollment, advertising accounts, or to download the official mobile apps, please consult the official TikTok platforms:',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'strong', text: 'Official Website: ' },
                { type: 'code', text: 'https://www.tiktok.com' },
              ],
              [
                { type: 'strong', text: 'Official Newsroom: ' },
                { type: 'code', text: 'https://newsroom.tiktok.com' },
              ],
              [
                { type: 'strong', text: 'Help & Support Portal: ' },
                { type: 'code', text: 'https://support.tiktok.com' },
              ],
            ],
          },
        ],
      },
      {
        heading: '4. Consumer Clarity',
        blocks: [
          {
            kind: 'p',
            content: [
              {
                type: 'text',
                text: 'By using Tik Profiles Viewer, you confirm your understanding that you are using an independent third-party web tool. If you have questions regarding our operational independence or this disclosure, please contact our legal team at ',
              },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'public-content-policy': {
    title: 'Public Content Policy',
    subtitle:
      'How Tik Profiles Viewer identifies, accesses, and displays only publicly available social media data.',
    summary:
      'Tik Profiles Viewer strictly interacts with content that creators have chosen to make publicly accessible to the open internet. We do not bypass private accounts, age-gates, or digital security barriers.',
    metaDescription:
      'Our public content policy explaining how Tik Profiles Viewer accesses and displays only publicly available social media data without circumventing privacy controls.',
    sections: [
      {
        heading: '1. Principle of Public Domain Availability',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'The architecture of ' },
              { type: 'strong', text: 'Tik Profiles Viewer' },
              {
                type: 'text',
                text: ' is grounded in the foundational internet principle of open accessibility. When social media creators configure their user accounts as "Public" and publish videos, captions, and profile photos to the web, that content is indexed and made accessible to web browsers globally without requiring account creation.',
              },
            ],
          },
          {
            kind: 'p',
            content:
              'Our service functions as an open web browser proxy and viewer interface that reads this publicly reachable information on-demand when a user initiates a search.',
          },
        ],
      },
      {
        heading: '2. Strict Limitations on Content Access',
        blocks: [
          {
            kind: 'p',
            content:
              'We enforce strict technical boundaries regarding what our tools can and cannot access:',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'strong', text: 'Private Accounts: ' },
                {
                  type: 'text',
                  text: 'If a creator has designated their TikTok account as "Private", our system cannot, does not, and will never attempt to access, decrypt, or display their media or statistics.',
                },
              ],
              [
                { type: 'strong', text: 'Deleted Content: ' },
                {
                  type: 'text',
                  text: 'Once a creator deletes a video or removes an account, our tools can no longer resolve the stream once third-party edge caches refresh.',
                },
              ],
              [
                { type: 'strong', text: 'Friends-Only and Restricted Media: ' },
                {
                  type: 'text',
                  text: 'We cannot access posts shared exclusively with approved mutual followers or direct messages.',
                },
              ],
              [
                { type: 'strong', text: 'No Circumvention: ' },
                {
                  type: 'text',
                  text: 'We never bypass, crack, or interfere with digital rights management (DRM), authentication tokens, or access controls.',
                },
              ],
            ],
          },
        ],
      },
      {
        heading: '3. Respect for Creator Privacy Choices',
        blocks: [
          {
            kind: 'p',
            content:
              'We firmly believe that creators retain ultimate control over their digital footprint. If you are a content creator and wish to prevent your public content from appearing in our web index, you have two simple options:',
          },
          {
            kind: 'ol',
            items: [
              'Switch your TikTok account settings to "Private" within the official TikTok application. This immediately blocks our service from retrieving your media.',
              [
                {
                  type: 'text',
                  text: 'Submit an exclusion request to our compliance team under our ',
                },
                {
                  type: 'link',
                  text: 'Content Removal Policy',
                  href: '/content-removal-policy',
                },
                { type: 'text', text: ' to have your profile handle added to our internal blocklist.' },
              ],
            ],
          },
        ],
      },
      {
        heading: '4. Policy Contact',
        blocks: [
          {
            kind: 'p',
            content: [
              {
                type: 'text',
                text: 'For questions regarding our public data handling or our technical indexing methodology, please reach out to ',
              },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'content-removal-policy': {
    title: 'Content Review & Removal Policy',
    subtitle:
      'Clear, fair, and accessible procedures for content creators, rights owners, and individuals requesting content review or exclusion.',
    summary:
      'We provide an open, transparent pathway for creators and individuals to request that their profiles, videos, or personal information be excluded from Tik Profiles Viewer search results and proxy indexes.',
    metaDescription:
      'Content removal policy and submission guidelines for Tik Profiles Viewer on TikProfilesViewer.com. Learn how creators and rights holders can request profile exclusion or content removal.',
    sections: [
      {
        heading: '1. Our Commitment to Fair Digital Removal',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'At ' },
              { type: 'strong', text: 'Tik Profiles Viewer' },
              {
                type: 'text',
                text: ', we believe every creator and individual should have a clear, uncomplicated mechanism to control how their public information is reflected on third-party viewer portals.',
              },
            ],
          },
          {
            kind: 'p',
            content:
              'While our platform only indexes media that is already publicly available on the internet, we honor legitimate requests to exclude profiles or remove specific video identifiers from our search index.',
          },
        ],
      },
      {
        heading: '2. Valid Grounds for Removal Requests',
        blocks: [
          {
            kind: 'p',
            content:
              'We review and process removal requests based on the following legitimate grounds:',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'strong', text: 'Creator Profile Exclusion: ' },
                {
                  type: 'text',
                  text: 'If you are the owner of a public TikTok account and do not wish your profile to be searchable on our website.',
                },
              ],
              [
                { type: 'strong', text: 'Copyright & Intellectual Property Infringement: ' },
                { type: 'text', text: 'Requests submitted by copyright owners pursuant to our ' },
                {
                  type: 'link',
                  text: 'Copyright & DMCA Policy',
                  href: '/copyright-policy',
                },
                { type: 'text', text: '.' },
              ],
              [
                { type: 'strong', text: 'Privacy & Safety Concerns: ' },
                {
                  type: 'text',
                  text: 'Content involving minors, non-consensual media, inadvertent exposure of private addresses, phone numbers, or confidential personal data.',
                },
              ],
              [
                { type: 'strong', text: 'Court Orders & Regulatory Injunctions: ' },
                {
                  type: 'text',
                  text: 'Formal orders issued by courts of competent jurisdiction or recognized regulatory authorities.',
                },
              ],
            ],
          },
        ],
      },
      {
        heading: '3. How to Submit a Removal Request',
        blocks: [
          {
            kind: 'p',
            content: [
              {
                type: 'text',
                text: 'To expedite processing, please send your removal request to our compliance department at ',
              },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: ' with the following details:' },
            ],
          },
          {
            kind: 'ol',
            items: [
              [
                { type: 'strong', text: 'Your TikTok Username / Handle: ' },
                { type: 'text', text: '(e.g., ' },
                { type: 'code', text: '@yourcreatorname' },
                { type: 'text', text: ') or specific video URL(s).' },
              ],
              [
                { type: 'strong', text: 'Verification of Ownership: ' },
                {
                  type: 'text',
                  text: 'Proof that you own or manage the account (such as sending the email from an address listed in the public bio, or confirming via a temporary unique phrase added to the profile bio).',
                },
              ],
              [
                { type: 'strong', text: 'Reason for Request: ' },
                {
                  type: 'text',
                  text: 'A brief explanation of the nature of the request (e.g., personal privacy, profile exclusion, copyright infringement).',
                },
              ],
              [
                { type: 'strong', text: 'Your Contact Information: ' },
                { type: 'text', text: 'Full name and contact email address for confirmation.' },
              ],
            ],
          },
        ],
      },
      {
        heading: '4. Processing Timelines and Resolution',
        blocks: [
          {
            kind: 'p',
            content: [
              {
                type: 'text',
                text: 'Our team reviews removal requests on a daily basis. Most verified requests are processed within ',
              },
              { type: 'strong', text: '24 to 48 business hours' },
              { type: 'text', text: '.' },
            ],
          },
          {
            kind: 'p',
            content:
              'Once approved, your username or video ID is added to our system exclusion blocklist. Future searches for that username on TikProfilesViewer.com will return an unavailable status, preventing the display of avatars, bio details, and video media streams.',
          },
        ],
      },
      {
        heading: '5. Important Technical Clarification',
        blocks: [
          {
            kind: 'p',
            content: [
              {
                type: 'text',
                text: 'Excluding your profile from Tik Profiles Viewer removes access via our website, but does ',
              },
              { type: 'strong', text: 'not' },
              {
                type: 'text',
                text: ' delete your videos or account from the underlying TikTok platform or other third-party websites. To permanently remove your content from the internet, you must delete the video or adjust your privacy settings directly on TikTok.',
              },
            ],
          },
        ],
      },
    ],
  },

  'acceptable-use-policy': {
    title: 'Acceptable Use Policy',
    subtitle:
      'The rules of conduct, ethical standards, and prohibited technical practices required of all visitors on TikProfilesViewer.com.',
    summary:
      'Tik Profiles Viewer is engineered for peaceful, respectful, and lawful exploration of public social media content. We strictly prohibit harassment, stalking, automated scraping, denial-of-service abuse, and malicious activities.',
    metaDescription:
      'Acceptable Use Policy for Tik Profiles Viewer on TikProfilesViewer.com. Outlines prohibited conduct, network etiquette, anti-abuse rules, and scraping restrictions.',
    sections: [
      {
        heading: '1. Purpose and Scope',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'This Acceptable Use Policy ("AUP") governs all interactions with ' },
              { type: 'strong', text: 'Tik Profiles Viewer' },
              { type: 'text', text: ' (accessible at ' },
              { type: 'strong', text: 'TikProfilesViewer.com' },
              {
                type: 'text',
                text: '). It applies to all users, automated systems, and network connections interacting with our web application, APIs, or infrastructure.',
              },
            ],
          },
          {
            kind: 'p',
            content:
              'Our mission is to maintain a safe, reliable, and respectful environment for creators and visitors alike. Violations of this policy may result in immediate IP banning, firewall rate-limiting, and referral to law enforcement where criminal misconduct occurs.',
          },
        ],
      },
      {
        heading: '2. Prohibited Personal Conduct',
        blocks: [
          {
            kind: 'p',
            content:
              'When utilizing our Service, you agree that you will NOT engage in any of the following activities:',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'strong', text: 'Harassment & Cyberbullying: ' },
                {
                  type: 'text',
                  text: 'Using our viewer to stalk, intimidate, bully, threaten, dox, or harass any individual creator or private person.',
                },
              ],
              [
                { type: 'strong', text: 'Impersonation & Deception: ' },
                {
                  type: 'text',
                  text: 'Impersonating another person, brand, or entity, or falsely representing that you are authorized to act on behalf of a public figure or company.',
                },
              ],
              [
                { type: 'strong', text: 'Dissemination of Hate Speech: ' },
                {
                  type: 'text',
                  text: 'Downloading, repackaging, or redistributing content to promote violence, discrimination, or hate speech against protected classes.',
                },
              ],
              [
                { type: 'strong', text: 'Child Exploitation: ' },
                {
                  type: 'text',
                  text: 'Accessing, searching for, or attempting to distribute any material depicting the sexual exploitation or abuse of minors. We maintain zero tolerance and immediately report such incidents to NCMEC and international law enforcement.',
                },
              ],
            ],
          },
        ],
      },
      {
        heading: '3. Prohibited Technical and Infrastructure Activities',
        blocks: [
          {
            kind: 'p',
            content:
              'To safeguard the stability, speed, and availability of our web service for everyone, you agree that you will NOT:',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'strong', text: 'Aggressive Scraping: ' },
                {
                  type: 'text',
                  text: 'Deploy headless browsers, automated bots, scrapers, spider scripts, or high-frequency automated tools to harvest media, usernames, or metrics without our explicit written permission.',
                },
              ],
              [
                { type: 'strong', text: 'Denial-of-Service (DoS/DDoS): ' },
                {
                  type: 'text',
                  text: 'Flood our servers with excessive network requests, execute stress testing, or take any action that overburdens or disables our cloud infrastructure.',
                },
              ],
              [
                { type: 'strong', text: 'Vulnerability Exploitation: ' },
                {
                  type: 'text',
                  text: 'Probe, scan, or test the vulnerability of our application, servers, proxies, or networks, or breach security or authentication controls.',
                },
              ],
              [
                { type: 'strong', text: 'Reverse Engineering: ' },
                {
                  type: 'text',
                  text: 'Decompile, reverse engineer, or attempt to extract the source code of our backend routing mechanisms.',
                },
              ],
              [
                { type: 'strong', text: 'Ad-Fraud and Bot Traffic: ' },
                {
                  type: 'text',
                  text: 'Generate simulated impressions, fraudulent clicks, or artificial traffic across any advertising placements hosted on the Website.',
                },
              ],
            ],
          },
        ],
      },
      {
        heading: '4. Monitoring and Enforcement',
        blocks: [
          {
            kind: 'p',
            content:
              'We employ automated edge firewall filters, Web Application Firewalls (WAF), and heuristic anomaly detection to monitor traffic patterns for malicious behavior.',
          },
          {
            kind: 'p',
            content:
              'We reserve the right to temporarily or permanently block any IP address, subnet, or autonomous system number (ASN) that demonstrates activity violating this policy, without prior warning or liability.',
          },
        ],
      },
      {
        heading: '5. Reporting Abuse',
        blocks: [
          {
            kind: 'p',
            content: [
              {
                type: 'text',
                text: 'If you observe any user or technical activity that violates this Acceptable Use Policy, please report it immediately to our security operations team at ',
              },
              { type: 'strong', text: 'legal@tikprofilesviewer.com' },
              { type: 'text', text: '.' },
            ],
          },
        ],
      },
    ],
  },

  'security-policy': {
    title: 'Security Policy',
    subtitle:
      'The technical standards, encryption protocols, and administrative controls implemented to protect our web platform and users.',
    summary:
      'Tik Profiles Viewer prioritizes user security and system resilience. We employ modern HTTPS/TLS encryption, cloud DDoS mitigation, and regular security reviews to maintain a secure, safe environment.',
    metaDescription:
      'Security Policy and data protection overview for Tik Profiles Viewer on TikProfilesViewer.com. Learn about our SSL/TLS encryption, WAF architecture, and vulnerability response standards.',
    sections: [
      {
        heading: '1. Security Overview',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'At ' },
              { type: 'strong', text: 'Tik Profiles Viewer' },
              { type: 'text', text: ' (accessible at ' },
              { type: 'strong', text: 'TikProfilesViewer.com' },
              {
                type: 'text',
                text: '), we recognize the critical importance of cybersecurity in maintaining a trustworthy web utility. Our security strategy incorporates defense-in-depth principles, combining transport encryption, perimeter defense, and strict client-side data boundaries.',
              },
            ],
          },
        ],
      },
      {
        heading: '2. Transport Layer Encryption (HTTPS/TLS)',
        blocks: [
          {
            kind: 'p',
            content: [
              {
                type: 'text',
                text: 'All network communications between your web browser and our application are encrypted using ',
              },
              { type: 'strong', text: 'Transport Layer Security (TLS 1.3 / TLS 1.2)' },
              { type: 'text', text: ' with modern, high-grade cryptographic cipher suites.' },
            ],
          },
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'We enforce ' },
              { type: 'strong', text: 'HTTP Strict Transport Security (HSTS)' },
              {
                type: 'text',
                text: ' to guarantee that your browser never transmits data over unencrypted HTTP channels, protecting against man-in-the-middle (MitM) eavesdropping, packet sniffing, and unauthorized network tampering.',
              },
            ],
          },
        ],
      },
      {
        heading: '3. Cloud Edge Defense & DDoS Mitigation',
        blocks: [
          {
            kind: 'p',
            content:
              'Our web application is protected by enterprise-tier edge security services that feature:',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'strong', text: 'Distributed Denial-of-Service (DDoS) Shielding: ' },
                {
                  type: 'text',
                  text: 'Continuous network traffic analysis to absorb multi-gigabit volumetric attacks at edge points of presence.',
                },
              ],
              [
                { type: 'strong', text: 'Web Application Firewall (WAF): ' },
                {
                  type: 'text',
                  text: 'Automated inspection of incoming HTTP payloads to intercept SQL injection, cross-site scripting (XSS), and malicious payload anomalies.',
                },
              ],
              [
                { type: 'strong', text: 'Rate Limiting & Bot Management: ' },
                {
                  type: 'text',
                  text: 'Heuristic throttling mechanisms that protect backend compute nodes against brute-force automated scraping.',
                },
              ],
            ],
          },
        ],
      },
      {
        heading: '4. Minimal Attack Surface & Zero Personal Storage',
        blocks: [
          {
            kind: 'p',
            content:
              'The most effective method of safeguarding visitor data is simply not retaining it. By deliberate architectural design:',
          },
          {
            kind: 'ul',
            items: [
              'We do not operate consumer account databases that could be subject to credential-stuffing attacks or data leaks.',
              'We do not store passwords, financial accounts, or payment card details on our infrastructure.',
              'Client preferences are stored exclusively on your local device via standard browser LocalStorage.',
            ],
          },
        ],
      },
      {
        heading: '5. Continuous Vulnerability Management & Patching',
        blocks: [
          {
            kind: 'p',
            content:
              'Our technical stack runs on modern Next.js and Node.js frameworks that receive automated dependency vulnerability scanning via automated continuous integration (CI) tools. Security patches, kernel updates, and runtime packages are regularly reviewed and deployed to mitigate emerging Common Vulnerabilities and Exposures (CVEs).',
          },
        ],
      },
      {
        heading: '6. Responsible Vulnerability Disclosure',
        blocks: [
          {
            kind: 'p',
            content:
              'We welcome responsible security researchers who discover potential vulnerabilities in our website. If you identify a security issue, we ask that you adhere to responsible disclosure principles:',
          },
          {
            kind: 'ol',
            items: [
              [
                { type: 'text', text: 'Email details of the finding to ' },
                { type: 'strong', text: 'legal@tikprofilesviewer.com' },
                { type: 'text', text: ' with the subject ' },
                { type: 'code', text: '[Security Vulnerability Report]' },
                { type: 'text', text: '.' },
              ],
              'Provide reproducible steps, technical proofs-of-concept, and impacted endpoints.',
              'Allow us reasonable time to investigate, remediate, and patch the issue before making any public disclosures.',
              'Do not access or modify data belonging to other users or disrupt service operations during testing.',
            ],
          },
        ],
      },
    ],
  },

  'service-availability-policy': {
    title: 'Service Availability Policy',
    subtitle:
      'Information regarding technical uptime objectives, scheduled maintenance, and external dependency factors affecting availability.',
    summary:
      'We strive to provide dependable, round-the-clock uptime. However, because our service relies on external public network endpoints, temporary interruptions or rate limits may occur beyond our direct control.',
    metaDescription:
      'Service Availability and Uptime policy for Tik Profiles Viewer on TikProfilesViewer.com. Explains technical maintenance windows, third-party network limitations, and service continuity.',
    sections: [
      {
        heading: '1. Service Availability Objectives',
        blocks: [
          {
            kind: 'p',
            content: [
              { type: 'text', text: 'At ' },
              { type: 'strong', text: 'Tik Profiles Viewer' },
              { type: 'text', text: ' (accessible at ' },
              { type: 'strong', text: 'TikProfilesViewer.com' },
              {
                type: 'text',
                text: '), our engineering team strives to deliver consistent, uninterrupted access to our viewer tools and profile analytics 24 hours a day, 7 days a week, 365 days a year.',
              },
            ],
          },
          {
            kind: 'p',
            content:
              'We employ containerized cloud deployments and geographically distributed Content Delivery Networks to achieve high availability. However, as a free utility service, we do not provide a legally binding Service Level Agreement (SLA) with financial credits for downtime.',
          },
        ],
      },
      {
        heading: '2. External Dependencies and Third-Party Limitations',
        blocks: [
          {
            kind: 'p',
            content:
              'Unlike closed platforms that generate all data internally, Tik Profiles Viewer depends on live public network connections to external social media platforms and third-party media delivery infrastructure. Consequently, service availability may be impacted by factors outside our direct operational control:',
          },
          {
            kind: 'ul',
            items: [
              [
                { type: 'strong', text: 'Third-Party API & Web Changes: ' },
                {
                  type: 'text',
                  text: "Changes to TikTok's public web layout, response headers, video compression formats, or CDN endpoints may temporarily prevent our parser from resolving media streams until our engineers deploy compatible updates.",
                },
              ],
              [
                { type: 'strong', text: 'Platform Rate Limiting & Anti-Bot Protections: ' },
                {
                  type: 'text',
                  text: 'During periods of heavy global traffic, third-party networks may temporarily throttle incoming requests from specific IP ranges, causing profile lookups to return delayed or unavailable responses.',
                },
              ],
              [
                { type: 'strong', text: 'Regional Content Restrictions: ' },
                {
                  type: 'text',
                  text: 'Certain creator accounts or videos may be restricted by the platform in specific geographic jurisdictions due to local regulations or licensing agreements.',
                },
              ],
            ],
          },
        ],
      },
      {
        heading: '3. Scheduled Maintenance and System Upgrades',
        blocks: [
          {
            kind: 'p',
            content:
              'To ensure platform performance, security hardening, and database optimization, we periodically perform scheduled system maintenance.',
          },
          {
            kind: 'p',
            content:
              'Whenever feasible, maintenance operations are scheduled during low-traffic hours and executed with rolling container deployments designed to eliminate or minimize noticeable downtime. In rare instances where brief maintenance windows are unavoidable, we work to restore full functionality as quickly as possible.',
          },
        ],
      },
      {
        heading: '4. Force Majeure and Network Outages',
        blocks: [
          {
            kind: 'p',
            content:
              'We shall not be liable or responsible for any failure or delay in the performance of our service arising from events beyond our reasonable control, including but not limited to acts of God, war, terrorism, civil unrest, labor disputes, telecommunications carrier failures, undersea cable breaks, power grid disruptions, widespread internet routing outages, or catastrophic cloud host failures.',
          },
        ],
      },
      {
        heading: '5. Troubleshooting and Support',
        blocks: [
          {
            kind: 'p',
            content: 'If you encounter an issue accessing a profile or downloading media:',
          },
          {
            kind: 'ul',
            items: [
              'Double-check that the creator username is spelled correctly and that the TikTok account is set to "Public".',
              'Wait a few moments and try your request again, as temporary platform rate limits frequently clear within minutes.',
              [
                {
                  type: 'text',
                  text: 'If an issue persists across multiple accounts, report the technical glitch to our engineering team at ',
                },
                { type: 'strong', text: 'support@tikprofilesviewer.com' },
                { type: 'text', text: '.' },
              ],
            ],
          },
        ],
      },
    ],
  },
};