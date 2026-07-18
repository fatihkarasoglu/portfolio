export default function TermsAndConditions() {
  return (
    <main className="min-h-screen w-full bg-gray-50 flex justify-center py-12 px-6 font-sans">
      <div className="max-w-3xl w-full bg-white text-gray-800 p-8 md:p-12 rounded-xl shadow-sm border border-gray-100">
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900">
          Time Atlas Terms and Conditions
        </h1>
        <p className="text-sm mb-8 text-gray-500">Last Updated: July 6, 2026</p>

        <div className="space-y-8 leading-relaxed text-sm md:text-base">
          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">
              1. Agreement to Terms
            </h2>
            <p>
              By downloading, installing, or using the mobile application named
              Time Atlas, you declare that you have read, understood, and agree
              to be bound by these Terms and Conditions. If you do not agree
              with any part of these terms, please stop using the application
              immediately.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">
              2. Nature of Service and Disclaimer
            </h2>
            <p className="mb-4">
              Time Atlas is an educational and entertainment tool that provides
              users with information about the historical states of specific
              locations (AI-supported content and historical data).
            </p>
            <ul className="list-disc pl-6 space-y-3">
              <li>
                <strong className="text-gray-900">Data Accuracy:</strong> We do
                not guarantee the absolute accuracy or completeness of the
                historical content provided by the App. The information within
                the App cannot be used as a substitute for academic research or
                official documents.
              </li>
              <li>
                <strong className="text-gray-900">Intended Use:</strong> This
                service is for your personal and non-commercial use only.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">
              3. User Accounts and Responsibilities
            </h2>
            <p className="mb-4">
              You are required to create an account to fully utilize the
              App&#39;s features.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                You are entirely responsible for maintaining the confidentiality
                of your account information (password, etc.).
              </li>
              <li>
                You are responsible for any and all activities that occur under
                your account.
              </li>
              <li>
                You must not provide misleading or false information when
                registering.
              </li>
            </ul>
          </section>

          {/* 🚀 GÜNCELLENEN KISIM: Reklam kelimeleri İngilizce metinden de temizlendi */}
          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">
              4. Credits and App Economy
            </h2>
            <p className="mb-4">
              Our App provides users with free usage allocations within specific
              limits.
            </p>
            <ul className="list-disc pl-6 space-y-3">
              <li>
                Free daily usage rights granted to users or additional credits
                (backup credits) earned through in-app activities may be changed
                or limited by us at any time without prior notice.
              </li>
              <li>
                Earned credits cannot be converted into real money, transferred
                to third parties, or used in any other service.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">
              5. Intellectual Property Rights
            </h2>
            <p>
              All content, design, texts, graphics, algorithms, and software
              codes of the App belong to{" "}
              <a
                href="https://www.linkedin.com/in/fatihkarasoglu/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 hover:underline transition-colors font-medium"
              >
                Fatih Karaşoğlu
              </a>{" "}
              or its licensors and are protected by international copyright
              laws. You may not copy, modify, or reverse engineer the App.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">
              6. Termination of Service
            </h2>
            <p>
              Time Atlas reserves the right to stop the use of the App, suspend
              your account, or permanently delete it at any time, without prior
              notice and at its sole discretion, if it determines that you have
              violated these terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">
              7. Changes
            </h2>
            <p>
              We may update these Terms and Conditions at any time. In the event
              of significant changes, we will notify you within the App or
              through other channels. By continuing to use the App after
              updates, you accept the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3 text-gray-900">
              8. Contact
            </h2>
            <p>
              For any questions regarding these Terms and Conditions, you can
              contact us at{" "}
              <a
                href="mailto:supportpastport@gmail.com"
                className="text-blue-600 hover:text-blue-800 hover:underline transition-colors font-medium"
              >
                supportpastport@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
