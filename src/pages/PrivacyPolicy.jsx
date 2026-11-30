import React from 'react';
import SEO from '../components/SEO';
import { buildPrivacyJsonLd } from '../data/pageSchemas';

function PrivacyPolicy() {
  const effectiveDate = 'April 27, 2026';

  return (
    <>
      <SEO
        title="Privacy Policy - FB Video Guides"
        description="How FB Video Guides collects, uses and protects information, including cookies, analytics and advertising partners such as Mediavine."
        keywords="fb video guides privacy policy, cookies, advertising, data protection"
        ogUrl="https://fbvideodownloaders.com/privacy-policy"
        jsonLd={buildPrivacyJsonLd()}
      />
      <div className="th-section" style={{ paddingTop: '120px' }}>
      <div className="th-container">
        <div className="th-section-header">
          <h1 className="th-section-title">Privacy Policy</h1>
          <p className="th-section-desc">
            Effective Date: {effectiveDate}
          </p>
        </div>

        <div className="row g-4 mt-4">
          <div className="col-lg-10 mx-auto">
            <div className="fb-tool-card">
              <h2>1. Overview</h2>
              <p>
                This Privacy Policy explains how FB Video Guides collects, uses, and protects information when you visit
                fbvideodownloaders.com. By using this website, you agree to this policy.
              </p>

              <h3 className="mt-4">2. Information We Collect</h3>
              <h4>2.1 Information You Submit</h4>
              <ul>
                <li>Name, email, and message details if you contact us</li>
                <li>Support requests or feedback you voluntarily provide</li>
              </ul>

              <h4 className="mt-3">2.2 Information Collected Automatically</h4>
              <ul>
                <li>IP address, browser type, operating system, and device type</li>
                <li>Visited pages, session duration, and basic usage events</li>
                <li>Referrer/entry pages and approximate region-level location</li>
                <li>Cookie and similar identifiers</li>
              </ul>

              <h3 className="mt-4">3. How We Use Information</h3>
              <ul>
                <li>Provide and maintain website functionality</li>
                <li>Improve performance, user experience, and content quality</li>
                <li>Respond to support requests and site feedback</li>
                <li>Prevent abuse, fraud, spam, and security issues</li>
                <li>Comply with legal obligations</li>
              </ul>

              <h3 className="mt-4">4. Cookies and Advertising</h3>
              <p>
                We use cookies for essential functionality, analytics, and ad delivery. Third-party vendors, including
                Google, may use cookies to serve ads based on your prior visits to this and other websites. You can
                manage cookie preferences through your browser settings and Google ad settings.
              </p>

              <h3 className="mt-4">Mediavine Programmatic Advertising (Ver 1.1)</h3>
              <p>The Website works with Mediavine to manage third-party interest-based advertising appearing on the Website. Mediavine serves content and advertisements when you visit the Website, which may use first and third-party cookies. A cookie is a small text file which is sent to your computer or mobile device (referred to in this policy as a &ldquo;device&rdquo;) by the web server so that a website can remember some information about your browsing activity on the Website.</p>
              <p>First party cookies are created by the website that you are visiting. A third-party cookie is frequently used in behavioral advertising and analytics and is created by a domain other than the website you are visiting. Third-party cookies, tags, pixels, beacons and other similar technologies (collectively, &ldquo;Tags&rdquo;) may be placed on the Website to monitor interaction with advertising content and to target and optimize advertising. Each internet browser has functionality so that you can block both first and third-party cookies and clear your browser&rsquo;s cache. The &quot;help&quot; feature of the menu bar on most browsers will tell you how to stop accepting new cookies, how to receive notification of new cookies, how to disable existing cookies and how to clear your browser&rsquo;s cache. For more information about cookies and how to disable them, you can consult the information at <a href="https://www.allaboutcookies.org/manage-cookies/" target="_blank" rel="noreferrer noopener nofollow">All About Cookies</a>.</p>
              <p>Without cookies you may not be able to take full advantage of the Website content and features. Please note that rejecting cookies does not mean that you will no longer see ads when you visit our Site. In the event you opt-out, you will still see non-personalized advertisements on the Website.</p>
              <p>The Website collects the following data using a cookie when serving personalized ads:</p>
              <ul>
                <li>IP Address</li>
                <li>Operating System type</li>
                <li>Operating System version</li>
                <li>Device Type</li>
                <li>Language of the website</li>
                <li>Web browser type</li>
                <li>Email (in hashed form)</li>
              </ul>
              <p>Mediavine Partners (companies listed below with whom Mediavine shares data) may also use this data to link to other end user information the partner has independently collected to deliver targeted advertisements. Mediavine Partners may also separately collect data about end users from other sources, such as advertising IDs or pixels, and link that data to data collected from Mediavine publishers in order to provide interest-based advertising across your online experience, including devices, browsers and apps. This data includes usage data, cookie information, device information, information about interactions between users and advertisements and websites, geolocation data, traffic data, and information about a visitor&rsquo;s referral source to a particular website. Mediavine Partners may also create unique IDs to create audience segments, which are used to provide targeted advertising.</p>
              <p>If you would like more information about this practice and to know your choices to opt-in or opt-out of this data collection, please visit <a href="https://thenai.org/opt-out/" target="_blank" rel="noreferrer noopener nofollow">National Advertising Initiative opt out page</a>. You may also visit <a href="http://optout.aboutads.info/#/" target="_blank" rel="noreferrer noopener nofollow">Digital Advertising Alliance website</a> and <a href="http://optout.networkadvertising.org/#" target="_blank" rel="noreferrer noopener nofollow">Network Advertising Initiative website</a> to learn more information about interest-based advertising. You may download the AppChoices app at <a href="https://youradchoices.com/appchoices" target="_blank" rel="noreferrer noopener nofollow">Digital Advertising Alliance&rsquo;s AppChoices app</a> to opt out in connection with mobile apps, or use the platform controls on your mobile device to opt out.</p>
              <p>For specific information about Mediavine Partners, the data each collects and their data collection and privacy policies, please visit <a href="https://www.mediavine.com/ad-partners/" target="_blank" rel="noreferrer noopener nofollow">Mediavine Partners</a>.</p>

              <h3 className="mt-4">5. Third-Party Services</h3>
              <p>
                We may use trusted third-party services such as analytics, hosting, and advertising providers. These
                providers may process data under their own privacy policies and legal requirements.
              </p>

              <h3 className="mt-4">6. Data Retention</h3>
              <p>
                We keep personal data only as long as needed for operational, legal, or support purposes.
              </p>

              <h3 className="mt-4">7. Data Security</h3>
              <p>
                We apply reasonable technical and organizational safeguards to protect information. No online service
                can guarantee absolute security, but we continuously work to reduce risk.
              </p>

              <h3 className="mt-4">8. Your Privacy Rights</h3>
              <p>Depending on your location, you may have rights to:</p>
              <ul>
                <li>Access, update, or request deletion of your personal data</li>
                <li>Request restrictions on certain processing</li>
                <li>Object to certain processing activities</li>
                <li>Withdraw consent where processing is consent-based</li>
              </ul>

              <h3 className="mt-4">9. Children's Privacy</h3>
              <p>
                This website is not intended for children under 13. We do not knowingly collect personal data from
                children. If you believe a child has submitted data, contact us and we will review and remove it when
                appropriate.
              </p>

              <h3 className="mt-4">10. Changes to This Privacy Policy</h3>
              <p>
                We may update this Privacy Policy from time to time. Any updates will be posted on this page with a
                revised effective date.
              </p>

              <h3 className="mt-4">11. Contact Us</h3>
              <p>
                For privacy questions or requests, visit our <a href="/contact">contact page</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}

export default PrivacyPolicy;

