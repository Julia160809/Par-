const destinos = [
    {
        nome: "Belém",
        descricao: "Capital do Pará, Belém reúne uma rica história, arquitetura, manifestações culturais e uma gastronomia reconhecida por seus sabores amazônicos.",
        atracoes: "Ver-o-Peso, Estação das Docas, Mangal das Garças e Complexo Feliz Lusitânia.",
        imagem:"../imagens/images (2).jfif",
    },
    {
        nome: "Salinópolis",
        descricao: "Salinópolis é um dos principais destinos turísticos do litoral paraense, conhecida por suas praias, dunas e paisagens naturais.",
        atracoes: "Praia do Atalaia, Praia do Maçarico e Praia do Farol Velho.",
        imagem: "../imagens/imagem(19).jpg",
    },
    {
        nome: "Alter do Chão",
        descricao: "Localizado em Santarém, Alter do Chão encanta por suas praias de água doce, rios e paisagens da floresta amazônica.",
        atracoes: "Ilha do Amor, Lago Verde, Floresta Nacional do Tapajós e praias do Rio Tapajós.",
        imagem: "../imagens/images (1).jfif",
    },
    {
        nome: "Bragança",
        descricao: "Bragança é uma cidade histórica do nordeste paraense, marcada por suas tradições, arquitetura e manifestações culturais.",
        atracoes: "Centro histórico, Igreja de São Benedito, Praia de Ajuruteua e Marujada.",
        imagem: "../imagens/imagem(20).png",
    },
    {
        nome: "Algodoal",
        descricao: "A Ilha de Algodoal, também conhecida como Maiandeua, é conhecida por suas praias, dunas e ambientes naturais.",
        atracoes: "Praia da Princesa, Praia da Caixa d'Água e Vila de Algodoal.",
        imagem: "../imagens/images(6).webp",
    },
    {
        nome: "Ilha do Marajó",
        descricao: "A Ilha do Marajó apresenta uma combinação de paisagens naturais, tradições culturais e modos de vida característicos da Amazônia.",
        atracoes: "Soure, Salvaterra, Praia do Pesqueiro e fazendas de búfalos.",
        imagem: "../imagens/images(5).webp",
    },
    {
        nome: "Parque Nacional da Amazônia",
        descricao: "O Parque Nacional da Amazônia protege importantes áreas de floresta e biodiversidade amazônica.",
        atracoes: "Floresta amazônica, rios, trilhas e observação da natureza.",
        imagem: "../imagens/images (3).jfif",
    },
    {
        nome: "Monte Alegre",
        descricao: "Monte Alegre é conhecido por suas paisagens naturais e importantes registros arqueológicos da Amazônia.",
        atracoes: "Parque Estadual de Monte Alegre, Serra da Lua e sítios arqueológicos.",
        imagem: "../imagens/imagem(21).jpg",
    },
    {
        nome: "Igarapé-Açu",
        descricao: "Município localizado no nordeste paraense, Igarapé-Açu faz parte da região Bragantina e possui tradições e características culturais próprias.",
        atracoes: "Centro histórico, Igreja de Nossa Senhora do Carmo e paisagens da região.",
        imagem: "../imagens/imagem(22).jpg",
    }
];


// Elementos da página
const pontos = document.querySelectorAll(".ponto");
const fotoDestino = document.getElementById("foto-destino");

const nomeLugar = document.getElementById("nome-lugar");
const descricao = document.getElementById("descricao");
const atracoes = document.getElementById("atracoes");


const imagemDestino = document.getElementById("imagem-destino");
const iconeDestino = document.querySelector(".icone-destino");
const textoImagem = document.querySelector(".texto-imagem");


// Clique nos números do mapa
pontos.forEach(function(ponto) {


    ponto.addEventListener("click", function() {


        const indice = Number(ponto.dataset.indice);
        const destino = destinos[indice];


        if (!destino) return;


        // Atualiza as informações
        nomeLugar.textContent = destino.nome;
        descricao.textContent = destino.descricao;
        atracoes.textContent = destino.atracoes;


       // Atualiza a fotografia
        fotoDestino.src = destino.imagem;
        fotoDestino.alt = destino.nome;
        fotoDestino.style.display = "block";


        iconeDestino.style.display = "none";
        textoImagem.style.display = "none";

console.log(fotoDestino.src);
        // Esconde a estrela e o texto inicial
        iconeDestino.style.display = "none";
        textoImagem.style.display = "none";


        // Atualiza o número selecionado
        pontos.forEach(function(item) {
            item.classList.remove("selecionado");
        });


        ponto.classList.add("selecionado");


    });


});