export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="doc">
      <div className="footer">
        <p>© {year} rivario.com</p>
      </div>
    </footer>
  );
}
