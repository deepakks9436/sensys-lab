import type { Metadata } from "next";







import Image from "next/image";







import Link from "next/link";















import Navbar from "../components/Navbar";







import DynamicHero from "../components/DynamicHero";
import ResearchEcosystem from "../components/ResearchEcosystem";







import FeaturedResearch from "../components/FeaturedResearch";
import PlatformsInAction from "../components/PlatformsInAction";







import Footer from "../components/Footer";







import Reveal from "../components/Reveal";







import AnimatedCounter from "../components/AnimatedCounter";















import {
  getMergedPublications,
} from "../lib/openalex";







import { featuredNews } from "../data/news";















/* ============================================================







   RESEARCH THRUSTS







\============================================================ */















export const metadata: Metadata = {



  title: {



    absolute:



      "SenSys Lab | Intelligent Sensing for One Health and Resilience | University of Manitoba",



  },



  description:
  "SenSys Lab at the University of Manitoba develops intelligent sensing for One Health and resilience spanning microsystems, microfluidics, biointegrated technologies, intelligent diagnostics, environmental sensing, food and agriculture, and translational engineering.",



  alternates: { canonical: "https://sensys.ca/" },



  openGraph: {



    title: "SenSys Lab | Intelligent Sensing for One Health and Resilience | University of Manitoba",



    description: "Research in intelligent microsystems, biointegrated systems, diagnostics, agriculture, environmental sensing, and cyber-physical sensory technologies.",



    url: "https://sensys.ca/",



    type: "website",



    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "SenSys Lab at the University of Manitoba" }],



  },



  twitter: {



    card: "summary_large_image",



    title: "SenSys Lab | Intelligent Sensing for One Health and Resilience | University of Manitoba",



    description: "Intelligent sensing for One Health and resilience at the University of Manitoba.",



    images: ["/opengraph-image.png"],



  },



};







const selectedPublications = [







  {







    category: "Food Safety",







    journal: "Microchemical Journal · 2026",







    title:







      "An Automated Portable Dual-Mode Optical Device for On-Site Detection and Chemometrics-Enhanced Discrimination of Pesticides",







    href: "https://doi.org/10.1016/j.microc.2026.118355",







    image: "/research/pesticide-detection/pestisafe-2.jpg",







  },







  {







    category: "Environmental Sensing",







    journal:







      "IEEE Transactions on Instrumentation and Measurement · 2026",







    title:







      "Temperature-Compensated, IoT-Enabled Portable Ion-Selective Array Device for Multi-Parameter Measurements in Water Samples",







    href: "https://doi.org/10.1109/TIM.2026.3677997",







    image: "/research/water-quality/ion-selective-array.png",







  },







  {







    category: "Wearable Bioenergy",







    journal: "IEEE Journal on Flexible Electronics · 2026",







    title:







      "Embroidery-Integrated Silver Thread Biofuel Cells for Implantable Glucose Energy Harvesting from a Living Rat",







    href: "https://doi.org/10.1109/JFLEX.2026.3656478",







    image: "/research/graphene/glucose-biofuel-cell.gif",







  },







];















/* ============================================================







   CURRENT PEOPLE







\============================================================ */















const people = [







  {







    name: "Dr. Sanket Goel",







    role: "Founder & Principal Investigator",







    eyebrow: "Eddie Goldenberg Research Chair of Canada",







    image: "/people/sanket-goel.webp",







    href: "/people/sanket-goel",







  },







  {







    name: "K S Deepak",







    role: "Postdoctoral Researcher",







    eyebrow: "SenSys Lab",







    image: "/people/ks-deepak-profile.png",







    href: "/people/ks-deepak",







  },







  {







    name: "Parvathy Nair",







    role: "Postdoctoral Researcher",







    eyebrow: "SenSys Lab",







    image: "/people/parvathy-nair-new.webp",







    href: "/people/parvathy-nair",







  },







];















/* ============================================================







   PAGE







\============================================================ */















