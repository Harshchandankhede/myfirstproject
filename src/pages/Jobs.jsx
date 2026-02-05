import React, { useState } from 'react';
import { JOBS } from '../data/mockData';
import { Search, MapPin, Briefcase, IndianRupee, Clock, ArrowRight } from 'lucide-react';

const Jobs = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredJobs = JOBS.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div style={{ paddingTop: '8rem', paddingBottom: '4rem' }}>
            <div className="container">
                <div className="section-header">
                    <h2>Find Your Next <span className="gradient-text">Challenge</span></h2>
                    <p>Explore high-impact roles at innovative companies</p>
                </div>

                {/* Search Bar */}
                <div className="glass" style={{ padding: '0.75rem', marginBottom: '3rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div style={{ padding: '0 1rem', color: 'var(--text-muted)' }}><Search size={20} /></div>
                    <input
                        type="text"
                        placeholder="Search by role, company, or skill..."
                        style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '1.1rem', width: '100%', outline: 'none' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button className="btn btn-primary">Search</button>
                </div>

                {/* Jobs List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {filteredJobs.length > 0 ? (
                        filteredJobs.map(job => (
                            <div key={job.id} className="glass glass-hover" style={{ padding: '2rem', display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '2rem', alignItems: 'center' }}>
                                <img src={job.logo} alt={job.company} style={{ width: '64px', height: '64px', borderRadius: '16px' }} />

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <h3 style={{ fontSize: '1.25rem' }}>{job.title}</h3>
                                        <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', color: '#fbbf24', background: 'rgba(251, 191, 36, 0.1)', borderRadius: '100px' }}>Hot Role</span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Briefcase size={16} /> {job.company}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><MapPin size={16} /> {job.location}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><IndianRupee size={16} /> {job.salary}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Clock size={16} /> {job.posted}</span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                                        {job.tags.map(tag => (
                                            <span key={tag} style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', border: '1px solid var(--glass-border)' }}>{tag}</span>
                                        ))}
                                    </div>
                                </div>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    <button className="btn btn-primary" style={{ minWidth: '140px' }}>Apply Now</button>
                                    <button className="btn btn-outline" style={{ minWidth: '140px' }}>Save Job</button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                            <p>No jobs found matching your criteria.</p>
                        </div>
                    )}
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .glass-hover {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .glass-hover img {
            margin: 0 auto;
          }
          .glass-hover div {
            justify-content: center !important;
          }
        }
      `}</style>
        </div>
    );
};

export default Jobs;
