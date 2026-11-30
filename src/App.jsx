import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import About from './pages/About';
import ContactPage from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';
import Disclaimer from './pages/Disclaimer';
import Blog from './pages/Blog';
import BlogPostIsItLegalFacebookVideos from './pages/BlogPostIsItLegalFacebookVideos';
import BlogPostUnderstandingFormatsQuality from './pages/BlogPostUnderstandingFormatsQuality';
import BlogPostFacebookCopyrightRules from './pages/BlogPostFacebookCopyrightRules';
import BlogPostReuseFacebookVideos from './pages/BlogPostReuseFacebookVideos';
import BlogPostBestVideoFormatsEditing from './pages/BlogPostBestVideoFormatsEditing';
import BlogPostCanYouUseDownloadedFacebookVideosYoutube from './pages/BlogPostCanYouUseDownloadedFacebookVideosYoutube';
import BlogPostConvertFacebookVideosReelsShorts from './pages/BlogPostConvertFacebookVideosReelsShorts';
import BlogPostTrimEditFacebookVideos from './pages/BlogPostTrimEditFacebookVideos';
import UserGuide from './pages/UserGuide';
import HomeGuide from './pages/HomeGuide';
import SEO from './components/SEO';
import { BLOG_POSTS } from './data/blogPostsList';
import { buildHomeJsonLd, HOME_DESC, HOME_FAQS, HOME_TITLE, SITE_NAME } from './data/pageSchemas';

const LOGO_SRC = '/images/logo-guides.svg';

function BrandLogo({ className = '', footer = false }) {
  return (
    <img
      src={LOGO_SRC}
      alt="FB Video Guides logo"
      className={`th-logo-img${footer ? ' th-logo-img--footer' : ''}${className ? ` ${className}` : ''}`}
      width={200}
      height={48}
      decoding="async"
      fetchpriority="high"
    />
  );
}

const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/blog', label: 'Guides' },
  { path: '/user-guide', label: 'Save Your Videos' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact' },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`th-navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="th-container">
        <div className="th-nav-inner">
          <Link to="/" className="th-logo" style={{ textDecoration: 'none', cursor: 'pointer' }}>
            <BrandLogo />
          </Link>

          <ul className="th-nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="th-nav-link" onClick={() => setMenuOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="th-nav-cta">
            <Link to="/blog" className="th-btn th-btn-primary-sm">
              Browse Guides
            </Link>
          </div>

          <button
            className={`th-hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <div className={`th-mobile-menu${menuOpen ? ' open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <div key={link.path}>
              <Link to={link.path} className="th-mobile-link" onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            </div>
          ))}
          <Link to="/blog" className="th-btn th-btn-primary-sm w-100 mt-3" onClick={() => setMenuOpen(false)}>
            Browse Guides
          </Link>
        </div>
      </div>
    </nav>
  );
}

