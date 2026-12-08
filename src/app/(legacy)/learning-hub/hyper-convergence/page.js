import { RedirectTo } from "@/components/xbd/redirects";

export const metadata = { title: "Page moved | XBD" };

// Moved to /rewirex/hyper-convergence/ (also a 301 in public/.htaccess).
export default function Moved() {
  return <RedirectTo href="/rewirex/hyper-convergence/" />;
}
