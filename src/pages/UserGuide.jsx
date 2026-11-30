import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import {
  buildUserGuideJsonLd,
  USER_GUIDE_DESC,
  USER_GUIDE_FAQS,
  USER_GUIDE_TITLE,
} from '../data/pageSchemas';

const TOC = [
  { id: 'before-you-start', label: 'Before you start' },
  { id: 'single-video', label: 'Method 1: Download one video' },
  { id: 'all-videos', label: 'Method 2: Download all your videos' },
  { id: 'page-videos', label: 'Videos on a Facebook Page' },
  { id: 'others-videos', label: 'What about other people\'s videos?' },
  { id: 'after-download', label: 'After you download' },
  { id: 'faq', label: 'FAQ' },
];

const SINGLE_STEPS = [
  {
    icon: 'fas fa-user',
    num: '01',
    title: 'Open your video',
    desc: 'Go to your profile, open the Videos or Reels tab, and click a video that you uploaded yourself.',
  },
  {
    icon: 'fas fa-ellipsis',
    num: '02',
    title: 'Open the post menu',
    desc: 'Click or tap the three-dot menu at the top right of the post or video player.',
  },
  {
    icon: 'fas fa-download',
    num: '03',
    title: 'Choose Download video',
    desc: 'Select Download video. The MP4 file is saved to your Downloads folder, or to your camera roll on a phone.',
  },
];

