(function (global) {
  const curty = global.curty;

  curty.component('header-component', () => {
    const homePage = global.location.pathname.endsWith('/blog.html') ? './index.html' : '';
    const header = curty.data && curty.data.count;
    if (!Array.isArray(header)) {
      throw new TypeError('Os dados de estatísticas não foram carregados');
    }

    return `
       <header class="fixed left-1/2 top-0 z-50 flex w-full max-w-[1300px] -translate-x-1/2 items-center justify-between px-4 transition-colors duration-300 rounded-lg" id="home">
        <div class="flex items-center ">
          <img src="./assets/img/youtec-logo/youtec-logo.png" style="width: 120px" alt="">
        </div>
        <nav class="hidden sm:inline-block">
          <ul class="flex gap-3 md:gap-5 lg:gap-10">
            <li class="uppercase font-bold text-base text-white"><a href="${homePage}#home">Início</a></li>
            <li class="uppercase font-bold text-base text-white"><a href="${homePage}#about">Sobre</a></li>
            <li class="uppercase font-bold text-base text-white"><a href="${homePage}#services">Serviços</a></li>
            <li class="uppercase font-bold text-base text-white"><a href="${homePage}#projects">Projetos</a></li>
            <li class="uppercase font-bold text-base text-white"><a href="./blog.html">Blog</a></li>
            <li class="uppercase font-bold text-base text-white"><a href="${homePage}#contact">Contato</a></li>
          </ul>
        </nav>
        <div class="hidden sm:flex gap-3 md:gap-5 lg:gap-9">
          <button class="font-bold text-base rounded-lg py-1 px-3 md:py-2 lg:py-4 md:px-4 lg:px-7 text-white bg-blue-600">
            You.tec
          </button>
        </div>
        <button class="sm:hidden inline-block">
          <i class="ph ph-arrow-down"></i>
        </button>
      </header>
    `;
  });

  curty.onPageLoad(() => {
    const header = document.getElementById('home');
    if (!header) return;

    const updateBackground = () => {
      const scrolled = window.scrollY > 0;
      header.classList.toggle('bg-[#020d2a]/50', scrolled);
      header.classList.toggle('backdrop-blur-sm', scrolled);
    };

    updateBackground();
    window.addEventListener('scroll', updateBackground, { passive: true });
  });
})(window);
