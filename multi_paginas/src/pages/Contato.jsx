import './Contato.css';

function Contato() {
  return (
    <div className="container">
      <h1>Contato 📩</h1>
      <input placeholder="Seu nome" />
      <input placeholder="Seu email" />
      <textarea placeholder="Mensagem"></textarea>
      <button>Enviar</button>
    </div>
  );
}

export default Contato;