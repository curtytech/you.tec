/**
 * Inicialização do App Vue 3 (via CDN)
 * ------------------------------------
 * 1. Carrega os arquivos HTML de cada componente em ./src/components/
 * 2. Conecta os dados de window.SiteData (src/data/siteData.js)
 * 3. Disponibiliza os dados e ações para todos os componentes via provide/inject
 */
const { createApp, ref, computed, provide, inject, onMounted, onUnmounted } = Vue;

// Mapa didático: nome da tag HTML -> arquivo HTML do componente
const COMPONENT_FILES = [
  { tag: 'site-navbar', file: './src/components/Navbar.html' },
  { tag: 'site-hero', file: './src/components/Hero.html' },
  { tag: 'site-services', file: './src/components/Services.html' },
  { tag: 'site-projects', file: './src/components/Projects.html' },
  { tag: 'site-blog', file: './src/components/Blog.html' },
  { tag: 'site-footer', file: './src/components/Footer.html' },
  { tag: 'site-detail-modal', file: './src/components/DetailModal.html' },
  { tag: 'site-contact-modal', file: './src/components/ContactModal.html' },
  { tag: 'site-back-to-top', file: './src/components/BackToTop.html' },
  { tag: 'site-toast', file: './src/components/Toast.html' }
];

// Carrega o HTML de um componente e devolve um componente Vue pronto
async function loadHtmlComponent(tag, filePath) {
  const response = await fetch(filePath);
  if (!response.ok) {
    throw new Error(`Falha ao carregar ${filePath} (HTTP ${response.status})`);
  }

  const template = await response.text();
  return {
    tag,
    definition: {
      template,
      setup() {
        // Todos os componentes recebem os dados e ações compartilhadas
        return inject('site');
      }
    }
  };
}

async function initSiteApp() {
  const data = window.SiteData;

  try {
    // 1. Baixa todos os templates HTML em paralelo antes de montar a página
    const loadedComponents = await Promise.all(
      COMPONENT_FILES.map(({ tag, file }) => loadHtmlComponent(tag, file))
    );

    // 2. Cria a aplicação Vue principal
    const app = createApp({
      setup() {
        // Estado de navegação e rolagem
        const mobileMenuOpen = ref(false);
        const isScrolled = ref(false);
        const showScrollTop = ref(false);

        // Listas vindas de src/data/siteData.js
        const navLinks = data.navLinks;
        const services = ref(data.services);
        const portfolioCategories = data.portfolioCategories;
        const projects = ref(data.projects);
        const blogPosts = ref(data.blogPosts);
        const serviceOptions = data.serviceOptions;

        // Filtro do Portfólio
        const selectedCategory = ref('Todos');
        const filteredProjects = computed(() => {
          if (selectedCategory.value === 'Todos') return projects.value;
          return projects.value.filter(project => project.category === selectedCategory.value);
        });

        // Controle "Ver mais" do Blog
        const showAllPosts = ref(true);
        const visibleBlogPosts = computed(() => {
          return showAllPosts.value ? blogPosts.value : blogPosts.value.slice(0, 3);
        });

        // Modais e Notificação Toast
        const activeModal = ref(null);
        const selectedItem = ref(null);
        const selectedType = ref('project');
        const toastMessage = ref('');
        let toastTimer = null;

        const contactForm = ref({
          name: '',
          contact: '',
          service: 'Web Apps',
          message: ''
        });

        const showToast = (msg) => {
          toastMessage.value = msg;
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => {
            toastMessage.value = '';
          }, 3500);
        };

        const openDetailModal = (item, type) => {
          selectedItem.value = item;
          selectedType.value = type;
          activeModal.value = 'detail';
        };

        const openContactModal = (subject = '') => {
          if (subject) {
            contactForm.value.message = `Olá! Tenho interesse em: ${subject}.`;
          }
          activeModal.value = 'contact';
        };

        const closeModal = () => {
          activeModal.value = null;
        };

        const submitContactForm = () => {
          showToast(`Obrigado, ${contactForm.value.name}! Mensagem enviada.`);
          contactForm.value = { name: '', contact: '', service: 'Web Apps', message: '' };
          closeModal();
        };

        const copyEmail = async () => {
          const email = 'curtytech@gmail.com';
          try {
            if (navigator.clipboard && window.isSecureContext) {
              await navigator.clipboard.writeText(email);
            } else {
              const tempInput = document.createElement('input');
              tempInput.value = email;
              document.body.appendChild(tempInput);
              tempInput.select();
              document.execCommand('copy');
              document.body.removeChild(tempInput);
            }
            showToast(`E-mail copiado: ${email}`);
          } catch (e) {
            showToast(`E-mail: ${email}`);
          }
        };

        const handleImageError = (event, text) => {
          event.target.src = `https://placehold.co/800x450/192132/60a5fa?text=${encodeURIComponent(text || 'You.tec')}`;
        };

        const scrollToTop = () => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        };

        const handleScroll = () => {
          isScrolled.value = window.scrollY > 30;
          showScrollTop.value = window.scrollY > 400;
        };

        const handleKeyDown = (event) => {
          if (event.key === 'Escape' && activeModal.value) {
            closeModal();
          }
        };

        onMounted(() => {
          window.addEventListener('scroll', handleScroll);
          window.addEventListener('keydown', handleKeyDown);
          handleScroll();
        });

        onUnmounted(() => {
          window.removeEventListener('scroll', handleScroll);
          window.removeEventListener('keydown', handleKeyDown);
        });

        const site = {
          mobileMenuOpen,
          isScrolled,
          showScrollTop,
          navLinks,
          services,
          portfolioCategories,
          selectedCategory,
          filteredProjects,
          showAllPosts,
          visibleBlogPosts,
          serviceOptions,
          activeModal,
          selectedItem,
          selectedType,
          contactForm,
          toastMessage,
          openDetailModal,
          openContactModal,
          closeModal,
          submitContactForm,
          copyEmail,
          handleImageError,
          scrollToTop
        };

        provide('site', site);
        return site;
      }
    });

    // 3. Registra cada componente HTML carregado
    loadedComponents.forEach(({ tag, definition }) => {
      app.component(tag, definition);
    });

    // 4. Monta o aplicativo no #app
    app.mount('#app');
  } catch (error) {
    console.error(error);
    const appEl = document.getElementById('app');
    if (appEl) {
      appEl.removeAttribute('v-cloak');
      appEl.innerHTML = `
        <div class="min-h-screen flex items-center justify-center p-6 bg-[#131926] text-white">
          <div class="max-w-lg w-full bg-[#192132] border border-[#263147] rounded-2xl p-6 text-center space-y-3">
            <h1 class="text-xl font-bold text-blue-400">Não foi possível carregar os componentes HTML</h1>
            <p class="text-sm text-slate-300">
              Para carregar os arquivos <code>src/components/*.html</code> via <code>fetch</code>, abra este site usando um servidor local (ex.: extensão <strong>Live Server</strong> no VS Code, <code>npx serve</code> ou <code>python -m http.server</code>).
            </p>
          </div>
        </div>
      `;
    }
  }
}

initSiteApp();
