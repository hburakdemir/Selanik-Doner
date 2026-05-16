import { FiMapPin, FiPhone, FiMail, FiClock, FiInstagram, FiFacebook, FiTwitter } from 'react-icons/fi';
import PageTransition from '../components/PageTransition/PageTransition';
import AnimatedSection, { AnimatedItem } from '../components/AnimatedSection/AnimatedSection';
import siteData from '../data/site.json';

const { contact } = siteData;

const iconMap = {
  instagram: FiInstagram,
  facebook: FiFacebook,
  twitter: FiTwitter,
};

export default function Contact() {
  return (
    <PageTransition>
      <div className="page-wrapper">
        <AnimatedSection preset="fadeUp" className="page-header">
          <div className="section-tag" style={{ justifyContent: 'center' }}>Bize Ulaşın</div>
          <h1>İletişim</h1>
          <p>Sorularınız, önerileriniz veya rezervasyonlarınız için bize ulaşın.</p>
        </AnimatedSection>

        <div className="contact-layout">
          {/* Info Cards */}
          <AnimatedSection preset="fadeLeft" className="contact-info">
            <div className="contact-cards">
              <AnimatedItem preset="fadeUp">
                <div className="contact-card">
                  <div className="contact-card-icon"><FiMapPin /></div>
                  <div className="contact-card-content">
                    <h4>Adres</h4>
                    <p>{contact.address}</p>
                  </div>
                </div>
              </AnimatedItem>

              <AnimatedItem preset="fadeUp">
                <div className="contact-card">
                  <div className="contact-card-icon"><FiPhone /></div>
                  <div className="contact-card-content">
                    <h4>Telefon</h4>
                    <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                  </div>
                </div>
              </AnimatedItem>

              <AnimatedItem preset="fadeUp">
                <div className="contact-card">
                  <div className="contact-card-icon"><FiMail /></div>
                  <div className="contact-card-content">
                    <h4>E-Posta</h4>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </div>
                </div>
              </AnimatedItem>

              <AnimatedItem preset="fadeUp">
                <div className="contact-card">
                  <div className="contact-card-icon"><FiClock /></div>
                  <div className="contact-card-content">
                    <h4>Çalışma Saatleri</h4>
                    {contact.hours.map((h) => (
                      <div key={h.days} className="hours-row">
                        <span className="hours-days">{h.days}</span>
                        <span className="hours-time">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedItem>
            </div>

            {/* Social */}
            <AnimatedSection preset="fadeUp" delay={0.2}>
              <div className="contact-social">
                <p className="social-label">Sosyal Medya</p>
                <div className="social-links">
                  {contact.social.map((s) => {
                    const Icon = iconMap[s.icon];
                    return (
                      <a key={s.name} href={s.url} className="social-link" aria-label={s.name}>
                        {Icon && <Icon />}
                      </a>
                    );
                  })}
                </div>
              </div>
            </AnimatedSection>
          </AnimatedSection>

          {/* Map */}
          <AnimatedSection preset="fadeRight" className="contact-map-col">
            <div className="contact-map-wrap">
              <div className="map-label">
                <FiMapPin />
                <span>Merkez Şube Konumu</span>
              </div>
              <iframe
                src={contact.mapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Selanik Döner Konum"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>

      <style>{`
        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 40px;
          align-items: start;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .contact-cards {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .contact-card {
          display: flex;
          gap: 20px;
          align-items: flex-start;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 4px;
          padding: 24px;
          transition: border-color 0.3s, transform 0.3s;
        }

        .contact-card:hover {
          border-color: var(--color-border-strong);
          transform: translateX(4px);
        }

        .contact-card-icon {
          width: 42px;
          height: 42px;
          background: rgba(200,150,30,0.08);
          border: 1px solid var(--color-border-strong);
          border-radius: 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-gold);
          font-size: 1rem;
          flex-shrink: 0;
        }

        .contact-card-content h4 {
          font-family: var(--font-display);
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--color-cream);
          margin-bottom: 8px;
        }

        .contact-card-content p,
        .contact-card-content a {
          font-size: 0.82rem;
          color: var(--color-text-muted);
          line-height: 1.6;
          text-decoration: none;
          transition: color 0.2s;
        }

        .contact-card-content a:hover {
          color: var(--color-gold);
        }

        .hours-row {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          padding: 5px 0;
          border-bottom: 1px solid var(--color-border);
          font-size: 0.8rem;
          color: var(--color-text-muted);
        }

        .hours-row:last-child {
          border-bottom: none;
        }

        .hours-days {
          font-weight: 500;
        }

        .hours-time {
          color: var(--color-gold-dim);
          font-weight: 600;
        }

        .contact-social {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 4px;
          padding: 24px;
        }

        .social-label {
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--color-text-muted);
          margin-bottom: 16px;
        }

        .social-links {
          display: flex;
          gap: 12px;
        }

        .social-link {
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: 1px solid var(--color-border-strong);
          color: var(--color-gold-dim);
          font-size: 1rem;
          border-radius: 2px;
          text-decoration: none;
          transition: all 0.25s;
        }

        .social-link:hover {
          background: rgba(200,150,30,0.1);
          color: var(--color-gold);
          border-color: var(--color-gold);
          transform: translateY(-2px);
        }

        /* Map */
        .contact-map-col {
          position: sticky;
          top: 24px;
        }

        .contact-map-wrap {
          border: 1px solid var(--color-border);
          border-radius: 4px;
          overflow: hidden;
          height: 560px;
          position: relative;
        }

        .map-label {
          position: absolute;
          top: 16px;
          left: 16px;
          z-index: 10;
          background: rgba(13,10,7,0.85);
          border: 1px solid var(--color-border-strong);
          border-radius: 2px;
          padding: 8px 14px;
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-body);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-gold);
          backdrop-filter: blur(8px);
        }

        @media (max-width: 900px) {
          .contact-layout {
            grid-template-columns: 1fr;
          }
          .contact-map-col {
            position: static;
          }
          .contact-map-wrap {
            height: 350px;
          }
        }
      `}</style>
    </PageTransition>
  );
}
