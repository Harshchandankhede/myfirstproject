import React from 'react';
import { COMPANY_PROCESSES } from '../data/mockData';
import { Building2, Info, Users, BarChart3, ArrowRight } from 'lucide-react';

const Companies = () => {
    return (
        <div style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
            <div className="container">
                <div className="section-header">
                    <h2>Company <span className="gradient-text">Insights</span></h2>
                    <p>Learn about hiring processes and culture of top recruiters</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                    {COMPANY_PROCESSES.map(company => (
                        <div key={company.id} className="glass" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '1rem' }}>
                                        <Building2 size={24} color="var(--primary)" />
                                    </div>
                                    <h3 style={{ fontSize: '1.5rem' }}>{company.name}</h3>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span style={{
                                        fontSize: '0.75rem',
                                        padding: '0.25rem 0.75rem',
                                        borderRadius: '100px',
                                        background: company.difficulty === 'Elite' ? 'rgba(217, 70, 239, 0.1)' : 'rgba(99, 102, 241, 0.1)',
                                        color: company.difficulty === 'Elite' ? 'var(--accent)' : 'var(--primary)',
                                        fontWeight: 700,
                                        border: '1px solid currentColor'
                                    }}>
                                        {company.difficulty}
                                    </span>
                                </div>
                            </div>

                            <div>
                                <h4 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: 'var(--text-muted)' }}>
                                    <Info size={18} /> Hiring Process
                                </h4>
                                <p style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>{company.process}</p>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.75rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                                        <Users size={14} /> Hiring Rate
                                    </div>
                                    <div style={{ fontWeight: 700 }}>{company.hiringRate}</div>
                                </div>
                                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '0.75rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                                        <BarChart3 size={14} /> Rounds
                                    </div>
                                    <div style={{ fontWeight: 700 }}>4-6 Technical</div>
                                </div>
                            </div>

                            <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'space-between' }}>
                                Full Interview Experience <ArrowRight size={16} />
                            </button>
                        </div>
                    ))}
                </div>

                {/* Community Contribution */}
                <div className="glass" style={{ marginTop: '4rem', padding: '3rem', textAlign: 'center', border: '1px dashed var(--glass-border)', background: 'transparent' }}>
                    <h3>Recently interviewed?</h3>
                    <p style={{ color: 'var(--text-muted)', margin: '1rem 0 2rem' }}>Share your experience and help others prepare better.</p>
                    <button className="btn btn-primary">Share Interview Experience</button>
                </div>
            </div>
        </div>
    );
};

export default Companies;
