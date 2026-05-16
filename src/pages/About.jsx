import PageTransition from '../components/PageTransition/PageTransition';
import AnimatedSection, { AnimatedItem } from '../components/AnimatedSection/AnimatedSection';
import siteData from '../data/site.json';

const { about } = siteData;

export default function About() {
  return (
    <PageTransition>
      <div className="about-page">

        {/* ─── TOP SECTION ─── */}
        <section className="about-hero">
          <AnimatedSection preset="fadeLeft" className="about-hero-img-col">
            <div className="about-hero-img-wrap">
              <img src={about.heroImage} alt="Selanik Döner" />
              <div className="about-img-deco" />
            </div>
          </AnimatedSection>

          <AnimatedSection preset="fadeRight" className="about-hero-text-col">
            <div className="section-tag">Hakkımızda</div>
            <h1 className="about-title">{about.title}</h1>
            <div className="gold-divider" style={{ margin: '24px 0' }} />
            <p className="about-lead">{about.subtitle}</p>
            <p className="about-body">{about.description}</p>
            <p className="about-body">{about.story}</p>

            <div className="about-stats-row">
              {about.stats.map((stat) => (
                <div key={stat.label} className="about-stat">
                  <span className="about-stat-val">{stat.value}</span>
                  <span className="about-stat-lbl">{stat.label}</span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </section>

        {/* ─── VALUES ─── */}
        <section className="about-values-section">
          <AnimatedSection preset="fadeUp" className="section-header" style={{ textAlign: 'center', marginBottom: 60 }}>
            <div className="section-tag" style={{ justifyContent: 'center' }}>Değerlerimiz</div>
            <h2 className="values-title">Bizi <em>Biz</em> Yapan</h2>
          </AnimatedSection>

          <AnimatedSection preset="fadeUp" delay={0.15} stagger staggerChildren={0.12}>
            <div className="values-grid">
              {about.values.map((val, i) => (
                <AnimatedItem key={i} preset="scaleUp">
                  <div className="value-card">
                    <div className="value-icon">{val.icon}</div>
                    <h3>{val.title}</h3>
                    <p>{val.desc}</p>
                    <div className="value-card-line" />
                  </div>
                </AnimatedItem>
              ))}
            </div>
          </AnimatedSection>
        </section>

        {/* ─── HISTORY ─── */}
        <section className="about-history-section">
          <AnimatedSection preset="scaleUp" className="about-timeline">
            <div className="timeline-item">
              <div className="timeline-year">1987</div>
              <div className="timeline-content">
                <h4>Kuruluş</h4>
                <p>Hüseyin Usta, Ankara Kızılay'da ilk Selanik Döner şubesini açtı. Küçük ama sıcak atmosferiyle hemen bölgenin vazgeçilmez lezzet durağı haline geldi.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">1998</div>
              <div className="timeline-content">
                <h4>İkinci Şube</h4>
                <p>Artan talep üzerine Ulus'ta ikinci şubemizi açtık. Aynı kalite, aynı lezzet, farklı bir mahallede.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2010</div>
              <div className="timeline-content">
                <h4>Büyüme</h4>
                <p>Çayyolu şubemizle Ankara'nın batısına uzandık. Modern tasarım, geleneksel lezzet anlayışıyla birleşti.</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2020</div>
              <div className="timeline-content">
                <h4>Dijital Dönüşüm</h4>
                <p>Online sipariş platformlarına katıldık. Batıkent şubemizi açarak 4 şubeye ulaştık.</p>
              </div>
            </div>
          </AnimatedSection>
        </section>

      </div>

      <style>{`
        .about-page {
          min-height: 100vh;
        }

        /* Hero split */
        .about-hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 100vh;
        }

        .about-hero-img-col {
          position: relative;
          overflow: hidden;
        }

        .about-hero-img-wrap {
          position: relative;
          height: 100%;
          min-height: 600px;
        }

        .about-hero-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .about-img-deco {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, transparent 60%, rgba(13,10,7,0.6));
        }

        .about-hero-text-col {
          padding: 100px 70px 100px 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          background: var(--color-surface);
          border-left: 1px solid var(--color-border);
        }

        .about-title {
          font-family: var(--font-heading);
          font-size: clamp(1.8rem, 3.5vw, 2.8rem);
          color: var(--color-cream);
          line-height: 1.15;
          letter-spacing: 0.04em;
          margin-bottom: 12px;
        }

        .about-lead {
          font-family: var(--font-display);
          font-size: 1rem;
          font-style: italic;
          color: var(--color-gold);
          margin-bottom: 20px;
          line-height: 1.6;
        }

        .about-body {
          font-size: 0.88rem;
          color: var(--color-text-muted);
          line-height: 1.85;
          margin-bottom: 14px;
        }

        .about-stats-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-top: 40px;
          padding-top: 36px;
          border-top: 1px solid var(--color-border);
        }

        .about-stat {
          text-align: center;
        }

        .about-stat-val {
          display: block;
          font-family: var(--font-heading);
          font-size: 1.6rem;
          color: var(--color-gold);
          line-height: 1;
          margin-bottom: 6px;
        }

        .about-stat-lbl {
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--color-text-muted);
        }

        /* Values */
        .about-values-section {
          padding: 100px 60px;
          background: var(--color-bg-2);
          border-top: 1px solid var(--color-border);
        }

        .values-title {
          font-family: var(--font-heading);
          font-size: clamp(2rem, 4vw, 3rem);
          color: var(--color-cream);
        }

        .values-title em {
          font-style: italic;
          color: var(--color-gold);
          font-family: var(--font-display);
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        .value-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 4px;
          padding: 36px 28px;
          text-align: center;
          position: relative;
          overflow: hidden;
          transition: border-color 0.3s, transform 0.3s, box-shadow 0.3s;
        }

        .value-card:hover {
          border-color: var(--color-border-strong);
          transform: translateY(-4px);
          box-shadow: var(--shadow-card);
        }

        .value-card-line {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: var(--color-gold);
          transition: width 0.4s;
        }

        .value-card:hover .value-card-line {
          width: 100%;
        }

        .value-icon {
          font-size: 2.5rem;
          margin-bottom: 20px;
          display: block;
        }

        .value-card h3 {
          font-family: var(--font-display);
          font-size: 1rem;
          font-weight: 700;
          color: var(--color-cream);
          margin-bottom: 12px;
        }

        .value-card p {
          font-size: 0.8rem;
          color: var(--color-text-muted);
          line-height: 1.7;
        }

        /* Timeline */
        .about-history-section {
          padding: 100px 60px;
          border-top: 1px solid var(--color-border);
        }

        .about-timeline {
          max-width: 800px;
          margin: 0 auto;
          position: relative;
        }

        .about-timeline::before {
          content: '';
          position: absolute;
          left: 70px;
          top: 0;
          bottom: 0;
          width: 1px;
          background: linear-gradient(180deg, transparent, var(--color-gold-dim), transparent);
        }

        .timeline-item {
          display: flex;
          gap: 40px;
          margin-bottom: 60px;
          align-items: flex-start;
        }

        .timeline-year {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          color: var(--color-gold);
          font-weight: 900;
          width: 60px;
          flex-shrink: 0;
          padding-top: 4px;
          position: relative;
        }

        .timeline-year::after {
          content: '';
          position: absolute;
          right: -28px;
          top: 50%;
          transform: translateY(-50%) rotate(45deg);
          width: 8px;
          height: 8px;
          border: 1.5px solid var(--color-gold);
          background: var(--color-bg);
        }

        .timeline-content {
          flex: 1;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 4px;
          padding: 24px 28px;
          transition: border-color 0.3s;
        }

        .timeline-content:hover {
          border-color: var(--color-border-strong);
        }

        .timeline-content h4 {
          font-family: var(--font-display);
          font-size: 1rem;
          font-weight: 700;
          color: var(--color-cream);
          margin-bottom: 10px;
        }

        .timeline-content p {
          font-size: 0.82rem;
          color: var(--color-text-muted);
          line-height: 1.75;
        }

        /* Responsive */
        @media (max-width: 1100px) {
          .values-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .about-stats-row {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .about-hero {
            grid-template-columns: 1fr;
          }
          .about-hero-img-col {
            height: 350px;
          }
          .about-hero-img-wrap {
            min-height: 350px;
          }
          .about-hero-text-col {
            padding: 60px 24px;
            border-left: none;
            border-top: 1px solid var(--color-border);
          }
          .about-values-section,
          .about-history-section {
            padding: 60px 24px;
          }
          .values-grid {
            grid-template-columns: 1fr;
          }
          .about-timeline::before {
            left: 50px;
          }
        }
      `}</style>
    </PageTransition>
  );
}
