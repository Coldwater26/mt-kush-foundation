import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { coverageDigests, coverageReviewed, pressCoverage, type PressMention } from "@/lib/press-coverage";
import { pressRelease } from "@/lib/press-release";
import { site } from "@/lib/site";

const pageUrl = `${site.url}/press`;
const description = "Read Montana Kush Community Foundation press coverage from Montana Standard, Bozeman Daily Chronicle, and other outlets, with source links, dates, and grant information.";
const photo = `${pressRelease.assets}/Montana-Kush-Covellite-4800-Donation.jpg`;

export const metadata: Metadata = {
  title: "Press & News Coverage",
  description,
  alternates: { canonical: pageUrl },
  openGraph: { title: `Press & News Coverage | ${site.name}`, description, url: pageUrl, type: "website", images: [{ url: photo, width: 1800, height: 1350, alt: pressRelease.caption }] },
  twitter: { card: "summary_large_image", title: `Press & News Coverage | ${site.name}`, description, images: [photo] },
};

function MentionMeta({ mention }: { mention: PressMention }) {
  return <p className="text-sm leading-6 text-smoke"><time dateTime={mention.date}>{mention.dateLabel}</time><span className="mx-2" aria-hidden="true">·</span>{mention.kind}</p>;
}

function MentionLink({ mention }: { mention: PressMention }) {
  return <a href={mention.url} className="inline-flex min-h-11 items-center font-bold text-forest underline decoration-copper decoration-2 underline-offset-4 hover:text-copper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest">Read at {mention.outlet}</a>;
}

