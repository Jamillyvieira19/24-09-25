// Obtém o elemento do botão pelo ID
const saibaMaisBtn = document.getElementById('saiba-mais-btn');

// Adiciona um "ouvinte de eventos" (event listener) que espera o clique no botão
saibaMaisBtn.addEventListener('click', function() {
    // A função que será executada ao clicar no botão
    alert('Ótima escolha! Para saber mais sobre o curso da Alura, procure por "Técnicas Computacionais: Refletindo sobre Inteligência Artificial na Escola" no site oficial da Alura.');

    // Você poderia adicionar aqui um código para:
    // 1. Redirecionar para o link oficial do curso:
    // window.location.href = 'URL_DO_CURSO_AQUI'; 
    // 2. Mostrar um vídeo embedado.
});

// Exemplo de console log para confirmar que o script foi carregado
console.log('Script JavaScript carregado e pronto para a interatividade!');