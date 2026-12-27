(function (global) {
  const curty = global.curty;

  curty.component('services-list', () => {
    const services = curty.data && curty.data.Servicebox;
    if (!Array.isArray(services)) {
      throw new TypeError('Os dados de serviços não foram carregados');
    }

    const centerLastRow = services.length % 3 === 2;

    return `
      <section id="services" aria-labelledby="services-title" class="bg-[#020d2a] px-4 py-20 text-white sm:px-6 lg:py-24">
        <div class="mx-auto max-w-7xl">
          <div class="mb-14 text-center sm:mb-20">
            <p class="mb-5 inline-flex items-center gap-2 font-semibold text-slate-400">
              <span aria-hidden="true" class="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
              Nossos Serviços
            </p>
            <h2 id="services-title" class="mx-auto max-w-4xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Temos serviços especializados para atender às necessidades do seu negócio.
            </h2>
          </div>

          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-8">
            ${services.map((service, index) => {
              const isLastRow = centerLastRow && index >= services.length - 2;
              const columnStart = isLastRow ? (index === services.length - 2 ? 'lg:col-start-2' : 'lg:col-start-4') : '';

              return `
                <article class="group flex min-h-[350px] flex-col items-center rounded-xl bg-[#0a1937] px-6 py-10 text-center transition duration-300 hover:-translate-y-1 hover:bg-[#102247] sm:px-8 lg:col-span-2 lg:min-h-[390px] lg:py-12 ${columnStart}">
                  <i aria-hidden="true" class="ph ${curty.escapeHtml(service.icon)} mb-8 text-6xl text-blue-500 transition-transform duration-300 group-hover:scale-110"></i>
                  <h3 class="mb-6 max-w-sm text-2xl font-bold leading-snug sm:text-[1.75rem]">
                    ${curty.escapeHtml(service.title)}
                  </h3>
                  <p class="mt-auto max-w-sm text-lg leading-relaxed text-slate-400">
                    ${curty.escapeHtml(service.description)}
                  </p>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      </section>
    `;
  });
})(window);
