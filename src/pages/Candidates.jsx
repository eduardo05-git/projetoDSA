import { CheckCircle2, Clock } from 'lucide-react';
import { mockCandidates } from '../api/mockData.js';

export default function Candidates() {
  return (
    <section className="content-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Empresa</span>
          <h2>Candidatos recebidos</h2>
        </div>
        <span className="count-badge">{mockCandidates.length} candidatos</span>
      </div>

      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Aluno</th>
              <th>Curso</th>
              <th>Vaga</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {mockCandidates.map((candidate) => (
              <tr key={candidate.id}>
                <td>{candidate.nome}</td>
                <td>{candidate.curso}</td>
                <td>{candidate.vaga}</td>
                <td>
                  <span className={`status ${candidate.status === 'Selecionado' ? 'selected' : ''}`}>
                    {candidate.status === 'Selecionado' ? <CheckCircle2 size={16} /> : <Clock size={16} />}
                    {candidate.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
