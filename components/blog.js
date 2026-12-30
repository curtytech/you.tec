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

  const sanitizePostContent = (content) => {
    const allowedTags = new Set([
      'a', 'blockquote', 'br', 'code', 'em', 'h2', 'h3', 'h4', 'hr',
      'img', 'li', 'ol', 'p', 'pre', 's', 'strong', 'u', 'ul'
    ]);
    const blockedTags = new Set([
      'embed', 'iframe', 'object', 'script', 'style', 'svg', 'template'
    ]);
    const parsedContent = new DOMParser().parseFromString(String(content || ''), 'text/html');

    const sanitizeNode = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        return document.createTextNode(node.nodeValue);
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return null;

      const tag = node.tagName.toLowerCase();
      if (blockedTags.has(tag)) return null;

      if (!allowedTags.has(tag)) {
        const children = document.createDocumentFragment();
        Array.from(node.childNodes).forEach((child) => {
          const sanitizedChild = sanitizeNode(child);
          if (sanitizedChild) children.appendChild(sanitizedChild);
        });
        return children;
      }

      const sanitizedElement = document.createElement(tag);
      if (tag === 'a') {
        const href = safeLinkUrl(node.getAttribute('href'));
        if (href) {
          sanitizedElement.setAttribute('href', href);
          sanitizedElement.setAttribute('target', '_blank');
          sanitizedElement.setAttribute('rel', 'noopener noreferrer');
        }
      } else if (tag === 'img') {
        const src = safeImageUrl(node.getAttribute('src'));
        if (!src) return null;
        sanitizedElement.setAttribute('src', src);
        sanitizedElement.setAttribute('alt', node.getAttribute('alt') || '');
        sanitizedElement.setAttribute('loading', 'lazy');
      }

      Array.from(node.childNodes).forEach((child) => {
        const sanitizedChild = sanitizeNode(child);
        if (sanitizedChild) sanitizedElement.appendChild(sanitizedChild);
      });
      return sanitizedElement;
    };

    const container = document.createElement('div');
    Array.from(parsedContent.body.childNodes).forEach((node) => {
      const sanitizedNode = sanitizeNode(node);
      if (sanitizedNode) container.appendChild(sanitizedNode);
    });
    return container.innerHTML;
  };

  const safeLinkUrl = (value) => {
    if (typeof value !== 'string' || !value.trim()) return '';

    try {
      const url = new URL(value, document.baseURI);
      return ['http:', 'https:', 'mailto:'].includes(url.protocol) ? url.href : '';
    } catch {
      return '';
    }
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
      const postUrl = post.id == null
        ? ''
        : `./blog.html?id=${encodeURIComponent(String(post.id))}`;

      return `
        <article class="overflow-hidden rounded-xl border border-white/10 bg-[#0a1937]">
          ${imageUrl ? `<img src="${curty.escapeHtml(imageUrl)}" alt="" loading="lazy" class="h-52 w-full object-cover">` : ''}
          <div class="p-6">
            ${category ? `<p class="mb-3 text-sm font-semibold text-blue-400">${category}</p>` : ''}
            <h3 class="text-xl font-bold leading-snug">
              ${postUrl ? `<a href="${curty.escapeHtml(postUrl)}" class="transition-colors hover:text-blue-400">${title}</a>` : title}
            </h3>
            ${description ? `<p class="mt-3 leading-relaxed text-slate-400">${description}</p>` : ''}
            <p class="mt-5 text-sm text-slate-500">
              ${author}${publishedAt ? ` · ${curty.escapeHtml(publishedAt)}` : ''}
            </p>
            ${postUrl ? `<a href="${curty.escapeHtml(postUrl)}" class="mt-5 inline-flex font-semibold text-blue-400 hover:text-blue-300">Ler publicação <span aria-hidden="true" class="ml-2">→</span></a>` : ''}
          </div>
        </article>
      `;
    }).join('');
  };

  const renderPost = (post) => {
    const title = curty.escapeHtml(post.title || 'Post sem título');
    const description = curty.escapeHtml(post.description || '');
    const author = curty.escapeHtml(post.author && post.author.name || 'You.tec');
    const category = curty.escapeHtml(post.category && post.category.name || '');
    const publishedAt = formatDate(post.published_at);
    const imageUrl = safeImageUrl(post.banner_url);

    return `
      <section aria-labelledby="post-title" class="bg-[#020d2a] px-4 py-16 text-white sm:px-6 lg:py-20">
        <article class="mx-auto max-w-4xl">
          <a href="./blog.html" class="mb-8 inline-flex items-center gap-2 font-semibold text-blue-400 hover:text-blue-300">
            <span aria-hidden="true">←</span> Voltar para o blog
          </a>
          ${imageUrl ? `<img src="${curty.escapeHtml(imageUrl)}" alt="" class="mb-8 max-h-[28rem] w-full rounded-xl object-cover">` : ''}
          ${category ? `<p class="mb-3 font-semibold text-blue-400">${category}</p>` : ''}
          <h1 id="post-title" class="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">${title}</h1>
          ${description ? `<p class="mt-5 text-lg leading-relaxed text-slate-300">${description}</p>` : ''}
          <p class="mt-5 border-b border-white/10 pb-6 text-sm text-slate-400">
            ${author}${publishedAt ? ` · ${curty.escapeHtml(publishedAt)}` : ''}
          </p>
          <div class="blog-content mt-8 text-base leading-8 text-slate-200">
            ${sanitizePostContent(post.content)}
          </div>
        </article>
      </section>
    `;
  };

  curty.component('blog', () => {
    const postId = new URLSearchParams(global.location.search).get('id');
    const isDetailPage = postId !== null;
    const contentId = isDetailPage ? 'blog-post-content' : 'blog-posts';
    const endpoint = isDetailPage
      ? `${postsEndpoint}?id=${encodeURIComponent(postId)}`
      : postsEndpoint;

    curty.async(endpoint, {
      method: 'GET',
      onSuccess: (response) => {
        if (!response || !Array.isArray(response.data)) {
          throw new TypeError('A resposta da API de posts possui um formato inválido');
        }

        const postsContainer = document.getElementById(contentId);
        if (!postsContainer) return;

        if (!isDetailPage) {
          postsContainer.innerHTML = renderPosts(response.data);
          return;
        }

        const post = response.data.find((item) => String(item.id) === postId);
        if (!post) {
          document.title = 'Publicação não encontrada | Blog | You.tec';
          postsContainer.innerHTML = '<p class="text-center text-slate-400">Publicação não encontrada.</p>';
          return;
        }

        document.title = `${post.title || 'Post'} | Blog | You.tec`;
        postsContainer.innerHTML = renderPost(post);
      },
      onError: (error) => {
        console.error('Não foi possível carregar os posts do blog:', error);
        const postsContainer = document.getElementById(contentId);
        if (postsContainer) {
          postsContainer.innerHTML = `<p class="text-center text-slate-400">${isDetailPage ? 'Não foi possível carregar esta publicação.' : 'Não foi possível carregar os posts. Tente novamente mais tarde.'}</p>`;
        }
      }
    });

    if (isDetailPage) {
      return `
        <div id="blog-post-content" aria-live="polite" class="min-h-[50vh]">
          <p class="py-24 text-center text-slate-400">Carregando publicação...</p>
        </div>
      `;
    }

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
