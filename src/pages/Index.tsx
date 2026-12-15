import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, Quote } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import HowWeWork from "@/components/HowWeWork";
import ProjectCard from "@/components/ProjectCard";
import { useProjects } from "@/data/projects";
import hero0 from "@/assets/hero/00-open-concept-kitchen.webp";
import hero1 from "@/assets/hero/01-tian-jin-temple.webp";
import hero2 from "@/assets/hero/02-avery.webp";
import hero3 from "@/assets/hero/03-dunns.webp";
import hero4 from "@/assets/hero/04-sukis.webp";
import hero5 from "@/assets/hero/05-no2-rd.webp";
import hero6 from "@/assets/hero/06-residential-kitchen.webp";
import hero7 from "@/assets/hero/07-t-go-tea.webp";
import hero8 from "@/assets/hero/08-ballatree.webp";
import cert2510 from "@/assets/cert-2-5-10-warranty.png";
import certNHW from "@/assets/cert-national-home-warranty.png";
import certGVHBA from "@/assets/cert-gvhba-member.png";
import certGeorgie from "@/assets/cert-georgie-awards.png";
import { Button } from "@/components/ui/button";
import { HERO_STAGE_INTERVAL_MS } from "@/lib/heroMotion";
import { HeroStage, type HeroSlide } from "@/components/hero-stage";
import { toast } from "sonner";
import { useT, useLocalePath } from "@/i18n";

function HeroContactForm() {
  const t = useT();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      toast.success(t("home.formThanks"));
      setForm({ name: "", email: "", phone: "", message: "" });
      setSubmitting(false);
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card/35 backdrop-blur-sm rounded p-6 md:p-8 ring-1 ring-primary-foreground/20 space-y-4 w-full max-w-md">
      <h3 className="text-lg font-semibold text-primary-foreground">{t("home.formTitle")}</h3>
      <input
        type="text"
        placeholder={t("home.formName")}
        required
        value={form.name}
        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
        className="w-full rounded border border-primary-foreground/30 bg-primary-foreground/50 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      />
      <input
        type="email"
        placeholder={t("home.formEmail")}
        required
        value={form.email}
        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
        className="w-full rounded border border-primary-foreground/30 bg-primary-foreground/50 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      />
      <input
        type="tel"
        placeholder={t("home.formPhone")}
        value={form.phone}
        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
        className="w-full rounded border border-primary-foreground/30 bg-primary-foreground/50 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      />
      <textarea
        placeholder={t("home.formMsg")}
        rows={3}
        required
        value={form.message}
        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
        className="w-full rounded border border-primary-foreground/30 bg-primary-foreground/50 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
      />
      <Button
        type="submit"
        disabled={submitting}
        className="w-full h-auto px-6 py-2.5"
      >
        {submitting ? t("home.formSubmitting") : t("home.formSubmit")}
      </Button>
    </form>
  );
}

/* ─── Hero (Hero工廠 H03 Kinetic Statement) ─── */
// fixed overlay header (top bar + nav, ~116px mobile / ~132px desktop) sits on top of the hero
// sizes = Hero工廠 device targets + the transparent header the hero runs under (114px phone / 130px md+)
const HERO_H = "h-[max(554px,min(674px,calc(100svh-120px)))] md:h-[min(calc(70svh+130px),770px)] lg:h-[max(590px,min(calc(80svh+130px),880px,calc(100svh-64px)))]";
const GREEN = "hsl(152,80%,48%)";
// "|" in a hero title marks a deliberate line break (used for Chinese phrase breaks)
const lines = (s: string) => s.split("|").map((part, i) => <span key={i}>{i > 0 && <br />}{part}</span>);

