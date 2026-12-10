import Link from "next/link";
import { projects, publicOrder } from "@/lib/projects";
import s from "./public.module.css";

// Public (external) page: what visitors see at organisedmindos.com.

const steps = [
  {
    title: "Start from the finish",
    text: 'We agree what "done" looks like first, then list the pieces it needs. Each piece is either finished or not.',
    icon: "M4 21V4M4 4h12l-2 4 2 4H4",
    color: "#0066CC",
    bg: "#EAF2FE",
  },
  {
    title: "Build in finished pieces",
    text: "Small parts, each one usable, so you can see real progress instead of endless drafts.",
    icon: "M3 7l9-4 9 4-9 4-9-4zM3 12l9 4 9-4M3 17l9 4 9-4",
    color: "#7A3FB8",
    bg: "#F1ECFB",
  },
  {
    title: "Document in plain English",
    text: "Every system comes with an expert version for developers and a plain-English one for you.",
    icon: "M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z",
    color: "#A35200",
    bg: "#FEF3E6",
  },
];

// Replace with your real contact address.
const CONTACT_EMAIL = "admin@organisedmindos.com";

export default function PublicPage() {
  const work = publicOrder.map((id) => projects.find((p) => p.id === id)!);

  return (
    <div className={s.page}>
      <header className={s.header}>
        <div className={s.headerInner}>
          <span className={s.brand}>Mark Bacarese</span>
          <nav className={s.nav} aria-label="Main">
            <a href="#work">Work</a>
            <a href="#how">How I work</a>
            <a href="#contact">Contact</a>
          </nav>
          <Link href="/hub" className={s.signIn}>
            Sign in
          </Link>
        </div>
      </header>

      <section className={s.hero}>
        <div className={s.heroText}>
          <span className={s.eyebrow}>OrganisedMindsOS · Gibraltar</span>
          <h1>Websites and web apps that keep organisations running.</h1>
          <p>
            I plan, build and document systems people can actually use, from public websites to member
            apps with sign-in and different levels of access.
          </p>
          <div className={s.ctas}>
            <a href="#contact" className={s.btnPrimary}>
              Start a project
            </a>
            <a href="#work" className={s.btnSecondary}>
              See my work ›
            </a>
          </div>
        </div>
        <div className={s.heroPhotoWrap}>
          {/* Put your photo at public/images/photo.jpg and swap this box for an <img>. */}
          <div className={s.heroPhoto}>Your photo</div>
        </div>
      </section>

      <section id="work" className={s.workSection}>
        <div className={s.container}>
          <h2 className={s.h2}>Selected work.</h2>
          <p className={s.sub}>Three live projects for GSLA in Gibraltar.</p>
          <div className={s.workGrid}>
            {work.map((w) => (
              <a key={w.id} href={w.publicUrl} className={s.workCard}>
                <div className={s.workLogo} style={{ background: w.tint }}>
                  <img src="/images/gsla-logo-blue.png" alt="GSLA logo" width={150} />
                </div>
                <span className={s.workKind} style={{ color: w.accent }}>
                  {w.kind}
                </span>
                <span className={s.workName}>{w.name}</span>
                <span className={s.workText}>{w.blurb}</span>
                <span className={s.workLink}>{w.publicLink} ›</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className={`${s.container} ${s.howSection}`}>
        <h2 className={s.h2} style={{ marginBottom: 48 }}>
          How I work.
        </h2>
        <div className={s.steps}>
          {steps.map((st) => (
            <div key={st.title} className={s.step}>
              <span className={s.stepIcon} style={{ background: st.bg }}>
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  fill="none"
                  stroke={st.color}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={st.icon} />
                </svg>
              </span>
              <span className={s.stepTitle}>{st.title}</span>
              <span className={s.stepText}>{st.text}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className={s.contactSection}>
        <div className={s.contactBox}>
          <h2 className={s.h2}>Have something to build?</h2>
          <p>Tell me what you need. I&apos;ll reply with a plain-English plan of what it takes.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className={s.btnPrimary}>
            Get in touch
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className={s.contactEmail}>
            {CONTACT_EMAIL}
          </a>
        </div>
      </section>

      <footer className={s.footer}>
        <div className={s.footerInner}>
          <span>© 2026 Mark Bacarese · OrganisedMindsOS</span>
          <Link href="/hub">Client and team sign-in</Link>
        </div>
      </footer>
    </div>
  );
}
