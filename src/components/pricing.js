import React from "react";

export default function Pricing() {
  return (
    <section style={{ textAlign: "center", padding: "40px" }}>
      <h2>Choose Your Plan</h2>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h3>Free</h3>
          <p>Basic stress tools</p>
          <a href="https://buy.stripe.com/5kQaEXg9H7u2azweTPdAk04">Select</a>
        </div>
        <div>
          <h3>Pro - $19/mo</h3>
          <p>Full meditation library</p>
          <a href="https://buy.stripe.com/5kQdR96z78y6dLI3b7dAk05">Select</a>
        </div>
        <div>
          <h3>Premium - $49/mo</h3>
          <p>Coaching + analytics</p>
          <a href="https://buy.stripe.com/bJe3cv0aJ5lU9vs9zvdAk06">Select</a>
        </div>
      </div>
    </section>
  );
}