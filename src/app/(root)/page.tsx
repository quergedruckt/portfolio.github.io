import { defaultLocale, LANG_STORAGE_KEY, locales } from "@/i18n/config";

// Static hosting cannot read the Accept-Language header, so the choice happens in the
// browser: saved choice first, then the browser language, then English.
const script = `(function(){var l=${JSON.stringify(locales)},d=${JSON.stringify(defaultLocale)},p;try{p=localStorage.getItem(${JSON.stringify(LANG_STORAGE_KEY)})}catch(e){}
if(l.indexOf(p)<0){p=d;var n=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||d]);for(var i=0;i<n.length;i++){var c=String(n[i]).slice(0,2).toLowerCase();if(l.indexOf(c)>=0){p=c;break}}}
location.replace('/'+p+'/'+location.hash)})();`;

export const metadata = { title: "Portfolio" };

export default function Redirect() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=/${defaultLocale}/`} />
      </noscript>
      <p>
        {locales.map((locale, i) => (
          <span key={locale}>
            {i > 0 ? " · " : ""}
            <a href={`/${locale}/`}>{locale === "en" ? "English" : "Deutsch"}</a>
          </span>
        ))}
      </p>
    </>
  );
}
