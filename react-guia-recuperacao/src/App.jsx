import { useState } from 'react'
import Header from "./components/Header";
import  CardConceito from "./components/CardConceito";
import ListaDuvidas from "./components/ListaDuvidas";
import "./App.css";


function App(){
  const [revisados, setRevisados]=
  useState([]);


  function marcarRevisados(id){
    if (revisados.includes(id)){


      setRevisados(revisados.filter((item)) = item !==id);
  
    }else{
      setRevisados([...App,id]);
    }
  }
  return(
    <div className="pagina">
      <header>
      revisados={revisados.length}
      total={conteudos.length}
       
       <main className="container">
        
       </main>
    </header>
    </div>
  )
}