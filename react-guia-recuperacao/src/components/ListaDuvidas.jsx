import { useState } from "react";

function ListaDuvidas() {
  const [campo, setCampo] = useState("");
  const [duvidas, setDuvidas] = useState([]);
  const [aviso, setAviso] = useState("");

  function adicionarDuvida(e) {
    e.preventDefault();
    const textoValido = campo.trim();

    if (!textoValido) {
      setAviso("Escreva sua dúvida antes de adicionar (não pode ficar vazio)");
      return;
    }

    const nova = {
      id: Date.now(),
      texto: textoValido,
    };

    setDuvidas([...duvidas, nova]);
    setCampo("");
    setAviso("");
  }

  return (
    <section className="duvidas-box">
      <h2>Minhas dúvidas</h2>
      <p>Anote aqui o que você deseja revisar antes da prova</p>

      <form onSubmit={adicionarDuvida} className="form-duvida">
        <input
          type="text"
          value={campo}
          onChange={(e) => setCampo(e.target.value)}
          placeholder="Digite sua dúvida..."
        />
        <button type="submit">Adicionar</button>
      </form>

      {aviso && <p className="aviso">{aviso}</p>}

      <ul>
        {duvidas.map((duvida) => (
          <li key={duvida.id}>{duvida.texto}</li>
        ))}
      </ul>
    </section>
  );
}

export default ListaDuvidas;
