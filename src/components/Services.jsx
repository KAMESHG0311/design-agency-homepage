const services = [
  {
    title: "Web Development",
    desc: "Responsive websites and applications.",
    icon: "💻",
  },
  {
    title: "UI/UX Design",
    desc: "Modern and attractive interfaces.",
    icon: "🎨",
  },
  {
    title: "Branding",
    desc: "Build memorable brand identity.",
    icon: "🚀",
  },
  {
    title: "Digital Marketing",
    desc: "Increase your online presence.",
    icon: "📈",
  },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <h2>Our Services</h2>

      <div className="card-container">
        {services.map((service, index) => (
          <div className="card" key={index}>
            <h1>{service.icon}</h1>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
