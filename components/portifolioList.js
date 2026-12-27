(function (global) {
  const curty = global.curty;

  curty.component('portifoliolist', () => {
    const projects = curty.data && curty.data.portfolioinfo;
    if (!Array.isArray(projects)) {
      throw new TypeError('Os dados do portfólio não foram carregados');
    }

    return `
      <section id="portfolio" class="px-4 py-16">
        <div class="mx-auto flex max-w-7xl flex-wrap justify-center gap-8">
          ${projects.map((item) => `
            <a href="${curty.escapeHtml(item.slug)}" target="_blank" rel="noopener noreferrer"
              class="group w-72 ${curty.escapeHtml(item.Class)}">
              <div class="overflow-hidden rounded-lg">
                <img src="${curty.escapeHtml(item.image)}" alt="${curty.escapeHtml(item.alt)}"
                  class="h-auto w-full transition-transform duration-500 group-hover:scale-105">
              </div>
              <h2 class="pt-6 text-2xl font-bold text-white transition-colors group-hover:text-blue-400">
                ${curty.escapeHtml(item.title)}
              </h2>
              <p class="mt-2 text-lg text-white/60">${curty.escapeHtml(item.info)}</p>
            </a>
          `).join('')}
        </div>
      </section>
    `;
  });
})(window);
