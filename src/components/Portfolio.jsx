import Image from "next/image";

const projects = [
  {
    title: "E-Commerce Website",
    image: "/p1.png",
  },
  {
    title: "Travel Website",
    image: "/p2.png",
  },
  {
    title: "Restaurant Landing Page",
    image: "/p3.png",
  },
  {
    title: "Portfolio Website",
    image: "/p4.png",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="section">
      <h2>Our Work</h2>

      <div className="portfolio-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <Image
              src={project.image}
              width={250}
              height={200}
              alt={project.title}
            />

            <h3>{project.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}