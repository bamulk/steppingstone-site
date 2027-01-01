import "../news.css";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, formatDate, getArticle, type RichText } from "@/lib/news";
import { Closing } from "@/app/components/Closing";

function renderText(text: RichText) {
  if (typeof text === "string") return text;
  return text.map((part, i) =>
    typeof part === "string" ? (
      part
    ) : (
      <a key={i} href={part.href} target="_blank" rel="noopener noreferrer">{part.text}</a>
    )
  );
}

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.excerpt,
    openGraph: { title: a.title, description: a.excerpt, type: "article", publishedTime: a.date, images: a.image ? [a.image.src] : undefined },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();

  return (
    <>
      <article className="article">
        <div className="wrap article-wrap">
          <p className="article-back">
            <Link href="/news">All news</Link>
          </p>
          <time className="article-date" dateTime={a.date}>{formatDate(a.date)}</time>
          <h1 className="title article-title">{a.title}</h1>

          {a.image && (
            <figure className="article-figure">
              <Image src={a.image.src} alt={a.image.alt} width={a.image.width} height={a.image.height} sizes="(max-width: 760px) 92vw, 440px" priority />
              {a.image.caption && <figcaption>{a.image.caption}</figcaption>}
            </figure>
          )}

          <div className="article-body">
            {a.body.map((b, i) =>
              b.type === "img" ? (
                <figure key={i} className="article-figure">
                  <Image src={b.src} alt={b.alt} width={b.width} height={b.height} sizes="(max-width: 760px) 92vw, 440px" />
                  {b.caption && <figcaption>{b.caption}</figcaption>}
                </figure>
              ) : b.type === "h2" ? (
                <h2 key={i} className="subtitle">{b.text}</h2>
              ) : b.type === "ul" ? (
                <ul key={i}>
                  {b.items.map((item, j) => (
                    <li key={j}>
                      {item.lead && <strong>{item.lead}</strong>}
                      {item.lead && " "}
                      {item.href ? <a href={item.href} target="_blank" rel="noopener noreferrer">{renderText(item.text)}</a> : renderText(item.text)}
                    </li>
                  ))}
                </ul>
              ) : (
                <p key={i}>{renderText(b.text)}</p>
              )
            )}
          </div>
        </div>
      </article>

      <Closing />
    </>
  );
}
