import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { Briefcase } from 'lucide-react';

export const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container" style={{ maxWidth: '900px' }}>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="section-title gradient-text"
        >
          Work Experience
        </motion.h2>

        <div style={{ position: 'relative', marginTop: '4rem' }}>
          {/* Vertical Line */}
          <div style={{ position: 'absolute', left: '0', top: '0', bottom: '0', width: '2px', background: 'var(--glass-border)' }}></div>

          {portfolioData.experience.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              style={{ position: 'relative', paddingLeft: '3rem', marginBottom: '4rem' }}
            >
              {/* Timeline Dot */}
              <div style={{ 
                position: 'absolute', left: '-6px', top: '0', width: '14px', height: '14px', 
                borderRadius: '50%', background: 'var(--accent-color)', boxShadow: '0 0 10px var(--accent-glow)' 
              }}></div>

              <div className="glass-card" style={{ padding: '2rem', transition: 'transform 0.3s ease', cursor: 'default' }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: '1rem', gap: '1rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>{exp.role}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', color: 'var(--accent-color)', fontWeight: '500', gap: '0.5rem' }}>
                      <Briefcase size={16} />
                      <span>{exp.company}</span>
                    </div>
                  </div>
                  <div style={{ padding: '0.4rem 1rem', background: 'var(--glass-bg)', borderRadius: '20px', fontSize: '0.85rem', color: 'var(--text-secondary)', border: '1px solid var(--glass-border)' }}>
                    {exp.duration}
                  </div>
                </div>

                <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', display: 'flex', alignItems: 'flex-start', gap: '0.8rem' }}>
                      <span style={{ color: 'var(--accent-color-2)', marginTop: '4px' }}>▹</span>
                      <span style={{ lineHeight: '1.6' }}>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
