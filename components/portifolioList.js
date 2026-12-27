(function (global) {
  const curty = global.curty;

  curty.component('portifolioList', () => {
    return `
      <section id="portfolio" class="px-4 py-16">
        <div class="mx-auto flex max-w-7xl flex-wrap justify-center gap-8">
          <a href="#" class="group w-72" aria-label="Ver Projeto exemplo">
            <div class="overflow-hidden rounded-lg">
              <img src="./assets/img/you_hero.avif" alt="Imagem do Projeto exemplo"
                class="h-auto w-full transition-transform duration-500 group-hover:scale-105">
            </div>
            <h2 class="pt-6 text-2xl font-bold text-white transition-colors group-hover:text-blue-400">
              Projeto exemplo
            </h2>
            <p class="mt-2 text-lg text-white/60">Descrição breve do projeto.</p>
          </a>

          <a href="#" class="group w-72" aria-label="Ver Segundo projeto">
            <div class="overflow-hidden rounded-lg">
              <img src="./assets/img/you_hero.avif" alt="Imagem do Segundo projeto"
                class="h-auto w-full transition-transform duration-500 group-hover:scale-105">
            </div>
            <h2 class="pt-6 text-2xl font-bold text-white transition-colors group-hover:text-blue-400">
              Segundo projeto
            </h2>
            <p class="mt-2 text-lg text-white/60">Descrição breve do segundo projeto.</p>
          </a>
        </div>
      </section>
    `;
  });
})(window);
