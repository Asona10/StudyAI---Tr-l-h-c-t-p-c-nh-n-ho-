import type { HomepageCopy, HomepageLocale } from '../../i18n/homepage';

interface FooterProps {
  copy: HomepageCopy;
  locale: HomepageLocale;
  onChangeLocale: (locale: HomepageLocale) => void;
}

export function Footer({ copy, locale, onChangeLocale }: FooterProps) {
  return (
    <footer className="bg-[#0B131E] text-[#9AA8B7] border-t border-white/10 py-14">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-3">
            <a
              href="#top"
              className="font-serif-editorial text-2xl font-medium text-white inline-block"
            >
              {copy.nav.brand}
            </a>
            <p className="text-sm leading-relaxed max-w-sm">
              {copy.footer.description}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-white tracking-wide">
              {copy.footer.navTitle}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {copy.nav.about}
                </a>
              </li>
              <li>
                <a href="#philosophy" className="hover:text-white transition-colors">
                  {copy.nav.philosophy}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  {copy.nav.process}
                </a>
              </li>
              <li>
                <a href="#methodology" className="hover:text-white transition-colors">
                  {copy.nav.methodology}
                </a>
              </li>
              <li>
                <a href="#notebook-library" className="hover:text-white transition-colors">
                  {copy.nav.repository}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold text-white tracking-wide">
              {copy.footer.legalTitle}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="text-[#9AA8B7]">
                  {copy.footer.contactLabel}: {copy.footer.contactPlaceholder}
                </span>
              </li>
              <li>
                <span className="text-[#9AA8B7]">{copy.footer.privacyPlaceholder}</span>
              </li>
              <li>
                <span className="text-[#9AA8B7]">{copy.footer.termsPlaceholder}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
          <p>{copy.footer.copyright}</p>

          <div className="flex items-center gap-2">
            <span className="text-[#9AA8B7]">{copy.footer.languageLabel}:</span>
            <div
              role="group"
              aria-label={copy.footer.languageLabel}
              className="inline-flex rounded-lg border border-white/15 p-0.5 bg-[#101B2A]"
            >
              <button
                type="button"
                onClick={() => onChangeLocale('en')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                  locale === 'en'
                    ? 'bg-[#7EB9B5] text-[#101B2A]'
                    : 'text-[#9AA8B7] hover:text-white'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onChangeLocale('vi')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                  locale === 'vi'
                    ? 'bg-[#7EB9B5] text-[#101B2A]'
                    : 'text-[#9AA8B7] hover:text-white'
                }`}
              >
                Tiếng Việt
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
