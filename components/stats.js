(function (global) {
  const curty = global.curty;

  const stats = [
    { icon: 'ph-star', value: '5+', description: 'Anos de experiência' },
    { icon: 'ph-users-three', value: '15+', description: 'Clientes atendidos' },
    { icon: 'ph-briefcase', value: '50+', description: 'Projetos entregues' }
  ];

  curty.component('stats', () => `
    <section id="stats" aria-label="Números e diferenciais" class="bg-[#0b1939] px-4 py-12 text-white sm:py-14">
      <div class="mx-auto grid max-w-7xl grid-cols-3 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-3">
        ${stats.map((stat) => `
          <article class="text-center">
            <i aria-hidden="true" class="ph-fill ${curty.escapeHtml(stat.icon)} text-3xl text-blue-500"></i>
            <p class="mt-2 text-4xl font-bold">${curty.escapeHtml(stat.value)}</p>
            <p class="mt-2 text-sm font-medium text-slate-400 sm:text-base">${curty.escapeHtml(stat.description)}</p>
          </article>
        `).join('')}
      </div>
    </section>
  `);
})(window);
