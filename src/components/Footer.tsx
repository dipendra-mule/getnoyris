export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer role="contentinfo">
      <div className="footer-logo">NOYRIS</div>
      <div className="footer-links">
        <a href="https://github.com/dipendra-mule/NOYRIS" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://noyris.app/docs" target="_blank" rel="noopener noreferrer">Documentation</a>
        <a href="https://noyris.app/changelog" target="_blank" rel="noopener noreferrer">Changelog</a>
        <a href="https://noyris.app/privacy" target="_blank" rel="noopener noreferrer">Privacy</a>
      </div>
      <div>© {year} NOYRIS. v1.0.1</div>
    </footer>
  )
}
