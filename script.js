//Obtém o elemento do botão pelo seu ID
const meuBotao = document.getElementById('meuBotao');

//Adiciona um "ouvinte de evento" (event listener) ao botão 
//Quando o botão for clicado, a função será executada
meuBotao.addEventListener('click', function(){
     //Exibe um alerta no navegador
     alert('Você clicou e ativou o JavaScript');
});