import React from "react";
import Image from "next/image";

// Sponsor pitch page - a standalone page to send to prospective sponsors.
// Figures come from the 2024/2025 End of Year Reports and the 2025 prospectus
// (see docs/MNET.md). Tier names, prices and benefits are MOCKUP PLACEHOLDERS -
// confirm with Operations before this ships.

const CONTACT = "mailto:mnet@monash.edu?subject=Sponsorship%20enquiry";
const DONATE = "https://alumni-friends.monash.edu/s/itstudentteams";

const stats = [
  { value: "8,000+", label: "Combined online student following" },
  { value: "~70", label: "Active members in 2025 (up from 38 in 2024)" },
  { value: "41k", label: "Unique website visitors in 2025" },
  { value: "20+", label: "Industry stakeholders engaged in 2025" },
];

const reasons = [
  {
    tag: "01",
    title: "Access",
    accent: "#DC003B",
    body: "Meet Monash's most driven IT and Engineering students before the market does. Our members build in Unity, Unreal, WebXR and Apple Vision Pro - and they ship real projects with research labs.",
  },
  {
    tag: "02",
    title: "Visibility",
    accent: "#2F80ED",
    body: "Your brand on our site, socials, merch and events - in front of an 8,000+ student audience and the high-school students we reach through outreach programs and Open Day.",
  },
  {
    tag: "03",
    title: "Innovation",
    accent: "#7B2FF7",
    body: "Bring us a problem. Our teams prototype digital twins, immersive visualisations and XR experiences - a low-risk way to explore what emerging tech can do for you.",
  },
  {
    tag: "04",
    title: "Impact",
    accent: "#2ECC71",
    body: "Funding goes straight into hardware, workshops and events that give students hands-on access to technology that would otherwise be out of reach.",
  },
];

const highlights = [
  {
    title: "Globes App",
    meta: "Apple Vision Pro · with Stanford University",
    image: "/img/facilities/embodied-visualisation-lab.jpg",
    body: "Built with the Embodied Visualisation group and the David Rumsey Map Collection. Demoed to the Monash Chancellor and the Education Ministers of Australia and India, and shown at SXSW Sydney.",
  },
  {
    title: "Bali AVP",
    meta: "Digital heritage · Gaussian splatting",
    image: "/img/About-Showcase-Temp.JPG",
    body: "Capturing Balinese temples as immersive digital heritage in partnership with the Indonesian government.",
  },
  {
    title: "Tech Futures & Outreach",
    meta: "Events · Workshops · High schools",
    image: "/img/About-Team.JPG",
    body: "Flagship events, O-Week VR demos, 3D workshops and high-school programs that put headsets on thousands of students.",
  },
];

const engaged = [
  "Microsoft", "Telstra", "EY", "Capgemini", "HPE", "Blackmagic Design",
  "Meta", "Databricks", "CrowdStrike", "Macquarie Bank", "ANSTO", "Altair",
  "Engineers Australia", "Ventia", "360 Productions", "Moderna",
];

type Tier = {
  name: string;
  price: string;
  accent: string;
  featured?: boolean;
  pitch: string;
  perks: string[];
};

const tiers: Tier[] = [
  {
    name: "Explorer",
    price: "$500",
    accent: "#A0A0A8",
    pitch: "Get on the radar.",
    perks: [
      "Logo on our website sponsors section",
      "Thank-you post across our socials",
      "Sponsor certificate & annual impact report",
    ],
  },
  {
    name: "Pioneer",
    price: "$1,500",
    accent: "#2F80ED",
    pitch: "Show up where students are.",
    perks: [
      "Everything in Explorer",
      "Logo on event slides & banners",
      "Share job & internship posts with members",
      "Booth or table at one major event",
    ],
  },
  {
    name: "Frontier",
    price: "$3,000",
    accent: "#DC003B",
    featured: true,
    pitch: "Partner on the work itself.",
    perks: [
      "Everything in Pioneer",
      "Logo on team merch & uniforms",
      "Co-branded workshop or tech talk",
      "Access to member CV book",
      "Dedicated feature post & case study",
    ],
  },
  {
    name: "Nexus",
    price: "$5,000+",
    accent: "#7B2FF7",
    pitch: "Shape what we build next.",
    perks: [
      "Everything in Frontier",
      "Naming rights on a flagship event or project",
      "Sponsored project brief built by our team",
      "Speaking slot at Tech Futures",
      "Priority recruitment sessions",
    ],
  },
];

