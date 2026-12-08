import { blogsData } from "@/data/blogsData";

function imageSrc(image) {
  if (!image) return "";
  return image.src?.src || image.src || image;
}

// Matches the #anchors in each article's Contents list.
function headingId(heading) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
}

export default function ArticleBody({ slug }) {
  const article = blogsData[slug];
  if (!article) return null;

  return (
    <div className="cms" data-cms-body="">
      {article.sections
        .filter((section) => section.id !== "section-1")
        .map((section) => (
          <section className={`cms__section cms__section--${section.type}`} id={section.id} key={section.id}>
            {section.heading && <h2 id={headingId(section.heading)}>{section.heading}</h2>}
            {section.type === "richText" && section.content?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            {section.type === "image" && section.image && (
              <figure className="cms__image">
                <img src={imageSrc(section.image)} alt={section.image.alt || section.heading || "Article illustration"} loading="lazy" decoding="async" />
                {(section.caption || section.supportingText) && <figcaption>{section.caption || section.supportingText}</figcaption>}
              </figure>
            )}
            {section.type === "callout" && <p className="cms__callout">{section.supportingText}</p>}
          </section>
        ))}
    </div>
  );
}
