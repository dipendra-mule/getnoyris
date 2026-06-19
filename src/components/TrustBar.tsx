import { Star } from "lucide-react";

export default function TrustBar() {
  return (
    <div className="trust-bar">
      <span className="trust-stat">
        <strong>2,400+</strong> traders
      </span>
      <span className="trust-dot" />
      <span className="trust-stat">
        <strong>4.8<Star size={14} /></strong> rating
      </span>
      <span className="trust-dot" />
      <span className="trust-stat">
        <strong>100%</strong> offline
      </span>
      <span className="trust-dot" />
      <span className="trust-stat">
        <strong>Lifetime</strong> license
      </span>
    </div>
  )
}
