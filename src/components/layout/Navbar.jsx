function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>Rijan</h2>

      <ul style={styles.menu}>
        <li>Home</li>
        <li>About</li>
        <li>Projects</li>
        <li>Contact</li>
      </ul>

      <button style={styles.button}>Hire Me</button>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#0f172a",
    borderBottom: "1px solid #1e293b",
    position: "sticky",
    top: 0,
  },
  logo: {
    color: "white",
  },
  menu: {
    display: "flex",
    gap: "20px",
    listStyle: "none",
    color: "#cbd5e1",
    cursor: "pointer",
  },
  button: {
    padding: "8px 16px",
    background: "#38bdf8",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Navbar;