(function (global) {
  const curty = global.curty;

  const socialLinks = [
    { name: 'Facebook', href: 'https://www.facebook.com/phelipe.curty', icon: 'ph-facebook-logo' },
    { name: 'Instagram', href: 'https://www.instagram.com/phelipecurty/', icon: 'ph-instagram-logo' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/phelipecurty', icon: 'ph-linkedin-logo' },
    { name: 'WhatsApp', href: 'https://wa.me/5521986342478', icon: 'ph-whatsapp-logo' },
    { name: 'GitHub', href: 'https://www.github.com/curtytech', icon: 'ph-github-logo' },
    { name: 'YouTube', href: 'https://www.youtube.com/@Phelipe-Curty', icon: 'ph-youtube-logo' }
  ];

  curty.component('footer-component', () => {
    const homePage = global.location.pathname.endsWith('/blog.html') ? './index.html' : '';

    return `
    <footer aria-label="Rodapé" class="border-t border-white/10 bg-[#020d2a] px-4 py-12 text-white sm:px-6 lg:py-14">
      <div class="mx-auto max-w-7xl">
        <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div class="sm:col-span-2">
            <a href="${homePage}#home" aria-label="You.tec - início" class="inline-flex">
              <img src="./assets/img/youtec-logo/youtec-logo.png" alt="You.tec" class="h-32 w-32 object-contain">
            </a>
            <p class="mt-4 max-w-md text-slate-400">
              Soluções digitais, sistemas e experiências feitas para conectar pessoas e negócios.
            </p>           
          </div>

          <div class="sm:col-span-2">
            <h2 class="text-base font-bold">Contato</h2>
            <address class="mt-4 flex flex-col gap-3 not-italic">
              <a href="https://wa.me/5521986342478" target="_blank" rel="noopener noreferrer" class="text-slate-400 transition-colors hover:text-white">
                +55 (21) 98634-2478
              </a>
              <a href="mailto:curtytech@gmail.com" class="break-words text-slate-400 transition-colors hover:text-white">
                curtytech@gmail.com
              </a>
            </address>
          </div>

          <div class="sm:col-span-2">
            <h2 class="text-base font-bold">Redes sociais</h2>
            <ul class="mt-4 flex flex-wrap gap-3">
              ${socialLinks.map((social) => `
                <li>
                  <a
                    href="${curty.escapeHtml(social.href)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="${curty.escapeHtml(social.name)}"
                    class="animate animate-pulse inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0a1937] text-slate-300 transition-colors hover:bg-blue-600 hover:text-white"
                  >
                    <i aria-hidden="true" class="ph ${curty.escapeHtml(social.icon)} text-xl"></i>
                  </a>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>

        <div class="mt-10 border-t border-white/10 pt-6 text-center">
          <p class="text-sm text-slate-400">
            © ${new Date().getFullYear()} You.tec. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
    `;
  });
})(window);
