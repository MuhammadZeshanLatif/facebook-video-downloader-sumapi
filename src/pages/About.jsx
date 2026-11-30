import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { buildAboutJsonLd } from '../data/pageSchemas';

function About() {
  return (
    <>
      <SEO
        title="About FB Video Guides | Who We Are and How We Write"
        description="Learn who writes FB Video Guides and why we publish free, practical guides for Facebook video creators."
        keywords="about fb video guides, facebook video guides, facebook creator guides"
        ogUrl="https://fbvideodownloaders.com/about"
        jsonLd={buildAboutJsonLd()}
      />
      <div className="th-section" style={{ paddingTop: '120px' }}>
        <div className="th-container">
          <div className="th-section-header">
            <h1 className="th-section-title">About FB Video Guides</h1>
            <p className="th-section-desc">
              We publish free, practical guides for people who create and share videos on Facebook.
            </p>
          </div>

          <div className="row g-4 mt-2">
            <div className="col-lg-8 mx-auto">
              <div className="row g-3 mb-4">
                {[
                  { icon: 'fa-book-open', title: 'Step-by-step guides', desc: 'Clear instructions written for beginners, with the exact menu names you will see.' },
                  { icon: 'fa-mobile-screen-button', title: 'Tested on real devices', desc: 'We check every guide on the Facebook app and website before we publish it.' },
                  { icon: 'fa-scale-balanced', title: 'Rights first', desc: 'We only show methods that respect creators, copyright and Facebook\'s terms.' },
                  { icon: 'fa-rotate', title: 'Kept up to date', desc: 'When Facebook changes a screen or setting, we update the guide.' },
                ].map((item) => (
                  <div key={item.title} className="col-sm-6">
                    <div className="text-center p-3" style={{ background: 'var(--th-bg-alt)', borderRadius: '12px', height: '100%' }}>
                      <i className={`fas ${item.icon} mb-2`} style={{ fontSize: '1.5rem', color: 'var(--th-primary)' }} aria-hidden="true"></i>
                      <h2 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.4rem' }}>{item.title}</h2>
                      <p className="small text-muted mb-0">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="fb-tool-card">
                <h2>What is FB Video Guides?</h2>
                <p>
                  FB Video Guides is an independent website for Facebook video creators, small businesses and community
                  Page managers. We explain how to save your own uploads with Facebook&apos;s official tools, how to edit
                  and trim clips, how to turn long videos into Reels and Shorts, which formats to export, and how
                  copyright works when you reuse video content.
                </p>

                <h2 className="mt-4">Why this website exists</h2>
                <p>
                  Creators often want to reuse their best Facebook videos on other platforms or keep a backup, but the
                  official options are hidden in different menus and change often. Search results for this topic are full
                  of downloader sites that ignore creators&apos; rights and show aggressive ads. We started this site to
                  give clear, honest answers instead: use the official options for your own content, and ask for
                  permission before you use anyone else&apos;s.
                </p>

                <h2 className="mt-4">What we do not do</h2>
                <p>
                  We do not offer tools for downloading other people&apos;s Facebook videos, and we do not ask for your
                  Facebook login. Our guides point you to Facebook&apos;s own features and to free, well-known editing
                  software.
                </p>

                <h2 className="mt-4">Editorial standards</h2>
                <ul>
                  <li>Every guide is written by our team and tested on current versions of the Facebook app and website.</li>
                  <li>We update articles when Facebook changes its menus, export options or policies.</li>
                  <li>We link to official policy pages when a topic involves copyright or terms of service.</li>
                  <li>Our articles are general information, not legal advice. For a specific legal question, talk to a qualified lawyer.</li>
                  <li>Each article shows its publish date so you know how current it is.</li>
                </ul>

                <h2 className="mt-4">Advertising</h2>
                <p>
                  The site is free to read. To cover hosting and writing costs we may show ads from advertising partners.
                  Ads never decide what we write, and you can read how ads and cookies work in our{' '}
                  <Link to="/privacy-policy">Privacy Policy</Link>.
                </p>

                <h2 className="mt-4">Independence and trademark notice</h2>
                <p>
                  FB Video Guides is not affiliated with, endorsed by or sponsored by Facebook or Meta Platforms, Inc.
                  Facebook is a trademark of Meta Platforms, Inc. Other brand names are used only to describe products.
                </p>

                <h2 className="mt-4">Contact us</h2>
                <p>
                  Questions, corrections or guide ideas are welcome on our <Link to="/contact">contact page</Link>. New
                  here? Start with <Link to="/user-guide">how to download your own Facebook videos</Link>, or browse
                  all <Link to="/blog">guides</Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
