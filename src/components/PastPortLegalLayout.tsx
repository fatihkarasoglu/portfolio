import Link from "next/link";
import type { ReactNode } from "react";

export type PastPortLegalPage = "privacy" | "terms" | "delete-account";
export type PastPortLegalLang = "en" | "tr";

interface PastPortLegalLayoutProps {
  lang: PastPortLegalLang;
  currentPage: PastPortLegalPage;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

const ROUTES: Record<PastPortLegalPage, Record<PastPortLegalLang, string>> = {
  privacy: {
    en: "/privacy-policy",
    tr: "/privacy-policy/tr",
  },
  terms: {
    en: "/terms-and-conditions",
    tr: "/terms-and-conditions/tr",
  },
  "delete-account": {
    en: "/delete-account",
    tr: "/delete-account/tr",
  },
};

const NAV_ITEMS: Record<
  PastPortLegalLang,
  Array<{ id: PastPortLegalPage; label: string; href: string }>
> = {
  en: [
    { id: "privacy", label: "Privacy Policy", href: ROUTES.privacy.en },
    { id: "terms", label: "Terms & Conditions", href: ROUTES.terms.en },
    {
      id: "delete-account",
      label: "Account Deletion",
      href: ROUTES["delete-account"].en,
    },
  ],
  tr: [
    { id: "privacy", label: "Gizlilik Politikası", href: ROUTES.privacy.tr },
    { id: "terms", label: "Şartlar ve Koşullar", href: ROUTES.terms.tr },
    {
      id: "delete-account",
      label: "Hesap Silme",
      href: ROUTES["delete-account"].tr,
    },
  ],
};

export default function PastPortLegalLayout({
  lang,
  currentPage,
  title,
  subtitle,
  children,
}: PastPortLegalLayoutProps) {
  const navItems = NAV_ITEMS[lang];
  const currentRoutes = ROUTES[currentPage];

  return (
    <main
      lang={lang}
      className="min-h-screen w-full bg-gray-50 flex justify-center py-8 sm:py-12 px-4 sm:px-6 font-sans"
    >
      <div className="max-w-3xl w-full">
        <header className="mb-4 flex items-center justify-between px-1">
          <span className="text-sm font-semibold tracking-tight text-gray-900">
            PastPort
          </span>
          <nav
            aria-label={lang === "tr" ? "Dil seçimi" : "Language switcher"}
            className="flex items-center gap-2 text-sm"
          >
            <Link
              href={currentRoutes.en}
              aria-current={lang === "en" ? "page" : undefined}
              className={
                lang === "en"
                  ? "font-semibold text-gray-900"
                  : "text-gray-500 hover:text-gray-800 transition-colors"
              }
            >
              EN
            </Link>
            <span className="text-gray-300" aria-hidden="true">
              |
            </span>
            <Link
              href={currentRoutes.tr}
              aria-current={lang === "tr" ? "page" : undefined}
              className={
                lang === "tr"
                  ? "font-semibold text-gray-900"
                  : "text-gray-500 hover:text-gray-800 transition-colors"
              }
            >
              TR
            </Link>
          </nav>
        </header>

        <article className="w-full bg-white text-gray-800 p-6 sm:p-8 md:p-12 rounded-xl shadow-sm border border-gray-100 break-words">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-gray-900">
            {title}
          </h1>
          {subtitle ? (
            <p className="text-sm mb-8 text-gray-500">{subtitle}</p>
          ) : (
            <div className="mb-6" />
          )}

          <div className="space-y-8 leading-relaxed text-sm md:text-base">
            {children}
          </div>
        </article>

        <footer className="mt-6 pt-4 border-t border-gray-200">
          <nav
            aria-label={
              lang === "tr" ? "PastPort yasal sayfalar" : "PastPort legal pages"
            }
            className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-sm"
          >
            {navItems.map((item, index) => (
              <span key={item.id} className="inline-flex items-center gap-2.5">
                {index > 0 && (
                  <span className="text-gray-300" aria-hidden="true">
                    ·
                  </span>
                )}
                <Link
                  href={item.href}
                  aria-current={currentPage === item.id ? "page" : undefined}
                  className={
                    currentPage === item.id
                      ? "font-medium text-gray-900"
                      : "text-gray-500 hover:text-gray-800 hover:underline transition-colors"
                  }
                >
                  {item.label}
                </Link>
              </span>
            ))}
          </nav>
        </footer>
      </div>
    </main>
  );
}
