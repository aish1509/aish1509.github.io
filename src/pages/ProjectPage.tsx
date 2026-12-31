import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { PaymentsTable } from '../components/PaymentsTable';
import { profile } from '../data/profile';
import styles from './ProjectPage.module.css';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Contact', href: '#contact' },
];

const priorities = [
  {
    title: 'Failure comes first',
    text: 'Every request can be slow, empty or broken, so each screen is designed for all three. An error should always say what happened and what to do next.',
  },
  {
    title: 'It works without a mouse',
    text: 'Finance teams spend all day in lists. Filtering, selecting and fixing payments should be quick from the keyboard, and clear in a screen reader.',
  },
  {
    title: 'Small parts, tested well',
    text: 'Buttons, fields and tables will live in Storybook. Tests with Jest and React Testing Library will check what people do, not how the code is written.',
  },
];

export function ProjectPage() {
  return (
    <>
      <div className={styles.top}>
        <Header links={navLinks} />
      </div>

      <main>
        <div className={styles.top}>
          <section className={`container ${styles.hero}`}>
            <h1 className="display">Payments workspace</h1>
            <div className={styles.summary}>
              <p>
                When a recurring payment fails, someone has to find it, work out why and fix it.
                This app helps a small finance team do that in one place. I’m building it now.
              </p>
              <div className="button-row">
                <a className="button button-dark" href={profile.projectRepo}>
                  View the code
                </a>
                {profile.liveApp && (
                  <a className="button button-outline" href={profile.liveApp}>
                    Open the app
                  </a>
                )}
              </div>
            </div>
          </section>
        </div>

        <section className={styles.demo}>
          <div className="container">
            <div className={styles.overlap}>
              <PaymentsTable />
            </div>
            <p>
              This is a working sketch of the main screen, with made-up data. Filter the list, or
              retry the payments that failed.
            </p>
          </div>
        </section>

        <section className={`container ${styles.priorities}`}>
          <h2 className="section-title">What I’m focusing on</h2>
          {priorities.map((priority) => (
            <article key={priority.title} className="columns">
              <h3 className="item-title">{priority.title}</h3>
              <p>{priority.text}</p>
            </article>
          ))}
        </section>

        <section className={styles.ai}>
          <div className="container columns">
            <h2 className="section-title">How I’m using AI on this project</h2>
            <p>
              I’m building this with Cursor and Claude Code. As it grows, the repo will hold the
              coding, testing and accessibility rules they follow, along with notes on what I
              changed and why.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
