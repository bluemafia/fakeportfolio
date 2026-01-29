import Image from "next/image";
import styles from "@/styles/ProjectCard.module.css";

export default function ProjectCard({ title, description, image, link }) {
  return (
    <div className={styles.card}>
      <Image src={image} width={350} height={200} alt={title} />

      <h3>{title}</h3>
      <p>{description}</p>

      <a href={link} target="_blank">
        View Project
      </a>
    </div>
  );
}
