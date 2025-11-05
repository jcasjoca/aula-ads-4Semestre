import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
  // Estados dos campos
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [dados, setDados] = useState<
    { nome: string; email: string; telefone: string; mensagem: string }[]
  >([]);

  // Função de envio
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!nome || !email || !telefone || !mensagem) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    const novoRegistro = { nome, email, telefone, mensagem };
    setDados([...dados, novoRegistro]);
    setNome('');
    setEmail('');
    setTelefone('');
    setMensagem('');
  };

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>

      <h1>Cadastro de Contato</h1>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
          >
            <input
              type="text"
              placeholder="Nome completo"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />

            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="text"
              placeholder="Telefone"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
            />

            <textarea
              placeholder="Mensagem"
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
              rows={4}
            />

            <button type="submit">Salvar</button>
          </div>
        </form>
      </div>

      <h2>Registros</h2>
      {dados.length === 0 && <p>Nenhum cadastro ainda.</p>}
      {dados.map((item, i) => (
        <div
          key={i}
          style={{
            background: '#000000',
            padding: '10px',
            borderRadius: '8px',
            margin: '6px 0',
          }}
        >
          <strong> {item.nome} </strong> — {item.email} - {item.telefone}
          <p>{item.mensagem}</p>
        </div>
      ))}

      <p className="read-the-docs">Desenvolvido com React + Vite 🚀</p>
    </>
  );
}

export default App;
