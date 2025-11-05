import { useLocation, useNavigate, Link } from 'react-router-dom';

type Registro = { nome?: string; email?: string; mensagem?: string };

export default function Sucesso() {
  const navigate = useNavigate();
  const location = useLocation() as { state?: Registro };
  const { nome, email, mensagem } = location.state ?? {};

  return (
    <div style={{ padding: 24 }}>
      <h2>Cadastro realizado!</h2>
      <p>
        <strong>Nome:</strong> {nome ?? '(sem nome)'}
      </p>
      <p>
        <strong>E-mail:</strong> {email ?? '(sem e-mail)'}
      </p>
      <p>
        <strong>Mensagem:</strong> {mensagem ?? '(sem mensagem)'}
      </p>

      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <button onClick={() => navigate(-1)}>Voltar</button>
        <Link to="/">
          <button>Ir para Home</button>
        </Link>
      </div>
    </div>
  );
}
