import { BriefcaseBusiness, LogOut, Plus, Users } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">EC</div>
          <div>
            <strong>Estagio Conecta</strong>
            <span>TCC Plataforma</span>
          </div>
        </div>

        <nav className="nav-list" aria-label="Navegacao principal">
          <NavLink to="/vagas">
            <BriefcaseBusiness size={18} />
            Vagas
          </NavLink>
          <NavLink to="/vagas/nova">
            <Plus size={18} />
            Nova vaga
          </NavLink>
          <NavLink to="/candidatos">
            <Users size={18} />
            Candidatos
          </NavLink>
        </nav>

        <button className="logout-button" type="button" onClick={logout}>
          <LogOut size={18} />
          Sair
        </button>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div>
            <span className="eyebrow">Painel web</span>
            <h1>Plataforma de Estagios</h1>
          </div>
          <div className="user-pill">
            <strong>{user.nome}</strong>
            <span>{user.perfil}</span>
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  );
}
