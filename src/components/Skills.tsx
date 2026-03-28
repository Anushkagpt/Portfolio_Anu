import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';

export const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container" style={{ maxWidth: '1000px' }}>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="section-title gradient-text"
        >
          Technical Skills
        </motion.h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
          {portfolioData.skills.map((skillGroup, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-card"
              style={{ padding: '2rem' }}
            >
              <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '1.5rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--glass-border)' }}>
                {skillGroup.category}
              </h3>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                {skillGroup.items.map((skill, i) => (
                  <motion.span 
                    key={i}
                    whileHover={{ scale: 1.05, background: 'var(--accent-glow)', borderColor: 'var(--accent-color)' }}
                    style={{ 
                      padding: '0.5rem 1rem', 
                      background: 'var(--glass-bg)', 
                      border: '1px solid var(--glass-border)', 
                      borderRadius: '8px', 
                      fontSize: '0.9rem', 
                      color: 'var(--text-secondary)',
                      transition: 'all 0.2s ease',
                      cursor: 'default'
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
