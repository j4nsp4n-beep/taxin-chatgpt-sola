import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { getAllPublishedPosts } from "@/lib/blog";

const SITE_URL = "https://aisistemi.si";
const description =
  "Praktični članki o uvajanju AI, procesih, kontekstu, RAG, orodjih in odgovorni uporabi umetne inteligence v slovenskih podjetjih.";

export const metadata: Metadata = {
  title: "Blog o AI sistemih za podjetja",
  description,
  alternates: { canonical: "https://aisistemi.si/blog" },
  openGraph: {
    title: "Blog o AI sistemih za podjetja | AI Sistemi",
    description,
    url: "https://aisistemi.si/blog",
    type: "website",
    images: [
      {
        url: "/brand/aisistemi-wordmark.png",
        width: 1265,
        height: 281,
        alt: "AI Sistemi",
      },
    ],
  },
};

function formatDate(date: string): string {
  if (!date) return "";
  return new Intl.DateTimeFormat("sl-SI", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export default function BlogPage() {
  const posts = getAllPublishedPosts();
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/blog#collection`,
    name: "Blog AI Sistemi",
    description,
    url: `${SITE_URL}/blog`,
    inLanguage: "sl-SI",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: { "@id": `${SITE_URL}/blog#items` },
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${SITE_URL}/blog#items`,
    numberOfItems: posts.length,
    itemListElement: posts.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/blog/${post.slug}`,
      name: post.title,
    })),
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-28 text-slate-900 md:pt-36">
        <section className="border-b border-slate-100 px-6 pb-16 md:pb-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff5722]">Znanje za odgovorno uvedbo</p>
            <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">Blog o AI sistemih in poslovnih procesih</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              Razlage in praktični okviri za ekipe, ki želijo AI povezati z resničnim delom, podatki, kontekstom in človeško odgovornostjo.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/ocena-procesa" className="rounded-full bg-[#ff5722] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff4500]">
                Ocenite en proces
              </Link>
              <Link href="/pregled-procesa" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-900">
                Človeški pregled procesa
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 px-6 py-16 md:py-24" aria-labelledby="clanki">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="text-sm text-slate-500">{posts.length} objavljenih člankov</p>
                <h2 id="clanki" className="mt-2 text-3xl font-extrabold text-slate-900">Vsi članki</h2>
              </div>
            </div>
            <div className="mt-10 grid gap-7 md:grid-cols-2">
              {posts.map((post) => (
                <article key={post.slug} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
                  {post.heroImage ? (
                    <Link href={`/blog/${post.slug}`} aria-label={`Preberite: ${post.title}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={post.heroImage} alt="" className="aspect-[16/9] w-full object-cover" loading="lazy" />
                    </Link>
                  ) : null}
                  <div className="p-7 md:p-8">
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs uppercase tracking-wide text-slate-400">
                      {post.date ? <time dateTime={post.date}>{formatDate(post.date)}</time> : null}
                      {post.type ? <span className="text-[#ff5722]">{post.type}</span> : null}
                      {post.topic ? <span>{Array.isArray(post.topic) ? post.topic.join(", ") : post.topic}</span> : null}
                    </div>
                    <h2 className="mt-4 text-2xl font-extrabold leading-tight text-slate-900">
                      <Link href={`/blog/${post.slug}`} className="transition hover:text-[#ff5722]">{post.title}</Link>
                    </h2>
                    {post.description ? <p className="mt-4 text-sm leading-relaxed text-slate-600">{post.description}</p> : null}
                    <Link href={`/blog/${post.slug}`} className="mt-6 inline-flex text-sm font-semibold text-[#ff5722] transition hover:text-[#ff4500]">
                      Preberite članek →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-100 px-6 py-16 text-center md:py-20">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold">Od članka do konkretnega procesa</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">Začnite z lokalno predhodno oceno. Če potrebujete človeško presojo, nadaljujte s 30-minutnim pregledom procesa.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/ocena-procesa" className="rounded-full bg-[#ff5722] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff4500]">Ocena procesa</Link>
              <Link href="/pregled-procesa" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-900">Pregled procesa</Link>
            </div>
          </div>
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
    </>
  );
}
