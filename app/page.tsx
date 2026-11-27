import Image from "next/image";
import Link from "next/link";
import { Footer, Header } from "./components";
import styles from "./home.module.css";

const services = [
  ["security", "Protective Services", "A considered, visible security presence for homes, teams, events, and critical sites."],
  ["tactical-training", "Tactical Training", "Practical preparation that helps people respond decisively in high-stress situations."],
  ["medical-training", "Medical Readiness", "Medical professionals who can support your event and prepare your people for emergencies."],
  ["cybersecurity", "Cybersecurity", "A trusted technology partner helping protect your organization beyond the physical perimeter."],
];

export default function Home() {
  return <main>
    <section className="hero">
      <Header />
      <div className="hero-grid"><div className="hero-copy reveal"><span className="eyebrow">Nashville, Tennessee · Veteran-Owned</span><h1>Security,<br /><span className="accent">strengthened.</span></h1><p>Protection is more than presence. It’s the confidence to move forward—built through thoughtful planning, trusted professionals, and decisive action.</p><div className="hero-actions"><Link className="button" href="/contact">Speak with our team</Link><a className="text-link" href="#services">Explore capabilities</a></div></div><div className="hero-visual" aria-hidden="true"><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-core" /><div className={`${styles.noteTrack} ${styles.noteOneTrack}`}><div className="hero-note">Risk aware</div></div><div className={`${styles.noteTrack} ${styles.noteTwoTrack}`}><div className="hero-note">Ready when needed</div></div></div></div>
      <div className="hero-line" />
      <div className="hero-caption"><span>Proactive protection</span><span>For people · property · peace of mind</span></div>
    </section>

    <section className="intro section"><div><span className="eyebrow">The Ironclad standard</span><h2>When the stakes are high, <span className="accent">certainty matters.</span></h2><p className="large-copy">Ironclad Protective Services brings a calm, disciplined approach to safeguarding what matters. From high-touch personal protection to site-wide security strategy, we build solutions around the realities you face—not a one-size-fits-all playbook.</p><Link className="text-link dark" href="/about">Meet the team</Link></div></section>

    <section className="image-band"><Image src="/images/security-team.jpg" alt="Ironclad security professionals" fill sizes="100vw" /><div className="image-overlay"><span>Prepared. Professional. Present.</span></div></section>

    <section id="services" className="services section"><div className="services-heading"><div><span className="eyebrow">Our capabilities</span><h2>A full spectrum of <span className="accent">protection.</span></h2></div></div><div className="service-list">{services.map(([slug, title, copy]) => <Link className="service" href={`/services/${slug}`} key={slug}><div><h3>{title}</h3><p>{copy}</p></div><span className="service-link">View service</span></Link>)}</div></section>

    <section className="approach section"><div className="approach-copy"><span className="eyebrow">The approach</span><h2>Protect with purpose. <span className="accent">Plan with precision.</span></h2></div><div className="steps"><div><h3>Assess</h3><p>We listen first, examining your environment, objectives, and risk profile.</p></div><div><h3>Design</h3><p>We shape a practical security plan tailored to your world.</p></div><div><h3>Deliver</h3><p>Our people bring professionalism, preparedness, and accountability to every assignment.</p></div></div></section>

    <section className="contact-panel"><div><span className="eyebrow">Start a conversation</span><h2>Security should feel<br /><span className="accent">seamless.</span></h2></div><div><p>Tell us what you need protected. We’ll bring the perspective and people to help you move forward with confidence.</p><Link className="button light" href="/contact">Contact us</Link></div></section>
    <Footer />
  </main>;
}

