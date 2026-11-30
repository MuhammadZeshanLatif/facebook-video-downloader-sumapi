import { BLOG_POSTS, SITE_ORIGIN } from './blogPostsList';

export const SITE_NAME = 'FB Video Guides';

function ctx(node) {
  return { '@context': 'https://schema.org', ...node };
}

function orgPublisher() {
  return {
    '@type': 'Organization',
    name: SITE_NAME,
    url: `${SITE_ORIGIN}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_ORIGIN}/images/logo-guides.svg`,
      width: 400,
      height: 96,
    },
  };
}

function webSitePartOf() {
  return {
    '@type': 'WebSite',
    name: SITE_NAME,
    alternateName: 'Facebook Video Guides for Creators',
    url: `${SITE_ORIGIN}/`,
  };
}

function breadcrumbTrail(items) {
  return ctx({
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  });
}

function simplePage(type, path, name, description, crumb) {
  const url = `${SITE_ORIGIN}${path}`;
  return [
    {
      id: `${crumb.toLowerCase().replace(/[^a-z]+/g, '-')}-page`,
      data: ctx({
        '@type': type,
        '@id': `${url}#webpage`,
        url,
        name,
        description,
        isPartOf: webSitePartOf(),
        publisher: orgPublisher(),
        inLanguage: 'en-US',
      }),
    },
    {
      id: `${crumb.toLowerCase().replace(/[^a-z]+/g, '-')}-breadcrumb`,
      data: breadcrumbTrail([
        { name: 'Home', url: `${SITE_ORIGIN}/` },
        { name: crumb, url },
      ]),
    },
  ];
}

export const HOME_TITLE = 'FB Video Guides | Editing, Reels and Copyright Help for Facebook Creators';
export const HOME_DESC =
  'Practical guides for Facebook video creators: save your own videos with official Facebook tools, edit and trim clips, turn videos into Reels and Shorts, and understand copyright.';

export const HOME_FAQS = [
  {
    q: 'What is FB Video Guides?',
    a: 'FB Video Guides is an independent website with free, practical guides for people who create and share videos on Facebook. We cover saving your own videos, editing, formats, repurposing and copyright.',
  },
  {
    q: 'Do you offer a tool to download other people\'s Facebook videos?',
    a: 'No. We do not run a downloader. Our guides show the official ways Facebook lets you save your own videos, and we explain how to ask a creator for permission before you reuse their work.',
  },
  {
    q: 'How do I save a video I uploaded to Facebook?',
    a: 'Open your video, tap the three-dot menu and choose Download video. To get all of your videos at once, use Download your information in the Accounts Center. Our step-by-step guide covers both methods.',
  },
  {
    q: 'Can I reuse my Facebook videos on YouTube or Instagram?',
    a: 'Yes, if you own the video and everything in it, including the music. If the video contains someone else\'s footage or licensed music, check the rights first. Our copyright guides explain what to look for.',
  },
  {
    q: 'Are you affiliated with Facebook or Meta?',
    a: 'No. FB Video Guides is independent and is not endorsed by or connected to Facebook or Meta Platforms, Inc. Facebook is a trademark of Meta.',
  },
  {
    q: 'How often do you publish new guides?',
    a: 'We add and update guides regularly, especially when Facebook changes its menus, export options or video rules.',
  },
];

/** Home: WebSite + WebPage + FAQ */
export function buildHomeJsonLd() {
  return [
    {
      id: 'home-website',
      data: ctx({ ...webSitePartOf(), publisher: orgPublisher(), inLanguage: 'en-US' }),
    },
    {
      id: 'home-webpage',
      data: ctx({
        '@type': 'WebPage',
        '@id': `${SITE_ORIGIN}/#webpage`,
        url: `${SITE_ORIGIN}/`,
        name: HOME_TITLE,
        description: HOME_DESC,
        isPartOf: webSitePartOf(),
        publisher: orgPublisher(),
        inLanguage: 'en-US',
      }),
    },
    {
      id: 'home-faq',
      data: ctx({
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }),
    },
  ];
}

export function buildAboutJsonLd() {
  return simplePage(
    'AboutPage',
    '/about',
    'About FB Video Guides',
    'Learn who writes FB Video Guides and why we publish free guides for Facebook video creators.',
    'About'
  );
}

