let circulo = document.querySelector('.circulo');


function mudarCor(cor) {
    
    circulo.style.backgroundColor = cor;
}

const copoGrande = document.querySelector('.imagem-copo');

const copinhos = document.querySelectorAll('.botao-menu');


copinhos.forEach(copinho => {
    copinho.addEventListener('click', () => {
        const imagemGrande = copinho.getAttribute('data-img');
        copoGrande.src = imagemGrande;
    });
}); 