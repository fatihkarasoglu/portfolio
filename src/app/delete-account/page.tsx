import type { Metadata } from "next";
import PastPortLegalLayout from "@/components/PastPortLegalLayout";

export const metadata: Metadata = {
  title: "PastPort — Account & Data Deletion Request",
  description:
    "Instructions for permanently deleting your PastPort account and all associated personal data in-app or via email.",
  robots: { index: false, follow: false },
};

export default function DeleteAccount() {
  return (
    <PastPortLegalLayout
      lang="en"
      currentPage="delete-account"
      title="PastPort — Account & Data Deletion Request"
    >
      <div className="rounded-lg bg-gray-50 border border-gray-100 p-4 text-sm space-y-1">
        <p>
          <strong className="text-gray-900">App:</strong> PastPort
        </p>
        <p>
          <strong className="text-gray-900">Developer:</strong> Fatih Karaşoğlu
        </p>
      </div>

      <p>
        You can permanently delete your PastPort account and all associated
        personal data at any time.
      </p>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          Option 1: Instant In-App Deletion (Recommended)
        </h2>
        <ol className="list-decimal pl-6 space-y-2">
          <li>
            Sign in to your account in the{" "}
            <strong className="text-gray-900">PastPort</strong> mobile app.
          </li>
          <li>
            Navigate to the <strong className="text-gray-900">Profile</strong>{" "}
            tab from the bottom navigation bar.
          </li>
          <li>
            Scroll to the bottom, tap{" "}
            <strong className="text-gray-900">Delete Account</strong>, and
            confirm your request.
          </li>
          <li>
            Your account and all associated personal data are deleted
            immediately and permanently.
          </li>
        </ol>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          Option 2: External Deletion Request (Via Email)
        </h2>
        <p className="mb-4">
          If you have uninstalled the app or can no longer access your account:
        </p>
        <ol className="list-decimal pl-6 space-y-2">
          <li>
            Send an email to{" "}
            <a
              href="mailto:supportpastport@gmail.com?subject=PastPort%20Account%20Deletion%20Request"
              className="text-blue-600 hover:text-blue-800 hover:underline transition-colors font-semibold"
            >
              supportpastport@gmail.com
            </a>{" "}
            from the email address registered to your PastPort account.
          </li>
          <li>
            Use the subject line{" "}
            <strong className="text-gray-900">
              &quot;PastPort Account Deletion Request&quot;
            </strong>{" "}
            and include your registered username in the message body.
          </li>
          <li>
            After verifying account ownership, we will complete your deletion
            request within{" "}
            <strong className="text-gray-900">7 business days</strong> and send
            you a confirmation email.
          </li>
        </ol>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          What Data Is Deleted?
        </h2>
        <p className="mb-4">
          Once account deletion is completed, all of the following data is
          permanently erased and cannot be recovered:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Your authentication record and email address,</li>
          <li>Your user profile and username,</li>
          <li>Your daily discovery quota records,</li>
          <li>All personal historical discoveries saved in your PastPort Archive.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          What Data Is Retained &amp; Retention Period
        </h2>
        <p>
          <strong className="text-gray-900">No personal data</strong> linked to
          your account or identity is retained after deletion. Only
          non-personal, anonymous historical city/era summaries stored in the
          global cache may remain anonymously to maintain system performance.
          Standard infrastructure security logs automatically expire according
          to our infrastructure providers&apos; short-term retention schedules.
        </p>
      </section>
    </PastPortLegalLayout>
  );
}
