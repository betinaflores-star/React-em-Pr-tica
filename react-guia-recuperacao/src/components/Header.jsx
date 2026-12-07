 export default function Header ({revisados,total}) {
    return(
       <header className="topo">
        <div>
        <span className="etiqueta">SENAI SC 2 trimestre</span>
        <h1> React em Pratica- Guia interativo</h1>
        <p>Resumo dos conteudos, exemplos simples e espaço para anotar duvidas</p>
       </div>
       
       <div className="contador">
        <span> Revisados</span>
        <strong>
            {revisados}/{total}
        </strong>
       </div>
       </header>

    );
}
