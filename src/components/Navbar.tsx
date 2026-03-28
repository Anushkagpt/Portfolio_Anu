import { motion } from 'framer-motion';

export const Navbar = () => {
  const navLinks = [
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      style={{ 
        position: 'fixed', 
        top: '20px', 
        left: '50%', 
        transform: 'translateX(-50%)', 
        zIndex: 100,
        background: 'var(--glass-bg)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        border: '1px solid var(--glass-border)',
        borderRadius: '30px',
        padding: '0.5rem 1.5rem',
        boxShadow: 'var(--glass-shadow)',
        display: 'flex',
        gap: '2rem'
      }}
    >
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        {navLinks.map((link, index) => (
          <a
            key={index} 
            href={link.href}
            style={{ 
              color: 'var(--text-primary)', 
              fontSize: '0.9rem', 
              fontWeight: 500,
              padding: '0.5rem',
              transition: 'color 0.3s'
            }}
            onMouseOver={(e) => e.currentTarget.style.color = 'var(--accent-color)'}
            onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
          >
            {link.name}
          </a>
        ))}
      </div>
    </motion.nav>
  );
};
