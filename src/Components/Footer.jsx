export default function Footer({ schoolName }) {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {schoolName}</p>
      <p>Academic dashboard</p>
    </footer>
  );
}