import MTBNav from "./components/MTBNav";
import MTBFAQ from "./components/MTBFAQ";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "MTB Construction Services",
  description:
    "Brampton and GTA painting company specializing in interior painting, exterior painting, basement painting, and full-home painting. Perfectionist quality, considerate pricing.",
  telephone: "+1-647-701-8578",
  openingHours: "Mo-Su 00:00-23:59",
  areaServed: ["Brampton", "GTA", "Ontario"],
  priceRange: "$$",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MTBNav />

      {/* ── HERO — Editorial Asymmetric Split ── */}
      <section
        className="min-h-[100dvh] flex flex-col justify-end pt-20 pb-16 px-6"
        style={{ background: "var(--newsprint)" }}
      >
        {/* Broadsheet rule at top of content */}
        <div className="mx-auto max-w-7xl w-full">
          <div className="mb-8" style={{ borderTop: "3px solid var(--red)" }}>
            <div
              className="pt-3 flex flex-wrap items-center justify-between gap-4"
              style={{ borderBottom: "1px solid var(--border-mid)" }}
            >
              <p
                className="text-xs font-semibold uppercase tracking-[0.2em] pb-3"
                style={{ color: "var(--ink-muted)", fontFamily: "var(--font-familjen)" }}
              >
                Brampton & GTA · Painting Services
              </p>
              <p
                className="text-xs pb-3"
                style={{ color: "var(--ink-muted)", fontFamily: "var(--font-familjen)" }}
              >
                ★★★★★ 5.0 · 4 Reviews · Open 24 hours
              </p>
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-5">
            {/* Left — hero headline */}
            <div className="lg:col-span-3">
              <h1
                className="text-7xl font-normal leading-[1.0] sm:text-8xl lg:text-[7rem]"
                style={{ fontFamily: "var(--font-instrument)", color: "var(--ink)" }}
              >
                Perfectionist
                <br />
                <em className="italic" style={{ color: "var(--red)" }}>
                  painters.
                </em>
              </h1>
              <p
                className="mt-8 max-w-lg text-base leading-relaxed"
                style={{ color: "var(--ink-muted)", fontFamily: "var(--font-familjen)" }}
              >
                MTB Construction Services is the GTA&apos;s painting crew that finds and
                fixes every issue before you notice it. Interior, exterior, basement, and
                full-home painting delivered with a perfectionist standard and friendly
                professionalism.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="tel:6477018578"
                  className="inline-flex items-center gap-3 px-7 py-4 text-sm font-bold uppercase tracking-widest text-white transition-all duration-200 active:scale-[0.97]"
                  style={{ background: "var(--red)", fontFamily: "var(--font-familjen)" }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.63 19.79 19.79 0 01.07 2.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.16 6.16l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  Free Estimate
                </a>
                <a
                  href="#services"
                  className="px-7 py-4 text-sm font-semibold uppercase tracking-widest transition-all duration-200"
                  style={{
                    color: "var(--ink)",
                    border: "1px solid var(--border-mid)",
                    fontFamily: "var(--font-familjen)",
                  }}
                >
                  Our Services
                </a>
              </div>
            </div>

            {/* Right — stat & trust column */}
            <div className="lg:col-span-2 flex flex-col gap-0 border-t lg:border-l lg:border-t-0" style={{ borderColor: "var(--border-mid)" }}>
              {[
                { value: "5.0★", label: "Google Rating", sub: "4 verified reviews" },
                { value: "24h", label: "Available", sub: "Flexible scheduling" },
                { value: "100%", label: "Perfectionist", sub: "No issue left unfixed" },
                { value: "GTA", label: "Service Area", sub: "Brampton & beyond" },
              ].map((s, i) => (
                <div
                  key={s.label}
                  className="px-6 py-6 border-b"
                  style={{ borderColor: "var(--border-mid)" }}
                >
                  <p
                    className="text-3xl font-normal"
                    style={{ fontFamily: "var(--font-instrument)", color: "var(--red)" }}
                  >
                    {s.value}
                  </p>
                  <p
                    className="mt-1 text-sm font-semibold"
                    style={{ color: "var(--ink)", fontFamily: "var(--font-familjen)" }}
                  >
                    {s.label}
                  </p>
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: "var(--ink-muted)", fontFamily: "var(--font-familjen)" }}
                  >
                    {s.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section
        id="services"
        className="py-24 px-6"
        style={{ background: "var(--ink)", borderTop: "3px solid var(--red)" }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-4">
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em] mb-3"
              style={{ color: "var(--red)", fontFamily: "var(--font-familjen)" }}
            >
              Services
            </p>
            <h2
              className="mb-4 text-4xl font-normal leading-tight text-white sm:text-5xl"
              style={{ fontFamily: "var(--font-instrument)" }}
            >
              Every surface. Every{" "}
              <em className="italic" style={{ color: "oklch(75% 0.12 30)" }}>
                room.
              </em>
            </h2>
            <p
              className="mb-16 max-w-xl text-base leading-relaxed"
              style={{ color: "oklch(70% 0.03 50)", fontFamily: "var(--font-familjen)" }}
            >
              From a basement refresh to a complete-home transformation, MTB brings the same
              perfectionist standard to every project — catching issues before they become
              problems, and leaving every surface flawless.
            </p>
          </div>

          <div className="grid gap-px bg-gray-800 sm:grid-cols-2 lg:grid-cols-3" style={{ background: "oklch(25% 0.01 50 / 0.5)" }}>
            {[
              {
                title: "Interior Painting",
                body: "Full interior painting for condos, townhouses, and family homes. Every room treated with the same attention to prep, cut-in, and finish quality. Clean masking, clean results.",
              },
              {
                title: "Exterior Painting",
                body: "Weather-resistant exterior coatings that protect your home through GTA winters. Proper prep, primer selection, and finish coats for maximum durability and curb appeal.",
              },
              {
                title: "Basement Painting",
                body: "Basement-specific painting that addresses moisture concerns, surface preparation, and the unique lighting challenges of below-grade spaces. Brightens and transforms.",
              },
              {
                title: "Full-Home Painting",
                body: "Complete home refreshes from top to bottom — ceilings, trim, walls, doors, and accent features coordinated in one efficient project. The team's perfectionist eye covers every inch.",
              },
              {
                title: "Surface Preparation",
                body: "The step that separates great painters from average ones. MTB's team identifies and addresses surface issues — cracks, holes, inconsistencies — before a single coat is applied.",
              },
              {
                title: "Drywall Inspection & Repair",
                body: "Proactive drywall inspection before painting begins. Issues are patched, mudded, and sanded to a seamless finish — often before the client even notices they were there.",
              },
            ].map((svc) => (
              <div
                key={svc.title}
                className="p-6"
                style={{ background: "var(--ink-mid)" }}
              >
                <h3
                  className="mb-3 text-lg font-normal text-white"
                  style={{ fontFamily: "var(--font-instrument)" }}
                >
                  {svc.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "oklch(70% 0.02 50)", fontFamily: "var(--font-familjen)" }}
                >
                  {svc.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PULL QUOTE ── */}
      <section
        className="py-20 px-6"
        style={{ background: "var(--newsprint-dark)", borderTop: "2px solid var(--ink)" }}
      >
        <div className="mx-auto max-w-4xl">
          <div
            className="py-10 px-8 border-l-4"
            style={{ borderColor: "var(--red)" }}
          >
            <blockquote
              className="text-3xl font-normal leading-relaxed sm:text-4xl"
              style={{ fontFamily: "var(--font-instrument)", color: "var(--ink)" }}
            >
              <em>
                &ldquo;Crew are perfectionists — they fixed every issue immediately,
                even before I noticed.&rdquo;
              </em>
            </blockquote>
            <p
              className="mt-6 text-xs font-semibold uppercase tracking-widest"
              style={{ color: "var(--ink-muted)", fontFamily: "var(--font-familjen)" }}
            >
              Riaz M. · Basement & upstairs painting · GTA
            </p>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section
        id="process"
        className="py-24 px-6"
        style={{ background: "var(--newsprint)" }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 border-t-2 pt-6" style={{ borderColor: "var(--red)" }}>
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em] mb-6"
              style={{ color: "var(--red)", fontFamily: "var(--font-familjen)" }}
            >
              How We Work
            </p>
          </div>
          <h2
            className="mb-4 text-4xl font-normal"
            style={{ fontFamily: "var(--font-instrument)", color: "var(--ink)" }}
          >
            From consultation to{" "}
            <em className="italic" style={{ color: "var(--red)" }}>
              walkthrough
            </em>
          </h2>
          <p
            className="mb-16 max-w-xl text-base leading-relaxed"
            style={{ color: "var(--ink-muted)", fontFamily: "var(--font-familjen)" }}
          >
            MTB&apos;s process is built around one principle: every surface should be
            flawless when the job is done. Here&apos;s how that standard is maintained
            from start to finish.
          </p>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                num: "01",
                title: "Initial Contact & Free Quote",
                body: "Call MTB to describe your project. The team provides a free estimate — clear, itemized, and with no hidden charges. Fair, considerate pricing every time.",
              },
              {
                num: "02",
                title: "On-Site Walkthrough",
                body: "Before any work begins, the team walks through the space, assessing surfaces and noting any prep work needed. Colour selection, finish options, and timeline are confirmed.",
              },
              {
                num: "03",
                title: "Proactive Surface Inspection",
                body: "MTB inspects every surface before painting. Cracks, inconsistencies, and drywall issues are identified and flagged — this is where most painters skip steps. Not MTB.",
              },
              {
                num: "04",
                title: "Surface Preparation & Repair",
                body: "Any issues found are repaired before painting begins. Patching, mudding, sanding, priming. The foundation of a flawless paint job is a perfect surface.",
              },
              {
                num: "05",
                title: "Professional Painting",
                body: "Quality materials, careful technique, and perfectionist attention on every coat. Clean cut-ins, consistent coverage, and no visible lines where there shouldn't be any.",
              },
              {
                num: "06",
                title: "Final Walkthrough & Correction",
                body: "The team reviews the finished work with you, addresses anything immediately, and leaves the space clean. The standard is only met when you're completely satisfied.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="border-t-2 pt-5"
                style={{ borderColor: "var(--ink)" }}
              >
                <p
                  className="mb-3 text-3xl font-normal"
                  style={{ fontFamily: "var(--font-instrument)", color: "var(--red)" }}
                >
                  {item.num}
                </p>
                <h3
                  className="mb-2 text-base font-semibold"
                  style={{ color: "var(--ink)", fontFamily: "var(--font-familjen)" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--ink-muted)", fontFamily: "var(--font-familjen)" }}
                >
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section
        id="reviews"
        className="py-24 px-6"
        style={{ background: "var(--newsprint-dark)", borderTop: "2px solid var(--ink)" }}
      >
        <div className="mx-auto max-w-7xl">
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-6"
            style={{ color: "var(--red)", fontFamily: "var(--font-familjen)" }}
          >
            Client Reviews
          </p>
          <h2
            className="mb-16 text-4xl font-normal"
            style={{ fontFamily: "var(--font-instrument)", color: "var(--ink)" }}
          >
            Five stars, consistently.
          </h2>

          <div className="grid gap-0 border-t" style={{ borderColor: "var(--border-mid)" }}>
            {[
              {
                name: "Riaz M.",
                service: "Basement & upstairs painting",
                quote:
                  "Hired MTB for basement and upstairs painting. The crew are perfectionists — they fixed every issue immediately, even before I noticed there was a problem. The standard was high throughout.",
              },
              {
                name: "Timoleon T.",
                service: "Full home painting",
                quote:
                  "A well-done job with considerate pricing. The team is very friendly and professional. I was impressed with how thorough they were at every stage. Would absolutely recommend.",
              },
              {
                name: "Andrew G.",
                service: "Interior painting",
                quote:
                  "Professional and friendly team. The work was done to a high standard and the crew was a pleasure to have in the house. Clean, efficient, and quality results.",
              },
            ].map((r, i) => (
              <div
                key={r.name}
                className="grid gap-0 border-b py-8 sm:grid-cols-[200px_1fr]"
                style={{ borderColor: "var(--border-mid)" }}
              >
                <div className="pr-8">
                  <div className="flex gap-0.5 mb-2">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} width="12" height="12" viewBox="0 0 24 24" fill="var(--red)">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <p
                    className="text-sm font-bold"
                    style={{ color: "var(--ink)", fontFamily: "var(--font-familjen)" }}
                  >
                    {r.name}
                  </p>
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: "var(--ink-muted)", fontFamily: "var(--font-familjen)" }}
                  >
                    {r.service}
                  </p>
                </div>
                <blockquote
                  className="text-base leading-relaxed italic"
                  style={{ fontFamily: "var(--font-instrument)", color: "var(--ink-mid)" }}
                >
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-6" style={{ borderTop: "1px solid var(--border-mid)" }}>
            <p
              className="text-xs uppercase tracking-widest"
              style={{ color: "var(--ink-muted)", fontFamily: "var(--font-familjen)" }}
            >
              5.0 stars · 4 Google reviews · Brampton & GTA
            </p>
          </div>
        </div>
      </section>

      {/* ── ABOUT / STANDARDS ── */}
      <section
        id="about"
        className="py-24 px-6"
        style={{ background: "var(--newsprint)" }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="border-t-2 pt-6 mb-4" style={{ borderColor: "var(--red)" }}>
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em] mb-6"
              style={{ color: "var(--red)", fontFamily: "var(--font-familjen)" }}
            >
              About MTB
            </p>
          </div>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2
                className="mb-6 text-4xl font-normal"
                style={{ fontFamily: "var(--font-instrument)", color: "var(--ink)" }}
              >
                Painting done to a{" "}
                <em className="italic" style={{ color: "var(--red)" }}>
                  higher standard.
                </em>
              </h2>
              <p className="text-base leading-relaxed" style={{ color: "var(--ink-muted)", fontFamily: "var(--font-familjen)" }}>
                MTB Construction Services is a Brampton-based painting company serving
                homeowners and property owners across the GTA. The team has built its
                reputation on one thing: perfectionist craftsmanship that catches problems
                before clients do.
              </p>
              <p className="mt-4 text-base leading-relaxed" style={{ color: "var(--ink-muted)", fontFamily: "var(--font-familjen)" }}>
                Clients consistently describe the crew as professional, friendly, and
                thorough — people who take pride in their work and bring that attitude to
                every job regardless of size or scope.
              </p>
            </div>
            <div>
              <p className="text-base leading-relaxed" style={{ color: "var(--ink-muted)", fontFamily: "var(--font-familjen)" }}>
                MTB&apos;s approach starts with the surface — inspecting, repairing, and
                preparing every area before paint is applied. Most painters skip this step.
                MTB considers it non-negotiable. The difference shows in the finish quality.
              </p>
              <p className="mt-4 text-base leading-relaxed" style={{ color: "var(--ink-muted)", fontFamily: "var(--font-familjen)" }}>
                Open 24 hours for scheduling flexibility. Serving Brampton, Toronto,
                Mississauga, and the broader GTA.
              </p>

              <div className="mt-8">
                <p
                  className="text-xs font-semibold uppercase tracking-widest mb-4"
                  style={{ color: "var(--ink)", fontFamily: "var(--font-familjen)" }}
                >
                  Our commitments
                </p>
                <ul className="space-y-2">
                  {[
                    "Proactive issue identification and repair",
                    "Thorough surface preparation, always",
                    "Quality materials on every project",
                    "Friendly, professional crew on every job",
                    "Considerate and transparent pricing",
                    "Available 24 hours for scheduling",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 text-sm"
                      style={{ color: "var(--ink-muted)", fontFamily: "var(--font-familjen)" }}
                    >
                      <span className="w-1.5 h-1.5 flex-shrink-0" style={{ background: "var(--red)" }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section
        id="faq"
        className="py-24 px-6"
        style={{ background: "var(--newsprint-dark)", borderTop: "2px solid var(--ink)" }}
      >
        <div className="mx-auto max-w-3xl">
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-6"
            style={{ color: "var(--red)", fontFamily: "var(--font-familjen)" }}
          >
            FAQ
          </p>
          <h2
            className="mb-12 text-4xl font-normal"
            style={{ fontFamily: "var(--font-instrument)", color: "var(--ink)" }}
          >
            Common questions
          </h2>
          <MTBFAQ />
        </div>
      </section>

      {/* ── SERVICE AREA ── */}
      <section
        className="py-20 px-6"
        style={{ background: "var(--newsprint)", borderTop: "2px solid var(--ink)" }}
      >
        <div className="mx-auto max-w-7xl">
          <p
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-4"
            style={{ color: "var(--red)", fontFamily: "var(--font-familjen)" }}
          >
            Service Area
          </p>
          <h2
            className="mb-2 text-3xl font-normal"
            style={{ fontFamily: "var(--font-instrument)", color: "var(--ink)" }}
          >
            Brampton & GTA
          </h2>
          <p
            className="mb-8 text-sm"
            style={{ color: "var(--ink-muted)", fontFamily: "var(--font-familjen)" }}
          >
            Brampton · Toronto · Mississauga · Etobicoke · North York · Vaughan · Oakville
          </p>
          <div className="border-2 overflow-hidden" style={{ borderColor: "var(--ink)" }}>
            <iframe
              title="MTB Construction Services Service Area — Brampton GTA"
              src="https://maps.google.com/maps?q=Brampton,+Ontario&output=embed"
              width="100%"
              height="320"
              style={{ border: 0, display: "block" }}
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section
        id="contact"
        className="py-24 px-6"
        style={{ background: "var(--ink)" }}
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-4 border-t-2 pt-6" style={{ borderColor: "var(--red)" }}>
            <p
              className="text-xs font-semibold uppercase tracking-[0.2em] mb-6"
              style={{ color: "var(--red)", fontFamily: "var(--font-familjen)" }}
            >
              Get a Free Estimate
            </p>
          </div>
          <h2
            className="mb-6 text-5xl font-normal leading-tight text-white sm:text-6xl"
            style={{ fontFamily: "var(--font-instrument)" }}
          >
            Ready for a flawless{" "}
            <em className="italic" style={{ color: "oklch(75% 0.12 30)" }}>
              result?
            </em>
          </h2>
          <p
            className="mb-10 text-base"
            style={{ color: "oklch(65% 0.03 50)", fontFamily: "var(--font-familjen)" }}
          >
            Call MTB for a free estimate. Available 24 hours — flexible scheduling to
            work around you.
          </p>

          <a
            href="tel:6477018578"
            className="inline-flex items-center gap-4 px-10 py-5 text-xl font-bold uppercase tracking-widest text-white transition-all duration-200 active:scale-[0.97]"
            style={{ background: "var(--red)", fontFamily: "var(--font-familjen)" }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.63 19.79 19.79 0 01.07 2.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.16 6.16l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            647-701-8578
          </a>

          <div
            className="mt-12 flex flex-wrap gap-8 text-xs uppercase tracking-widest"
            style={{ color: "oklch(50% 0.03 50)", fontFamily: "var(--font-familjen)" }}
          >
            <span>Brampton & GTA</span>
            <span>·</span>
            <span>Open 24 hours</span>
            <span>·</span>
            <span>Free estimates</span>
            <span>·</span>
            <span>Perfectionist standard</span>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="px-6 py-8"
        style={{ background: "var(--ink)", borderTop: "1px solid oklch(30% 0.01 50)" }}
      >
        <div className="mx-auto max-w-7xl flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p
            className="text-sm font-normal text-white"
            style={{ fontFamily: "var(--font-instrument)" }}
          >
            MTB Construction Services
          </p>
          <p
            className="text-xs uppercase tracking-widest"
            style={{ color: "oklch(45% 0.02 50)", fontFamily: "var(--font-familjen)" }}
          >
            © {new Date().getFullYear()} MTB Construction Services · Brampton, ON · 647-701-8578
          </p>
        </div>
      </footer>
    </>
  );
}
