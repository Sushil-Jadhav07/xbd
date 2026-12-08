import { RedirectTo } from "@/components/xbd/redirects";

export const metadata = { title: "Page moved | XBD" };

// Moved to /rewirex/the-exponential-shift/ (also a 301 in public/.htaccess).
export default function Moved() {
  return <RedirectTo href="/rewirex/the-exponential-shift/" />;
}