export default async function Home() {
  const publicationData =
    await getMergedPublications();

  const publicationCount =
    publicationData.totalCount;















  return (







    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">







      <Navbar />















      {/* HERO */}















      <DynamicHero />















      {/* ===================================================== */}







      {/* FOUR RESEARCH THRUSTS */}







      {/* ===================================================== */}















      <ResearchEcosystem />















      {/* ===================================================== */}







      {/* PLATFORMS IN ACTION */}



      {/* ===================================================== */}



      <PlatformsInAction />



      {/* RESEARCH FOUNDATIONS */}















      <FeaturedResearch />















      {/* ===================================================== */}







      {/* TRACK RECORD */}







      {/* ===================================================== */}















      <section className="relative overflow-hidden bg-[var(--section-blue)] px-8 py-24 text-white md:px-16 md:py-28">







        <div className="mx-auto max-w-7xl">







          <Reveal>







            <div className="grid gap-12 md:grid-cols-[0.68fr_1.32fr]">







              <div>







                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#F2A900]">







                  Research Track Record







                </p>







              </div>















              <div>







                <h2 className="max-w-5xl text-4xl font-semibold leading-tight tracking-[-0.04em] md:text-6xl">







                  Experience translating research into technologies.







                </h2>







              </div>







            </div>







          </Reveal>















          <div className="mt-16 grid overflow-hidden border border-white/15 md:grid-cols-2 lg:grid-cols-4">







            <div className="p-8">







              <AnimatedCounter







                value={publicationCount}







                className="text-5xl font-semibold text-[#F2A900]"







              />















              <p className="mt-3 text-sm text-white/75">







                Publication Records







              </p>







            </div>















            <div className="border-white/15 p-8 lg:border-l">







              <AnimatedCounter







                value={98}







                className="text-5xl font-semibold text-[#F2A900]"







              />















              <p className="mt-3 text-sm text-white/75">







                Patents







              </p>







            </div>















            <div className="border-white/15 p-8 lg:border-l">







              <AnimatedCounter







                value={44}







                className="text-5xl font-semibold text-[#F2A900]"







              />















              <p className="mt-3 text-sm text-white/75">







                Sponsored Research Grants







              </p>







            </div>















            <div className="border-white/15 p-8 lg:border-l">







              <AnimatedCounter







                value={5}







                minimumDigits={2}







                className="text-5xl font-semibold text-[#F2A900]"







              />















              <p className="mt-3 text-sm text-white/75">







                Technologies Transferred / Licensed







              </p>







            </div>







          </div>







        </div>







      </section>















      {/* ===================================================== */}







      {/* LATEST NEWS */}







      {/* ===================================================== */}















      {featuredNews && (







        <section className="bg-[var(--surface-soft)] px-8 py-24 md:px-16 md:py-32">







          <div className="mx-auto max-w-7xl">







            <Reveal>







              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--um-blue)]">







                Latest from SenSys Lab







              </p>















              <h2 className="mt-5 max-w-5xl text-4xl font-semibold tracking-[-0.04em] md:text-6xl">







                Research, recognition,







                <br />







                and new beginnings.







              </h2>







            </Reveal>















            <Reveal delay={120}>







              <div className="mt-14 grid overflow-hidden border border-[var(--border)] bg-[var(--surface)] lg:grid-cols-[1.05fr_0.95fr]">







                {featuredNews.image && (







                  <div className="relative min-h-[430px]">







                    <Image







                      src={featuredNews.image}







                      alt={featuredNews.title}







                      fill







                      className="object-cover"







                    />







                  </div>







                )}















                <div className="flex flex-col justify-center p-8 md:p-12">







                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--um-blue)]">







                    {featuredNews.category} · {featuredNews.date}







                  </p>















                  <h3 className="mt-5 text-3xl font-semibold leading-tight md:text-4xl">







                    {featuredNews.title}







                  </h3>















                  <p className="mt-6 text-base leading-8 text-[var(--foreground-soft)]">







                    {featuredNews.summary}







                  </p>















                  <Link







                    href="/news"







                    className="mt-8 text-sm font-semibold text-[var(--um-blue)]"







                  >







                    All News & Impact →







                  </Link>







                </div>







              </div>







            </Reveal>







          </div>







        </section>







      )}















      {/* ===================================================== */}







      {/* SELECTED PUBLICATIONS */}







      {/* ===================================================== */}















      <section className="bg-[var(--background)] px-8 py-24 md:px-16 md:py-32">







        <div className="mx-auto max-w-7xl">







          <Reveal>







            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--um-blue)]">







              Selected Publications







            </p>















            <h2 className="mt-5 max-w-4xl text-4xl font-semibold md:text-6xl">







              Research you can see.







            </h2>







          </Reveal>















          <div className="mt-14 grid gap-6 lg:grid-cols-3">







            {selectedPublications.map((paper, index) => (







              <Reveal







                key={paper.title}







                delay={index * 100}







              >







                <article className="h-full overflow-hidden border border-[var(--border)] bg-[var(--surface)]">







                  <div className="relative aspect-[4/3] bg-[var(--surface-soft)]">







                    <Image







                      src={paper.image}







                      alt={paper.category}







                      fill







                      className="object-contain p-5"







                    />







                  </div>















                  <div className="p-6">







                    <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--foreground-muted)]">







                      {paper.journal}







                    </p>















                    <h3 className="mt-4 text-xl font-semibold leading-7">







                      {paper.title}







                    </h3>















                    <a







                      href={paper.href}







                      target="_blank"







                      rel="noopener noreferrer"







                      className="mt-6 inline-flex text-sm font-semibold text-[var(--um-blue)]"







                    >







                      Read publication →







                    </a>







                  </div>







                </article>







              </Reveal>







            ))}







          </div>







        </div>







      </section>















      {/* ===================================================== */}







      {/* PEOPLE */}







      {/* ===================================================== */}















      <section className="bg-[var(--surface-soft)] px-8 py-24 md:px-16 md:py-32">







        <div className="mx-auto max-w-7xl">







          <Reveal>







            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">







              <div>







                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--um-blue)]">







                  People







                </p>















                <h2 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.04em] md:text-6xl">







                  Researchers building the







                  <br />







                  future of sensing.







                </h2>







              </div>















              <Link







                href="/people"







                className="text-sm font-semibold text-[var(--um-blue)]"







              >







                Meet Team SenSys →







              </Link>







            </div>







          </Reveal>















          <div className="mt-14 grid gap-5 md:grid-cols-3">







            {people.map((person, index) => (







              <Reveal







                key={person.name}







                delay={index * 100}







              >







                <Link







                  href={person.href}







                  className="group block h-full overflow-hidden border border-[var(--border)] bg-[var(--surface)] transition hover:-translate-y-1 hover:border-[var(--um-blue)] hover:shadow-[var(--shadow-soft)]"







                >







                  <div className="relative aspect-[4/3] bg-[var(--surface-muted)]">







                    <Image







                      src={person.image}







                      alt={person.name}







                      fill







                      className="object-contain p-4 transition duration-700 group-hover:scale-[1.03]"







                    />







                  </div>















                  <div className="p-6">







                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--um-blue)]">







                      {person.eyebrow}







                    </p>















                    <h3 className="mt-3 text-2xl font-semibold">







                      {person.name}







                    </h3>















                    <p className="mt-2 text-sm text-[var(--foreground-soft)]">







                      {person.role}







                    </p>







                  </div>







                </Link>







              </Reveal>







            ))}







          </div>















          <Reveal delay={160}>
            <Link href="/people#graduate-researchers" className="group mt-8 flex flex-col gap-4 border border-[var(--border)] bg-[var(--surface)] p-8 transition hover:border-[var(--um-blue)] hover:shadow-[var(--shadow-soft)] md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--um-blue)]">Graduate Researchers</p>
              <h3 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Meet our PhD and MSc research team.</h3>
              <p className="max-w-3xl text-sm leading-7 text-[var(--foreground-soft)]">Explore SenSys Lab graduate researcher profiles and interdisciplinary research interests.</p>
              <p className="text-sm font-semibold text-[var(--um-blue)]">View graduate researchers →</p>
            </Link>
          </Reveal>







        </div>







      </section>















      {/* JOIN */}















      <section className="bg-[var(--section-blue)] px-8 py-24 text-white md:px-16 md:py-28">







        <div className="mx-auto max-w-7xl">







          <Reveal>







            <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">







              <div>







                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--um-gold)]">







                  Join SenSys Lab







                </p>















                <h2 className="mt-5 max-w-5xl text-5xl font-semibold md:text-7xl">







                  Build what comes next.







                </h2>







              </div>















              <div>







                <p className="text-lg leading-8 text-white/80">







                  We welcome expressions of interest from undergraduate,







                  graduate, postdoctoral, and technical researchers interested







                  in building intelligent sensing technologies with real-world







                  impact.







                </p>















                <Link







                  href="/join"







                  className="mt-8 inline-flex rounded-full bg-[var(--um-gold)] px-7 py-3.5 text-sm font-semibold text-[#2A1710]"







                >







                  View opportunities →







                </Link>







              </div>







            </div>







          </Reveal>







        </div>







      </section>















      <Footer />







    </main>







  );







}