function UserGuide() {
  return (
    <>
      <SEO
        title={`${USER_GUIDE_TITLE} | FB Video Guides`}
        description={USER_GUIDE_DESC}
        keywords="download your own facebook videos, facebook download video option, download your information facebook videos, back up facebook videos, save facebook page videos"
        ogUrl="https://fbvideodownloaders.com/user-guide"
        jsonLd={buildUserGuideJsonLd()}
      />

      <div className="th-section" style={{ paddingTop: '120px', paddingBottom: '2rem' }}>
        <div className="th-container">
          <nav className="blog-breadcrumb" aria-label="Breadcrumb">
            <ol className="blog-breadcrumb-list">
              <li><Link to="/">Home</Link></li>
              <li aria-current="page">Download Your Own Videos</li>
            </ol>
          </nav>

          <div className="th-section-header">
            <h1 className="th-section-title">
              How to Download Your Own <span className="th-gradient-text">Facebook Videos</span> (Official Methods)
            </h1>
            <p className="th-section-desc">
              Facebook already gives you two built-in ways to get copies of the videos you uploaded: a Download video
              option on each of your posts, and a full archive through Download your information. This guide covers
              both, on phone and desktop, with no third-party apps or websites.
            </p>
          </div>

          <div className="fb-content-card mb-4">
            <h2 className="h5">On this page</h2>
            <ul className="fb-bullet-list">
              {TOC.map((t) => (
                <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>
              ))}
            </ul>
          </div>

          <div className="fb-guide-content">
            <section id="before-you-start" className="fb-content-card mb-4">
              <h2>Before you start</h2>
              <p>
                The methods below only work for videos that belong to your account or to a Page you manage. That is by
                design: Facebook protects every creator&apos;s uploads in the same way it protects yours. Before you
                begin, check three things:
              </p>
              <ul className="fb-bullet-list">
                <li>You are logged in to the account that posted the video.</li>
                <li>You have enough free storage. A ten-minute HD video can be several hundred megabytes.</li>
                <li>You are on a stable Wi-Fi connection if you plan to request a large archive.</li>
              </ul>
              <p>
                Facebook updates its menus from time to time, so the exact wording on your screen may be slightly
                different. The options described here have kept the same names for a long time, which makes them easy to
                find with the search box in Settings.
              </p>
            </section>

            <section id="single-video" className="fb-content-card mb-4">
              <h2>Method 1: Download one video from your post</h2>
              <p>
                This is the fastest way to grab a single video, for example when you want to edit a clip into a Reel or
                send the original file to a client.
              </p>
            </section>
          </div>

          <div className="th-steps-grid mb-4">
            {SINGLE_STEPS.map((step, index) => (
              <div key={step.num} className="th-step-card">
                <div className="th-step-num">{step.num}</div>
                <div className="th-step-icon-wrap">
                  <i className={step.icon} aria-hidden="true"></i>
                </div>
                <h3 className="th-step-title">{step.title}</h3>
                <p className="th-step-desc">{step.desc}</p>
                {index < SINGLE_STEPS.length - 1 && (
                  <div className="th-step-arrow">
                    <i className="fas fa-chevron-right" aria-hidden="true"></i>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="fb-guide-content">
            <div className="fb-content-card mb-4">
              <h3>On a computer</h3>
              <p>
                The option is easiest to find on facebook.com in a desktop browser. Open the video so it plays in the
                large viewer, then use the three-dot menu next to the post. If you only see options such as Edit post
                or Move to archive, open the video in its own page by clicking the time stamp under your name and check
                the menu again.
              </p>
              <h3>On a phone</h3>
              <p>
                In the Facebook app, tap the three dots on your video post. On many of your own videos you will see
                Download video or Save to device. If it is missing, open facebook.com in your phone browser and request
                the desktop site, or use Method 2 below, which works for every video on your account.
              </p>
              <h3>Live videos</h3>
              <p>
                After a live broadcast ends, Facebook needs some time to process the recording. Wait until the replay
                is available on your profile, then use the same menu.
              </p>
            </div>

            <section id="all-videos" className="fb-content-card mb-4">
              <h2>Method 2: Download all your videos with Download your information</h2>
              <p>
                If you want a backup of everything, or the Download video option does not appear, use Facebook&apos;s
                export tool. It packages your posts, photos and videos into files that you can save to your computer.
              </p>
              <ol className="fb-bullet-list">
                <li>Open Facebook and go to <strong>Settings and privacy</strong>, then <strong>Settings</strong>.</li>
                <li>Open <strong>Accounts Center</strong> and select <strong>Your information and permissions</strong>.</li>
                <li>Choose <strong>Download your information</strong>, then <strong>Download or transfer information</strong>.</li>
                <li>Pick your Facebook profile and choose <strong>Specific types of information</strong>.</li>
                <li>Select <strong>Posts</strong>, which includes the photos and videos you shared. Add <strong>Reels</strong> if you see it listed separately.</li>
                <li>Choose <strong>Download to device</strong>, then set the date range, the format (HTML is easiest to browse) and <strong>Media quality: High</strong>.</li>
                <li>Click <strong>Create files</strong>. Facebook emails you and sends a notification when the archive is ready.</li>
                <li>Return to Download your information, open the available downloads and save the ZIP file. Unzip it to find your video files.</li>
              </ol>
              <p>
                Large libraries can take a while to prepare, and the download link only stays active for a few days, so
                save the files soon after you get the notification. Keep the ZIP somewhere safe: it can contain private
                information such as messages if you selected them.
              </p>
            </section>

            <section id="page-videos" className="fb-content-card mb-4">
              <h2>Videos on a Facebook Page you manage</h2>
              <p>
                If the video was published on a business or community Page, switch into the Page profile first. Admins
                can use the same three-dot menu on Page posts, and Meta Business Suite lists every Page video under
                Content, where you can open each post and download the original. For many Page videos at once, request
                an archive from the Page&apos;s own Download your information settings.
              </p>
            </section>

            <section id="others-videos" className="fb-content-card mb-4">
              <h2>What about other people&apos;s videos?</h2>
              <p>
                Facebook does not offer a download button for videos posted by other accounts, and its Terms of Service
                do not allow collecting other people&apos;s content with automated tools. Copying someone else&apos;s
                video can also infringe their copyright. If you want to keep a video you like, you have two safe options:
              </p>
              <ul className="fb-bullet-list">
                <li><strong>Save it inside Facebook.</strong> Tap the three dots and choose Save video. It appears in your Saved list for as long as the creator keeps it online.</li>
                <li><strong>Ask the creator.</strong> Send a message asking for the original file and written permission to use it. Most creators are happy to share when they get credit.</li>
              </ul>
              <p>
                For more detail, read our guides on{' '}
                <Link to="/blog/facebook-copyright-rules-explained-simple-guide-2026">Facebook copyright rules</Link> and{' '}
                <Link to="/blog/is-it-legal-to-download-facebook-videos-complete-guide">whether downloading Facebook videos is legal</Link>.
              </p>
            </section>

            <section id="after-download" className="fb-content-card mb-4">
              <h2>After you download: what to do next</h2>
              <ul className="fb-bullet-list">
                <li>Check the resolution and sound first. Our guide to <Link to="/blog/understanding-facebook-video-formats-and-quality">Facebook video formats and quality</Link> explains why the file may be smaller than your original upload.</li>
                <li>Cut and tidy the clip with a free editor using our <Link to="/blog/how-to-trim-and-edit-facebook-videos-after-download">trimming and editing guide</Link>.</li>
                <li>Turn long videos into vertical clips with the <Link to="/blog/how-to-convert-facebook-videos-into-reels-or-shorts-easy-guide">Reels and Shorts guide</Link>.</li>
                <li>Pick the right export settings with <Link to="/blog/best-video-formats-for-editing-downloaded-fb-videos">our format comparison</Link>.</li>
                <li>Plan where each version will go with our <Link to="/blog/how-to-reuse-facebook-videos-for-content-creation-easy-guide">content repurposing guide</Link>.</li>
              </ul>
            </section>

            <section id="faq" className="fb-content-card mb-4">
              <h2>Frequently asked questions</h2>
              <dl className="blog-faq-dl">
                {USER_GUIDE_FAQS.map((f) => (
                  <React.Fragment key={f.q}>
                    <dt>{f.q}</dt>
                    <dd>{f.a}</dd>
                  </React.Fragment>
                ))}
              </dl>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

export default UserGuide;
