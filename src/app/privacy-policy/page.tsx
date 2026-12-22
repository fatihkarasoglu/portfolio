import type { Metadata } from "next";
import Link from "next/link";
import PastPortLegalLayout from "@/components/PastPortLegalLayout";

export const metadata: Metadata = {
  title: "PastPort — Privacy Policy",
  description:
    "PastPort mobile application privacy policy, data collection practices, third-party service providers, and data deletion rights.",
  robots: { index: false, follow: false },
};

export default function PrivacyPolicy() {
  return (
    <PastPortLegalLayout
      lang="en"
      currentPage="privacy"
      title="PastPort Privacy Policy"
      subtitle="Last Updated: December 18, 2026"
    >
      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          1. Introduction
        </h2>
        <p>
          PastPort (&quot;App&quot;) is a mobile application developed by Fatih
          Karaşoğlu (&quot;Developer&quot;, &quot;we&quot;, &quot;us&quot;). We
          value your privacy. This Privacy Policy explains what data we collect
          when you use the PastPort mobile app, how it is processed, which
          third-party services are involved, and your rights regarding your
          data. By using the App, you agree to the practices described in this
          policy.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          2. Data We Collect
        </h2>
        <p className="mb-4">
          We process only the minimum data necessary to deliver the App&apos;s
          core features:
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            <strong className="text-gray-900">Account Information:</strong> The
            username, email address, and password you provide when registering.
            Your password is never stored in plain text; it is protected using
            industry-standard hashing and encryption within our authentication
            infrastructure.
          </li>
          <li>
            <strong className="text-gray-900">
              Saved Archive and Quota Information:
            </strong>{" "}
            Historical discoveries you choose to save to your archive and your
            daily free discovery quota counters are stored in association with
            your account.
          </li>
          <li>
            <strong className="text-gray-900">
              Location Data (Optional):
            </strong>{" "}
            If you choose to use the &quot;Locate Me&quot; button on the map,
            the App requests a one-time foreground location to center the map on
            your current area. Your location is never tracked in the background
            and no user-linked location history is stored on our servers.
          </li>
          <li>
            <strong className="text-gray-900">Anonymous Search Cache:</strong>{" "}
            To provide faster responses for repeated location and year queries,
            generated historical summaries tied only to a location name,
            year/era, and language may be cached anonymously without any
            personal data or user identifier.
          </li>
          <li>
            <strong className="text-gray-900">
              Technical and Security Data:
            </strong>{" "}
            Standard server logs (such as IP address, request timestamp, and
            operating system information) may be temporarily processed by our
            infrastructure providers to maintain service security, prevent
            abuse, and resolve technical issues.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          3. How We Use Your Data
        </h2>
        <p className="mb-4">
          We use the collected data strictly for the following purposes:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            To create and manage your user account, authenticate sessions, and
            handle password resets via verification codes,
          </li>
          <li>
            To generate AI-assisted historical content tailored to your chosen
            location and year and sync your saved archive across devices,
          </li>
          <li>
            To manage daily discovery limits, protect service integrity, and
            improve app performance.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          4. Third-Party Service Providers
        </h2>
        <p className="mb-4">
          PastPort relies on the following trusted third-party infrastructure
          providers to operate. We{" "}
          <strong className="text-gray-900">never sell</strong>,{" "}
          <strong className="text-gray-900">rent</strong>, or share your
          personal data with advertising networks or unrelated third parties:
        </p>
        <ul className="list-disc pl-6 space-y-3">
          <li>
            <strong className="text-gray-900">Supabase:</strong> Authentication,
            database, and serverless backend infrastructure. Your account data,
            daily quota status, and saved archive entries are securely stored on
            Supabase.
          </li>
          <li>
            <strong className="text-gray-900">
              OpenFreeMap and OpenStreetMap (Nominatim):
            </strong>{" "}
            Used to display the interactive map and convert selected map
            coordinates into city and country names. Only map/coordinate queries
            and standard network connection details are transmitted.
          </li>
          <li>
            <strong className="text-gray-900">
              AI Content Providers (Cloudflare Workers AI and OpenRouter):
            </strong>{" "}
            To generate historical summaries, only the selected location name,
            historical year/era, and app language are sent through our servers.
            Your email address, username, and account identity are never sent to
            AI providers.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          5. Data Security and Retention
        </h2>
        <p>
          All data is encrypted in transit via HTTPS/TLS and protected with
          strict access controls (Row Level Security / RLS). Your account
          information and saved archive remain stored while your account is
          active. When you delete your account, all associated personal data is
          permanently removed.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          6. Right to Delete Data
        </h2>
        <p className="mb-4">
          You may permanently delete your account and all associated personal
          data (profile, authentication records, quota records, and saved
          archive) at any time:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong className="text-gray-900">In-App (Instant):</strong> Open
            PastPort and go to{" "}
            <strong className="text-gray-900">Profile &gt; Delete Account</strong>{" "}
            to delete your account immediately and permanently, or
          </li>
          <li>
            <strong className="text-gray-900">Via Web / Email:</strong> If you
            no longer have access to the App, follow the instructions on our{" "}
            <Link
              href="/delete-account"
              className="text-blue-600 hover:text-blue-800 hover:underline transition-colors font-semibold"
            >
              Account Deletion
            </Link>{" "}
            page and send a request from your registered email address to{" "}
            <a
              href="mailto:supportpastport@gmail.com"
              className="text-blue-600 hover:text-blue-800 hover:underline transition-colors font-semibold"
            >
              supportpastport@gmail.com
            </a>
            . Email deletion requests are completed within{" "}
            <strong className="text-gray-900">7 business days</strong>.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          7. Children&apos;s Privacy
        </h2>
        <p>
          PastPort is not directed to children under the age of 13, and we do
          not knowingly collect personal data from children under 13. If you
          believe a child under 13 has provided personal data to us, please
          contact us so we can promptly delete it.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 text-gray-900">
          8. Changes and Contact
        </h2>
        <p className="mb-4">
          We may update this Privacy Policy from time to time. The latest
          version will always be published on this page and linked inside the
          App. For questions or data requests, contact us:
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
