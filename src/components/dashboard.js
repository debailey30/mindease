import React from "react";

export default function Dashboard() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Welcome back, [User]</h1>
      <p>Your current stress score: 6/10</p>

      <div style={{ marginTop: "40px" }}>
        <h2>AI Chat Support</h2>
        <p>Chat interface placeholder</p>

        <h2>Meditation Library</h2>
        <p>Audio grid placeholder</p>

        <h2>Progress Analytics</h2>
        <p>Graph placeholder</p>
      </div>
    </div>
  );
}