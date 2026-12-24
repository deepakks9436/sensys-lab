import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { graduateResearchers } from "../../../data/researchers";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return graduateResearchers.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const researcher = graduateResearchers.find((person) => person.slug === slug);
  if (!researcher) return { title: "Researcher not found | SenSys Lab" };

  return {
    title: `${researcher.name} | ${researcher.program} Researcher | SenSys Lab`,
    description: `${researcher.name} is listed as a ${researcher.program} researcher at SenSys Lab, University of Manitoba. Background and research interests.`,
    alternates: { canonical: `https://sensys.ca/people/${slug}` },
    openGraph: {
      title: `${researcher.name} | SenSys Lab`,
      description: `Graduate researcher profile at SenSys Lab, University of Manitoba.`,
      url: `https://sensys.ca/people/${slug}`,
      type: "profile",
      images: [{ url: researcher.image ?? "/opengraph-image.png" }],
    },
  };
}

export default async function ResearcherProfilePage({ params }: Props) {
  const { slug } = await params;
  const person = graduateResearchers.find((researcher) => researcher.slug === slug);
  if (!person) notFound();

  const initials = person.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("");

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />
      <section className="border-b border-[var(--border)] px-6 py-16 md:px-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <Link href="/people#graduate-researchers" className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--um-blue)]">
            ← People
          </Link>
          <div className="mt-10 grid gap-12 lg:grid-cols-[0.76fr_1.24fr] lg:items-center">
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden border border-[var(--border)] bg-[var(--surface-soft)]">
              {person.image ? (
                <Image src={person.image} alt={person.name} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
              ) : (
                <span aria-label={`Photo pending for ${person.name}`} className="flex h-36 w-36 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-5xl font-semibold text-[var(--um-blue)]">
                  {initials}
                </span>
              )}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--um-blue)]">{person.program} Researcher</p>
              <h1 className="mt-5 text-5xl font-semibold leading-tight tracking-[-0.045em] md:text-7xl">{person.name}</h1>
              <p className="mt-6 text-lg font-semibold text-[var(--um-blue)]">SenSys Lab · University of Manitoba</p>
              <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--foreground-muted)]">Research Interests</h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--foreground-soft)]">{person.focus}</p>
              <p className="mt-6 max-w-2xl text-sm leading-7 text-[var(--foreground-soft)]">{person.bio}</p>
              {person.education.length > 0 && (
                <div className="mt-8">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--foreground-muted)]">Academic Background</h2>
                  <ul className="mt-4 space-y-2 text-sm leading-7 text-[var(--foreground-soft)]">
                    {person.education.map((degree) => <li key={degree}>{degree}</li>)}
                  </ul>
                </div>
              )}
              {person.links.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {person.links.map(({label, href}) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-[var(--border)] px-5 py-2 text-sm font-semibold text-[var(--um-blue)] hover:border-[var(--um-blue)]">{label} ↗</a>
                  ))}
                </div>
              )}
              <Link href="/people#graduate-researchers" className="mt-8 inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--um-blue)] transition hover:border-[var(--um-blue)]">
                View team →
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
