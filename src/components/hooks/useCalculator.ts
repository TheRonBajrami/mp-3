import { useMemo, useState } from "react";

type Op = "+" | "-" | "*" | "/" | "^"; 

export default function useCalculator() {
  const [one, setOne] = useState("");
  const [two, setTwo] = useState("");
  const [result, setResult] = useState("");


  const isNegative = useMemo(() => Number(result) < 0, [result]);

  function compute(op: Op) {
    const a = Number(one);
    const b = Number(two);

    let r: number | string = "";

    switch (op) {
      case "+": r = a + b; break;
      case "-": r = a - b; break;
      case "*": r = a * b; break;
      case "/": r = b === 0 ? "Error: Divide by 0" : a / b; break;
      case "^": r = Math.pow(a, b); break;
    }

    setResult(String(r));
  }

  function clearAll() {
    setOne(""); setTwo(""); setResult("");
  }

  return { one, setOne, two, setTwo, result, isNegative, compute, clearAll };
}
