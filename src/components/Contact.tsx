import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { Mail, MapPin, Phone } from 'lucide-react';

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

export const Contact = () => {
  const { email, phone, location, linkedin } = portfolioData.personalInfo;

  return (
    <section id="contact" className="section" style={{ minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="section-title gradient-text"
        >
          Let's Connect
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}
        >
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          className="glass-card" 
          style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center', background: 'linear-gradient(135deg, rgba(255,255,255,0.03), rgba(59, 130, 246, 0.05))' }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', width: '100%' }}>
            
            <a href={`mailto:${email}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
              <div style={{ padding: '1rem', background: 'var(--glass-bg)', borderRadius: '50%', border: '1px solid var(--glass-border)' }}>
                <Mail size={24} color="var(--accent-color)" />
              </div>
              <span>{email}</span>
            </a>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
              <div style={{ padding: '1rem', background: 'var(--glass-bg)', borderRadius: '50%', border: '1px solid var(--glass-border)' }}>
                <Phone size={24} color="var(--accent-color)" />
              </div>
              <span>{phone}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
              <div style={{ padding: '1rem', background: 'var(--glass-bg)', borderRadius: '50%', border: '1px solid var(--glass-border)' }}>
                <MapPin size={24} color="var(--accent-color)" />
              </div>
              <span>{location}</span>
            </div>

            <a href={linkedin} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)', transition: 'color 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-primary)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
              <div style={{ padding: '1rem', background: 'var(--glass-bg)', borderRadius: '50%', border: '1px solid var(--glass-border)' }}>
                <LinkedinIcon />
              </div>
              <span>LinkedIn</span>
            </a>

          </div>

          <a href={`mailto:${email}`} style={{ marginTop: '2rem', padding: '1rem 3rem', background: 'var(--accent-color)', color: '#fff', fontWeight: '600', borderRadius: '30px', fontSize: '1.1rem', transition: 'all 0.3s ease', boxShadow: '0 4px 15px var(--accent-glow)' }} onMouseOver={(e) => { e.currentTarget.style.background = 'var(--accent-color-2)'; e.currentTarget.style.transform = 'translateY(-2px)' }} onMouseOut={(e) => { e.currentTarget.style.background = 'var(--accent-color)'; e.currentTarget.style.transform = 'translateY(0)' }}>
            Say Hello
          </a>
        </motion.div>
      </div>
      
      <footer style={{ marginTop: 'auto', textAlign: 'center', padding: '3rem 0 1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
        <p>Built with React & Framer Motion. Designed by AI.</p>
        <p style={{ marginTop: '0.5rem', opacity: 0.6 }}>© {new Date().getFullYear()} Anushka Gupta</p>
      </footer>
    </section>
  );
};