const funding = [
  { label: "XR & compute hardware", pct: 40, color: "#DC003B" },
  { label: "Events & workshops", pct: 25, color: "#2F80ED" },
  { label: "Outreach & high-school programs", pct: 20, color: "#7B2FF7" },
  { label: "Conferences & showcases", pct: 15, color: "#2ECC71" },
];

const steps = [
  { title: "Reach out", body: "Email us or book a call - tell us what you're hoping to get out of a partnership." },
  { title: "Tailor", body: "We'll put together a package that fits, from a standard tier to a custom project." },
  { title: "Agreement", body: "Sponsorship agreements are formalised through Monash University's Student Team Initiative." },
  { title: "Build together", body: "We onboard you, deliver your benefits and send you an impact report at year's end." },
];

function SectionHeading({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="font-offbit font-bold text-sm md:text-base tracking-[0.3em] text-[#DC003B] uppercase">
        {kicker}
      </p>
      <h2 className="font-offbit-dot text-4xl md:text-6xl font-bold uppercase tracking-wide">
        {title}
      </h2>
      {children && (
        <p className="text-white/60 font-offbit font-bold text-lg md:text-xl max-w-3xl leading-relaxed">
          {children}
        </p>
      )}
    </div>
  );
}

export default function SponsorPage() {
  return (
    <div className="bg-[#0E0E0E] min-h-screen w-full flex flex-col text-white">
      {/* Hero */}
      <section className="relative overflow-hidden pt-[25vh] md:pt-[30vh] px-8 md:px-16 pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: "radial-gradient(ellipse at 70% 30%, black 10%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at 70% 30%, black 10%, transparent 70%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 -right-40 h-[36rem] w-[36rem] rounded-full bg-[#DC003B]/25 blur-[140px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-[#030CAB]/30 blur-[140px]"
        />

        <div className="relative max-w-7xl mx-auto flex flex-col gap-8">
          <p className="font-offbit font-bold text-sm md:text-base tracking-[0.3em] text-white/50 uppercase">
            Sponsorship Prospectus · 2027
          </p>
          <h1 className="text-white font-offbit-101 font-bold text-5xl md:text-8xl uppercase tracking-wider leading-[0.95]">
            Fund the <br />
            <span className="text-[#DC003B]">Digital Frontier</span>
          </h1>
          <p className="text-white/70 font-offbit font-bold text-lg md:text-2xl max-w-3xl leading-relaxed">
            MNET is Monash University&apos;s student team for XR, digital twins and quantum
            computing. We connect students, researchers and industry to turn
            &ldquo;what can&apos;t be&rdquo; into &ldquo;what will be&rdquo; - and we&apos;re looking for
            partners to build it with.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={CONTACT}
              className="text-white font-offbit font-bold bg-[#DB003B] hover:bg-[#b00030] transition-colors duration-300 px-10 py-4 rounded-xl text-lg shadow-lg"
            >
              BECOME A SPONSOR
            </a>
            <a
              href="#tiers"
              className="text-white font-offbit font-bold border-2 border-white/40 hover:border-[#DC003B] hover:text-[#DC003B] transition-colors duration-300 px-10 py-4 rounded-xl text-lg"
            >
              VIEW PACKAGES
            </a>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="px-8 md:px-16 pb-16">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
          {stats.map((s) => (
            <div key={s.label} className="bg-[#121216] p-6 md:p-10 flex flex-col gap-2">
              <p className="font-offbit-101 font-bold text-4xl md:text-6xl text-white">{s.value}</p>
              <p className="font-sans text-sm md:text-base text-white/55 leading-snug">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why sponsor */}
      <section className="px-8 md:px-16 py-12 md:py-24 bg-gradient-to-b from-[#0E0E0E] to-[#030CAB]/20 w-full">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <SectionHeading kicker="Why partner with us" title="Access. Upskill. Engage.">
            Sponsoring MNET isn&apos;t a logo on a banner - it&apos;s a direct line to the students,
            researchers and projects shaping immersive technology at Monash.
          </SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="group relative flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#1A1A1E] p-8 md:p-10 transition-all duration-300 hover:border-white/30"
              >
                <div className="flex items-baseline justify-between">
                  <h3 className="font-offbit font-bold text-3xl md:text-4xl uppercase" style={{ color: r.accent }}>
                    {r.title}
                  </h3>
                  <span className="font-offbit-dot text-2xl text-white/20">{r.tag}</span>
                </div>
                <p className="font-sans text-white/70 text-base md:text-lg leading-relaxed">{r.body}</p>
                <div
                  className="absolute bottom-0 left-8 right-8 h-[2px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"
                  style={{ backgroundColor: r.accent }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Track record */}
      <section className="px-8 md:px-16 py-12 md:py-24 w-full">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <SectionHeading kicker="Track record" title="What We Build">
            From Apple Vision Pro apps with Stanford to VR demos for thousands of students -
            this is the work your support powers.
          </SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="flex flex-col bg-[#1A1A1E] border border-white/10 hover:border-white/30 rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] shadow-xl"
              >
                <div className="relative w-full h-52">
                  <Image src={h.image} alt={h.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1E] via-transparent to-transparent" />
                </div>
                <div className="flex flex-col p-8 gap-3">
                  <p className="font-offbit font-bold text-xs tracking-[0.2em] uppercase text-[#DC003B]">{h.meta}</p>
                  <h3 className="text-2xl font-offbit font-bold text-white">{h.title}</h3>
                  <p className="text-white/65 text-base leading-relaxed font-sans">{h.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Industry engaged */}
          <div className="flex flex-col gap-6 pt-8">
            <p className="font-offbit font-bold text-white/50 tracking-[0.2em] uppercase text-sm">
              Industry we&apos;ve engaged with in 2025
            </p>
            <div className="flex flex-wrap gap-3">
              {engaged.map((name) => (
                <span
                  key={name}
                  className="font-offbit font-bold text-lg md:text-xl text-white/80 border border-white/15 rounded-full px-5 py-2 bg-white/[0.02] hover:border-[#DC003B]/60 hover:text-white transition-colors"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section id="tiers" className="scroll-mt-32 px-8 md:px-16 py-12 md:py-24 bg-gradient-to-b from-[#0E0E0E] to-[#DC003B]/10 w-full">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <SectionHeading kicker="Packages" title="Sponsorship Tiers">
            Annual packages to suit any budget. Prefer something custom, or want to give
            in-kind (hardware, software licences, mentoring)? We&apos;ll build it with you.
          </SectionHeading>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {tiers.map((t) => (
              <div
                key={t.name}
                className={`relative flex flex-col gap-6 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                  t.featured ? "border-4 border-[#DC003B] bg-black shadow-[0_0_60px_-15px_#DC003B]" : "border border-white/15 bg-[#1A1A1E]"
                }`}
              >
                {t.featured && (
                  <span className="absolute -top-4 left-8 bg-[#DC003B] text-white font-offbit font-bold text-xs tracking-[0.2em] px-3 py-1 rounded-full">
                    MOST POPULAR
                  </span>
                )}
                <div className="flex flex-col gap-2">
                  <h3 className="font-offbit-dot font-bold text-3xl uppercase" style={{ color: t.accent }}>
                    {t.name}
                  </h3>
                  <p className="font-sans text-white/55 text-sm">{t.pitch}</p>
                </div>
                <p className="font-offbit-101 font-bold text-5xl">
                  {t.price}
                  <span className="font-sans font-normal text-base text-white/40"> / yr</span>
                </p>
                <ul className="flex flex-col gap-3 font-sans text-white/75 text-sm leading-relaxed">
                  {t.perks.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-[0.45em] h-2 w-2 shrink-0 rotate-45" style={{ backgroundColor: t.accent }} />
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={`mailto:mnet@monash.edu?subject=${encodeURIComponent(`${t.name} sponsorship enquiry`)}`}
                  className={`mt-auto text-center font-offbit font-bold px-6 py-3 rounded-xl transition-colors duration-300 ${
                    t.featured
                      ? "bg-[#DB003B] hover:bg-[#b00030] text-white"
                      : "border-2 border-white/30 hover:border-[#DC003B] hover:text-[#DC003B] text-white"
                  }`}
                >
                  ENQUIRE
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where it goes + process */}
      <section className="px-8 md:px-16 py-12 md:py-24 w-full">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="flex flex-col gap-10">
            <SectionHeading kicker="Transparency" title="Where It Goes">
              Every dollar is reported to Monash through our End of Year Report.
            </SectionHeading>
            <div className="flex h-4 w-full overflow-hidden rounded-full">
              {funding.map((f) => (
                <div key={f.label} style={{ width: `${f.pct}%`, backgroundColor: f.color }} />
              ))}
            </div>
            <ul className="flex flex-col gap-4">
              {funding.map((f) => (
                <li key={f.label} className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="flex items-center gap-3 font-offbit font-bold text-lg md:text-xl">
                    <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: f.color }} />
                    {f.label}
                  </span>
                  <span className="font-offbit-101 font-bold text-2xl text-white/80">{f.pct}%</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-10">
            <SectionHeading kicker="Process" title="How It Works" />
            <ol className="flex flex-col">
              {steps.map((s, i) => (
                <li key={s.title} className="relative flex gap-6 pb-10 last:pb-0">
                  {i < steps.length - 1 && (
                    <span className="absolute left-[1.35rem] top-12 bottom-0 w-px bg-white/15" />
                  )}
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#DC003B] font-offbit-101 font-bold text-lg">
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-1 pt-1">
                    <h3 className="font-offbit font-bold text-2xl">{s.title}</h3>
                    <p className="font-sans text-white/65 leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 md:px-16 py-16 md:py-32 w-full">
        <div className="mnet-border max-w-6xl mx-auto rounded-3xl overflow-hidden">
          <div className="relative flex flex-col items-center text-center gap-6 px-8 py-16 md:py-24 bg-gradient-to-br from-[#DC003B]/15 via-black to-[#030CAB]/25">
            <h2 className="text-4xl md:text-7xl font-offbit-101 font-bold uppercase tracking-wide">
              Build the Future <br className="hidden md:block" /> with Us
            </h2>
            <p className="text-white/75 text-lg md:text-xl font-sans max-w-2xl leading-relaxed">
              Let&apos;s talk about how MNET can help you reach talent, test ideas and make an
              impact. Our Operations team will get back to you within a week.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <a
                href={CONTACT}
                className="text-white font-offbit font-bold bg-[#DB003B] hover:bg-[#b00030] transition-colors duration-300 px-10 py-4 rounded-xl text-lg shadow-lg"
              >
                MNET@MONASH.EDU
              </a>
              <a
                href={DONATE}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-offbit font-bold border-2 border-white/40 hover:border-[#DC003B] hover:text-[#DC003B] transition-colors duration-300 px-10 py-4 rounded-xl text-lg"
              >
                DONATE VIA MONASH
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