function HomeHero() {
  return (
    <section id="home" className="th-section" style={{ paddingTop: '120px' }}>
      <div className="th-container">
        <div className="th-blog-hero">
          <h1 className="th-blog-hero-title">
            Practical Guides for <span className="th-gradient-text">Facebook Video Creators</span>
          </h1>
          <p className="th-blog-hero-desc">
            Clear, step-by-step help for people who make and share videos on Facebook. Learn how to save your own
            uploads with Facebook&apos;s official tools, edit and trim clips, turn long videos into Reels and Shorts,
            pick the right export format, and stay on the right side of copyright rules.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
            <Link to="/user-guide" className="th-btn th-btn-primary">
              <i className="fas fa-book-open me-2" aria-hidden="true"></i>Save your own videos
            </Link>
            <Link to="/blog" className="th-btn th-btn-outline">
              <i className="fas fa-list me-2" aria-hidden="true"></i>See all guides
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const TOPICS = [
  {
    icon: 'fas fa-folder-open',
    color: 'blue',
    title: 'Save your own videos',
    desc: 'Facebook lets you download the videos you uploaded, one at a time or as a full archive. We walk through both methods on phone and desktop.',
    to: '/user-guide',
  },
  {
    icon: 'fas fa-scissors',
    color: 'green',
    title: 'Trim and edit',
    desc: 'Cut dead air, crop for vertical screens and add captions with free editors before you post again.',
    to: '/blog/how-to-trim-and-edit-facebook-videos-after-download',
  },
  {
    icon: 'fas fa-film',
    color: 'purple',
    title: 'Reels and Shorts',
    desc: 'Turn one long Facebook video into several short clips with the right 9:16 size, length and hook.',
    to: '/blog/how-to-convert-facebook-videos-into-reels-or-shorts-easy-guide',
  },
  {
    icon: 'fas fa-scale-balanced',
    color: 'orange',
    title: 'Copyright and permission',
    desc: 'Understand what you can reuse, when you need the creator\'s permission and how to avoid strikes.',
    to: '/blog/facebook-copyright-rules-explained-simple-guide-2026',
  },
];

function Topics() {
  return (
    <section className="th-section th-section-alt">
      <div className="th-container">
        <div className="th-section-header">
          <h2 className="th-section-title">What You Can <span className="th-gradient-text">Learn Here</span></h2>
          <p className="th-section-desc">Pick a topic to start. Every guide is written for beginners and updated when Facebook changes its menus.</p>
        </div>
        <div className="row g-4">
          {TOPICS.map((t) => (
            <div key={t.title} className="col-12 col-sm-6 col-lg-3">
              <div className="th-service-card">
                <div className={`th-service-icon th-icon-${t.color}`}>
                  <i className={t.icon} aria-hidden="true"></i>
                </div>
                <h3 className="th-service-title">{t.title}</h3>
                <p className="th-service-desc">{t.desc}</p>
                <Link to={t.to} className="th-service-link">
                  Read the guide <i className="fas fa-arrow-right ms-1" aria-hidden="true"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LatestGuides() {
  const posts = BLOG_POSTS.slice(0, 6);
  return (
    <section className="th-section">
      <div className="th-container">
        <div className="th-section-header">
          <h2 className="th-section-title">Latest <span className="th-gradient-text">Guides</span></h2>
        </div>
        <div className="row g-4">
          {posts.map((post) => (
            <div key={post.slug} className="col-lg-4 col-md-6">
              <div className="th-blog-card">
                <div className="th-blog-thumb" data-cat={post.category}>
                  <img src={post.image} alt={post.imageAlt} className="th-blog-thumb-img" loading="lazy" width="400" height="180" />
                  <span className="th-blog-cat-badge">{post.category}</span>
                  <span className="th-blog-time-badge">
                    <i className="fas fa-clock me-1" aria-hidden="true"></i>{post.readTime}
                  </span>
                </div>
                <div className="th-blog-body">
                  <h3 className="th-blog-title">{post.title}</h3>
                  <p className="th-blog-desc">{post.excerpt}</p>
                  <Link to={`/blog/${post.slug}`} className="th-blog-link">
                    Read Article <i className="fas fa-arrow-right" aria-hidden="true"></i>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-4">
          <Link to="/blog" className="th-btn th-btn-outline">View all guides</Link>
        </div>
      </div>
    </section>
  );
}

const WORKFLOW = [
  { icon: 'fas fa-cloud-arrow-down', num: '01', title: 'Get your original', desc: 'Download a video you uploaded with Facebook\'s own Download video option, or request your archive.' },
  { icon: 'fas fa-magnifying-glass', num: '02', title: 'Check quality', desc: 'Look at resolution, frame rate and sound before editing so you know what you are working with.' },
  { icon: 'fas fa-scissors', num: '03', title: 'Trim and edit', desc: 'Cut the strongest moments, fix the framing and add captions for people watching on mute.' },
  { icon: 'fas fa-mobile-screen-button', num: '04', title: 'Resize for each platform', desc: 'Export 9:16 for Reels and Shorts, 16:9 for YouTube and 1:1 or 4:5 for feed posts.' },
  { icon: 'fas fa-circle-check', num: '05', title: 'Publish with clear rights', desc: 'Only reuse footage and music you own or have permission for, and credit collaborators.' },
];

function Workflow() {
  return (
    <section className="th-section th-section-alt">
      <div className="th-container">
        <div className="th-section-header">
          <h2 className="th-section-title">A Simple Workflow for <span className="th-gradient-text">Your Own Videos</span></h2>
          <p className="th-section-desc">This is the process we follow when we repurpose a Facebook video into new content.</p>
        </div>
        <div className="th-steps-grid">
          {WORKFLOW.map((step, index) => (
            <div key={step.num} className="th-step-card">
              <div className="th-step-num">{step.num}</div>
              <div className="th-step-icon-wrap">
                <i className={step.icon} aria-hidden="true"></i>
              </div>
              <h3 className="th-step-title">{step.title}</h3>
              <p className="th-step-desc">{step.desc}</p>
              {index < WORKFLOW.length - 1 && (
                <div className="th-step-arrow">
                  <i className="fas fa-chevron-right" aria-hidden="true"></i>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyGuides() {
  return (
    <section className="th-section">
      <div className="th-container">
        <div className="fb-guide-content">
          <h2 className="th-section-title text-start">Why We Write <span className="th-gradient-text">These Guides</span></h2>
          <p className="th-about-text">
            Many small creators, local businesses and community pages post their best videos on Facebook first. Later
            they want to reuse that work: cut a highlight for Instagram, upload a longer version to YouTube, or keep a
            safe backup on their own computer. The steps for doing this are spread across different Facebook menus, and
            they change often. Searching for help usually leads to download sites full of pop-ups that promise to grab
            any video, including videos that belong to someone else.
          </p>
          <p className="th-about-text">
            We take a different approach. Our guides start with the official options Facebook gives you for your own
            content, then move on to the creative part: editing, formatting and publishing. When a topic touches
            copyright, we explain the rules in plain language and point you to Facebook&apos;s own policy pages, so you
            can make a decision with the full picture.
          </p>
          <p className="th-about-text">
            Every guide is tested on current versions of the Facebook app and website before it is published, and we
            update older articles when screens or settings change. If something no longer matches what you see, please{' '}
            <Link to="/contact">let us know</Link> and we will fix it.
          </p>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="th-section th-section-alt">
      <div className="th-container">
        <div className="th-section-header">
          <h2 className="th-section-title">Frequently Asked <span className="th-gradient-text">Questions</span></h2>
        </div>
        <div className="accordion fb-accordion" id="faqAccordion">
          {HOME_FAQS.map((faq, index) => (
            <div className="accordion-item" key={faq.q}>
              <h3 className="accordion-header" id={`heading-${index}`}>
                <button
                  className={`accordion-button ${index !== 0 ? 'collapsed' : ''}`}
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#collapse-${index}`}
                  aria-expanded={index === 0 ? 'true' : 'false'}
                  aria-controls={`collapse-${index}`}
                >
                  {faq.q}
                </button>
              </h3>
              <div
                id={`collapse-${index}`}
                className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`}
                aria-labelledby={`heading-${index}`}
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">{faq.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <SEO
        title={HOME_TITLE}
        description={HOME_DESC}
        keywords="facebook video guides, edit facebook videos, facebook reels guide, download your own facebook videos, facebook video copyright, repurpose facebook videos"
        ogUrl="https://fbvideodownloaders.com/"
        jsonLd={buildHomeJsonLd()}
      />
      <HomeHero />
      <HomeGuide />
      <Topics />
      <LatestGuides />
      <Workflow />
      <WhyGuides />
      <FAQ />
    </>
  );
}

function Footer() {
  const popular = BLOG_POSTS.slice(0, 5);
  return (
    <footer className="th-footer">
      <div className="th-footer-top">
        <div className="th-container">
          <div className="th-footer-grid">
            <div className="th-footer-brand-col">
              <Link to="/" className="th-logo th-logo-footer mb-3">
                <BrandLogo footer />
              </Link>
              <p className="th-footer-desc">
                {SITE_NAME} publishes free, practical guides for Facebook video creators: saving your own videos,
                editing, Reels and Shorts, formats and copyright.
              </p>
              <div className="th-footer-socials">
                <a href="https://www.instagram.com/fbvideodownloaders2026" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="th-social-link"><i className="fab fa-instagram"></i></a>
                <a href="https://www.youtube.com/@FacebookVideoDownloader-n8h" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="th-social-link"><i className="fab fa-youtube"></i></a>
                <a href="https://www.pinterest.com/facebookvideod/" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="th-social-link"><i className="fab fa-pinterest-p"></i></a>
                <a href="https://www.facebook.com/profile.php?id=61573277168900" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="th-social-link"><i className="fab fa-facebook-f"></i></a>
              </div>
            </div>

            <div className="th-footer-links-col">
              <h5>Quick Links</h5>
              <ul>
                <li><Link to="/"><i className="fas fa-chevron-right me-2"></i>Home</Link></li>
                <li><Link to="/blog"><i className="fas fa-chevron-right me-2"></i>All Guides</Link></li>
                <li><Link to="/about"><i className="fas fa-chevron-right me-2"></i>About</Link></li>
                <li><Link to="/contact"><i className="fas fa-chevron-right me-2"></i>Contact</Link></li>
                <li><Link to="/privacy-policy"><i className="fas fa-chevron-right me-2"></i>Privacy Policy</Link></li>
                <li><Link to="/terms-conditions"><i className="fas fa-chevron-right me-2"></i>Terms and Conditions</Link></li>
                <li><Link to="/disclaimer"><i className="fas fa-chevron-right me-2"></i>Disclaimer</Link></li>
              </ul>
            </div>

            <div className="th-footer-links-col">
              <h5>Popular Guides</h5>
              <ul>
                <li><Link to="/user-guide"><i className="fas fa-chevron-right me-2"></i>Download Your Own Facebook Videos</Link></li>
                {popular.map((p) => (
                  <li key={p.slug}><Link to={`/blog/${p.slug}`}><i className="fas fa-chevron-right me-2"></i>{p.title}</Link></li>
                ))}
              </ul>
            </div>

            <div className="th-footer-contact-col">
              <h5>Good to Know</h5>
              <p className="th-footer-newsletter-text">
                {SITE_NAME} is independent and is not affiliated with, endorsed by or connected to Facebook or Meta
                Platforms, Inc. Facebook is a trademark of Meta. We do not offer tools for downloading other
                people&apos;s videos.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="th-footer-bottom">
        <div className="th-container">
          <div className="th-footer-bottom-inner">
            <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
            <div className="th-footer-bottom-links">
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms-conditions">Terms</Link>
              <Link to="/disclaimer">Disclaimer</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ScrollTopBtn() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  if (!visible) return null;

  return (
    <button
      className="th-scroll-top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
    >
      <i className="fas fa-chevron-up"></i>
    </button>
  );
}

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Layout({ children }) {
  return (
    <>
      <ScrollToTopOnRoute />
      <Navbar />
      <main style={{ minHeight: '100vh' }}>{children}</main>
      <Footer />
      <ScrollTopBtn />
    </>
  );
}

export function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route index path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/is-it-legal-to-download-facebook-videos-complete-guide" element={<BlogPostIsItLegalFacebookVideos />} />
        <Route path="/blog/understanding-facebook-video-formats-and-quality" element={<BlogPostUnderstandingFormatsQuality />} />
        <Route path="/blog/facebook-copyright-rules-explained-simple-guide-2026" element={<BlogPostFacebookCopyrightRules />} />
        <Route path="/blog/how-to-reuse-facebook-videos-for-content-creation-easy-guide" element={<BlogPostReuseFacebookVideos />} />
        <Route path="/blog/best-video-formats-for-editing-downloaded-fb-videos" element={<BlogPostBestVideoFormatsEditing />} />
        <Route path="/blog/can-you-use-downloaded-facebook-videos-on-youtube" element={<BlogPostCanYouUseDownloadedFacebookVideosYoutube />} />
        <Route path="/blog/how-to-convert-facebook-videos-into-reels-or-shorts-easy-guide" element={<BlogPostConvertFacebookVideosReelsShorts />} />
        <Route path="/blog/how-to-trim-and-edit-facebook-videos-after-download" element={<BlogPostTrimEditFacebookVideos />} />
        <Route path="/user-guide" element={<UserGuide />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return <Router><AppRoutes /></Router>;
}
