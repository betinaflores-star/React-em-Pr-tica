export default function CardConceito({ card, revisado, aoAlternar }) {
  return (
    <article className={`card ${revisado ? "feito" : ""}`}>
        <div className="caixa-exemplo">
            <small>Exemplo:</small>
            <pre>
                <code>{card.exemplo}</code>
            </pre>
        </div>
        {card.erroComum && (
<div className="caixa-erro">
    <strong> erro comum:</strong>
    <p><b>erro:</b>
  {card.erroComum.problema} </p>
  <p><b>correção:</b>
 {card.erroComum. solucao} </p>
</div>
        )}
        <button>
            type= "button"
            className= {revisado ? "btn-feito":"btn-padrao"}
            onClick={() =>
            aoAlternar(card.id)}

{revisado ? "Desmacar" : "Marcar como revisado"}
            
        </button>
        
    </article>
    
  );

}

