import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { NameTiles, useNameTiles } from '../components/NameTiles';
import { PaymentPanel } from '../components/PaymentPanel';
import { jobs, profile, skills } from '../data/profile';
import styles from './HomePage.module.css';

const navLinks = [
  { label: 'Project', href: '#project' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function HomePage() {
  const { looks, changeTile, shuffle } = useNameTiles();

  return (
    <>
      <div className={styles.top}>
        <Header links={navLinks} />
      </div>

      <main>
        <div className={styles.top}>
          <section className={`container ${styles.hero}`}>
            <NameTiles looks={looks} onTileClick={changeTile} />
            <div className={styles.intro}>
              <h1>I make React interfaces people enjoy using</h1>
              <p>
                Senior Front-End Developer in Toronto, with 10 years of experience across education,
                financial services and enterprise products.
              </p>
              <div className="button-row">
                <a className="button button-yellow" href="#project">
                  See the project
                </a>
                <button type="button" className="button button-outline" onClick={shuffle}>
                  Shuffle my name
                </button>
              </div>
            </div>
          </section>
        </div>

        <section id="project" className={styles.project}>
          <div className="container">
            <h2 className="display">Payments workspace</h2>
            <div className={`columns ${styles.projectDetails}`}>
              <div className={styles.projectIntro}>
                <p>
                  A place for a small finance team to manage recurring payments, and to fix the ones
                  that fail. I’m building it now in React, TypeScript and Redux Toolkit.
                </p>
                <div className="button-row">
                  <a className="button button-dark" href="/project/">
                    Read about the project
                  </a>
                  <a className="button button-outline" href={profile.projectRepo}>
                    View the code
                  </a>
                </div>
              </div>
              <PaymentPanel />
            </div>
          </div>
        </section>

        <section id="experience" className={`container ${styles.experience}`}>
          <h2 className="section-title">Where I’ve worked</h2>
          {jobs.map((job) => (
            <article key={job.company} className="columns">
              <div>
                <h3 className="item-title">{job.company}</h3>
                <p className={styles.period}>{job.period}</p>
              </div>
              <p>{job.summary}</p>
            </article>
          ))}
        </section>

        <section className={styles.ai}>
          <div className="container columns">
            <div>
              <h2 className="section-title">
                AI writes faster.
                <br />I decide what ships.
              </h2>
              <p className={styles.aiText}>
                I use Cursor, Claude Code and GitHub Copilot to write, refactor and test code. I
                give them clear context first, then review what comes back the way I’d review a
                teammate’s pull request.
              </p>
            </div>
            <dl className={styles.skills}>
              {skills.map((skill) => (
                <div key={skill.area}>
                  <dt>{skill.area}</dt>
                  <dd>{skill.tools}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
