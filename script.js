const frasesMotivacionais = [
  "A cada linha de código, você está mais perto do seu objetivo.",
  "Persistência transforma aprendizado em maestria.",
  "Erros são degraus para o sucesso.",
  "Todo dia é uma chance de aprender algo novo.",
  "Não desista antes de tentar.",
  "O conhecimento que você constrói hoje é a liberdade de amanhã.",
  "Pequenos passos constantes levam a grandes conquistas.",
  "O impossível só existe até você tentar.",
  "Programar é transformar ideias em realidade.",
  "Aprender é a melhor forma de se preparar para o futuro.",
  "Cada desafio é uma oportunidade de crescer.",
  "A disciplina supera o talento quando o talento não se esforça.",
  "A prática constante transforma dúvidas em confiança.",
  "Não tenha medo de começar pequeno.",
  "O sucesso é construído com paciência e esforço diário.",
  "A curiosidade é o combustível da evolução.",
  "A persistência hoje é a vitória de amanhã.",
  "Cada erro é uma lição disfarçada.",
  "Estudar é investir no seu próprio potencial.",
  "A consistência transforma sonhos em realidade."
];


const button = document.getElementById('newPhraseBtn');
const phraseElement = document.getElementById('phrase');

button.addEventListener('click', () => {
  const indiceAleatorio = Math.floor(Math.random() * frasesMotivacionais.length);
  phraseElement.textContent = frasesMotivacionais[indiceAleatorio];
});
