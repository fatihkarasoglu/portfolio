import type { Metadata } from "next";
import PastPortLegalLayout from "@/components/PastPortLegalLayout";

export const metadata: Metadata = {
  title: "PastPort — Terms and Conditions",
  description:
    "PastPort mobile application terms and conditions, daily discovery limits, intellectual property, and account rules.",
  robots: { index: false, follow: false },
};

export default function TermsAndConditions() {
  return (
    <PastPortLegalLayout
      lang="en"
      currentPage="terms"
      title="PastPort Terms and Conditions"
      subtitle="Last Updated: December 18, 2026"
    >
      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          1. Acceptance of Terms
        </h2>
        <p>
          By downloading, installing, or using the PastPort mobile application,
          you confirm that you have read, understood, and agreed to be bound by
          these Terms and Conditions. If you do not agree with any part of these
          terms, please discontinue use of the App.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          2. Nature of Service and Disclaimer
        </h2>
        <p className="mb-4">
          PastPort is an educational, cultural, and discovery-focused mobile
          application that provides AI-assisted content about the historical and
          cultural atmosphere of user-selected locations and years.
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            <strong className="text-gray-900">Content Accuracy:</strong> We do
            not guarantee the absolute accuracy, timeliness, or completeness of
            AI-generated historical content. Content within the App must not be
            relied upon as an academic citation, legal reference, or official
            historical document.
          </li>
          <li>
            <strong className="text-gray-900">Intended Use:</strong> The service
            is provided strictly for personal, non-commercial use.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          3. User Accounts and Age Requirement
        </h2>
        <p className="mb-4">
          You must be at least 13 years old and register with accurate
          information to use the App.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            You are solely responsible for maintaining the confidentiality of
            your account credentials (password, verification codes, etc.).
          </li>
          <li>
            You are responsible for all activity occurring under your account.
          </li>
          <li>
            Abusing the service, sending automated requests (bots/scraping), or
            attempting to bypass service limits is strictly prohibited.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          4. Daily Discovery Limits
        </h2>
        <p className="mb-4">
          PastPort provides users with free usage quotas within defined limits
          (by default, 3 free discoveries per 24 hours).
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            Free daily limits or any future additional quota options may be
            modified or restricted without prior notice to ensure service
            sustainability.
          </li>
          <li>
            Usage quotas have no monetary value, cannot be exchanged for cash,
            and cannot be transferred to third parties or other services.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          5. Intellectual Property and Map Attributions
        </h2>
        <p>
          All application designs, source code, UI components, and brand assets
          belong to Fatih Karaşoğlu or respective licensors. You may not copy,
          redistribute, or reverse-engineer the App without authorization. Map
          data displayed in the App is provided by © OpenStreetMap contributors
          and powered by OpenFreeMap.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          6. Account Termination and Deletion
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            You may permanently delete your account at any time via{" "}
            <strong className="text-gray-900">Profile &gt; Delete Account</strong>{" "}
            inside the App, or by submitting a request to{" "}
            <a
              href="mailto:supportpastport@gmail.com"
              className="text-blue-600 hover:text-blue-800 hover:underline transition-colors font-semibold"
            >
              supportpastport@gmail.com
            </a>
            .
          </li>
          <li>
            PastPort reserves the right to suspend or permanently terminate
            accounts found to be in violation of these terms or engaging in
            abusive behavior.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          7. Changes to Terms
        </h2>
        <p>
          We may update these Terms and Conditions when necessary. Continued use
          of the App after updated terms are published constitutes your
          acceptance of the revised terms.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">8. Contact</h2>
        <p className="mb-4">
          For any questions regarding these Terms and Conditions, please contact
          us:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong className="text-gray-900">Developer:</strong> Fatih Karaşoğlu
          </li>
          <li>
            <strong className="text-gray-900">Email:</strong>{" "}
            <a
              href="mailto:supportpastport@gmail.com"
              className="text-blue-600 hover:text-blue-800 hover:underline transition-colors font-medium"
            >
              supportpastport@gmail.com
            </a>
          </li>
        </ul>
      </section>
    </PastPortLegalLayout>
  );
}
