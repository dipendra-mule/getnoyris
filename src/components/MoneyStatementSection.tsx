import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function MoneyStatementSection() {
  const ref = useScrollAnimation()

  return (
    <section className="money-section fade-in" id="money-statement" ref={ref}>
      <div className="money-inner">
        <div className="section-label" style={{ color: '#b8d888' }}>What your data is telling you</div>
        <h2 className="money-h">
          Your trades are telling you exactly what to <em>stop</em> doing.
        </h2>
        <div className="money-body">
          <p>
            Your GBPJPY scalps during NY AM session have cost you <strong>$2,340</strong> over 23 trades.
            Your London Tuesday trend trades made you <strong>$4,890</strong> over 31 trades.
          </p>
          <p className="money-punch">
            If you cut the first and traded more of the second, you'd be sitting on{' '}
            <strong>$7,230</strong> more than you are today.
          </p>
        </div>
        <div className="money-kicker">
          <span className="money-kicker-text">
            NOYRIS finds these insights automatically. One payment of <strong>$249</strong> — less than one month of the money you're leaving on the table.
          </span>
        </div>
        <button
          className="cta-big solid"
          style={{ fontFamily: "'Inter',sans-serif", fontSize: '0.95rem' }}
          onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Find your edge →
        </button>
      </div>
    </section>
  )
}
