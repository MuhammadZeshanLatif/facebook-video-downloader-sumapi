import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogPostsList';

export const HOME_UPDATED = '2026-11-30';

const TOC = [
  { id: 'old-downloader', label: 'Looking for the old downloader?' },
  { id: 'quick-answer', label: 'The short answer' },
  { id: 'real-situations', label: 'Situations we hear about most' },
  { id: 'why-quality-drops', label: 'Why your video looks worse after Facebook' },
  { id: 'before-you-repost', label: 'Checklist before you repost anywhere' },
  { id: 'sizes', label: 'Sizes for each platform' },
  { id: 'mistakes', label: 'Mistakes we keep seeing' },
  { id: 'where-next', label: 'Where to go next' },
];

const SIZES = [
  ['Facebook and Instagram Reels', '9:16', '1080 x 1920', 'Keep text away from the bottom fifth, where captions and buttons sit.'],
  ['YouTube Shorts', '9:16', '1080 x 1920', 'Shorts can run up to three minutes, but the first two seconds decide everything.'],
  ['Facebook or Instagram feed', '4:5', '1080 x 1350', 'Takes more screen space than square and still fits on desktop.'],
  ['Square posts and ads', '1:1', '1080 x 1080', 'Safe choice when one file has to work in many places.'],
  ['YouTube and websites', '16:9', '1920 x 1080', 'Use the original horizontal file. Do not stretch a vertical clip.'],
];

