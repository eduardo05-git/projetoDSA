import { useState } from 'react';
import { BriefcaseBusiness, GraduationCap, LogIn } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('aluno@escola.com');
  const [senha, setSenha] = useState('123456');
  const [perfil, setPerfil] = useState('aluno');

  if (user) {
    return <Navigate to="/vagas" replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();
    login(email, perfil);
    navigate('/vagas');
  }

  return (
    <main className="login-page">
      <section className="login-panel">
        <div className="login-copy">
          <span className="eyebrow">TCC Ensino Medio Tecnico</span>
          <h1>Estagio Conecta</h1>
          <p>Ambiente web para alunos encontrarem vagas e empresas acompanharem candidaturas.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>
            E-mail
            <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required />
          </label>

          <label>
            Senha
            <input value={senha} onChange={(event) => setSenha(event.target.value)} type="password" required />
          </label>

          <div className="segmented-control" aria-label="Perfil de acesso">
            <button className={perfil === 'aluno' ? 'active' : ''} type="button" onClick={() => setPerfil('aluno')}>
              <GraduationCap size={18} />
              Aluno
            </button>
            <button className={perfil === 'empresa' ? 'active' : ''} type="button" onClick={() => setPerfil('empresa')}>
              <BriefcaseBusiness size={18} />
              Empresa
            </button>
          </div>

          <button className="primary-button" type="submit">
            <LogIn size={18} />
            Entrar
          </button>
        </form>
      </section>
    </main>
  );
}
