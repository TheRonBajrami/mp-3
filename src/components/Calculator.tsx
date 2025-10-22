import useCalculator from "./hooks/useCalculator";

const styles = {
  box: { padding: "15px", border: "1px solid #ccc", borderRadius: "6px" },
  input: { margin: "5px", padding: "5px" },
  button: { margin: "4px", padding: "6px" }
};

export default function Calculator() {
  const { one, setOne, two, setTwo, result, isNegative, compute, clearAll } =
    useCalculator();

  return (
  <section style={styles.box}>
    <label>First number</label>
    <input value={one} onChange={(e) => setOne(e.target.value)} style={styles.input} />

    <label>Second number</label>
    <input value={two} onChange={(e) => setTwo(e.target.value)} style={styles.input} />

    <div>
      <button onClick={() => compute("+")} style={styles.button}>Add</button>
      <button onClick={() => compute("-")} style={styles.button}>Subtract</button>
      <button onClick={() => compute("*")} style={styles.button}>Multiply</button>
      <button onClick={() => compute("/")} style={styles.button}>Divide</button>
      <button onClick={() => compute("^")} style={styles.button}>Power</button>
      <button onClick={clearAll} style={styles.button}>Clear</button>
    </div>

    <h3 style={{ color: isNegative ? "red" : "black" }}>
      Result: {result}
    </h3>
  </section>
);
}
