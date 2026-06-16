export default function ErrorPhase({ error, onRetry }: { error: string; onRetry: () => void }) {
  return (
    <div style={{ textAlign: 'center', padding: '3rem 0' }}>
      <div style={{ fontSize: 14, color: '#e05a5a', marginBottom: 12 }}>{error}</div>
      <button className="btn-ghost" onClick={onRetry}>Try again</button>
    </div>
  )
}
