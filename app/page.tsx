import React from 'react';

export default function Dashboard() {
  // Placeholder mock data representing Firebase fetch
  const jobs = [
    { id: 1, title: 'Chargée de Communication', company: 'L\'Oréal', location: 'Paris', score: 9.5, site: 'WTTJ', applied: true },
    { id: 2, title: 'Marketing Project Manager', company: 'Ubisoft', location: 'Yvelines', score: 8.0, site: 'APEC', applied: false },
    { id: 3, title: 'Assistant Marketing', company: 'Danone', location: 'Rambouillet', score: 7.5, site: 'WTTJ', applied: false },
  ];

  return (
    <main style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '40px', textAlign: 'center' }}>
        <h1>Job Hunter Agent for Elsa</h1>
        <p>Automated AI-driven job search in Rambouillet, Yvelines, and Paris</p>
      </header>

      <section style={{ marginBottom: '40px' }}>
        <div className="glass-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2>Agent Status: <span style={{ color: 'var(--accent-color)' }}>Active</span></h2>
            <p>Next search scheduled in: 2h 15m (Cron Job)</p>
          </div>
          <div>
            <button className="btn btn-primary" style={{ marginRight: '10px' }}>Trigger Search Now</button>
            <button className="btn">View Logs</button>
          </div>
        </div>
      </section>

      <section>
        <h2 style={{ marginBottom: '20px' }}>Latest Job Matches (Marketing / Communication)</h2>
        <div className="grid">
          {jobs.map(job => (
            <div key={job.id} className="glass-panel">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '4px' }}>{job.title}</h3>
                  <p style={{ color: '#fff', fontWeight: '500' }}>{job.company}</p>
                </div>
                <div className="score">{job.score}/10</div>
              </div>
              
              <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                <span className="badge">{job.location}</span>
                <span className="badge">{job.site}</span>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                {job.applied ? (
                  <button className="btn" style={{ flex: 1, opacity: 0.5, cursor: 'not-allowed' }} disabled>Applied via Gmail</button>
                ) : (
                  <>
                    <button className="btn" style={{ flex: 1, fontSize: '0.85rem', padding: '10px 8px' }}>Review Cover Letter</button>
                    <button className="btn btn-primary" style={{ flex: 1, fontSize: '0.85rem', padding: '10px 8px' }}>Apply (elsa.planes29@gmail.com)</button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
