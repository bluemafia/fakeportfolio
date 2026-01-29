import ProjectCard from "@/components/ProjectCard";
import styles from "@/styles/Projects.module.css";

export default function Projects() {
  return (
    <div className={styles.projects}>
      <h1>My Projects</h1>

      <div className={styles.grid}>
        <ProjectCard
          title="MERN E-commerce Website"
          description="Full e-commerce system created during SDI internship."
          image="/project1.png"
          link="https://github.com/bluemafia"
        />

        <ProjectCard
          title="WebGIS Application"
          description="Built for Geomatics Engineering — mapping, layers, geolocation."
          image="/project2.png"
          link="https://github.com/bluemafia"
        />
      </div>
    </div>
  );
}
