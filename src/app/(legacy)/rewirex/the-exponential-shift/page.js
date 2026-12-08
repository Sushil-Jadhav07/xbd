import { RedirectTo } from "@/components/xbd/redirects";

export const metadata = { title: "Page moved | XBD" };

// Moved to /courses/the-exponential-shift/ (also a 301 in public/.htaccess).
export default function Moved() {
  return <RedirectTo href="/courses/the-exponential-shift/" />;
}
