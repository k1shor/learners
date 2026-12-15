
import React from "react";

const Home = () => {
  const styles = {
    page: {
      fontFamily: "'Segoe UI', sans-serif",
      background: "#f8fafc",
      minHeight: "100vh",
      color: "#1e293b",
    },
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 8%",
      background: "#ffffff",
      flexWrap: "wrap",
      gap: "15px",
    },
    logo: {
      fontSize: "24px",
      fontWeight: "bold",
      color: "#2563eb",
    },
    links: {
      display: "flex",
      gap: "25px",
      alignItems: "center",
      flexWrap: "wrap",
    },
    link: {
      textDecoration: "none",
      color: "#475569",
      fontSize: "15px",
    },
    hero: {
      padding: "100px 8%",
      textAlign: "center",
      background: "linear-gradient(135deg, #eff6ff, #dbeafe)",
    },
    heading: {
      fontSize: "clamp(36px, 5vw, 58px)",
      fontWeight: "800",
      lineHeight: 1.2,
      maxWidth: "800px",
      margin: "0 auto 20px",
      color: "#0f172a",
    },
    description: {
      fontSize: "18px",
      lineHeight: 1.8,
      color: "#64748b",
      maxWidth: "650px",
      margin: "0 auto 30px",
    },
    button: {
      background: "#2563eb",
      color: "#ffffff",
      padding: "14px 28px",
      borderRadius: "8px",
      textDecoration: "none",
      display: "inline-block",
      fontWeight: "600",
      margin: "5px",
    },
    secondaryButton: {
      background: "#ffffff",
      color: "#2563eb",
      border: "1px solid #2563eb",
      padding: "13px 28px",
      borderRadius: "8px",
      textDecoration: "none",
      display: "inline-block",
      fontWeight: "600",
      margin: "5px",
    },
    section: {
      padding: "70px 8%",
      textAlign: "center",
    },
    sectionTitle: {
      fontSize: "32px",
      marginBottom: "12px",
      color: "#0f172a",
    },
    cards: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "25px",
      marginTop: "40px",
    },
    card: {
      background: "#ffffff",
      padding: "30px 25px",
      borderRadius: "14px",
      boxShadow: "0 5px 20px rgba(0,0,0,0.04)",
      textAlign: "left",
    },
    icon: {
      fontSize: "32px",
      marginBottom: "15px",
    },
    footer: {
      background: "#0f172a",
      color: "#cbd5e1",
      textAlign: "center",
      padding: "25px",
    },
  };

  const services = [
    {
      icon: "💻",
      title: "Web Development",
      description: "Modern, responsive and scalable websites for your business.",
    },
    {
      icon: "🚀",
      title: "Digital Solutions",
      description: "Smart digital solutions to improve your business productivity.",
    },
    {
      icon: "🎨",
      title: "Creative Design",
      description: "Beautiful and engaging designs that make your brand stand out.",
    },
  ];

  return (
    <div style={styles.page}>
      {/* Navbar */}
      <nav style={styles.navbar}>
        <div style={styles.logo}>YourBrand.</div>

        <div style={styles.links}>
          {["Home", "About", "Services", "Contact"].map((item) => (
            <a key={item} href="#" style={styles.link}>
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section style={styles.hero}>
        <h1 style={styles.heading}>
          Build Something Amazing With Us.
        </h1>

        <p style={styles.description}>
          We help businesses grow through innovative technology,
          creative ideas, and modern digital solutions.
        </p>

        <a href="#services" style={styles.button}>
          Explore Services
        </a>

        <a href="#contact" style={styles.secondaryButton}>
          Get in Touch
        </a>
      </section>

      {/* Services */}
      <section id="services" style={styles.section}>
        <h2 style={styles.sectionTitle}>What We Offer</h2>

        <p style={{ color: "#64748b" }}>
          Everything you need to take your business forward.
        </p>

        <div style={styles.cards}>
          {services.map((service, index) => (
            <div key={index} style={styles.card}>
              <div style={styles.icon}>{service.icon}</div>
              <h3>{service.title}</h3>
              <p style={{ color: "#64748b", lineHeight: 1.7 }}>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        style={{
          ...styles.section,
          background: "#eff6ff",
        }}
      >
        <h2 style={styles.sectionTitle}>
          Ready to Get Started?
        </h2>

        <p style={{ color: "#64748b", marginBottom: "25px" }}>
          Let's work together and bring your ideas to life.
        </p>

        <a href="mailto:hello@example.com" style={styles.button}>
          Contact Us
        </a>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        © {new Date().getFullYear()} YourBrand. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
