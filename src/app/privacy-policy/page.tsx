import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "GamePortal Privacy Policy - Learn how we collect, use, and protect your data.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: "Privacy Policy" }]} />
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>

      <div className="prose prose-gray max-w-none">
        <p className="text-gray-600">
          Last updated: {new Date().getFullYear()}
        </p>

        <h2>1. Introduction</h2>
        <p>
          GamePortal (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy. This Privacy
          Policy explains how we collect, use, disclose, and safeguard your
          information when you visit our website.
        </p>

        <h2>2. Information We Collect</h2>
        <h3>Automatically Collected Information</h3>
        <p>
          When you visit GamePortal, certain information is automatically
          collected by our servers and analytics providers, including:
        </p>
        <ul>
          <li>Browser type and version</li>
          <li>Device type and operating system</li>
          <li>Pages visited and time spent on each page</li>
          <li>Referral source</li>
          <li>IP address (anonymized)</li>
        </ul>

        <h3>Cookies</h3>
        <p>
          We use cookies and similar tracking technologies to enhance your
          browsing experience. Cookies are small text files stored on your
          device that help us remember your preferences and understand how you
          use our site. You can control cookie settings through your browser
          preferences.
        </p>

        <h2>3. How We Use Your Information</h2>
        <p>We use collected information to:</p>
        <ul>
          <li>Provide and maintain our gaming platform</li>
          <li>Improve user experience and site performance</li>
          <li>Analyze usage patterns and trends</li>
          <li>Detect and prevent technical issues</li>
          <li>Comply with legal obligations</li>
        </ul>

        <h2>4. Analytics</h2>
        <p>
          We use analytics services to understand how visitors interact with our
          website. These services may collect anonymous data about your browsing
          behavior. We do not sell or share personal information with third
          parties for marketing purposes.
        </p>

        <h2>5. Advertising</h2>
        <p>
          Our platform may display advertisements from third-party ad networks.
          These networks may use cookies and similar technologies to serve
          relevant advertisements. We do not control the data collection
          practices of these third parties.
        </p>

        <h2>6. Third-Party Content</h2>
        <p>
          Our website includes links to third-party websites and embedded
          content from external sources. We are not responsible for the privacy
          practices of these third parties. We encourage you to review their
          privacy policies.
        </p>

        <h2>7. Data Security</h2>
        <p>
          We implement reasonable security measures to protect your information
          from unauthorized access, alteration, disclosure, or destruction.
          However, no method of transmission over the Internet is 100% secure.
        </p>

        <h2>8. Children&apos;s Privacy</h2>
        <p>
          GamePortal is not directed at children under 13. We do not knowingly
          collect personal information from children. If you believe a child has
          provided us with personal data, please contact us.
        </p>

        <h2>9. Your Rights</h2>
        <p>
          Depending on your jurisdiction, you may have rights regarding your
          personal data, including:
        </p>
        <ul>
          <li>Access to your personal data</li>
          <li>Correction of inaccurate data</li>
          <li>Deletion of your data</li>
          <li>Objection to processing</li>
          <li>Data portability</li>
        </ul>

        <h2>10. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Changes will be
          posted on this page with an updated date. We encourage you to review
          this policy periodically.
        </p>

        <h2>11. Contact</h2>
        <p>
          If you have questions about this Privacy Policy, please contact us
          through our <a href="/contact">contact page</a>.
        </p>
      </div>
    </div>
  );
}
