import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition/PageTransition';
import AnimatedSection, { AnimatedItem } from '../components/AnimatedSection/AnimatedSection';
import BranchCard from '../components/BranchCard/BranchCard';
import branches from '../data/branches.json';

export default function Branches() {
  return (
    <PageTransition>
      <div className="page-wrapper">
        <AnimatedSection preset="fadeUp" className="page-header">
          <div className="section-tag" style={{ justifyContent: 'center' }}>Ankara Geneli</div>
          <h1>Şubelerimiz</h1>
          <p>Ankara'nın dört köşesinde size hizmet veriyoruz. Size en yakın şubeyi bulun.</p>
        </AnimatedSection>

        <AnimatedSection preset="fadeUp" delay={0.15} stagger staggerChildren={0.12}>
          <div className="branches-page-grid">
            {branches.map((branch) => (
              <AnimatedItem key={branch.id} preset="scaleUp">
                <BranchCard branch={branch} />
              </AnimatedItem>
            ))}
          </div>
        </AnimatedSection>
      </div>

      <style>{`
        .branches-page-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 28px;
        }

        @media (max-width: 768px) {
          .branches-page-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </PageTransition>
  );
}
