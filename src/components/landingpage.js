import React, { useState } from "react";
import Pricing from "./pricing";

export default function LandingPage() {
  const [form, setForm] = useState({ name: "", email: "", occupation: "", stress: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Redirect to Stripe checkout (replace with your paylink)
    window.location.href = "https://buy.stripe.com/test_paylink_placeholder";
  };

  return (
    <div>
      <section className="hero">
        <h1>Beat Burnout. Reclaim Your Calm.</h1>
        <p>Personalized stress management powered by AI.</p>
        <button onClick={() => document.getElementById("leadForm").scrollIntoView()}>
          Take the Stress Test
        </button>
      </section>

      <section id="leadForm" style={{ padding: "40px", textAlign: "center" }}>
        <h2>Start Your Free Plan</h2>
        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Name" onChange={handleChange} required />
          <input name="email" placeholder="Email" onChange={handleChange} required />
          <input name="occupation" placeholder="Occupation" onChange={handleChange} required />
          <input name="stress" placeholder="Stress level (1–10)" onChange={handleChange} required />
          <button type="submit">Continue to Checkout</button>
        </form>
      </section>

      <Pricing />
    </div>
  );
}