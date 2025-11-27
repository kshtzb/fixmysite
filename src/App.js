import React from "react";
import "./App.css";

export default function App() {
  return (
    <div className="container">
      <header>
        <h1>FixMySite Pro</h1>
        <p>Fast, Affordable Website Repairs</p>
      </header>

      <section className="services">
        <h2>What I Fix</h2>
        <ul>
          <li>• Mobile issues</li>
          <li>• Layout / design problems</li>
          <li>• Broken links or buttons</li>
          <li>• WordPress errors</li>
          <li>• Slow loading</li>
          <li>• Content / menu updates</li>
          <li>• Hosting migration</li>
        </ul>
      </section>

      <section className="pricing">
        <h2>Pricing</h2>
        <ul>
          <li>Small Fix — $50</li>
          <li>Medium Fix — $100</li>
          <li>Full Cleanup — $150</li>
          <li>Speed Optimization — $80</li>
          <li>WordPress Fix — $50–$120</li>
          <li>Maintenance — $40/mo</li>
        </ul>
      </section>

      <section className="contact">
        <h2>Free Website Check</h2>
        <p>Send your website link and I’ll analyze it for free.</p>
        <p>Email: linuxlover@gmail.com</p>
      </section>

      <footer>
        <p>© 2025 FixMySite Pro</p>
      </footer>
    </div>
  );
}
