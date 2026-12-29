import Link from 'next/link';
import { profile, leetcode, education, skills, certifications, achievements } from '@/data/profile';
import { projects } from '@/data/projects';
import { timeline, pillars } from '@/data/timeline';
import { Timeline } from '@/components/Timeline';
import { CountUp } from '@/components/CountUp';
import { RotatingWord } from '@/components/RotatingWord';

export default function Home() {
  const [featured, ...rest] = projects;

  return (
    <>
      <section className="wrap hero">
        <div className="hero-text">
          <p className="eyebrow">{profile.status}</p>
          <h1>
            {profile.name}
            <span className="role">I build <RotatingWord words={['web products', 'AI features', 'fast solutions in C++']} /></span>
          </h1>
          <p className="lead">{profile.intro}</p>
          <div className="actions">
            <a className="btn" href={profile.resume} target="_blank" rel="noopener">Download resume</a>
            <a className="btn btn-ghost" href={`mailto:${profile.email}`}>Email me</a>
            <a className="btn btn-ghost" href={profile.links.github}>GitHub</a>
          </div>
        </div>
        <div className="hero-art" aria-hidden>
          <div className="halo" />
          <img className="avatar" src="/avatar.jpg" alt="" width={300} height={300} />
          <span className="float f1">&lt;/&gt; Next.js</span>
          <span className="float f2">✦ Gemini</span>
          <span className="float f3">⚡ {leetcode.contestRating} rating</span>
        </div>
      </section>

      <section className="wrap pillars" aria-label="What I do">
        {pillars.map((p, i) => (
          <a key={p.kind} href={p.href} className={`pillar k-${p.kind}`} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
            <span className="pillar-kind">{p.kind.toUpperCase()}</span>
            <h2>{p.title}</h2>
            <p>{p.text}</p>
            <strong>{p.proof}</strong>
          </a>
        ))}
      </section>

      <section id="work" className="wrap section">
        <p className="section-kicker">01 · Work</p>
        <h2>Things I have built</h2>

        <article className="feature" data-reveal>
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
            <article key={p.slug} className="card" data-reveal>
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

      <section id="journey" className="wrap section">
        <p className="section-kicker">02 · Journey</p>
        <h2>From first commit to final year</h2>
        <p className="muted">Scroll down: the line fills as you go. Filter to see only web, AI or DSA.</p>
        <Timeline items={timeline} />
      </section>

      <section id="dsa" className="wrap section">
        <p className="section-kicker">03 · DSA</p>
        <h2>DSA and competitive programming</h2>
        <p className="muted">From my LeetCode profile, {leetcode.asOf}. I solve in C++.</p>
        <div className="stats">
          <div data-reveal><strong><CountUp to={leetcode.solved} /></strong><span>problems solved</span></div>
          <div data-reveal><strong><CountUp to={leetcode.contestRating} /></strong><span>contest rating</span></div>
          <div data-reveal><strong>Top <CountUp to={leetcode.topPercent} decimals={2} />%</strong><span>globally, {leetcode.contests} contests</span></div>
        </div>
        <div className="bar" data-reveal role="img" aria-label={`${leetcode.easy} easy, ${leetcode.medium} medium, ${leetcode.hard} hard`}>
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
          <p className="section-kicker">04 · About</p>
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