export function buildContactJsonLd() {
  return simplePage(
    'ContactPage',
    '/contact',
    'Contact FB Video Guides',
    'Contact FB Video Guides with questions, guide suggestions, corrections or copyright concerns.',
    'Contact'
  );
}

export function buildPrivacyJsonLd() {
  return simplePage(
    'WebPage',
    '/privacy-policy',
    'Privacy Policy - FB Video Guides',
    'How FB Video Guides collects, uses and protects information, including cookies and advertising partners.',
    'Privacy Policy'
  );
}

export function buildTermsJsonLd() {
  return simplePage(
    'WebPage',
    '/terms-conditions',
    'Terms and Conditions - FB Video Guides',
    'The terms that apply when you read and use the guides on FB Video Guides.',
    'Terms and Conditions'
  );
}

export function buildDisclaimerJsonLd() {
  return simplePage(
    'WebPage',
    '/disclaimer',
    'Disclaimer - FB Video Guides',
    'FB Video Guides disclaimer: trademark notice, no legal advice, and limitation of liability.',
    'Disclaimer'
  );
}

const USER_GUIDE_URL = `${SITE_ORIGIN}/user-guide`;
export const USER_GUIDE_TITLE = 'How to Download Your Own Facebook Videos (Official Methods)';
export const USER_GUIDE_DESC =
  'Save the videos you uploaded to Facebook using Facebook\'s own Download video option and the Download your information tool, on phone and desktop. No third-party apps needed.';

export const USER_GUIDE_FAQS = [
  {
    q: 'Why don\'t I see the Download video option?',
    a: 'Facebook only shows Download video on videos that you uploaded yourself, and not on every post type. Live videos may need some time after the broadcast ends. If the option is missing, use Download your information instead.',
  },
  {
    q: 'Can I download videos posted by other people?',
    a: 'Facebook does not offer a download option for other people\'s videos. You can tap Save to keep a video in your Saved list inside Facebook, or ask the creator to send you the original file and permission to use it.',
  },
  {
    q: 'What quality will my downloaded video be?',
    a: 'In Download your information you can choose Low, Medium or High media quality. Choose High to get the best version Facebook stored. Facebook compresses uploads, so it may be lower than the file you first uploaded.',
  },
  {
    q: 'How long does Download your information take?',
    a: 'Small exports can be ready in minutes. Large video libraries can take hours or longer. Facebook notifies you when the file is ready, and the download link is available for a few days.',
  },
  {
    q: 'Is it safe to use third-party downloader websites?',
    a: 'We do not recommend them. They are not connected to Meta, many show aggressive ads or ask for permissions they do not need, and using them on other people\'s videos can break Facebook\'s terms and copyright law.',
  },
];

export function buildUserGuideJsonLd() {
  return [
    {
      id: 'userguide-webpage',
      data: ctx({
        '@type': 'WebPage',
        '@id': `${USER_GUIDE_URL}#webpage`,
        url: USER_GUIDE_URL,
        name: USER_GUIDE_TITLE,
        description: USER_GUIDE_DESC,
        isPartOf: webSitePartOf(),
        publisher: orgPublisher(),
        inLanguage: 'en-US',
      }),
    },
    {
      id: 'userguide-howto',
      data: ctx({
        '@type': 'HowTo',
        name: 'How to download a video you uploaded to Facebook',
        description: USER_GUIDE_DESC,
        totalTime: 'PT2M',
        step: [
          { '@type': 'HowToStep', position: 1, name: 'Open your video', text: 'Go to your profile or Page and open a video that you uploaded.', url: `${USER_GUIDE_URL}#single-video` },
          { '@type': 'HowToStep', position: 2, name: 'Open the post menu', text: 'Tap or click the three-dot menu at the top right of the post.', url: `${USER_GUIDE_URL}#single-video` },
          { '@type': 'HowToStep', position: 3, name: 'Choose Download video', text: 'Select Download video. Facebook saves the file to your device downloads folder or camera roll.', url: `${USER_GUIDE_URL}#single-video` },
        ],
      }),
    },
    {
      id: 'userguide-faq',
      data: ctx({
        '@type': 'FAQPage',
        mainEntity: USER_GUIDE_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      }),
    },
    {
      id: 'userguide-breadcrumb',
      data: breadcrumbTrail([
        { name: 'Home', url: `${SITE_ORIGIN}/` },
        { name: 'Download Your Own Videos', url: USER_GUIDE_URL },
      ]),
    },
  ];
}