export default function PressPage() {
  const [headline, chronicle, ...otherCoverage] = pressCoverage;
  const allMentions = [...pressCoverage, ...coverageDigests];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage", "@id": pageUrl, url: pageUrl,
        name: `Press & News Coverage | ${site.name}`, description,
        inLanguage: "en-US", dateModified: coverageReviewed, lastReviewed: coverageReviewed,
        isPartOf: { "@id": `${site.url}/#website` }, about: { "@id": `${site.url}/#organization` },
        publisher: { "@id": `${site.url}/#organization` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumbs` }, mainEntity: { "@id": `${pageUrl}#coverage-list` },
      },
      {
        "@type": "ItemList", "@id": `${pageUrl}#coverage-list`, name: "Press coverage and news digests",
        numberOfItems: allMentions.length,
        itemListElement: allMentions.map((mention, index) => ({
          "@type": "ListItem", position: index + 1,
          item: { "@type": "CreativeWork", name: mention.title, url: mention.url,
            description: mention.summary, genre: mention.kind,
            ...(mention.date ? { datePublished: mention.date } : {}),
            publisher: { "@type": "Organization", name: mention.outlet },
            about: { "@id": `${site.url}/#organization` },
            ...(mention.sourceUrl ? { isBasedOn: mention.sourceUrl } : {}),
          },
        })),
      },
      {
        "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Press", item: pageUrl },
        ],
      },
    ],
  };

  return <>
    <header className="border-b-4 border-gold bg-forest text-cream">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm"><Link className="underline underline-offset-4" href="/">Home</Link><span aria-hidden="true" className="mx-3">/</span>Press</nav>
        <p className="text-sm font-bold uppercase tracking-widest text-gold">Montana Kush Community Foundation</p>
        <h1 className="mt-4 max-w-4xl font-serif text-4xl font-black leading-tight sm:text-6xl">In the news.</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 sm:text-xl">Montana Standard, Bozeman Daily Chronicle, and local publications have covered the Foundation’s statewide community grants. Explore the coverage, visit the original publishers, and find resources for your own story.</p>
        <nav aria-label="Press page sections" className="mt-8 flex flex-wrap gap-x-7 gap-y-3 font-bold underline underline-offset-4"><a href="#featured">Featured coverage</a><a href="#more-coverage">More coverage</a><a href="#news-digests">News digests</a><a href="#media-resources">Media resources</a></nav>
        <p className="mt-8 text-sm text-cream">{pressCoverage.length} publisher placements · {coverageDigests.length} digest and republication mentions · Checked <time dateTime={coverageReviewed}>November 20, 2026</time></p>
      </div>
    </header>

    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <section id="featured" aria-labelledby="featured-title" className="scroll-mt-44">
        <h2 id="featured-title" className="mb-6 text-sm font-bold uppercase tracking-widest text-forest">Featured coverage</h2>
        <article id={headline.id} className="border-t-4 border-forest bg-white">
          <div className="grid lg:grid-cols-[1.15fr_1fr]">
            <div className="p-6 sm:p-10">
              <p className="mb-5 font-serif text-3xl font-black text-forest sm:text-4xl">{headline.outlet}</p>
              <MentionMeta mention={headline} />
              <h3 className="mt-5 font-serif text-2xl font-black leading-tight text-forest sm:text-4xl"><a href={headline.url} className="hover:underline underline-offset-4">{headline.title}</a></h3>
              <p className="mt-6 text-lg leading-8">{headline.summary}</p>
              <div className="mt-6"><MentionLink mention={headline} /></div>
            </div>
            <figure className="flex flex-col justify-center bg-cream p-6 sm:p-8">
              <Image src={photo} alt="A $4,800 Montana Kush donation presented outside Butte’s Covellite Theatre." width={1800} height={1350} priority className="h-auto w-full" />
              <figcaption className="mt-4 text-sm leading-6 text-smoke">Community giving in Butte: emergency support for the Covellite Theatre after flooding. Foundation file photo; credit: Montana Kush Community Foundation.</figcaption>
            </figure>
          </div>
        </article>

        <article id={chronicle.id} className="mt-8 border-y-2 border-forest bg-cream p-6 sm:p-10">
          <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
            <div><p className="font-serif text-2xl font-black text-forest sm:text-3xl">{chronicle.outlet}</p><div className="mt-4"><MentionMeta mention={chronicle} /></div></div>
            <div><h3 className="font-serif text-2xl font-black leading-tight text-forest sm:text-3xl"><a href={chronicle.url} className="hover:underline underline-offset-4">{chronicle.title}</a></h3><p className="mt-4 text-lg leading-8">{chronicle.summary}</p><p className="mt-3 text-sm leading-6 text-smoke">{chronicle.note}</p><div className="mt-4"><MentionLink mention={chronicle} /></div></div>
          </div>
        </article>
      </section>

      <section id="more-coverage" aria-labelledby="more-title" className="mt-16 scroll-mt-44">
        <h2 id="more-title" className="font-serif text-3xl font-black text-forest">More coverage across Montana</h2>
        <p className="mt-4 max-w-3xl leading-7">Publisher stories, community briefs, and published Foundation announcements. Each entry links to its source; publisher access requirements may apply.</p>
        <div className="mt-8 divide-y divide-forest/20 border-y border-forest/20">{otherCoverage.map(mention => <article key={mention.id} id={mention.id} className="grid gap-5 py-8 md:grid-cols-[1fr_2fr]">
          <div><p className="text-xl font-bold text-forest">{mention.outlet}</p><div className="mt-3"><MentionMeta mention={mention} /></div></div>
          <div><h3 className="font-serif text-xl font-black leading-snug text-forest sm:text-2xl"><a href={mention.url} className="hover:underline underline-offset-4">{mention.title}</a></h3><p className="mt-4 leading-7">{mention.summary}</p>{mention.note && <p className="mt-3 text-sm leading-6 text-smoke">{mention.note}</p>}<div className="mt-3"><MentionLink mention={mention} /></div></div>
        </article>)}</div>
      </section>

      <section id="news-digests" aria-labelledby="digests-title" className="mt-16 scroll-mt-44">
        <h2 id="digests-title" className="font-serif text-3xl font-black text-forest">News digests & republications</h2>
        <p className="mt-4 max-w-3xl leading-7">These pages share, summarize, or republish coverage from other publications. They are listed separately from the publisher stories above.</p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">{coverageDigests.map(mention => <article key={mention.id} className="border-l-4 border-copper bg-white p-6"><p className="text-lg font-bold text-forest">{mention.outlet}</p><div className="mt-2"><MentionMeta mention={mention} /></div><h3 className="mt-4 text-xl font-bold leading-snug"><a href={mention.url} className="hover:underline">{mention.title}</a></h3><p className="mt-3 leading-7">{mention.summary}</p><div className="mt-3"><MentionLink mention={mention} /></div></article>)}</div>
      </section>

      <section aria-labelledby="quick-answers" className="mt-16 border-t-4 border-forest pt-8">
        <h2 id="quick-answers" className="font-serif text-3xl font-black text-forest">Foundation facts at a glance</h2>
        <dl className="mt-6 grid gap-8 md:grid-cols-2">
          <div><dt className="text-lg font-bold text-forest">What is the Montana Kush Community Foundation?</dt><dd className="mt-3 leading-7">A Montana nonprofit corporation supporting community projects across the state, including veterans, recreation, public education, and local events. Montana Kush is its founding supporter. <Link className="font-bold underline" href="/about">About the Foundation</Link>.</dd></div>
          <div><dt className="text-lg font-bold text-forest">What grants are available?</dt><dd className="mt-3 leading-7">The Foundation makes $15,000 available each quarter, with individual awards of $500, $1,000, or $1,500. <Link className="font-bold underline" href="/grant-calendar">Check the current grant calendar</Link> for deadlines and announcement dates.</dd></div>
          <div><dt className="text-lg font-bold text-forest">Who can apply?</dt><dd className="mt-3 leading-7">Nonprofits, community groups, local organizers, educators, and individuals proposing projects that benefit Montana communities. <a className="font-bold underline" href="/grants.html">Review the application</a>. Applying does not guarantee an award.</dd></div>
          <div><dt className="text-lg font-bold text-forest">Where can journalists find source material?</dt><dd className="mt-3 leading-7">Our <Link className="font-bold underline" href={pressRelease.path}>microgrant announcement</Link> includes the release, a downloadable Foundation photo, and its caption and credit. <Link className="font-bold underline" href="/media">The media library</Link> has films and transcripts.</dd></div>
        </dl>
      </section>

      <section id="media-resources" aria-labelledby="resources-title" className="mt-16 grid gap-8 bg-forest p-6 text-cream sm:p-10 md:grid-cols-2">
        <div><h2 id="resources-title" className="font-serif text-3xl font-black">Covering the Foundation?</h2><p className="mt-4 leading-8">Find the announcement, photos, background information, and a direct contact for interviews or follow-up questions.</p><div className="mt-6 flex flex-wrap gap-5 font-bold underline underline-offset-4"><Link href={pressRelease.path}>Press release & assets</Link><Link href="/faq">Foundation facts</Link><Link href="/media">Videos & transcripts</Link></div></div>
        <div><h3 className="text-lg font-bold text-gold">Media contact</h3><p className="mt-4 leading-8">Pepper Petersen<br />Executive Director<br /><a className="underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a><br /><a className="underline underline-offset-4" href="tel:+14064618883">(406) 461-8883</a></p></div>
      </section>
      <p className="mt-8 max-w-4xl text-sm leading-7 text-smoke">This catalogue is maintained by the Foundation. Summaries are written by the Foundation; linked articles remain with their publishers. News briefs, submitted announcements, and digest mentions are identified by type. <a className="underline" href={`mailto:${site.email}`}>Send a coverage link or correction</a>.</p>
    </div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
  </>;
}
