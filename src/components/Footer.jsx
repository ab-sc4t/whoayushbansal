import { profile } from "../data/resume.js";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="mono">© {year} {profile.name}</p>
      </div>
    </footer>
  );
}