export function buildBlogIndexJsonLd() {
  const url = `${SITE_ORIGIN}/blog`;
  const publishedPosts = BLOG_POSTS.filter((p) => p.slug);
  const itemListElement = publishedPosts.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: p.title,
    item: `${SITE_ORIGIN}/blog/${p.slug}`,
  }));

  return [
    {
      id: 'blog-collection',
      data: ctx({
        '@type': 'CollectionPage',
        '@id': `${url}#webpage`,
        url,
        name: 'Facebook Video Guides for Creators | FB Video Guides Blog',
        description:
          'Guides on editing Facebook videos, turning them into Reels and Shorts, choosing formats, and understanding copyright rules.',
        isPartOf: webSitePartOf(),
        publisher: orgPublisher(),
        inLanguage: 'en-US',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: itemListElement.length,
          itemListElement,
        },
      }),
    },
    {
      id: 'blog-breadcrumb',
      data: breadcrumbTrail([
        { name: 'Home', url: `${SITE_ORIGIN}/` },
        { name: 'Blog', url },
      ]),
    },
  ];
}

/**
 * Blog article: WebPage + BlogPosting + BreadcrumbList (+ optional FAQPage).
 * @param {object} p
 * @param {string} p.idPrefix unique script id segment (e.g. 'legal-guide')
 * @param {string} p.postUrl canonical article URL
 * @param {string} p.headline
 * @param {string} p.description
 * @param {string[]} p.images absolute image URLs
 * @param {string} p.published YYYY-MM-DD
 * @param {string} [p.modified] YYYY-MM-DD
 * @param {string} [p.keywords]
 * @param {string} p.breadcrumbTitle third crumb label
 * @param {{ name: string, text: string }[]} [p.faqEntities]
 */
export function buildBlogArticleJsonLd(p) {
  const {
    idPrefix,
    postUrl,
    headline,
    description,
    images,
    published,
    modified,
    keywords,
    breadcrumbTitle,
    faqEntities,
  } = p;

  const webpageId = `${postUrl}#webpage`;
  const isoPub = `${published}T08:00:00+00:00`;
  const isoMod = modified ? `${modified}T08:00:00+00:00` : isoPub;

  const webPageNode = {
    '@type': 'WebPage',
    '@id': webpageId,
    url: postUrl,
    name: headline,
    description,
    isPartOf: webSitePartOf(),
    publisher: orgPublisher(),
    inLanguage: 'en-US',
  };
  if (images?.[0]) {
    webPageNode.primaryImageOfPage = { '@type': 'ImageObject', url: images[0] };
  }

  const blogPostingNode = {
    '@type': 'BlogPosting',
    '@id': `${postUrl}#article`,
    url: postUrl,
    headline,
    image: images?.length ? images : undefined,
    datePublished: isoPub,
    dateModified: isoMod,
    author: orgPublisher(),
    publisher: orgPublisher(),
    description,
    mainEntityOfPage: { '@type': 'WebPage', '@id': webpageId },
  };
  if (keywords) blogPostingNode.keywords = keywords;

  const blocks = [
    { id: `${idPrefix}-webpage`, data: ctx(webPageNode) },
    { id: `${idPrefix}-blogposting`, data: ctx(blogPostingNode) },
    {
      id: `${idPrefix}-breadcrumb`,
      data: breadcrumbTrail([
        { name: 'Home', url: `${SITE_ORIGIN}/` },
        { name: 'Blog', url: `${SITE_ORIGIN}/blog` },
        { name: breadcrumbTitle, url: postUrl },
      ]),
    },
  ];

  if (faqEntities?.length) {
    blocks.push({
      id: `${idPrefix}-faq`,
      data: ctx({
        '@type': 'FAQPage',
        mainEntity: faqEntities.map((f) => ({
          '@type': 'Question',
          name: f.name,
          acceptedAnswer: { '@type': 'Answer', text: f.text },
        })),
      }),
    });
  }

  return blocks;
}
