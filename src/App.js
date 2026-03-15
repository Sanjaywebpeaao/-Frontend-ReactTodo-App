import React from "react";
import Logo from "./assets/logo.svg";

function App() {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <img src={Logo} alt="WebPeAao Logo" style={styles.logo} />
        <h1 style={styles.title}>WebPeAao</h1>
      </header>
      <main style={styles.main}>
        <p style={styles.text}>
          Welcome to <span style={{ color: "#ff4500" }}>WebPeAao</span>, your go-to platform for web solutions.
        </p>
      </main>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: "#6a0dad", // baingani purple
    color: "#e0e0ff", // light blue-ish text
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "2rem",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    marginBottom: "2rem",
  },
  logo: {
    width: "80px",
    height: "80px",
  },
  title: {
    fontSize: "3rem",
    color: "#1e90ff", // blue
    margin: 0,
  },
  main: {
    fontSize: "1.25rem",
    maxWidth: "600px",
    textAlign: "center",
  },
  text: {
    fontWeight: "600",
  },
};

export default App;