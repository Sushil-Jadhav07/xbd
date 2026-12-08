import { RedirectTo } from "@/components/xbd/redirects";

export const metadata = { title: "Page moved | XBD" };

// The Blog is absorbed into Insights.
export default function BlogsRedirect() {
  return <RedirectTo href="/insights/" />;
}
