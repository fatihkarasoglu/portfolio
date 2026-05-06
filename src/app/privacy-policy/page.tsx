export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen w-full bg-gray-50 flex justify-center py-12 px-6 font-sans">
      <div className="max-w-3xl w-full bg-white text-gray-800 p-8 md:p-12 rounded-xl shadow-sm border border-gray-100">
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900">
          Time Atlas Privacy Policy
        </h1>
        <p className="text-sm mb-8 text-gray-500">Last Updated: May 1, 2026</p>

        <div className="space-y-8 leading-relaxed text-sm md:text-base">
          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">
              1. Introduction
            </h2>
            <p>
              Time Atlas (&quot;App&quot;, &quot;we&quot;, &quot;us&quot;, or
              &quot;our&quot;) strongly respects your privacy. This Privacy
              Policy explains how your personal information is collected, used,
              and safeguarded when you use our mobile application. By using our
              App, you consent to the data processing activities described in
              this policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">
              2. Information We Collect
            </h2>
            <p className="mb-4">
              To provide the core functionalities of our App and improve our
              services, we may process the following types of data:
            </p>
            <ul className="list-disc pl-6 space-y-3">
              <li>
                <strong className="text-gray-900">Account Information:</strong>{" "}
                When you register for the App, we securely create your username,
                email address, and password.
              </li>
              <li>
                <strong className="text-gray-900">
                  Usage Data and Search History:
                </strong>{" "}
                To provide you with faster and more personalized results
                (caching), the locations and date ranges you search within the
                App may be stored in our systems in an anonymized format.
              </li>
              <li>
                <strong className="text-gray-900">Device Information:</strong>{" "}
                To measure app performance and troubleshoot issues, your IP
                address, device model, operating system version, and advertising
                identifiers (IDFA/AAID) may be collected anonymously.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">
              3. How We Use Your Information
            </h2>
            <p className="mb-4">
              We use the collected information for the following purposes:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>To create, manage, and secure your account.</li>
              <li>
                To fulfill the App&#39;s core functions of searching and
                presenting historical information.
              </li>
              <li>To fix app errors and enhance the user experience.</li>
              <li>
                To provide advertising services so we can offer our App for
                free.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">
              4. Third-Party Services and Data Sharing
            </h2>
            <p className="mb-4">
              To improve our service quality and keep the App free, we work with
              reliable, industry-standard third-party providers. These providers
              have their own privacy policies:
            </p>
            <ul className="list-disc pl-6 space-y-3 mb-4">
              <li>
                <strong className="text-gray-900">
                  Database and Authentication (Supabase):
                </strong>{" "}
                User logins and database security are provided using the
                Supabase infrastructure. Your passwords are encrypted and stored
                on secure servers in a way that we cannot read.
              </li>
              <li>
                <strong className="text-gray-900">
                  Advertising Services (Google AdMob):
                </strong>{" "}
                We use Google AdMob to display advertisements within the App.
                AdMob may use your device&#39;s advertising ID to serve you more
                relevant ads. You can disable this feature at any time from your
                device&#39;s settings (Privacy &gt; Tracking / Ads).
              </li>
            </ul>
            <p>
              We absolutely do not sell, rent, or share your user data with
              third parties except as outlined in this policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">
              5. Data Security and Right to Deletion
            </h2>
            <p>
              We take the necessary technical measures to protect your personal
              data against unauthorized access, modification, or deletion. You
              can request the permanent deletion of your account and all
              personal data at any time by using the &quot;Profile &gt; Delete
              Account&quot; option within the App or by contacting us.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">
              6. Contact
            </h2>
            <p>
              If you have any questions, concerns, or requests regarding this
              Privacy Policy, please do not hesitate to contact us:
            </p>
            <div className="mt-4">
              <strong className="text-gray-900">Email: </strong>
              <a
                href="mailto:nordikvictor.01@gmail.com"
                className="text-blue-600 hover:text-blue-800 hover:underline transition-colors font-medium"
              >
                nordikvictor.01@gmail.com
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
