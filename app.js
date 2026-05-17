const museus = [

  {
    id: 1,
    nome: "MASP",
    cidade: "São Paulo - SP",
    imagem: "img/MASP.png",
    descricao: "Museu de Arte de São Paulo.",
    detalhes: "O MASP é um dos museus mais importantes do Brasil. Localizado na Avenida Paulista, possui diversas obras famosas."
  },

  {
    id: 2,
    nome: "Museu do Amanhã",
    cidade: "Rio de Janeiro - RJ",
    imagem: "img/amanha.png",
    descricao: "Museu moderno localizado no Rio.",
    detalhes: "O Museu do Amanhã possui exposições sobre ciência, tecnologia e sustentabilidade."
  },

  {
    id: 3,
    nome: "Museu Oscar Niemeyer",
    cidade: "Curitiba - PR",
    imagem: "img/oscar.png",
    descricao: "Museu famoso em Curitiba.",
    detalhes: "Conhecido como Museu do Olho, é um dos principais pontos turísticos culturais do Paraná."
  }

];

const cardsContainer = document.getElementById("cards-container");


function mostrarMuseus(lista){

  cardsContainer.innerHTML = "";

  lista.forEach(museu => {

    cardsContainer.innerHTML += `

      <div class="card">

        <img src="${museu.imagem}" alt="${museu.nome}">

        <h3>${museu.nome}</h3>

        <p>${museu.cidade}</p>

        <a href="detalhes.html?id=${museu.id}">
          <button>Ver detalhes</button>
        </a>

      </div>

    `;

  });

}

if(cardsContainer){
  mostrarMuseus(museus);
}

function filtrarMuseus(){

  const textoPesquisa =
    document.getElementById("campo-pesquisa").value.toLowerCase();

  const estado =
    document.getElementById("estado").value;

  const filtrados = museus.filter(museu => {

    const nomeMatch =
      museu.nome.toLowerCase().includes(textoPesquisa);

    const estadoMatch =
      estado === "" || museu.cidade.includes(estado);

    return nomeMatch && estadoMatch;

  });

  mostrarMuseus(filtrados);

}

const detalhesContainer = document.getElementById("detalhes-container");

if(detalhesContainer){

  const parametros = new URLSearchParams(window.location.search);

  const id = parametros.get("id");

  const museu = museus.find(item => item.id == id);

  if(museu){

    detalhesContainer.innerHTML = `

      <img src="${museu.imagem}" alt="${museu.nome}">

      <h2>${museu.nome}</h2>

      <p><strong>Local:</strong> ${museu.cidade}</p>

      <p>${museu.detalhes}</p>

      <a class="voltar" href="index.html">
        Voltar
      </a>

    `;

  }

}