import { useNavigate } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()
  const navigate = useNavigate()
  return (
    <footer role="contentinfo">
      <div className="footer">
      <div className="footer-links">
        <a href="https://github.com/dipendra-mule/NOYRIS" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://noyris.app/docs" target="_blank" rel="noopener noreferrer">Documentation</a>
        <a href="https://noyris.app/changelog" target="_blank" rel="noopener noreferrer">Changelog</a>
        <a href="https://noyris.app/privacy" target="_blank" rel="noopener noreferrer">Privacy</a>
        <span style={{ cursor: 'pointer' }} onClick={() => { navigate('/pricing'); window.scrollTo(0, 0) }}>Pricing</span>
        <span style={{ cursor: 'pointer' }} onClick={() => { navigate('/refund-policy'); window.scrollTo(0, 0) }}>Refund Policy</span>
      </div>
      <div>© {year} NOYRIS. v1.0.1</div>
      </div>
      <div className="footer2">
        <img src="/mainlogo.png" alt="NOYRIS logo" className="footer-logo-img" />
        <div className="footer-logo">
        <span>NOYRIS</span>
      </div>

      </div>

    </footer>

  )
}
