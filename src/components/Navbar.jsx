import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Briefcase, BookOpen, Building2, Menu, X, Rocket } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Jobs', path: '/jobs', icon: <Briefcase size={18} /> },
        { name: 'Preparation', path: '/prep', icon: <BookOpen size={18} /> },
        { name: 'Companies', path: '/companies', icon: <Building2 size={18} /> },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass py-3' : 'bg-transparent py-5'}`}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.5rem', color: 'var(--text-main)' }}>
                    <div style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))', padding: '0.4rem', borderRadius: '0.75rem', display: 'flex' }}>
                        <Rocket size={24} color="white" />
                    </div>
                    <span className="gradient-text">JobReady</span>
                </Link>

                {/* Desktop Nav */}
                <div style={{ display: 'none', gap: '2rem', alignItems: 'center' }} className="md-flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                fontWeight: 600,
                                color: location.pathname === link.path ? 'var(--primary)' : 'var(--text-muted)'
                            }}
                            className="hover-primary"
                        >
                            {link.icon}
                            {link.name}
                        </Link>
                    ))}
                    <button className="btn btn-primary">Sign In</button>
                </div>

                {/* Mobile Toggle */}
                <button
                    style={{ display: 'none' }}
                    className="md-block-hidden mobile-toggle"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X color="var(--text-main)" /> : <Menu color="var(--text-main)" />}
                </button>
            </div>

            {/* Mobile Menu (simplified for now) */}
            <style>{`
        .md-flex { display: flex !important; }
        .hover-primary:hover { color: var(--primary) !important; }
        @media (max-width: 768px) {
          .md-flex { display: none !important; }
          .md-block-hidden { display: block !important; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
