(function (global) {
  const data = {
    menuItems: [
      { name: 'Home', href: '#home' },
      { name: 'Serviços', href: '#services' },
      { name: 'Portfolio', href: '#portfolio' }
    ],
    count: [
      {
        icon: 'ph-star',
        value: '5',
        description: 'Anos de experiência'
      },
      {
        icon: 'ph-users-three',
        value: '15+',
        description: 'Clientes'
      },
      {
        icon: 'ph-briefcase',
        value: '50+',
        description: 'Projetos'
      }
    ],
    Progress: [
      { title: 'UX Research and Testing', Progress: 95 },
      { title: 'Product Management', Progress: 84 },
      { title: 'UI & Visual Design', Progress: 90 }
    ],
    Servicebox: [
      {
        icon: 'ph-code',
        title: 'Web Apps',
        description: 'Somos especializados na criação de sistemas, sites e apps.'
      },
      {
        icon: 'ph-stack',
        title: 'Consultorias',
        description: 'Oferecemos consultorias personalizadas e implementações tecnológicas com o objetivo de otimizar o seu negócio.'
      },
      {
        icon: 'ph-share-network',
        title: 'Mídias Sociais',
        description: 'Criamos e gerenciamos perfis nas principais mídias sociais, conectando seu público-alvo.'
      },
      {
        icon: 'ph-palette',
        title: 'Design',
        description: 'Criamos designs únicos e funcionais de acordo com a identidade visual do seu negócio.'
      },
      {
        icon: 'ph-cloud',
        title: 'APIs, Integrações e Banco de dados',
        description: 'Desenhamos e implementamos APIs e integrações para conectar seus sistemas e bancos de dados.'
      }
    ],
    portfolioinfo: [
      {
        image: '/images/portfolio/habilidade.svg',
        alt: 'Portfolio',
        title: 'Habilidade.Tech',
        slug: 'https://habilidade.you.tec.br/',
        info: 'Plataforma de educação.',
        Class: 'md:mt-0'
      },
      {
        image: '/images/portfolio/cardapio.svg',
        alt: 'Cardápio Virtual',
        title: 'Cardápio Virtual',
        slug: 'https://cardapio.you.tec.br/',
        info: 'Cardápio virtual para restaurantes.',
        Class: 'md:mt-24'
      },
      {
        image: '/images/portfolio/shopyou.png',
        alt: 'Shop.You',
        title: 'Shop.You',
        slug: 'https://shop.you.tec.br/',
        info: 'Loja virtual para vendas online.',
        Class: 'md:mt-24'
      },
      {
        image: '/images/portfolio/card.svg',
        alt: 'Card.You',
        title: 'Card.You',
        slug: 'https://card.you.tec.br',
        info: 'Cartão de visitas virtual.',
        Class: 'md:mt-0'
      },
      {
        image: '/images/portfolio/start.svg',
        alt: 'Start',
        title: 'StartYou',
        slug: 'https://start.you.tec.br',
        info: 'Página Inicial Customizável.',
        Class: 'md:mt-24'
      },
      {
        image: '/images/portfolio/phelipecurty.png',
        alt: 'Phelipe Curty',
        title: 'Phelipe Curty',
        slug: 'https://phelipecurty.vercel.app',
        info: 'Portifólio, Experiência e Currículo.',
        Class: 'md:mt-24'
      },
      {
        image: '/images/portfolio/testetudo.svg',
        alt: 'Teste Tudo',
        title: 'Teste Tudo',
        slug: 'https://testetudo.you.tec.br/',
        info: 'Plataforma de teste de hardware de computadores e celulares.',
        Class: 'md:mt-0'
      }
    ]
  };

  if (!global.curty) {
    throw new Error('Os dados do site precisam ser carregados após curty.js');
  }

  global.curty.data = data;
})(window);
