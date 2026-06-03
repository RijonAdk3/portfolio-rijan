function Home() {
  return (
    <section style={styles.hero}>
      <h1>Hi, I'm Rijan 👋</h1>
      <p>Front-End / MERN Developer</p>

      <button>View Projects</button>
    </section>
  );
}

const styles = {
  hero: {
    height: "90vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    background: "#0f172a",
    color: "white",
  },
};

export default Home;