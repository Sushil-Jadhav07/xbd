import { RedirectTo } from "@/components/xbd/redirects";

export const metadata = { title: "Page moved | XBD" };

// FAQs now live on the Learning Hub and module pages.
export default function FaqRedirect() {
  return <RedirectTo href="/learning-hub/" />;
}
