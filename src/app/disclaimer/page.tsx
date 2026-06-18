import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "GamePortal Disclaimer - Important information about our gaming platform.",
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: "Disclaimer" }]} />
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Disclaimer</h1>

      <div className="prose prose-gray max-w-none">
        <h2>1. Game Ownership</h2>
        <p>
          All games featured on GamePortal are the property of their respective
          owners, developers, and publishers. GamePortal does not claim ownership
          of any games displayed on our platform.
        </p>

        <h2>2. Content As-Is</h2>
        <p>
          The games and content on GamePortal are provided &ldquo;as is&rdquo; without any
          warranties of any kind. We do not guarantee the accuracy, completeness,
          or reliability of any game or content on our platform.
        </p>

        <h2>3. No Warranties</h2>
        <p>
          GamePortal makes no representations or warranties of any kind, express
          or implied, regarding the operation of our platform or the information,
          content, or materials included. You expressly agree that your use of
          our platform is at your sole risk.
        </p>

        <h2>4. External Links</h2>
        <p>
          Our platform provides links to external websites where games are hosted.
          We have no control over the content, privacy policies, or practices of
          these third-party sites and assume no responsibility for them.
        </p>

        <h2>5. Limitation of Liability</h2>
        <p>
          In no event shall GamePortal be liable for any damages arising out of
          the use or inability to use our platform, including but not limited to
          direct, indirect, incidental, punitive, and consequential damages.
        </p>

        <h2>6. Changes</h2>
        <p>
          We reserve the right to modify this disclaimer at any time. Changes
          will be posted on this page.
        </p>
      </div>
    </div>
  );
}
