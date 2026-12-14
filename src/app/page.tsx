import { AwardsList } from "@/components/AwardsList";
import { InstitutionBadges } from "@/components/InstitutionBadges";
import { WorkYear } from "@/components/WorkYear";
import { Reveal } from "@/components/Reveal";
import { institutionsByPaper } from "@/content/institutions";
import { VisionStatement } from "@/components/VisionStatement";
import { ExperienceList } from "@/components/ExperienceList";
import { ProfileLinks } from "@/components/ProfileLinks";
import { ProjectList } from "@/components/ProjectList";
import { awards, directions, education, experience, news, profile, projects, publications, socialLinks } from "@/lib/content";
import Link from "next/link";

const directionMarks: Record<string, { after: string; mark: string }> = {
  "Multimodal Foundation Models.": { after: "large language models.", mark: "🧠" },
  "Agentic AI and Evaluation.": { after: "through experience.", mark: "🤖" },
  "Embodied Intelligence.": { after: "decision-making.", mark: "🚗" },
};

export default function HomePage() {
  return (
    <div className="shell home-grid">
      <aside className="profile">
        <img
          className="avatar"
          src={profile.avatar}
          alt="Illustrated portrait of Zihan You"
          width={1024}
          height={1164}
        />
        <h1>
          {profile.name}
          <span className="name-zh" lang="zh-Hans">
            {profile.nameZh}
          </span>
        </h1>
        <p className="profile-title">{profile.title}</p>
        <p className="profile-meta">{profile.affiliation}</p>
        <p className="profile-meta">
          {profile.degree}
          <br />
          {profile.graduation}
        </p>
        <p className="tagline">{profile.tagline}</p>
        <ProfileLinks links={socialLinks} email={profile.email} />
      </aside>
      <div className="home-main">
        <header className="hero">
          <VisionStatement text={profile.vision} />
          <p className="lede">{profile.hero}</p>
        </header>

        <Reveal>
        <section className="section" id="about">
          <h2>About Me</h2>
          {profile.aboutLead.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>My research spans three interconnected directions:</p>
          {profile.aboutDirections.map((direction) => {
            const spot = directionMarks[direction.title];
            const cut = spot ? direction.text.indexOf(spot.after) : -1;
            const shown =
              spot && cut >= 0 ? (
                <>
                  {direction.text.slice(0, cut + spot.after.length)}{" "}
                  <span className="research-mark" aria-hidden="true">
                    {spot.mark}
                  </span>{" "}
                  {direction.text.slice(cut + spot.after.length).replace(/^ /, "")}
                </>
              ) : (
                direction.text
              );
            return (
              <p key={direction.title}>
                <strong>{direction.title}</strong> {shown}
              </p>
            );
          })}
          {profile.aboutClose.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
        </Reveal>

        <Reveal variant="children">
        <section className="section" id="interests">
          <h2>Research Interests</h2>
          <div className="direction-grid">
            {directions.map((direction) => (
              <Link key={direction.id} href={`/research/#${direction.id}`} className="card direction-card">
                <h3>{direction.title}</h3>
                <p>{direction.card}</p>
              </Link>
            ))}
          </div>
        </section>
        </Reveal>

        <Reveal variant="children">
        <section className="section" id="selected">
          <h2>Selected Research</h2>
          <ProjectList projects={projects} publications={publications} variant="home" />
        </section>
        </Reveal>

        <Reveal variant="children">
        <section className="section" id="papers">
          <h2>Publications</h2>
          <p>
            Each paper is shown with its figure and a short account of the work.{" "}
            <Link href="/publications/">Open the searchable list</Link>
          </p>
          <div className="paper-grid">
            {publications.map((paper) => (
              <article key={paper.id} className="paper-tile">
                {paper.thumbnail ? (
                  <div className="paper-figure">
                    <img
                      className="figure"
                      src={paper.thumbnail.src}
                      alt={paper.thumbnail.alt}
                      width={paper.thumbnail.width}
                      height={paper.thumbnail.height}
                    />
                    <InstitutionBadges items={institutionsByPaper[paper.id]} />
                  </div>
                ) : null}
                <div>
                  <p className="meta">
                    <WorkYear year={paper.workedOn} />
                    {paper.venue} {paper.year}
                  </p>
                  <h3>
                    <Link href={`/publications/#${paper.id}`}>{paper.title}</Link>
                  </h3>
                  <p>{paper.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
        </Reveal>

        <Reveal variant="children">
        <section className="section" id="news">
          <h2>News</h2>
          <ul className="news-list">
            {news.map((item) => (
              <li key={item.id}>
                <p className="news-date">{item.date}</p>
                <p>
                  <span className="research-mark news-mark" aria-hidden="true">
                    {item.mark}
                  </span>
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </section>
        </Reveal>

        <Reveal>
        <section className="section" id="experience">
          <h2>Research and Industry Experience</h2>
          <ExperienceList items={experience} />
          <p className="section-more">
            <Link className="section-link" href="/experience/">
              Experience and skills
              <span aria-hidden="true">→</span>
            </Link>
          </p>
        </section>
        </Reveal>

        <Reveal>
        <section className="section" id="education">
          <h2>Education</h2>
          <article className="card">
            <h3>
              <a href={education.schoolUrl}>{education.school}</a>
            </h3>
            <p>{education.department}</p>
            <p>{education.degree}</p>
            <p className="meta">{education.graduation}</p>
          </article>
        </section>
        </Reveal>

        <Reveal>
        <section className="section" id="awards">
          <h2>Honors and Awards</h2>
          <AwardsList awards={awards} />
        </section>
        </Reveal>

        <Reveal>
        <section className="section" id="contact">
          <h2>Contact</h2>
          <p>
            Email is the best way to reach me: <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <ul className="social-list">
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
        </Reveal>
      </div>
    </div>
  );
}