function Kinetic({ eyebrow, title, body, cta, main = false, phone = false }: {
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  cta: { label: string; to: string };
  main?: boolean;
  phone?: boolean;
}) {
  const t = useT();
  const H = main ? "h1" : "h2";
  return (
    <div className="section-padding flex h-full w-full flex-col justify-end pb-20 pt-32 md:pt-36 lg:justify-center lg:pb-12">
      <div className="max-w-6xl lg:mx-auto lg:w-full">
        <div className="lg:max-w-[58%]">
          <p data-hero-in className="mb-5 text-xs font-semibold uppercase tracking-[0.28em]" style={{ color: GREEN }}>{eyebrow}</p>
          <H
            data-hero-title
            className={`${main ? "text-[clamp(40px,5vw,76px)]" : "text-[clamp(50px,8.4vw,128px)]"} font-semibold leading-[0.95] tracking-[-0.035em] text-primary-foreground text-balance`}
          >
            {title}
          </H>
          <p data-hero-in className="mt-6 max-w-lg text-base md:text-lg leading-relaxed text-[hsl(var(--primary-foreground)/0.82)]">{body}</p>
          <div data-hero-in className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="h-auto px-6 py-3">
              <Link to={cta.to}>{cta.label} <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            {phone && (
              <a
                href="tel:+16046182449"
                className="inline-flex items-center gap-2 rounded border border-[hsl(var(--primary-foreground)/0.45)] px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:border-primary-foreground max-sm:hidden"
              >
                <Phone className="h-4 w-4" /> {t("home.heroCall")}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroSlider() {
  const t = useT();
  const lp = useLocalePath();
  const slides: HeroSlide[] = [
    {
      kind: "designed", canvas: "none", reveal: "fade", textFx: "chars",
      content: (
        <Kinetic
          main
          phone
          eyebrow={t("home.heroEyebrow")}
          title={<>{t("home.heroTitle1")}<br /><span style={{ color: GREEN }}>{t("home.heroTitle2")}</span></>}
          body={t("home.heroSub")}
          cta={{ label: t("home.heroCta"), to: lp("/projects") }}
        />
      ),
    },
    {
      kind: "photo", src: hero1, alt: "Tian Jin Temple at dusk — K. Chen Construction project", reveal: "slices", textFx: "words",
      content: <Kinetic eyebrow={t("home.s2Eyebrow")} title={lines(t("home.s2Title"))} body={t("home.s2Body")} cta={{ label: t("home.s2Cta"), to: lp("/projects") }} />,
    },
    {
      kind: "photo", src: hero3, alt: "Dunn's Famous restaurant interior — K. Chen Construction project", reveal: "zoom", textFx: "chars",
      content: <Kinetic eyebrow={t("home.s3Eyebrow")} title={lines(t("home.s3Title"))} body={t("home.s3Body")} cta={{ label: t("home.s3Cta"), to: lp("/services") }} />,
    },
    {
      kind: "photo", src: hero6, alt: "Custom residential kitchen — K. Chen Construction project", reveal: "circle", textFx: "lines",
      content: <Kinetic eyebrow={t("home.s4Eyebrow")} title={lines(t("home.s4Title"))} body={t("home.s4Body")} cta={{ label: t("home.s4Cta"), to: lp("/contact") }} phone />,
    },
  ];
  return (
    <>
      <HeroStage
        slides={slides}
        className={`bg-[hsl(150,12%,7%)] ${HERO_H}`}
        overlay="linear-gradient(180deg, rgba(0,0,0,.6) 0%, rgba(0,0,0,0) 32%), linear-gradient(90deg, rgba(8,12,10,.86) 0%, rgba(8,12,10,.6) 50%, rgba(8,12,10,.35) 100%)"
        designedBg="linear-gradient(180deg, rgba(0,0,0,.35) 0%, rgba(0,0,0,0) 30%), radial-gradient(90% 120% at 100% 100%, hsl(152,70%,16%) 0%, hsl(150,14%,9%) 55%, hsl(150,12%,6%) 100%)"
        accent={GREEN}
        intervalMs={HERO_STAGE_INTERVAL_MS}
        aside={
          <div className="section-padding flex h-full items-center pt-28">
            <div className="mx-auto flex w-full max-w-6xl justify-end">
              <div className="pointer-events-auto w-full max-w-sm"><HeroContactForm /></div>
            </div>
          </div>
        }
      />
      {/* the consultation form sits under the hero on phones and tablets */}
      <div className="section-padding flex justify-center bg-[hsl(150,12%,7%)] py-10 lg:hidden">
        <HeroContactForm />
      </div>
    </>
  );
}

const certs = [
  { src: cert2510, alt: "2-5-10 Year Warranty", className: "h-24 md:h-32" },
  { src: certNHW, alt: "National Home Warranty", className: "h-40 md:h-56" },
  { src: certGVHBA, alt: "Greater Vancouver Home Builders' Association Member", className: "h-24 md:h-32" },
  { src: certGeorgie, alt: "Georgie Awards", className: "h-28 md:h-36" },
];

export default function Index() {
  const t = useT();
  const lp = useLocalePath();
  usePageMeta({ title: t("home.metaTitle"), description: t("home.metaDesc") });

  const { projects, loading } = useProjects();

  const introRef = useScrollReveal<HTMLElement>();
  const certRef = useScrollReveal<HTMLElement>();
  const ctaRef = useScrollReveal<HTMLElement>();
  const testimonialRef = useScrollReveal<HTMLElement>();
  const featuredRef = useScrollReveal<HTMLElement>();

  const featuredProjects = useMemo(() => {
    if (projects.length === 0) return [];
    const shuffled = [...projects].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  }, [projects]);

  return (
    <>
      <HeroSlider />

      <section ref={introRef} className="section-padding section-major">
        <div className="max-w-3xl mx-auto text-center">
          <p className="section-heading reveal-up">{t("home.introKicker")}</p>
          <h2 className="section-title reveal-up mb-6">{t("home.introTitle")}</h2>
          <p className="text-muted-foreground leading-relaxed reveal-up">{t("home.introBody")}</p>
        </div>
      </section>

      <section
        ref={certRef}
        className="section-padding section-related border-y border-border bg-secondary"
      >
        <div className="max-w-5xl mx-auto text-center">
          <p className="section-heading reveal-up">{t("home.certsKicker")}</p>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-10 items-center reveal-up">
            {certs.map((c) => (
              <img key={c.alt} src={c.src} alt={c.alt} className={`cert-logo mx-auto w-auto object-contain ${c.className}`} />
            ))}
          </div>
        </div>
      </section>

      <HowWeWork />

      <section ref={featuredRef} className="section-padding section-major border-y border-border">
        <div className="max-w-6xl mx-auto">
          <p className="section-heading reveal-up text-center">{t("home.featuredKicker")}</p>
          <h2 className="section-title reveal-up text-center mb-10">{t("home.featuredTitle")}</h2>

          {loading ? (
            <p className="text-center text-muted-foreground py-12">{t("projects.loading")}</p>
          ) : featuredProjects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((p, i) => (
                <ProjectCard key={p.slug} project={p} index={i} />
              ))}
            </div>
          ) : null}

          <div className="mt-10 text-center reveal-up">
            <Button asChild variant="outline" className="h-auto border-primary px-6 py-3 text-primary hover:bg-primary hover:text-primary-foreground"><Link
              to={lp("/projects")}
            >
              {t("home.featuredBtn")} <ArrowRight className="h-4 w-4" />
            </Link></Button>
          </div>
        </div>
      </section>

      <section ref={testimonialRef} className="section-padding section-standard">
        <div className="max-w-3xl mx-auto text-center">
          <Quote className="mx-auto h-8 w-8 text-primary/30 mb-6 reveal-up" />
          <blockquote className="text-xl md:text-2xl font-light italic leading-relaxed text-foreground reveal-up">
            “{t("home.testimonial")}”
          </blockquote>
          <p className="mt-6 text-sm font-medium text-muted-foreground reveal-up">{t("home.testimonialBy")}</p>
        </div>
      </section>

      <section ref={ctaRef} className="section-padding section-standard bg-secondary">
        <div className="max-w-2xl mx-auto text-center reveal-up">
          <h2 className="section-title mb-4">{t("home.ctaTitle")}</h2>
          <p className="text-muted-foreground mb-8">{t("home.ctaBody")}</p>
          <Button asChild className="h-auto px-6 py-3"><Link
            to={lp("/contact")}
          >
            {t("home.ctaBtn")} <ArrowRight className="h-4 w-4" />
          </Link></Button>
        </div>
      </section>
    </>
  );
}