function HomeGuide() {
  const popular = BLOG_POSTS.slice(0, 6);
  const updated = new Date(HOME_UPDATED).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <section className="th-section blog-article-page" style={{ paddingTop: '1rem' }}>
      <div className="th-container">
        <div className="row g-4 blog-article-row">
          <div className="col-lg-8 col-xl-9 order-2 order-lg-1">
            <article className="blog-article-card fb-tool-card">
              <header className="blog-article-header">
                <p className="blog-article-meta">
                  <span className="blog-article-meta-item">
                    <i className="fas fa-user-pen" aria-hidden="true" /> FB Video Guides editorial team
                  </span>
                  <span className="blog-article-meta-item">
                    <i className="fas fa-calendar-alt" aria-hidden="true" /> Updated {updated}
                  </span>
                  <span className="blog-article-meta-item">
                    <i className="fas fa-clock" aria-hidden="true" /> 9 min read
                  </span>
                </p>
                <h2 className="blog-article-h1">Saving and Reusing Your Facebook Videos: A Practical Guide</h2>
              </header>

              <div className="blog-article-body">
                <h2 id="old-downloader">Looking for the old downloader?</h2>
                <p>
                  If you have been here before, you probably remember a box where you pasted a Facebook link. We took it
                  down. The reason is simple: most of the links people pasted were videos that belonged to someone else,
                  and Facebook&apos;s rules (and copyright law in most countries) do not allow copying those without the
                  owner&apos;s permission. We did not want to keep running something that put our visitors, and the people
                  who made those videos, in a bad spot.
                </p>
                <p>
                  The good news is that most of you were not trying to take anyone&apos;s work. The messages we got were
                  from people who wanted their own video back: a shop owner who lost the original file, a parent who
                  filmed a school play, a pastor who streams every Sunday. For all of those, Facebook already has an
                  official way to get the file. This page explains it, along with everything we have learned about
                  reusing video without losing quality or getting a copyright strike.
                </p>

                <h2 id="quick-answer">The short answer</h2>
                <p>There are three legitimate ways to keep a Facebook video, depending on whose video it is:</p>
                <ul>
                  <li>
                    <strong>Your own video, one at a time:</strong> open the post, tap the three dots and choose{' '}
                    <em>Download video</em>. This is the fastest option and works best on facebook.com in a browser.
                  </li>
                  <li>
                    <strong>All of your videos at once:</strong> use <em>Download your information</em> in Accounts
                    Center, pick Posts and set media quality to High. Facebook sends you a ZIP file.
                  </li>
                  <li>
                    <strong>Someone else&apos;s video:</strong> tap <em>Save</em> to keep it in your Saved list inside
                    Facebook, or message the creator and ask for the file. In our experience most small creators say yes
                    if you ask politely and promise to credit them.
                  </li>
                </ul>
                <p>
                  The full click-by-click steps, including Pages and live videos, are in our{' '}
                  <Link to="/user-guide">guide to downloading your own Facebook videos</Link>.
                </p>

                <h2 id="real-situations">Situations we hear about most</h2>
                <h3>&quot;My phone broke and the only copy is on Facebook&quot;</h3>
                <p>
                  This is the most common one by far. Use Download your information and choose High quality, not the
                  default. You will not get your original camera file back, because Facebook compresses everything on
                  upload, but you will get the best copy Facebook kept. Do it soon: if the post is ever deleted, the
                  video goes with it.
                </p>
                <h3>&quot;I posted a Reel for my business and want it on Instagram and YouTube too&quot;</h3>
                <p>
                  If you still have the file you edited, use that, not a download from Facebook. Every time a video is
                  downloaded and uploaded again it gets compressed again, and after two or three rounds faces start to
                  look smeared. If you only have the Facebook copy, download it once, keep that file as your master and
                  export each platform version from it.
                </p>
                <h3>&quot;My cousin posted the wedding video and I want a copy&quot;</h3>
                <p>
                  Ask your cousin to send you the file directly. It sounds obvious, but it gives you a much better copy
                  than anything taken from the post, and it is their video to share. A shared Google Drive or Dropbox
                  link keeps the full quality; sending through a chat app usually shrinks it.
                </p>
                <h3>&quot;We stream services or classes live every week&quot;</h3>
                <p>
                  Wait until the replay finishes processing, then download it from your Page with the three-dot menu.
                  Groups that stream every week often set a monthly reminder to request an archive of everything, so
                  nothing is lost if the Page has a problem later.
                </p>

                <h2 id="why-quality-drops">Why your video looks worse after Facebook</h2>
                <p>
                  People are often surprised that the file they get back looks softer than the one they uploaded. That
                  is normal. Facebook re-encodes every video so it plays smoothly on slow connections, and the copy you
                  download is that re-encoded version. A few things make the difference smaller:
                </p>
                <ul>
                  <li>Upload from a computer or on Wi-Fi when you can. On mobile data the app may send a lighter file.</li>
                  <li>Check the Media settings in the Facebook app and make sure video uploads are not set to save data.</li>
                  <li>Export from your editor at the size you actually need. A 4K upload does not look better on a phone feed, it just gets compressed harder.</li>
                  <li>Always keep the original recording somewhere safe. Facebook is a place to share, not a backup.</li>
                </ul>
                <p>
                  We go deeper into resolution, bitrate and formats in{' '}
                  <Link to="/blog/understanding-facebook-video-formats-and-quality">Understanding Facebook Video Formats and Quality</Link>.
                </p>

                <h2 id="before-you-repost">Checklist before you repost anywhere</h2>
                <p>
                  Before a video goes from Facebook to YouTube, TikTok or a client&apos;s website, run through these
                  questions. They take a minute and they prevent most of the problems people write to us about.
                </p>
                <ol>
                  <li>
                    <strong>Did you make every part of it?</strong> Clips you filmed are fine. Footage from news
                    channels, films or other creators is not yours to reuse without permission.
                  </li>
                  <li>
                    <strong>Where is the music from?</strong> Songs from Facebook&apos;s Sound Collection are licensed
                    for use on Facebook and Instagram. Take the same video to YouTube and the music can trigger a claim.
                    Swap it for a track licensed for that platform.
                  </li>
                  <li>
                    <strong>Is everyone in it okay with it?</strong> A video of customers, students or children that was
                    fine in a private group may not be fine on a public channel.
                  </li>
                  <li>
                    <strong>Is there a watermark or another app&apos;s logo?</strong> Remove it by re-exporting from your
                    original project, not by cropping. Instagram and YouTube both push down videos carrying other
                    platforms&apos; marks.
                  </li>
                  <li>
                    <strong>Did you credit collaborators?</strong> Tag the editor, the location or the guest. It costs
                    nothing and keeps relationships good.
                  </li>
                </ol>
                <p>
                  For the rules in more detail, read{' '}
                  <Link to="/blog/facebook-copyright-rules-explained-simple-guide-2026">Facebook Copyright Rules Explained</Link>{' '}
                  and <Link to="/blog/can-you-use-downloaded-facebook-videos-on-youtube">Can You Use Downloaded Facebook Videos on YouTube?</Link>
                </p>

                <h2 id="sizes">Sizes for each platform</h2>
                <p>
                  Most reposting problems are really sizing problems: black bars, cut-off heads, or captions hidden behind
                  buttons. These are the sizes we use and recommend.
                </p>
                <div style={{ overflowX: 'auto', marginBottom: '1.25rem' }}>
                  <table className="table table-bordered align-middle" style={{ minWidth: '560px', fontSize: '0.95rem' }}>
                    <thead>
                      <tr>
                        <th scope="col">Where it goes</th>
                        <th scope="col">Ratio</th>
                        <th scope="col">Pixels</th>
                        <th scope="col">Tip</th>
                      </tr>
                    </thead>
                    <tbody>
                      {SIZES.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell) => <td key={cell}>{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  Turning a horizontal video into a vertical one takes more than a crop. Our{' '}
                  <Link to="/blog/how-to-convert-facebook-videos-into-reels-or-shorts-easy-guide">Reels and Shorts guide</Link>{' '}
                  shows how to pick the moments that work vertically and keep the subject centred.
                </p>

                <h2 id="mistakes">Mistakes we keep seeing</h2>
                <ul>
                  <li>
                    <strong>Downloading the same video again and again.</strong> Each round of compression costs quality.
                    Download once, save that file, and work from it.
                  </li>
                  <li>
                    <strong>Using &quot;free downloader&quot; apps.</strong> Many are packed with ads, ask for access to
                    your Facebook account or install things you did not ask for. For your own videos you never need them.
                  </li>
                  <li>
                    <strong>Posting the full video everywhere.</strong> A 20-minute Facebook Live rarely works as a
                    20-minute YouTube upload. Cut the best two or three minutes, or split it into short clips.
                  </li>
                  <li>
                    <strong>Forgetting captions.</strong> A large share of people watch social video with the sound off.
                    Burned-in or uploaded captions keep them watching.
                  </li>
                  <li>
                    <strong>Deleting the Facebook post before saving the video.</strong> Once a post is deleted, the
                    video is gone from your archive too.
                  </li>
                </ul>
                <p>
                  If you are new to editing, start with{' '}
                  <Link to="/blog/how-to-trim-and-edit-facebook-videos-after-download">How to Trim and Edit Facebook Videos</Link>.
                  It covers free tools for phone and computer.
                </p>

                <h2 id="where-next">Where to go next</h2>
                <p>
                  Pick the guide that matches what you are trying to do today. Every article is written in plain
                  language, and we update them when Facebook moves things around. If a step does not match your screen,
                  tell us through the <Link to="/contact">contact page</Link> and we will check it.
                </p>
                <ul>
                  <li><Link to="/user-guide">How to Download Your Own Facebook Videos (Official Methods)</Link></li>
                  {popular.map((p) => (
                    <li key={p.slug}><Link to={`/blog/${p.slug}`}>{p.title}</Link></li>
                  ))}
                </ul>
              </div>
            </article>
          </div>

          <aside className="col-lg-4 col-xl-3 blog-article-aside order-1 order-lg-2" aria-label="Page sidebar">
            <div className="blog-sidebar-sticky">
              <div className="fb-tool-card blog-sidebar-card">
                <h2 className="blog-sidebar-title">
                  <i className="fas fa-list-ul me-2" aria-hidden="true" />
                  On this page
                </h2>
                <nav aria-label="Table of contents">
                  <ol className="blog-toc-list">
                    {TOC.map((item) => (
                      <li key={item.id}>
                        <a href={`#${item.id}`}>{item.label}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
              <div className="fb-tool-card blog-sidebar-card">
                <h2 className="blog-sidebar-title">
                  <i className="fas fa-star me-2" aria-hidden="true" />
                  Start with these
                </h2>
                <ul className="blog-sidebar-posts">
                  <li><Link to="/user-guide">Download Your Own Facebook Videos</Link></li>
                  {popular.slice(0, 4).map((p) => (
                    <li key={p.slug}>
                      <Link to={`/blog/${p.slug}`}>{p.title}</Link>
                      <span className="blog-sidebar-date">{p.category}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default HomeGuide;
