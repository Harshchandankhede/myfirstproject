import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, CheckCircle, Smartphone, Globe, Shield } from 'lucide-react';
import { JOBS } from '../data/mockData';

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="hero">
                <div className="container animate-fadeIn">
                    <h1 style={{ lineHeight: 1.1 }}>Elevate Your Career <br /><span className="gradient-text">Prepare. Practice. Progress.</span></h1>
                    <p>The all-in-one platform to find your dream job and master the skills needed to crack any recruitment process.</p>
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginBottom: '4rem' }}>
                        <Link to="/jobs" className="btn btn-primary">Browse Jobs <ArrowRight size={18} /></Link>
                        <Link to="/prep" className="btn btn-outline">Start Prep</Link>
                    </div>

                    {/* Stats/Features */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
                        {[
                            { icon: <Search size={32} />, title: "Smart Job Search", desc: "Find roles that fit you" },
                            { icon: <CheckCircle size={32} />, title: "Curated Content", desc: "Apti, DSA & Tech notes" },
                            { icon: <Shield size={32} />, title: "Company Insights", desc: "Real hiring processes" }
                        ].map((feature, i) => (
                            <div key={i} className="glass" style={{ padding: '2rem', textAlign: 'center' }}>
                                <div style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>{feature.icon}</div>
                                <h3 style={{ marginBottom: '0.5rem' }}>{feature.title}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Jobs Section */}
            <section style={{ padding: '4rem 0' }}>
                <div className="container">
                    <div className="section-header">
                        <h2>Featured <span className="gradient-text">Opportunities</span></h2>
                        <p>Recently posted roles from top tech companies</p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                        {JOBS.slice(0, 3).map(job => (
                            <div key={job.id} className="glass glass-hover" style={{ padding: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                                    <img src={job.logo} alt={job.company} style={{ width: '48px', height: '48px', borderRadius: '12px' }} />
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{job.posted}</span>
                                </div>
                                <h3 style={{ marginBottom: '0.5rem' }}>{job.title}</h3>
                                <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>{job.company} • {job.location}</p>
                                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
                                    {job.tags.map(tag => (
                                        <span key={tag} style={{ fontSize: '0.7rem', padding: '0.25rem 0.6rem', background: 'rgba(255,255,255,0.05)', borderRadius: '100px', border: '1px solid var(--glass-border)' }}>{tag}</span>
                                    ))}
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontWeight: 700, color: 'var(--secondary)' }}>{job.salary}</span>
                                    <Link to={`/jobs/${job.id}`} style={{ color: 'var(--primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>View <ArrowRight size={14} /></Link>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                        <Link to="/jobs" style={{ fontWeight: 600, color: 'var(--text-muted)' }} className="hover-primary">View all jobs →</Link>
                    </div>
                </div>
            </section>

            {/* Prep Section Promo */}
            <section style={{ padding: '4rem 0', background: 'rgba(99, 102, 241, 0.03)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                        <div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Ace Your Next <span className="gradient-text">Interview</span></h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                                Access our library of high-quality notes, practice questions, and company-specific resources designed by industry experts.
                            </p>
                            <ul style={{ listStyle: 'none', marginBottom: '2rem' }}>
                                {['Comprehensive Aptitude training', 'Deep-dive into DSA patterns', 'Technical core subjects notes', 'HR behavioral frameworks'].map((item, idx) => (
                                    <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                                        <div style={{ color: '#10b981' }}><CheckCircle size={20} /></div>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <Link to="/prep" className="btn btn-primary">Start Preparing Now</Link>
                        </div>
                        <div className="glass" style={{ padding: '3rem', position: 'relative' }}>
                            <div style={{ position: 'absolute', top: '-20px', right: '-20px', background: 'var(--primary)', padding: '1rem', borderRadius: '1rem', color: 'white', fontWeight: 800 }}>95% Success Rate</div>
                            <h3 style={{ marginBottom: '1rem' }}>Preparation Material</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.75rem' }}>Quantitative Aptitude</div>
                                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.75rem' }}>Data Structures (Java/C++)</div>
                                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.75rem' }}>Interview Case Studies</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
