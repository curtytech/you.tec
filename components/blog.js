(function (global) {
  const curty = global.curty;
  const postsEndpoint = 'https://blog.you.tec.br/api/posts';

  const safeImageUrl = (value) => {
    if (typeof value !== 'string' || !value.trim()) return '';

    try {
      const url = new URL(value, document.baseURI);
      return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
    } catch {
      return '';
    }
  };

  const formatDate = (value) => {
    if (!value) return '';

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';

    return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium' }).format(date);
  };

  const renderPosts = (posts) => {
    if (posts.length === 0) {
      return '<p class="col-span-full text-center text-slate-400">Nenhum post disponível no momento.</p>';
    }

    return posts.map((post) => {
      const title = curty.escapeHtml(post.title || 'Post sem título');
      const description = curty.escapeHtml(post.description || '');
      const author = curty.escapeHtml(post.author && post.author.name || 'You.tec');
      const category = curty.escapeHtml(post.category && post.category.name || '');
      const publishedAt = formatDate(post.published_at);
      const imageUrl = safeImageUrl(post.banner_url);

      return `
        <article class="overflow-hidden rounded-xl border border-white/10 bg-[#0a1937]">
          ${imageUrl ? `<img src="${curty.escapeHtml(imageUrl)}" alt="" loading="lazy" class="h-52 w-full object-cover">` : ''}
          <div class="p-6">
            ${category ? `<p class="mb-3 text-sm font-semibold text-blue-400">${category}</p>` : ''}
            <h3 class="text-xl font-bold leading-snug">${title}</h3>
            ${description ? `<p class="mt-3 leading-relaxed text-slate-400">${description}</p>` : ''}
            <p class="mt-5 text-sm text-slate-500">
              ${author}${publishedAt ? ` · ${curty.escapeHtml(publishedAt)}` : ''}
            </p>
          </div>
        </article>
      `;
    }).join('');
  };

  curty.component('blog', () => {
    curty.async(postsEndpoint, {
      method: 'GET',
      onSuccess: (response) => {
        if (!response || !Array.isArray(response.data)) {
          throw new TypeError('A resposta da API de posts possui um formato inválido');
        }

        const postsContainer = document.getElementById('blog-posts');
        if (postsContainer) postsContainer.innerHTML = renderPosts(response.data);
      },
      onError: (error) => {
        console.error('Não foi possível carregar os posts do blog:', error);
        const postsContainer = document.getElementById('blog-posts');
        if (postsContainer) {
          postsContainer.innerHTML = '<p class="col-span-full text-center text-slate-400">Não foi possível carregar os posts. Tente novamente mais tarde.</p>';
        }
      }
    });

    return `
      <section id="blog" aria-labelledby="blog-title" class="bg-[#020d2a] px-4 py-20 text-white sm:px-6 lg:py-24">
        <div class="mx-auto max-w-7xl">
          <div class="mb-12 text-center">
            <p class="mb-4 font-semibold text-blue-400">Conteúdos</p>
            <h2 id="blog-title" class="text-3xl font-bold sm:text-4xl">Últimos posts do blog</h2>
          </div>
          <div id="blog-posts" aria-live="polite" class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <p class="col-span-full text-center text-slate-400">Carregando posts...</p>
          </div>
        </div>
      </section>
    `;
  });
})(window);
