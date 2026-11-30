/** Shared blog listing metadata (order: newest first for "latest") */
export const BLOG_POSTS = [
  {
    slug: 'how-to-trim-and-edit-facebook-videos-after-download',
    title: 'How to Trim and Edit Facebook Videos After Download (Easy Guide)',
    excerpt:
      'Learn how to trim and edit Facebook videos after download using free mobile, desktop, and browser-based tools. Resize, crop, and export videos in HD quality easily.',
    date: '2026-05-22',
    category: 'Guide',
    readTime: '11 min read',
    image: '/images/how-to-trim-and-edit-facebook-videos-after-download.webp',
    imageAlt:
      'How to trim and edit Facebook videos after download — featured guide with video editing and download icons.',
  },
  {
    slug: 'how-to-convert-facebook-videos-into-reels-or-shorts-easy-guide',
    title: 'How to Convert Facebook Videos into Reels or Shorts (Easy Step-by-Step Guide)',
    excerpt:
      'Learn how to convert Facebook videos into Reels or Shorts with simple methods, correct format settings, clip tips, and free tools.',
    date: '2026-05-11',
    category: 'Guide',
    readTime: '10 min read',
    image: '/images/can-you-convert-facebook-videos-into-reels-or-shorts.webp',
    imageAlt:
      'How to Convert Facebook Videos into Reels or Shorts (Easy Guide) featured image with video download icon and title.',
  },
  {
    slug: 'can-you-use-downloaded-facebook-videos-on-youtube',
    title: 'Can You Use Downloaded Facebook Videos on YouTube?',
    excerpt:
      'Can you use downloaded Facebook videos on YouTube? Learn the rules, risks, and safe ways to reuse content without strikes or harming your channel.',
    date: '2026-05-10',
    category: 'Legal',
    readTime: '8 min read',
    image: '/images/can-you-use-downloaded-facebook-videos-on-youtube.webp',
    imageAlt:
      'Featured graphic titled Can You Use Downloaded Facebook Videos on YouTube? with a video download icon on a light blue background.',
  },
  {
    slug: 'best-video-formats-for-editing-downloaded-fb-videos',
    title: 'Best Video Formats for Editing Downloaded FB Videos',
    excerpt:
      'Choose the right format after you download a Facebook clip. Compare MP4 (H.264), MOV, ProRes, and AVI, and learn workflows, bitrate, and export settings to edit with less quality loss.',
    date: '2026-05-09',
    category: 'Technical',
    readTime: '9 min read',
    image: '/images/best-video-formats-editing-downloaded-fb-videos.webp',
    imageAlt:
      'Graphic showing a video download icon and title text: Best Video Formats for Editing Downloaded FB Videos.',
  },
  {
    slug: 'how-to-reuse-facebook-videos-for-content-creation-easy-guide',
    title: 'How to Reuse Facebook Videos for Content Creation (Easy Guide)',
    excerpt:
      'Learn how to reuse Facebook videos for content creation with simple steps. Turn one video into multiple posts, grow faster, and save time.',
    date: '2026-04-27',
    category: 'Content Strategy',
    readTime: '12 min read',
    image: '/images/how-to-reuse-facebook-videos-for-content-creation.png',
    imageAlt:
      'How to Reuse Facebook Videos for Content Creation (Easy Guide) featured image with a download icon and title text.',
  },
  {
    slug: 'facebook-copyright-rules-explained-simple-guide-2026',
    title: 'Facebook Copyright Rules Explained (Simple Guide 2026)',
    excerpt:
      'Learn Facebook copyright rules in simple words. See what is allowed, what is not, and how to avoid strikes or bans on videos, reels, and music.',
    date: '2026-04-24',
    category: 'Legal',
    readTime: '12 min read',
    image: '/images/facebook-copyright-rules-explained.webp',
    imageAlt:
      'Facebook Copyright Rules Explained (Simple Guide 2026) header image featuring a video download icon and social media graphics.',
  },
  {
    slug: 'understanding-facebook-video-formats-and-quality',
    title: 'Understanding Facebook Video Formats and Quality',
    excerpt:
      'Watching Facebook videos is easy, but many users get confused about video formats and quality.',
    date: '2026-04-08',
    category: 'Technical',
    readTime: '11 min read',
    image: '/images/understanding-facebook-video-formats-andquality.webp',
    imageAlt: 'Understanding Facebook Video Formats and Quality',
  },
  {
    slug: 'is-it-legal-to-download-facebook-videos-complete-guide',
    title: 'Is It Legal to Download Facebook Videos? (Complete Guide)',
    excerpt:
      'Is it legal to download Facebook videos? Learn what copyright law and Facebook\'s terms allow, when you need permission, and the safe official options for your own videos.',
    date: '2026-04-08',
    category: 'Legal',
    readTime: '11 min read',
    image: '/images/is-it-legal-to-download-facebook-videos.webp',
    imageAlt: 'Is It Legal to Download Facebook Videos? Complete Guide',
  },
];

export const SITE_ORIGIN = 'https://fbvideodownloaders.com';

export function getPostBySlug(slug) {
  return BLOG_POSTS.find((p) => p.slug === slug) || null;
}
