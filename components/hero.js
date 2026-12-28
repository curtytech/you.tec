(function (global) {
    const curty = global.curty;

    curty.component('hero', (props) => `
    <section class="relative min-h-screen flex items-center justify-center bg-gray-900" id="about">
        <div class="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20" style="background-image: url('./assets/img/you_hero.avif')"></div>

        <div class="absolute inset-0 bg-blue-900 opacity-5"></div>

        <div class="relative max-w-7xl mx-auto w-full py-12 md:py-20 px-4 sm:px-6 lg:px-8 text-center">

        <span class='animate-pulse' style="animation-duration: 4s">
            <div class="inline-block mb-5 ">
            <span class="font-medium text-white rounded-lg p-4 bg-blue-600">Soluções digitais</span>
            </div>

            <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight ">

            <span class="text-white block mt-2">Construindo experiências digitais que conectam</span>
            </h1>

            <p class="text-base sm:text-lg md:text-xl text-white mb-6 sm:mb-8 leading-relaxed max-w-3xl mx-auto">
            Sistemas Web Sites, Apps, Marcas com performance e design com a sua identidade.
            </p>

            <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <a href='#contato'
                class='group inline-flex items-center gap-2 py-3 px-6 rounded-md bg-primary text-white hover:bg-blue-700 transition duration-300'>
            Começar agora
            </a>
            <a href='#portfolio'
                class='inline-flex items-center gap-2 py-3 px-6 rounded-md border border-border text-midnight_text dark:text-white hover:border-primary transition duration-300'>
            Ver portfólio
            </a>
            </div>
        </span>

        </div>

        <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <a href="#services" class="">
            <div class="inline-flex flex-col items-center text-white">
            <span class="text-xs sm:text-sm mb-2">Veja mais</span>
            <svg class="w-4 h-4 sm:w-5 sm:h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
            </div>
        </a>

        </div>
    </section>
  `);
})(window);
