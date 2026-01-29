import styles from "@/styles/About.module.css";

export default function About() {
  return (
    <div className={styles.about}>
      <h1>About Me</h1>

      <p>
        I am an Embedded Systems & Mobile Developer with experience in Arduino,
        IoT, MERN stack, WebGIS, and WordPress integration.
      </p>

      <h2>Education</h2>
      <ul>
        <li>License in Embedded Systems & Mobile – Compus Reggada (2023)</li>
        <li>Baccalaureate in Computer Science – Okba High School (2020)</li>
      </ul>

      <h2>Skills</h2>
      <div className={styles.skills}>
        <span>React</span>
        <span>Node</span>
        <span>MongoDB</span>
        <span>Arduino</span>
        <span>VHDL</span>
        <span>Python</span>
      </div>
    </div>
  );
}
