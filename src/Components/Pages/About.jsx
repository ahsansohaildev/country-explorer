import styles from "./About.module.css";
import useDocumentMeta from "../../hooks/useDocumentMeta";

import {
  Globe,
  Code,
  Database,
  LayoutDashboard,
  Github,
  Linkedin,
  Lightbulb,
  Search,
  Filter,
  Map,
  MonitorSmartphone,
  Component
} from "lucide-react";

export default function About() {
  useDocumentMeta(
    "About | World Countries Explorer",
    "Learn about the World Countries Explorer project, its features, and the developer behind it."
  );
  return (
    <div className={styles.container}>

      {/* HERO */}
      <section className={styles.hero}>

        <div className={styles.imageBox}>
          <img loading="lazy"
            src="/bg.jpg"
            alt="Ahsan Sohail"
            className={styles.profileImage}
          />
        </div>

        <div className={styles.intro}>
          <h1>About the Developer</h1>

          <p>
            Hi, I'm <strong>Ahsan Sohail</strong>, a frontend developer focused on
            building modern and responsive web applications using React.
            I enjoy learning new technologies and creating projects that solve
            real-world problems.
          </p>

          <p>
            This project <strong>CountryExplorer</strong> was built as a learning
            project to practice API integration, React component architecture,
            responsive layouts, and modern UI design.
          </p>

        </div>

      </section>


      {/* CASE STUDY */}
      <section className={styles.caseStudy}>

        <h2>Project Case Study</h2>

        <div className={styles.cards}>

          <div className={styles.card}>
            <Globe size={30}/>
            <h3>Problem</h3>
            <p>
              Many websites present country information in complex interfaces.
              Users need a simple and fast way to explore country data.
            </p>
          </div>

          <div className={styles.card}>
            <LayoutDashboard size={30}/>
            <h3>Solution</h3>
            <p>
              CountryExplorer provides a clean interface where users can browse
              countries and quickly view their capital, region and currency.
            </p>
          </div>

          <div className={styles.card}>
            <Database size={30}/>
            <h3>Features</h3>
            <p>
              API data fetching, responsive grid layout, load more functionality,
              and modern UI components.
            </p>
          </div>

        </div>

      </section>


      {/* PROJECT CHALLENGES */}
      <section className={styles.extraSection}>

        <h2>Project Challenges</h2>

        <div className={styles.extraGrid}>

          <div className={styles.extraCard}>
            <Database size={28}/>
            <p>Handling large API data from REST Countries API.</p>
          </div>

          <div className={styles.extraCard}>
            <LayoutDashboard size={28}/>
            <p>Designing a responsive grid layout for multiple screen sizes.</p>
          </div>

          <div className={styles.extraCard}>
            <Component size={28}/>
            <p>Creating reusable and maintainable React components.</p>
          </div>

        </div>

      </section>


      {/* WHAT I LEARNED */}
      <section className={styles.extraSection}>

        <h2>What I Learned</h2>

        <div className={styles.extraGrid}>

          <div className={styles.extraCard}>
            <Lightbulb size={28}/>
            <p>Fetching and handling API data using fetch and useEffect.</p>
          </div>

          <div className={styles.extraCard}>
            <Code size={28}/>
            <p>Understanding component-based architecture in React.</p>
          </div>

          <div className={styles.extraCard}>
            <MonitorSmartphone size={28}/>
            <p>Building responsive layouts using Grid and Flexbox.</p>
          </div>

        </div>

      </section>


      {/* FUTURE IMPROVEMENTS */}
      <section className={styles.extraSection}>

        <h2>Future Improvements</h2>

        <div className={styles.extraGrid}>

          <div className={styles.extraCard}>
            <Search size={28}/>
            <p>Add search functionality for countries.</p>
          </div>

          <div className={styles.extraCard}>
            <Filter size={28}/>
            <p>Add region filtering for easier navigation.</p>
          </div>

          <div className={styles.extraCard}>
            <Map size={28}/>
            <p>Add detailed country information pages.</p>
          </div>

        </div>

      </section>


      {/* TECH STACK */}
      <section className={styles.tech}>

        <h2>Tech Stack</h2>

        <div className={styles.techGrid}>

          <div className={styles.techCard}>
            <Code size={28}/>
            <p>React.js</p>
          </div>

          <div className={styles.techCard}>
            <Globe size={28}/>
            <p>REST Countries API</p>
          </div>

          <div className={styles.techCard}>
            <LayoutDashboard size={28}/>
            <p>CSS Modules</p>
          </div>

          <div className={styles.techCard}>
            <Database size={28}/>
            <p>JavaScript</p>
          </div>

        </div>

      </section>


      {/* CONTACT */}
      <section className={styles.contact}>

        <h2>Connect With Me</h2>

        <div className={styles.links}>

          <a href="#" target="_blank">
            <Github size={20}/>
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/ahsansohaildev"
            target="_blank"
          >
            <Linkedin size={20}/>
            LinkedIn
          </a>

        </div>

      </section>

    </div>
  );
}