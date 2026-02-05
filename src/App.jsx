import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Preparation from './pages/Preparation';
import Companies from './pages/Companies';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/prep" element={<Preparation />} />
            <Route path="/companies" element={<Companies />} />
          </Routes>
        </main>

        <footer style={{ padding: '4rem 0', borderTop: '1px solid var(--glass-border)', marginTop: '4rem' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
              <div>
                <h3 className="gradient-text" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>JobReady</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Empowering candidates to land their dream roles through comprehensive preparation and smart job matching.</p>
              </div>
              <div>
                <h4 style={{ marginBottom: '1.25rem' }}>Platform</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <li><a href="/jobs">Find Jobs</a></li>
                  <li><a href="/prep">Study Material</a></li>
                  <li><a href="/companies">Company Insights</a></li>
                </ul>
              </div>
              <div>
                <h4 style={{ marginBottom: '1.25rem' }}>Resources</h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  <li>Success Stories</li>
                  <li>Interview Guide</li>
                  <li>Coding Practice</li>
                </ul>
              </div>
              <div>
                <h4 style={{ marginBottom: '1.25rem' }}>Newsletter</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Get weekly updates on new jobs and prep tips.</p>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input type="email" placeholder="Email" style={{ padding: '0.5rem 1rem', borderRadius: '0.5rem', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)', color: 'white', width: '100%' }} />
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>Join</button>
                </div>
              </div>
            </div>
            <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
              © 2024 JobReady Portal. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
