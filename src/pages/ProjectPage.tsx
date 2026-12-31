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
    text: 'Buttons, fields and messages live in Storybook. Tests with Jest and React Testing Library check what people do, not how the code is written.',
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
                This app helps a small finance team do that in one place.
              </p>
              <div className="button-row">
                <a className="button button-dark" href={profile.liveApp}>
                  Open the app
                </a>
                <a className="button button-outline" href={profile.projectRepo}>
                  View the code
                </a>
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
              This is a small preview with made-up data. Filter the list, or retry the payments that
              failed. The full app does much more.
            </p>
          </div>
        </section>

        <section className={`container ${styles.priorities}`}>
          <h2 className="section-title">What it focuses on</h2>
          {priorities.map((priority) => (
            <article key={priority.title} className="columns">
              <h3 className="item-title">{priority.title}</h3>
              <p>{priority.text}</p>
            </article>
          ))}
        </section>

        <section className={styles.ai}>
          <div className="container columns">
            <h2 className="section-title">How AI was used on this project</h2>
            <p>
              Claude wrote the first version from an agreed brief and a set of written rules. The
              rules, the decisions and the mistakes caught along the way are all{' '}
              <a href={`${profile.projectRepo}/blob/main/docs/ai-notes.md`}>in the repo</a>,
              including a bug that every check had missed.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
