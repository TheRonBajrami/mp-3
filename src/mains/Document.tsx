import Calculator from "../components/Calculator";

export default function Document() {
  return (
    <main id="main-content" style={{height:'100vh'}}>
      <title>Resume | Projects</title>
      <h3 id="main-title">Projects</h3>

      <section>
        <h4>Dua Gelato Website</h4>
        <p>Full-stack e-commerce with React, Node.js, MongoDB. Faster page loads and streamlined ordering.</p>
      </section>

      <section>
        <h4>Fidelity Certificate Info Card</h4>
        <p>React + TypeScript with Python + GraphQL backend; improved data visibility and fetch speed.</p>
      </section>

      <hr />

      <Calculator />
    </main>
  );
}
