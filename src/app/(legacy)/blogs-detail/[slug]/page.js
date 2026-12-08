import { blogsData } from "@/data/blogsData";
import { insightFor, RedirectTo } from "@/components/xbd/redirects";

export const metadata = { title: "Page moved | XBD" };

// The essays moved under /insights; every old URL keeps working.
export function generateStaticParams() {
  return Object.keys(blogsData).map((slug) => ({ slug }));
}

export default async function BlogPostRedirect({ params }) {
  const { slug } = await params;
  return <RedirectTo href={insightFor(slug) + "/"} />;
}
