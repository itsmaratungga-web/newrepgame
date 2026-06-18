import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "GamePortal Terms of Service - Rules and guidelines for using our gaming platform.",
};

export default function TermsOfServicePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: "Terms of Service" }]} />
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Terms of Service
      </h1>

      <div className="prose prose-gray max-w-none">
        <p className="text-gray-600">
          Last updated: {new Date().getFullYear()}
        </p>

        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using GamePortal, you agree to be bound by these Terms
          of Service. If you do not agree, please do not use our platform.
        </p>

        <h2>2. Description of Service</h2>
        <p>
          GamePortal provides a platform for discovering and playing HTML5
          browser-based games. Games are hosted by third-party providers and are
          accessed through links to external websites.
        </p>

        <h2>3. User Responsibilities</h2>
        <ul>
          <li>Use the platform in compliance with all applicable laws</li>
          <li>Not engage in any activity that disrupts or interferes with the service</li>
          <li>Not attempt to gain unauthorized access to any part of the platform</li>
          <li>Not use the platform for any illegal or unauthorized purpose</li>
        </ul>

        <h2>4. Intellectual Property</h2>
        <p>
          The GamePortal name, logo, and platform design are our intellectual
          property. Games displayed on our platform are owned by their respective
          developers and publishers.
        </p>

        <h2>5. Third-Party Links</h2>
        <p>
          Our platform contains links to third-party websites where games are
          hosted. We are not responsible for the content, privacy practices, or
          availability of these external sites.
        </p>

        <h2>6. Disclaimer of Warranties</h2>
        <p>
          GamePortal is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without warranties
          of any kind, either express or implied. We do not guarantee that the
          service will be uninterrupted or error-free.
        </p>

        <h2>7. Limitation of Liability</h2>
        <p>
          GamePortal shall not be liable for any indirect, incidental, special,
          consequential, or punitive damages arising from your use of the
          platform.
        </p>

        <h2>8. Changes to Terms</h2>
        <p>
          We reserve the right to modify these terms at any time. Changes take
          effect immediately upon posting. Continued use of the platform after
          changes constitutes acceptance of the new terms.
        </p>

        <h2>9. Contact</h2>
        <p>
          For questions about these terms, please contact us through our{" "}
          <a href="/contact">contact page</a>.
        </p>
      </div>
    </div>
  );
}
