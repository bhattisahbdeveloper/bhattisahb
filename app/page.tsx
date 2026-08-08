import Link from "next/link";
import { getSiteContent } from "@/lib/content-store";

export const dynamic = "force-dynamic";

export default async function Home() {
  const content = await getSiteContent();
  const { profile, skills, projects } = content;

  return (
    <main>
      <nav className="nav shell" aria-label="Main navigation">
        <Link href="#home" className="brand">HB<span>.</span></Link>
        <div className="navLinks">
          <Link href="#about">About</Link>
          <Link href="#skills">Skills</Link>
          <Link href="#projects">Projects</Link>
          <Link href="#contact">Contact</Link>
        </div>
        <Link href="/admin" className="navAdmin">Admin</Link>
      </nav>

      <section id="home" className="hero shell">
        <div className="heroCopy">
          <p className="eyebrow">{profile.availability}</p>
          <h1>{profile.displayName}<span>.</span></h1>
          <h2>{profile.headline}</h2>
          <p className="lead">{profile.bio}</p>
          <div className="heroActions">
            <Link href="#projects" className="button primary">View my work <span>↗</span></Link>
            <Link href="#contact" className="button secondary">Let&apos;s talk</Link>
          </div>
          <div className="socialRow">
            {profile.githubUrl && <a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub</a>}
            {profile.linkedinUrl && <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</a>}
            {profile.email && <a href={`mailto:${profile.email}`}>Email</a>}
            {profile.phone && <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>Call</a>}
            {profile.whatsapp && <a href={`https://wa.me/${profile.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">WhatsApp</a>}
          </div>
        </div>
        <div className="portraitWrap" aria-label="Profile photo">
          <div className="portraitFrame">
            {profile.photoUrl ? (
              <img src={profile.photoUrl} alt={`${profile.displayName} profile`} />
            ) : (
              <div className="portraitPlaceholder"><span>HB</span><small>Add your photo from Admin</small></div>
            )}
          </div>
          <div className="statusCard"><i /> Available for opportunities</div>
        </div>
      </section>

      <section id="about" className="section shell splitSection">
        <div>
          <p className="sectionNo">01 / ABOUT</p>
          <h2 className="sectionTitle">Building useful things<br />with care and clarity.</h2>
        </div>
        <div className="aboutText">
          <p>{profile.about}</p>
          <div className="facts">
            <div><span>Based in</span><strong>{profile.location || "Add location"}</strong></div>
            <div><span>Focus</span><strong>{profile.focus || "Web Development"}</strong></div>
          </div>
          {profile.cvUrl && <a className="textLink" href={profile.cvUrl} target="_blank" rel="noreferrer">Download CV ↓</a>}
        </div>
      </section>

      <section id="skills" className="section shell">
        <p className="sectionNo">02 / EXPERTISE</p>
        <div className="sectionHeadingRow">
          <h2 className="sectionTitle">Skills & tools</h2>
          <p>The technologies and capabilities I use to turn ideas into reliable digital experiences.</p>
        </div>
        <div className="skillGrid">
          {skills.map((skill, index) => (
            <article className="skillCard" key={`${skill.name}-${index}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{skill.name}</h3>
              <p>{skill.level}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="section projectsSection">
        <div className="shell">
          <p className="sectionNo">03 / SELECTED WORK</p>
          <div className="sectionHeadingRow">
            <h2 className="sectionTitle">Projects</h2>
            <p>A selection of work. Manage every project, link and image from your private dashboard.</p>
          </div>
          <div className="projectGrid">
            {projects.map((project, index) => (
              <article className="projectCard" key={project.id}>
                <div className="projectVisual">
                  {project.imageUrl ? <img src={project.imageUrl} alt="" /> : <span>{String(index + 1).padStart(2, "0")}</span>}
                </div>
                <div className="projectInfo">
                  <p>{project.technologies}</p>
                  <h3>{project.title}</h3>
                  <div className="projectBottom">
                    <span>{project.description}</span>
                    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>↗</a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section shell contactSection">
        <div>
          <p className="sectionNo">04 / CONTACT</p>
          <h2 className="sectionTitle">Have an idea?<br /><em>Let&apos;s build it.</em></h2>
          <p className="contactNote">Messages sent here appear directly in your private admin inbox.</p>
          {(profile.email || profile.phone || profile.whatsapp) && (
            <div className="contactDetails">
              {profile.email && <a href={`mailto:${profile.email}`}><span>Email</span><strong>{profile.email}</strong></a>}
              {profile.phone && <a href={`tel:${profile.phone.replace(/\s/g, "")}`}><span>Phone</span><strong>{profile.phone}</strong></a>}
              {profile.whatsapp && <a href={`https://wa.me/${profile.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer"><span>WhatsApp</span><strong>{profile.whatsapp}</strong></a>}
            </div>
          )}
        </div>
        <form className="contactForm" action="/api/contact" method="post">
          <label>Name<input required name="name" placeholder="Your name" /></label>
          <label>Email<input required type="email" name="email" placeholder="you@example.com" /></label>
          <label>Message<textarea required name="message" rows={5} placeholder="Tell me about your project..." /></label>
          <button className="button primary" type="submit">Send message <span>↗</span></button>
        </form>
      </section>

      <footer className="footer shell">
        <p>© {new Date().getFullYear()} {profile.displayName}</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}
