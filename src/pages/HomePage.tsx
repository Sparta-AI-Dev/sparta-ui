import { useEffect, useRef } from "react";
import Reveal from "../components/Reveal";
import Arrow from "../components/Arrow";
import ActionButton from "../components/ActionButton";
import InternalLink from "../components/InternalLink";
import { caseStudies, services, siteImages } from "../content/siteContent";

function CaseCard({ item }: { item: (typeof caseStudies)[number] }) {
  return (
    <InternalLink
      href={`/case-studies/${item.slug}`}
      className={`case-card accent-${item.accent}`}
    >
      <div className="case-visual">
        <img className="case-image" src={item.image} alt="" loading="lazy" />
        <span className="case-index">/ {item.label}</span>
        <span className="case-metric">{item.metric}</span>
      </div>
      <div className="case-info">
        <h3>{item.title}</h3>
        <p>{item.result}</p>
        <span className="text-link">
          Read the example <Arrow />
        </span>
      </div>
    </InternalLink>
  );
}

function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const offset = Math.min(window.scrollY, 700);
        heroRef.current?.style.setProperty(
          "--parallax-grid",
          `${offset * 0.16}px`,
        );
        heroRef.current?.style.setProperty(
          "--parallax-orbit",
          `${offset * -0.2}px`,
        );
      });
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <section ref={heroRef} className="hero section-dark">
      <img className="hero-image" src={siteImages.operationsRoom} alt="" />
      <div className="hero-orbit orbit-one" />
      <div className="hero-orbit orbit-two" />
      <div className="hero-orbit orbit-three" />
      <div className="hero-grid" />
      <div className="hero-signal signal-one">
        <span>SOURCE SIGNAL / LIVE</span>
      </div>
      <div className="hero-signal signal-two">
        <span>DECISION LOGIC / ACTIVE</span>
      </div>
      <div className="hero-node node-one" />
      <div className="hero-node node-two" />
      <div className="hero-node node-three" />
      <div className="hero-content wrap">
        <p className="eyebrow">
          <span className="pulse-dot" />
          Strategic Process Automation & Real Time Analytics
        </p>
        <h1>
          Fortify your
          <br />
          <em>next move.</em>
        </h1>
        <div className="hero-bottom">
          <p className="hero-copy">
            Sparta helps teams modernize the data they rely on, automate
            critical workflows, and make better decisions.
          </p>
          <span className="hero-cta">
            <ActionButton href="/contact" light>
              Get Started
            </ActionButton>
          </span>
        </div>
      </div>
      <div className="scroll-cue">
        <span>↓</span> Scroll to explore
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="manifesto wrap section-light">
        <Reveal>
          <p className="section-kicker">The Sparta approach</p>
          <h2>
            Start where the
            <br />
            <span>work matters most.</span>
          </h2>
        </Reveal>
        <Reveal className="manifesto-copy">
          <p>
            We start with one decision your team needs to make sooner or one
            workflow it needs to run better. We agree on what improvement looks
            like, build around that outcome, and use what we learn to guide the
            next investment.
          </p>
          <ActionButton href="/about">Meet Sparta</ActionButton>
        </Reveal>
        <Reveal className="manifesto-image-wrap">
          <img
            className="manifesto-image"
            src={siteImages.decisionPath}
            alt=""
            loading="lazy"
          />
        </Reveal>
      </section>
      <section className="services section-light wrap">
        <Reveal>
          <div className="section-heading">
            <p className="section-kicker">What we do</p>
            <h2>
              Stronger systems
              <br />
              <span>for critical work.</span>
            </h2>
            <p className="section-note">
              Know which steps to automate, which signals need a fast response,
              and which parts of your data stack need to be stronger.
            </p>
          </div>
        </Reveal>
        <div className="service-list">
          {services.map(([number, title, copy, tag], index) => (
            <Reveal className="service-row" key={number}>
              <span className="service-number">{number}</span>
              <div>
                <p className="service-tag">{tag}</p>
                <h3>{title}</h3>
              </div>
              <p className="service-copy">{copy}</p>
              <span className="service-mark">0{index + 1}</span>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="assessment-band section-yellow">
        <div className="wrap assessment-layout">
          <div>
            <p className="section-kicker">Data and AI assessments</p>
            <h2>
              Know what’s ready.
              <br />
              <em>Know what’s next.</em>
            </h2>
            <p className="assessment-intro">
              Find the gaps in your data foundation or identify what an AI pilot
              would need to prove. Choose the assessment that fits the decision
              in front of you.
            </p>
          </div>
          <div className="assessment-links">
            <InternalLink
              href="/assessments/data-maturity"
              className="assessment-link"
            >
              <span>
                <small>01</small> Data Maturity Assessment
              </span>
              <Arrow />
            </InternalLink>
            <InternalLink
              href="/assessments/ai-readiness"
              className="assessment-link"
            >
              <span>
                <small>02</small> AI Readiness Assessment
              </span>
              <Arrow />
            </InternalLink>
          </div>
        </div>
      </section>
      <section className="work-section section-dark">
        <div className="wrap">
          <Reveal>
            <p className="section-kicker">Solution examples</p>
            <div className="work-heading">
              <h2>
                Discipline
                <br />
                <span>in practice.</span>
              </h2>
              <p>
                See how we’d approach moving a legacy data stack, tracing
                campaign spend to revenue, and resolving trade breaks.
              </p>
            </div>
          </Reveal>
          <div className="case-grid">
            {caseStudies.map((item) => (
              <CaseCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>
      <section className="trust-section wrap section-light">
        <Reveal>
          <p className="section-kicker">Delivery principles</p>
          <h2>
            Accountability is
            <br />
            <span>part of the build.</span>
          </h2>
          <div className="trust-grid">
            <div>
              <strong>01</strong>
              <span>Define the outcome</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Verify the signal</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Hand over strength</span>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
