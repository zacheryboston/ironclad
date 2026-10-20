import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header } from "../../components";

const services = {
  security: {
    eyebrow: "Physical protection & consultation",
    title: <>Security built around <span className="accent">your environment.</span></>,
    intro: "Ironclad provides a broad range of physical security and consultation services. Our teams help clients prepare for current and emerging risks with practical, professional coverage.",
    groups: [
      { title: "Protective coverage", items: ["Canine handlers for events", "24/7 onsite security guard coverage", "Special event security", "Residential protection", "Personal security detail", "Executive protection officers", "School security", "Site security for warehouses, hospitals, hotels, and more", "Armed and unarmed security guard service"] },
      { title: "Security consultation", items: ["In-depth threat assessment", "Recommendations for individual or corporate locations", "Integrated physical, medical, and cyber readiness planning"] },
    ],
  },
  "medical-training": {
    eyebrow: "Medical training & services",
    title: <>Medical readiness for the moments that <span className="accent">matter most.</span></>,
    intro: "Our medical personnel bring the experience and knowledge to train and advise clients for future medical emergencies, and to serve as on-site medical professionals when the occasion requires it.",
    groups: [
      { title: "Event medical support", items: ["On-site paramedic and EMT services", "Support for concerts, sporting events, and other gatherings", "Prepared, professional medical presence for your venue"] },
      { title: "Training for your people", items: ["Classes for personal and professional settings", "Training for schools, offices, and teams", "Practical preparation for medical emergencies"] },
    ],
  },
  "tactical-training": {
    eyebrow: "Tactical training & services",
    title: <>Prepare people to respond with <span className="accent">clarity.</span></>,
    intro: "High-stress situations demand more than a plan on paper. Ironclad provides tactical training to help people anticipate, prevent, and react to active-threat situations.",
    groups: [
      { title: "Training environments", items: ["Workplaces and offices", "Schools and educational settings", "Hospitals and care environments", "Other locations where preparedness matters"] },
      { title: "Preparedness focus", items: ["Active-threat prevention and anticipation", "Practical response skills for high-stress situations", "Tactical and medical training tailored to your environment"] },
    ],
  },
  cybersecurity: {
    eyebrow: "Cybersecurity services",
    title: <>Protection beyond the <span className="accent">physical perimeter.</span></>,
    intro: "Ironclad partners with an experienced woman-owned cybersecurity business to provide the expertise and support organizations need to understand, reduce, and respond to digital risk.",
    groups: [
      { title: "Security foundation", items: ["Security audits", "Network security", "Dark web scanning", "Intrusion detection", "Security monitoring", "Security reporting"] },
      { title: "Response & resilience", items: ["Disaster recovery protocols", "Remote and onsite support", "24/7 on-call support", "Blue-team and red-team services", "Cyber insurance and protection against phishing, malware, ransomware, DDoS attacks, and more"] },
    ],
  },
};

type ServiceSlug = keyof typeof services;

export function generateStaticParams() { return Object.keys(services).map((slug) => ({ slug })); }

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services[slug as ServiceSlug];
  if (!service) notFound();

  return <main className="service-page">
    <section className="service-hero"><Header current="services" /><div className="service-hero-inner"><span className="eyebrow">{service.eyebrow}</span><h1>{service.title}</h1><p>{service.intro}</p><a className="button" href="tel:8473374902">Discuss your needs</a></div></section>
    <section className="service-detail"><div className="detail-intro"><span className="eyebrow">How we can help</span><h2>Practical support, <span className="accent">thoughtfully delivered.</span></h2><p>Every engagement begins with a conversation about your setting, your people, and the level of support that makes sense for you.</p></div><div className="service-groups">{service.groups.map((group) => <article className="service-group" key={group.title}><h3>{group.title}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div></section>
    <section className="service-contact"><div><span className="eyebrow">Start a conversation</span><h2>Bring clarity to your <span className="accent">next step.</span></h2></div><div><p>Tell us about the people, property, or event you need to protect. We’ll help you determine the right path forward.</p><a className="button light" href="mailto:ryan.clancy@ironclad-services.com">Request a consultation</a></div></section>
    <section className="service-back"><Link className="text-link dark" href="/#services">Back to all services</Link></section>
    <Footer />
  </main>;
}
