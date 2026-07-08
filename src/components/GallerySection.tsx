import { useScrollAnimation } from '../hooks/useScrollAnimation'

const images = [
  'Screenshot 2026-07-07 at 21.33.36.png',
  'Screenshot 2026-07-07 at 21.34.45.png',
  'Screenshot 2026-07-07 at 21.35.22.png',
  'Screenshot 2026-07-07 at 21.35.34.png',
  'Screenshot 2026-07-07 at 21.36.52.png',
  'Screenshot 2026-07-07 at 21.36.59.png',
  'Screenshot 2026-07-07 at 21.37.03.png',
  'Screenshot 2026-07-07 at 21.37.07.png',
  'Screenshot 2026-07-07 at 21.37.28.png',
  'Screenshot 2026-07-07 at 21.40.54.png',
  'Screenshot 2026-07-07 at 21.41.23.png',
  'Screenshot 2026-07-07 at 21.42.11.png',
].sort(() => Math.random() - 0.5)

export default function GallerySection() {
  const ref = useScrollAnimation()

  return (
    <section className="gallery-section fade-in" ref={ref} aria-label="App Screenshots">
      <div className="section-label" style={{marginBottom:'1.5rem'}}>See NOYRIS in action</div>
      <div className="gallery-grid">
        {images.map((src, i) => (
          <div key={src} className="gallery-item">
            <img
              src={`/gallery/${encodeURIComponent(src)}`}
              alt={`NOYRIS screenshot ${i + 1}`}
              className="gallery-img"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
