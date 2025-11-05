import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!nome || !email) return alert('Preencha nome e e-mail');

    // Aqui você poderia salvar em API/SQLite/sql.js/localStorage etc.
    // Depois, redirecione para a página de sucesso,
    // opcionalmente enviando os dados via state:
    navigate('/sucesso', { state: { nome, email } });
  };

  return (
    <div style={{ padding: 24 }}>
      <h2>Cadastro</h2>

      <form
        onSubmit={onSubmit}
        style={{ display: 'grid', gap: 12, maxWidth: 360 }}
      >
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input
          type="email"
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div style={{ display: 'flex', gap: 8 }}>
          <button type="submit">Enviar</button>
          {/* Botão Voltar para a página anterior */}
          <button type="button" onClick={() => navigate(-1)}>
            Voltar
          </button>
          {/* Ou voltar para a home: navigate('/') */}
        </div>
      </form>
    </div>
  );
}
