import Link from 'next/link';
import { profile, leetcode, education, skills, certifications, achievements } from '@/data/profile';
import { projects } from '@/data/projects';

export default function Home() {
  const [featured, ...rest] = projects;

  return (
    <>
      <section className="wrap hero">
        <img className="avatar" src="/avatar.jpg" alt={`Illustrated portrait of ${profile.name}`} width={112} height={112} />
        <p className="eyebrow">{profile.status}</p>
        <h1>
          {profile.name}
          <span className="role">{profile.role}</span>
        </h1>
        <p className="lead">{profile.intro}</p>
        <div className="actions">
          <a className="btn" href={profile.resume} target="_blank" rel="noopener">Download resume</a>
          <a className="btn btn-ghost" href={`mailto:${profile.email}`}>Email me</a>
          <a className="btn btn-ghost" href={profile.links.github}>GitHub</a>
        </div>
        <ul className="proof" aria-label="Highlights">
          <li><strong>{leetcode.solved}</strong> LeetCode problems solved</li>
          <li><strong>{leetcode.contestRating}</strong> contest rating, top {leetcode.topPercent}%</li>
          <li><strong>777</strong> commits on CampusFleet</li>
        </ul>
      </section>

      <section id="work" className="wrap section">
        <h2>Work</h2>

        <article className="feature">
          <Link href={`/projects/${featured.slug}/`} className="feature-media" aria-label={`${featured.name} case study`}>
            {featured.cover && <img src={featured.cover.src} alt={featured.cover.alt} />}
          </Link>
          <div className="feature-body">
            <h3><Link href={`/projects/${featured.slug}/`}>{featured.name}</Link></h3>
            <p className="tagline">{featured.tagline}</p>
            <p>{featured.summary}</p>
            <dl className="facts">
              {featured.facts.map((f) => (
                <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
              ))}
            </dl>
            <ul className="tags">{featured.stack.map((s) => <li key={s}>{s}</li>)}</ul>
            <Link href={`/projects/${featured.slug}/`} className="more">Read the case study and watch the demo →</Link>
          </div>
        </article>

        <div className="grid">
          {rest.map((p) => (
            <article key={p.slug} className="card">
              {p.cover ? (
                <Link href={`/projects/${p.slug}/`} className="card-media" aria-label={`${p.name} case study`}>
                  <img src={p.cover.src} alt={p.cover.alt} />
                </Link>
              ) : (
                <Link href={`/projects/${p.slug}/`} className="card-media card-media-text" aria-label={`${p.name} case study`}>
                  {p.facts.map((f) => (
                    <span key={f.label}><strong>{f.value}</strong> {f.label.toLowerCase()}</span>
                  ))}
                </Link>
              )}
              <h3><Link href={`/projects/${p.slug}/`}>{p.name}</Link></h3>
              <p className="tagline">{p.tagline}</p>
              <p>{p.summary}</p>
              <ul className="tags">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              <Link href={`/projects/${p.slug}/`} className="more">Read the case study →</Link>
            </article>
          ))}
        </div>
      </section>

      <section id="dsa" className="wrap section">
        <h2>DSA and competitive programming</h2>
        <p className="muted">From my LeetCode profile, {leetcode.asOf}. I solve in C++.</p>
        <div className="stats">
          <div><strong>{leetcode.solved}</strong><span>problems solved</span></div>
          <div><strong>{leetcode.contestRating}</strong><span>contest rating</span></div>
          <div><strong>Top {leetcode.topPercent}%</strong><span>globally, {leetcode.contests} contests</span></div>
        </div>
        <div className="bar" role="img" aria-label={`${leetcode.easy} easy, ${leetcode.medium} medium, ${leetcode.hard} hard`}>
          <span className="easy" style={{ flex: leetcode.easy }} />
          <span className="medium" style={{ flex: leetcode.medium }} />
          <span className="hard" style={{ flex: leetcode.hard }} />
        </div>
        <ul className="legend">
          <li><i className="easy" /> Easy {leetcode.easy}</li>
          <li><i className="medium" /> Medium {leetcode.medium}</li>
          <li><i className="hard" /> Hard {leetcode.hard}</li>
        </ul>
        <p>
          <a href={profile.links.leetcode}>LeetCode profile</a> · All solutions are in{' '}
          <a href="https://github.com/AdityaPandey-DEV/CP-Progress-Sync">CP-Progress-Sync</a>
        </p>
      </section>

      <section id="about" className="wrap section about">
        <div>
          <h2>About</h2>
          <p>
            I like building products for problems I see around me. CampusFleet started because our college buses ran on
            paper lists, and FunPrinting because of the queues at print shops before exams.
          </p>
          <p>
            I work mostly in TypeScript with Next.js and Node.js, use PostgreSQL, MongoDB and Redis for data, and add AI
            features with the Gemini and Groq APIs. I practise DSA in C++ every week.
          </p>
          <h3>Education</h3>
          <ul className="plain">
            {education.map((e) => (
              <li key={e.school}><strong>{e.school}</strong><br />{e.degree} · {e.years}</li>
            ))}
          </ul>
          <h3>Achievements</h3>
          <ul className="plain">
            {achievements.map((a) => <li key={a}>{a}</li>)}
          </ul>
          <h3>Certifications</h3>
          <ul className="plain">
            {certifications.map((c) => <li key={c.name}>{c.name}, {c.issuer}</li>)}
          </ul>
        </div>
        <div>
          <h3>Skills</h3>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}><dt>{s.group}</dt><dd>{s.items.join(', ')}</dd></div>
            ))}
          </dl>
          <div className="contact-box">
            <h3>Contact</h3>
            <p>The fastest way to reach me is email. I reply within a day.</p>
            <p><a className="btn" href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <p className="muted">{profile.location}</p>
          </div>
        </div>
      </section>
    </>
  );
}
