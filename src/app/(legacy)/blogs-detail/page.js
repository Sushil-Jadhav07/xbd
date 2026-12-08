import { RedirectTo } from "@/components/xbd/redirects";

export const metadata = { title: "Page moved | XBD" };

export default function BlogsDetailRedirect() {
  return <RedirectTo href="/insights/" />;
}
