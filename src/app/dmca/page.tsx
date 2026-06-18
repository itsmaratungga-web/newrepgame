import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "DMCA Policy",
  description:
    "GamePortal DMCA Policy - Copyright notice and removal request process.",
};

export default function DmcaPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb items={[{ label: "DMCA" }]} />
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        DMCA Policy
      </h1>

      <div className="prose prose-gray max-w-none">
        <h2>Copyright Notice</h2>
        <p>
          GamePortal respects the intellectual property rights of others and
          expects our users to do the same. In accordance with the Digital
          Millennium Copyright Act (DMCA), we will respond promptly to notices
          of alleged copyright infringement.
        </p>

        <h2>Filing a DMCA Notice</h2>
        <p>
          If you believe that your copyrighted work has been copied in a way
          that constitutes copyright infringement, please provide our designated
          copyright agent with the following information:
        </p>
        <ol>
          <li>
            A physical or electronic signature of the copyright owner or a person
            authorized to act on their behalf
          </li>
          <li>
            Identification of the copyrighted work claimed to have been infringed
          </li>
          <li>
            Identification of the material that is claimed to be infringing,
            including sufficient information to locate the material
          </li>
          <li>
            Your contact information, including address, telephone number, and
            email address
          </li>
          <li>
            A statement that you have a good faith belief that use of the
            material is not authorized by the copyright owner
          </li>
          <li>
            A statement, made under penalty of perjury, that the information
            provided is accurate and that you are authorized to act on behalf of
            the copyright owner
          </li>
        </ol>

        <h2>Submit a DMCA Notice</h2>
        <p>
          Please send your DMCA notice to our designated copyright agent:
        </p>
        <p>
          <strong>Email:</strong> dmca@gameportal.com
        </p>
        <p>
          <strong>Mailing Address:</strong>
          <br />
          GamePortal DMCA Agent
          <br />
          [Address]
        </p>

        <h2>Counter-Notice</h2>
        <p>
          If you believe that material you posted was removed or access to it
          was disabled by mistake or misidentification, you may file a
          counter-notice with the following information:
        </p>
        <ol>
          <li>Your physical or electronic signature</li>
          <li>Identification of the material that was removed</li>
          <li>
            A statement under penalty of perjury that you have a good faith
            belief that the material was removed as a result of mistake or
            misidentification
          </li>
          <li>Your name, address, telephone number, and email address</li>
          <li>
            A statement that you consent to the jurisdiction of the federal
            court in your district
          </li>
        </ol>

        <h2>Repeat Infringers</h2>
        <p>
          GamePortal reserves the right to terminate accounts or access of users
          who are repeat infringers of copyright.
        </p>
      </div>
    </div>
  );
}
