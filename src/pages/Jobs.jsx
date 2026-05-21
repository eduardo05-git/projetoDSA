import { MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import { mockJobs } from '../api/mockData.js';

export default function Jobs() {
  const [appliedIds, setAppliedIds] = useState([]);

  function applyToJob(id) {
    setAppliedIds((current) => (current.includes(id) ? current : [...current, id]));
  }

  return (
    <section className="content-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Oportunidades</span>
          <h2>Vagas abertas</h2>
        </div>
        <span className="count-badge">{mockJobs.length} vagas</span>
      </div>

      <div className="jobs-grid">
        {mockJobs.map((job) => {
          const applied = appliedIds.includes(job.id);

          return (
            <article className="job-card" key={job.id}>
              <div className="job-card-header">
                <div>
                  <h3>{job.titulo}</h3>
                  <span>{job.empresa}</span>
                </div>
                <strong>{job.bolsa}</strong>
              </div>

              <p>{job.descricao}</p>

              <div className="job-meta">
                <span>
                  <MapPin size={16} />
                  {job.local}
                </span>
                <span>{job.modalidade}</span>
                <span>{job.curso}</span>
              </div>

              <button className="secondary-button" type="button" onClick={() => applyToJob(job.id)} disabled={applied}>
                <Send size={17} />
                {applied ? 'Candidatura enviada' : 'Candidatar-se'}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
