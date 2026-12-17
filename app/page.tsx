import {profile,skills,experience,education} from '@/lib/portfolio';
import {Icon} from '@/components/Artwork';
import ProjectGrid from '@/components/ProjectGrid';
import Image from 'next/image';
function SectionHeading({number,kicker,title,description}:{number:string;kicker:string;title:string;description?:string}){return <div className="section-heading"><div className="eyebrow"><span>{number} /</span> {kicker}</div><h2>{title}</h2>{description&&<p>{description}</p>}</div>}
export default function Home(){return <main id="main"><section id="top" className="hero wrap"><div className="hero-copy"><div className="eyebrow hero-kicker"><span className="status-dot"/> {profile.availability||'EMBEDDED SYSTEMS / ROBOTICS / AI'}</div><p className="hero-name">Hi, I’m {profile.name}.</p><h1>{profile.tagline}<span>{profile.taglineAccent}</span></h1><p className="hero-description">{profile.intro}</p><div className="actions"><a className="button primary" href="#projects">Explore my work <span aria-hidden="true">↘</span></a><a className="button secondary" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>{profile.resume&&<a className="text-link" href={profile.resume} download>Download CV ↓</a>}</div></div><div className="hero-visual">
  <div className="technical-panel">
    <div className="panel-head">
      <span><i/> ENGINEERING / SYSTEMS</span>
      <span>HK.01</span>
    </div>

    <div className="hero-art-wrap hero-art-wrap--image">
      <Image
        src="/images/hero-engineering.png"
        alt="Conceptual engineering illustration connecting embedded firmware, electronics, robotics, computer vision and intelligent systems"
        width={1408}
        height={1056}
        priority
        sizes="(max-width: 900px) 100vw, 50vw"
        className="hero-engineering-image"
      />
    </div>

    <div className="panel-foot">
      <span>CONCEPTUAL ENGINEERING ILLUSTRATION</span>
      <span>FIG. 01</span>
    </div>
  </div>

  <div className="stack-strip">
    <span>HARDWARE</span>
    <i/>
    <span>FIRMWARE</span>
    <i/>
    <span>INTELLIGENCE</span>
  </div>
</div></section><div className="stats-band"><div className="wrap stats"><div><strong>3<span> yrs</span></strong><p>Professional Engineering Experience</p></div><div><strong>2<span> degrees</span></strong><p>Robotics & artificial intelligence</p></div><div><strong>R&D<span> lead</span></strong><p>Hardware-led product development</p></div><div><strong>End-to-end</strong><p>From prototype to integration</p></div></div></div>
<section id="about" className="section wrap"><div className="about-grid"><div><SectionHeading number="01" kicker="ABOUT ME" title="An engineer who builds across disciplines."/><p className="body-copy">My background in robotics, intelligent systems and artificial intelligence complements practical industry experience developing embedded software for medical devices. I enjoy solving problems at the boundary of software and hardware — where code must work reliably in the physical world.</p><p className="body-copy">Today, I work on robotics R&D and environmental sampling systems at Entropy Systems. I bring a systems-oriented approach to product development, from low-level firmware and electronics to perception, autonomy and validation.</p><div className="about-values"><span>01 / Build</span><span>02 / Debug</span><span>03 / Validate</span><span>04 / Iterate</span></div></div><aside className="profile-panel">{profile.photo?<img className="portrait" src={profile.photo} alt={profile.name}/>:<div className="profile-monogram" aria-hidden="true"><span>HK<span>.</span></span><small>ENGINEERING / R&D</small></div>}<div className="profile-detail"><span className="eyebrow">ENGINEER PROFILE</span><h3>{profile.name}</h3><p>{profile.role}</p><div className="profile-rule"/><span>Master of Artificial Intelligence</span><strong>Monash University · Distinction</strong></div></aside></div></section>
<section id="expertise" className="section expertise-section"><div className="wrap"><SectionHeading number="02" kicker="TECHNICAL EXPERTISE" title="A multidisciplinary engineering toolkit." description="Capabilities spanning the entire device development lifecycle."/><div className="skills-grid">{skills.map((s,i)=><article className="skill-card" key={s.id}><div className="skill-top"><span className="skill-icon"><Icon name={s.id}/></span><span className="eyebrow muted">0{i+1}</span></div><h3>{s.title}</h3><p>{s.description}</p><div className="tags">{s.tags.map(t=><span key={t}>{t}</span>)}</div></article>)}</div></div></section>
<section id="projects" className="section wrap"><SectionHeading number="03" kicker="SELECTED WORK" title="Engineering in practice." description="Professional work, active R&D and technical projects across embedded systems, robotics and AI."/><ProjectGrid/></section>
<section id="experience" className="section experience-section"><div className="wrap"><SectionHeading number="04" kicker="CAREER & EDUCATION" title="Experience that connects theory with practice."/><div className="experience-grid"><div><h3 className="column-label">Professional experience</h3><div className="timeline">{experience.map(e=><article className="timeline-item" key={e.organisation}><span className="eyebrow">{e.period} / {e.type}</span><h3>{e.title}</h3><h4>{e.organisation}</h4>
<p>{e.description}</p>

{e.organisation === 'Entropy Systems' && profile.engineeringPhoto && (
  <figure className="experience-photo">
    <img
      src={profile.engineeringPhoto}
      alt="Harit Krishan preparing the environmental sampling drone"
      loading="lazy"
    />
    <figcaption>
      Preparing the prototype for demonstration 
      at the Monash Chancellery.
    </figcaption>
  </figure>
)}


{e.organisation === 'inne' && profile.inneTeamPhoto && (
  <figure className="inne-experience-photo">
    <Image
      src={profile.inneTeamPhoto}
      alt="The multidisciplinary team at inne"
      width={1024}
      height={695}
      sizes="(max-width: 600px) 100vw, 500px"
    />
    <figcaption>
      The team at inne — working across engineering,
      science, design and mobile development.
    </figcaption>
  </figure>
)}

</article>)}</div></div><div><h3 className="column-label">Academic background</h3>{education.map(e=><article className="education-card" key={e.degree}><span className="eyebrow">{e.detail}</span><h3>{e.degree}</h3><p>{e.school}</p>

{e.school === 'Monash University' && profile.graduationPhoto && (
  <figure className="education-photo">
    <img
      src={profile.graduationPhoto}
      alt="Harit Krishan at his Monash University graduation"
      loading="lazy"
    />
  </figure>
)}</article>)}</div></div></div></section>
<section id="contact" className="section wrap"><div className="contact-panel"><div><div className="eyebrow">05 / CONTACT</div><h2>Let’s build something<br/> that matters.</h2><p>Interested in embedded engineering, robotics, intelligent devices or technical collaboration? I’d like to hear from you.</p></div><div className="contact-actions">{profile.email&&<a className="button primary" href={`mailto:${profile.email}`}>Email me ↗</a>}{profile.linkedin&&<a className="button secondary" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}{profile.github&&<a className="button secondary" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>}{profile.resume&&<a className="button secondary" href={profile.resume} download>Download CV ↓</a>}{!profile.email&&!profile.linkedin&&!profile.github&&<p className="contact-note">Contact details coming soon.</p>}</div></div></section></main>}
