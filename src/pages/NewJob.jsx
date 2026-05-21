import { Save } from 'lucide-react';
import { useState } from 'react';

const initialForm = {
  titulo: '',
  empresa: '',
  curso: '',
  local: '',
  modalidade: 'Hibrido',
  bolsa: '',
  descricao: ''
};

export default function NewJob() {
  const [form, setForm] = useState(initialForm);
  const [saved, setSaved] = useState(false);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setSaved(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSaved(true);
    setForm(initialForm);
  }

  return (
    <section className="content-section narrow">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Empresa</span>
          <h2>Cadastro de vaga</h2>
        </div>
      </div>

      <form className="data-form" onSubmit={handleSubmit}>
        <label>
          Titulo da vaga
          <input value={form.titulo} onChange={(event) => updateField('titulo', event.target.value)} required />
        </label>

        <label>
          Empresa
          <input value={form.empresa} onChange={(event) => updateField('empresa', event.target.value)} required />
        </label>

        <div className="form-row">
          <label>
            Curso
            <input value={form.curso} onChange={(event) => updateField('curso', event.target.value)} required />
          </label>

          <label>
            Bolsa
            <input value={form.bolsa} onChange={(event) => updateField('bolsa', event.target.value)} placeholder="R$ 800,00" required />
          </label>
        </div>

        <div className="form-row">
          <label>
            Local
            <input value={form.local} onChange={(event) => updateField('local', event.target.value)} required />
          </label>

          <label>
            Modalidade
            <select value={form.modalidade} onChange={(event) => updateField('modalidade', event.target.value)}>
              <option>Presencial</option>
              <option>Hibrido</option>
              <option>Remoto</option>
            </select>
          </label>
        </div>

        <label>
          Descricao
          <textarea value={form.descricao} onChange={(event) => updateField('descricao', event.target.value)} rows="5" required />
        </label>

        <button className="primary-button" type="submit">
          <Save size={18} />
          Salvar vaga
        </button>

        {saved && <p className="success-message">Vaga cadastrada no prototipo. Depois ela sera enviada para a API.</p>}
      </form>
    </section>
  );
}
