// Tá na Hora! - interações do site
// 1) Abre/fecha o menu no celular
// 2) Fecha o menu ao clicar em um link
// 3) Sombra no cabeçalho ao rolar a página
// 4) Ano atual no rodapé
document.addEventListener('DOMContentLoaded', function () {
    var botao = document.querySelector('.cabecalho-botao-menu');
    var menu = document.getElementById('menu');
    var cabecalho = document.querySelector('.cabecalho');

    function definirMenu(aberto) {
        menu.classList.toggle('aberto', aberto);
        botao.setAttribute('aria-expanded', String(aberto));
        botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    }

    botao.addEventListener('click', function () {
        definirMenu(!menu.classList.contains('aberto'));
    });

    menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            definirMenu(false);
        });
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') definirMenu(false);
    });

    window.addEventListener('scroll', function () {
        cabecalho.classList.toggle('rolado', window.scrollY > 10);
    }, { passive: true });

    var ano = document.getElementById('ano');
    if (ano) ano.textContent = new Date().getFullYear();
});
