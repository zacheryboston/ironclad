import Image from "next/image";
import { Footer, Header } from "../components";

const team = [
  ["Ryan Clancy", "Owner & Director of Operations", "/team/ryan-clancy.png"],
  ["James Douglas", "Director of Security Operations", "/team/james-douglas.jpeg"],
  ["Luke Conrad", "Director of Medical Operations", "/team/luke-conrad.jpeg"],
];

export default function About() {
  return <main className="about-page"><section className="about-hero"><Header current="about" /><div className="about-title"><span className="eyebrow">The people behind the standard</span><h1>Built on service.<br /><span className="accent">Driven by purpose.</span></h1></div><div className="about-statement"><span>Who we are</span><p>Ironclad is a veteran-owned team of security and medical professionals united by a simple belief: exceptional protection begins with exceptional people.</p></div></section>
  <section className="about-intro section"><div><span className="eyebrow">Our mission</span><h2>To be the steady hand when it <span className="accent">matters most.</span></h2><p className="large-copy">From Nashville and wherever our clients need us, we provide proactive security solutions that prevent, protect, and assure the safety of the people in our care. Our team combines the discipline of service with the discretion high-stakes environments demand.</p></div></section>
  <section className="team-section"><div className="team-header"><span className="eyebrow">Leadership</span><h2>Meet your <span className="accent">Ironclad team.</span></h2></div><div className="team-grid">{team.map(([name, role, src]) => <article className="person" key={name}><div className="portrait"><Image src={src} alt={name} fill sizes="(max-width: 800px) 100vw, 33vw" /></div><h3>{name}</h3><p>{role}</p></article>)}</div></section>
  <section className="values"><div><span className="eyebrow">The way we work</span><h2>Professionalism, <span className="accent">without compromise.</span></h2></div><div className="values-list"><p><b>Disciplined</b> — We train for the moments that demand more.</p><p><b>Discreet</b> — We make protection feel natural, not intrusive.</p><p><b>Responsive</b> — We adapt quickly, communicate clearly, and stay ready.</p></div></section>
  <Footer /></main>;
}
