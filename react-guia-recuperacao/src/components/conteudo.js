export const conteudos = [
  {
    id: 1,
    titulo: "01. Git e GitHub",
    explicacao:
      "O Git controla as versões do projeto no computador. O GitHub guarda o repositório online. O commit salva a alteração localmente, o push envia para o GitHub e a branch cria uma cópia separada para desenvolver sem mexer na main.",
    exemplo: "git add . | git commit -m 'mensagem' | git push",
    erro: "",
    correcao: ""
  },
  {
    id: 2,
    titulo: "02. Node.js e npm",
    explicacao:
      "O Node.js executa JavaScript no computador, fora do navegador. O npm instala pacotes do projeto (como o React) e roda comandos configurados no package.json, como o npm run dev.",
    exemplo: "npm install e npm run dev",
    erro: "",
    correcao: ""
  },
  {
    id: 3,
    titulo: "03. React e JSX",
    explicacao:
      "React é uma biblioteca JavaScript para criar interfaces divididas em componentes. O JSX permite escrever tags parecidas com HTML dentro do código JavaScript.",
    exemplo: "const titulo = <h1 className='texto'>Olá React</h1>;",
    erro: "Usar class='texto' no JSX igual no HTML comum.",
    correcao: "No JSX o correto é usar className='texto'."
  },
  {
    id: 4,
    titulo: "04. Componentes e Props",
    explicacao:
      "Componente é uma função que retorna JSX e precisa começar com letra maiúscula. Props são dados enviados de um componente pai para um filho.",
    exemplo: "<Card titulo='React' /> e dentro do filho usar props.titulo",
    erro: "Criar o componente com letra minúscula, como function card().",
    correcao: "Colocar a primeira letra maiúscula: function Card()."
  },
  {
    id: 5,
    titulo: "05. Estado e Hooks",
    explicacao:
      "O useState guarda valores que mudam na tela e atualiza o componente quando esse valor é alterado. Os Hooks devem sempre ficar no topo da função, fora de if ou laços.",
    exemplo: "const [numero, setNumero] = useState(0);",
    erro: "Alterar o estado direto (numero = 1) ou colocar useState dentro de um if.",
    correcao: "Usar sempre a função setNumero e declarar o useState no início do componente."
  },
  {
    id: 6,
    titulo: "06. Eventos e Validação",
    explicacao:
      "Eventos como onClick recebem uma função que roda ao clicar. O método trim() remove espaços vazios do começo e do fim do texto para validar inputs.",
    exemplo: "if (texto.trim() === '') return;",
    erro: "Escrever onClick={salvar()} com parênteses, executando antes do clique.",
    correcao: "Passar apenas o nome da função: onClick={salvar}."
  },
  {
    id: 7,
    titulo: "07. Listas e Imutabilidade",
    explicacao:
      "Usamos map() para mostrar listas na tela com uma key única em cada item. Para atualizar arrays no estado sem mutação, criamos um novo array com [...] ou filter().",
    exemplo: "setLista((anterior) => [...anterior, novoItem]);",
    erro: "Usar lista.push(novoItem) direto no estado ou esquecer a prop key.",
    correcao: "Criar um novo array com spread [...] e usar key={item.id}."
  },
  {
    id: 8,
    titulo: "08. Arquitetura Web",
    explicacao:
      "Frontend é a tela no navegador; backend é o servidor e banco de dados; API conecta os dois. O localStorage salva dados no navegador. SPA troca o conteúdo sem recarregar a página, e PWA funciona como app instalável e offline.",
    exemplo: "localStorage.setItem('chave', 'valor')",
    erro: "",
    correcao: ""
  }
];