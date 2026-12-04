import { profile } from "@/data/portfolio";
import type { Dictionary } from "@/i18n";

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="site-footer">
      <span>
        © {profile.year} {profile.name}
      </span>
      <span>{dict.common.footerStats}</span>
    </footer>
  );
}
