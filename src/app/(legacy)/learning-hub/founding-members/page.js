import { RedirectTo } from "@/components/xbd/redirects";

export const metadata = { title: "Page moved | XBD" };

// Moved to /rewirex/founding-members/ (also a 301 in public/.htaccess).
export default function Moved() {
  return <RedirectTo href="/rewirex/founding-members/" />;
}
