import "./Contact.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Mohd Azeem Khan. All rights reserved.
      </p>
    </footer>
  );
}