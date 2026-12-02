import { profile } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>
        © {profile.year} {profile.name}
      </span>
      <span>{profile.pageStats}</span>
    </footer>
  );
}
