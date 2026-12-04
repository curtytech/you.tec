/**
 * Dados do site You.tec
 * --------------------
 * Este arquivo centraliza apenas os dados (listas e opções) que o Vue vai
 * renderizar dentro dos componentes HTML usando v-for e {{ ... }}.
 */
window.SiteData = {
  // Links de navegação usados no Cabeçalho (Navbar) e no Rodapé (Footer)
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Blog', href: '#blog' }
  ],

  // Lista dos 5 serviços exibidos na seção "Nossos Serviços"
  services: [
    {
      id: 1,
      icon: 'hexagon',
      title: 'Web Apps',
      description: 'Somos especializados na criação de sistemas, sites e apps.'
    },
    {
      id: 2,
      icon: 'layers',
      title: 'Consultorias',
      description: 'Oferecemos consultorias personalizadas e implementações tecnológicas com o objetivo de otimizar o seu negócio.'
    },
    {
      id: 3,
      icon: 'design',
      title: 'Design',
      description: 'Criamos designs únicos e funcionais de acordo com a identidade visual do seu negócio.'
    },
    {
      id: 4,
      icon: 'cloud-api',
      title: 'APIs, Integrações e Banco de dados',
      description: 'Desenhamos e implementamos APIs e integrações para conectar seus sistemas e bancos de dados.'
    },
    {
      id: 5,
      icon: 'social',
      title: 'Midias Sociais',
      description: 'Criamos e gerenciamos perfis nas principais mídias sociais, conectando seu público-alvo.'
    }
  ],

  // Categorias de filtro do Portfólio
  portfolioCategories: ['Todos', 'E-commerce', 'SaaS / Web', 'Ferramentas', 'Portfólio'],

  // Lista dos projetos exibidos na seção "Portfólio"
  projects: [
    {
      id: 1,
      title: 'Shop.You',
      description: 'Loja virtual para vendas online.',
      category: 'E-commerce',
      bannerType: 'shopyou',
      bannerBg: 'bg-gradient-to-br from-[#131926] via-[#192132] to-blue-950/50',
      fullContent: 'Plataforma de e-commerce minimalista e responsiva desenvolvida para vendas online com gestão de catálogo, carrinho inteligente e checkout otimizado.',
      techs: ['Vue.js', 'Tailwind CSS', 'Node.js', 'API REST']
    },
    {
      id: 2,
      title: 'Card.You',
      description: 'Cartão de visitas virtual.',
      category: 'SaaS / Web',
      bannerType: 'cardyou',
      bannerBg: 'bg-gradient-to-br from-[#131926] to-[#192132]',
      fullContent: 'Cartão de visitas virtual interativo (Card.tec) com links diretos, QR Code compartilhável e identidade visual personalizada.',
      techs: ['Vue.js', 'Tailwind CSS', 'PWA']
    },
    {
      id: 3,
      title: 'Start You',
      description: 'Página Inicial Customizável.',
      category: 'SaaS / Web',
      bannerType: 'startyou',
      bannerBg: 'bg-gradient-to-br from-slate-900 via-[#131926] to-blue-950/60',
      fullContent: 'Página inicial customizável (Start tec) com atalhos rápidos, organização por categorias e interface dark moderna para produtividade.',
      techs: ['Vue 3', 'JavaScript', 'LocalStorage']
    },
    {
      id: 4,
      title: 'Teste Tudo',
      description: 'Plataforma de teste de hardware de computadores e celulares.',
      category: 'Ferramentas',
      bannerType: 'testetudo',
      bannerBg: 'bg-gradient-to-br from-[#131926] via-[#192132] to-blue-900/30',
      fullContent: 'Plataforma web para testar teclado, mouse, tela, áudio, microfone, câmera e sensores de computadores e celulares diretamente no navegador.',
      techs: ['Web APIs', 'Vue.js', 'HTML5']
    },
    {
      id: 5,
      title: 'Phelipe Curty',
      description: 'Portifólio, Experiência e Currículo.',
      category: 'Portfólio',
      bannerType: 'phelipe',
      bannerBg: 'bg-[#131926]',
      fullContent: 'Portfólio profissional com apresentação de trajetória, projetos desenvolvidos, habilidades técnicas e currículo interativo.',
      techs: ['Vue.js', 'Tailwind CSS', 'SVG']
    }
  ],

  // Lista de artigos exibidos na seção "Blog e Notícias"
  blogPosts: [
    {
      id: 1,
      title: 'A Inteligência Artificial está mud...',
      fullTitle: 'A Inteligência Artificial está mudando a TI',
      excerpt: 'A IA está elevando o TI de área operacio...',
      author: 'Phelipe Curty',
      date: '14/01/2026',
      tag: 'Inteligência Artificial',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
      fallbackText: 'IA+na+TI',
      fullContent: 'A IA está elevando o TI de área operacional para estratégica. Com automação de processos, análise preditiva e copilotos inteligentes, as equipes de tecnologia passaram a liderar a inovação e a geração direta de valor para os negócios.'
    },
    {
      id: 2,
      title: 'Cibersegurança pode se tornar',
      fullTitle: 'Cibersegurança pode se tornar o maior desafio da era da IA',
      excerpt: 'A IA está impulsionando a cibersegurança...',
      author: 'Phelipe Curty',
      date: '14/01/2026',
      tag: 'Cibersegurança',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
      fallbackText: 'Ciberseguranca',
      fullContent: 'A IA está impulsionando a cibersegurança com detecção preditiva de ameaças em tempo real, mas também exige arquiteturas resilientes, autenticação robusta e monitoramento contínuo contra ataques automatizados.'
    },
    {
      id: 3,
      title: 'Execute com atalhos de teclado',
      fullTitle: 'Execute com atalhos de teclado',
      excerpt: 'Execute com atalhos de teclado',
      author: 'Phelipe Curty',
      date: '07/01/2026',
      tag: 'Produtividade',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
      fallbackText: 'Atalhos+de+Teclado',
      fullContent: 'Aprenda a configurar e utilizar atalhos de teclado personalizados no seu ambiente de desenvolvimento para executar tarefas repetitivas com agilidade e manter o fluxo de trabalho contínuo.'
    },
    {
      id: 4,
      title: 'Principais FrameWorks do Merc...',
      fullTitle: 'Principais FrameWorks do Mercado',
      excerpt: 'Conheça os principais frameworks e suas ...',
      author: 'Phelipe Curty',
      date: '19/08/2025',
      tag: 'Desenvolvimento',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
      fallbackText: 'Frameworks',
      fullContent: 'Conheça os principais frameworks e suas características para desenvolvimento web moderno, incluindo Vue.js, React, Angular e Node.js, entendendo quando aplicar cada solução.'
    },
    {
      id: 5,
      title: 'Salve Comandos de Terminal',
      fullTitle: 'Salve Comandos de Terminal',
      excerpt: 'Execute com atalhos de teclado',
      author: 'Phelipe Curty',
      date: '23/01/2025',
      tag: 'Terminal & CLI',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
      fallbackText: 'Comandos+Terminal',
      fullContent: 'Organize e salve seus comandos de terminal mais utilizados com aliases e atalhos rápidos para acelerar rotinas de Git, servidores e deploy.'
    }
  ],

  // Opções de serviço para o formulário de contato
  serviceOptions: [
    'Web Apps',
    'Consultorias',
    'Design',
    'APIs, Integrações e Banco de dados',
    'Midias Sociais'
  ]
};
