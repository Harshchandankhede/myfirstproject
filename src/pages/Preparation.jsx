import React, { useState } from 'react';
import { PREP_MATERIALS } from '../data/mockData';
import { BookOpen, FileText, Video, Download, ChevronRight, Award } from 'lucide-react';

const Preparation = () => {
    const [activeCategory, setActiveCategory] = useState(PREP_MATERIALS[0].category);

    const selectedData = PREP_MATERIALS.find(cat => cat.category === activeCategory);

    const getTypeIcon = (type) => {
        switch (type) {
            case 'notes': return <FileText size={18} />;
            case 'video': return <Video size={18} />;
            case 'pdf': return <Download size={18} />;
            default: return <FileText size={18} />;
        }
    };

    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'Easy': return '#10b981';
            case 'Medium': return '#f59e0b';
            case 'Hard': return '#ef4444';
            default: return 'var(--text-muted)';
        }
    };

    return (
        <div style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
            <div className="container">
                <div className="section-header">
                    <h2>Preparation <span className="gradient-text">Material</span></h2>
                    <p>Master the fundamentals and crack the toughest interviews</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(200px, 1fr) 3fr', gap: '2rem' }} className="prep-grid">
                    {/* Sidebar Categories */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {PREP_MATERIALS.map(cat => (
                            <button
                                key={cat.category}
                                onClick={() => setActiveCategory(cat.category)}
                                className="glass"
                                style={{
                                    padding: '1.25rem',
                                    textAlign: 'left',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    color: activeCategory === cat.category ? 'white' : 'var(--text-muted)',
                                    background: activeCategory === cat.category ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'var(--card-bg)',
                                    borderColor: activeCategory === cat.category ? 'transparent' : 'var(--glass-border)',
                                }}
                            >
                                <BookOpen size={20} />
                                <span style={{ fontWeight: 600 }}>{cat.category}</span>
                                {activeCategory === cat.category && <ChevronRight size={18} style={{ marginLeft: 'auto' }} />}
                            </button>
                        ))}

                        <div className="glass" style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(217, 70, 239, 0.05)', border: '1px solid rgba(217, 70, 239, 0.2)' }}>
                            <Award size={32} color="var(--accent)" style={{ marginBottom: '1rem' }} />
                            <h4 style={{ marginBottom: '0.5rem' }}>Get Certified</h4>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Complete all modules to earn a verified preparation badge.</p>
                            <button className="btn btn-outline" style={{ width: '100%', fontSize: '0.8rem' }}>Learn More</button>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{activeCategory} Resources</h3>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Recommended learning paths and specific topics for {activeCategory}.</p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
                            {selectedData.items.map(item => (
                                <div key={item.id} className="glass glass-hover" style={{ padding: '1.5rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                        <div style={{ color: 'var(--primary)' }}>{getTypeIcon(item.type)}</div>
                                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: getDifficultyColor(item.difficulty) }}>{item.difficulty}</span>
                                    </div>
                                    <h4 style={{ marginBottom: '1rem', height: '3rem', overflow: 'hidden' }}>{item.title}</h4>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.type.toUpperCase()}</span>
                                        <button style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.9rem' }}>Access Now</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 992px) {
          .prep-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </div>
    );
};

export default Preparation;
