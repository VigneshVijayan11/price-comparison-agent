import React from 'react';
import { ShoppingBag } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <ShoppingBag className="footer-logo-icon" />
          <span className="footer-logo-text">SmartPriceAI</span>
        </div>
        <div className="footer-copyright">
          © 2026 SmartPriceAI. Built with Gemini & Spring Boot.
        </div>
        <div className="footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
}
