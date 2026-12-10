import { useState } from "react";
import "./App.css";

const API = "https://api.frankfurter.app/latest";
const CURRENCIES = ["USD", "INR", "EUR", "GBP", "JPY", "AUD"];

export default function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

async function convert() {
  if (from === to) {
    setResult(Number(amount));
    setError("");
    return;
  }
  setLoading(true);
  setError("");
  try {
    const res = await fetch(`https://open.er-api.com/v6/latest/${from}`);
    const data = await res.json();
    if (data.result !== "success") throw new Error("fail");
    setResult(data.rates[to] * Number(amount));
  } catch (e) {
    setError("Failed to fetch rates. Please check your internet and try again.");
    setResult(null);
  } finally {
    setLoading(false);
  }
}

  function swap() {
    setFrom(to);
    setTo(from);
    setResult(null);
  }

  return (
    <div className="app-container">
      <h1>Currency Converter</h1>
      
      <div className="field">
        <label>Amount</label>
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </div>

      <div className="row">
        <select value={from} onChange={(e) => setFrom(e.target.value)}>
          {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button className="swap-btn" onClick={swap}>⇄</button>
        <select value={to} onChange={(e) => setTo(e.target.value)}>
          {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <button className="convert-btn" onClick={convert} disabled={loading}>
        {loading ? "Converting..." : "Convert"}
      </button>

      {error && <p className="error">{error}</p>}
      {result && <h2 className="result">{amount} {from} = {result.toFixed(2)} {to}</h2>}
    </div>
  );
}
