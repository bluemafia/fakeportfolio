import Image from "next/image";
import styles from "@/styles/Home.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <div className={styles.text}>
        <h1>
          Hello, I'm <span>Karim</span>
        </h1>
        <p>Embedded Systems & Mobile Developer</p>

        <a className={styles.btn} href="/projects">
          View My Projects
        </a>
      </div>

      <div className={styles.img}>
        <Image src="/karim.jpg" width={300} height={300} alt="Profile" />
      </div>
    </div>
  );
}
