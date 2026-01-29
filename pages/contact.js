import styles from "@/styles/Contact.module.css";

export default function Contact() {
  return (
    <div className={styles.contact}>
      <h1>Contact Me</h1>

      <p>
        Email: <strong>bouhahamedkarim17@gmail.com</strong>
      </p>
      <p>
        Phone: <strong>+216 26 825 451</strong>
      </p>
      <p>
        GitHub:{" "}
        <a href="https://github.com/bluemafia" target="_blank">
          github.com/bluemafia
        </a>
      </p>

      <form className={styles.form}>
        <input placeholder="Your Name" />
        <input placeholder="Your Email" />
        <textarea placeholder="Your Message"></textarea>
        <button>Send</button>
      </form>
    </div>
  );
}
