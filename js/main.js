// ========================================
// Projetos
// ========================================
const projetos = [
    {
        id: 1,
        titulo: "Plataforma Web Responsiva",
        descricao: "Aplicação web moderna com design adaptável, focada em performance e acessibilidade.",
        tecnologias: ["HTML5", "CSS3", "JavaScript"],
        githubLink: "https://github.com/osananleal2017-cloud",
        demoLink: null,
        icone: "🌐"
    },
    {
        id: 2,
        titulo: "Painel de Gestão",
        descricao: "Dashboard completo com métricas em tempo real, gráficos interativos e relatórios automatizados.",
        tecnologias: ["React", "Node.js", "MongoDB"],
        githubLink: "https://github.com/osananleal2017-cloud",
        demoLink: null,
        icone: "📊"
    },
    {
        id: 3,
        titulo: "Loja Virtual",
        descricao: "E-commerce completo com checkout integrado, gestão de produtos e painel administrativo.",
        tecnologias: ["JavaScript", "CSS3", "API"],
        githubLink: "https://github.com/osananleal2017-cloud",
        demoLink: null,
        icone: "🛒"
    },
    {
        id: 4,
        titulo: "Landing Page Premium",
        descricao: "Página institucional com animações elegantes, otimizada para conversão e mecanismos de busca.",
        tecnologias: ["HTML5", "CSS3", "JavaScript"],
        githubLink: "https://github.com/osananleal2017-cloud",
        demoLink: null,
        icone: "🏛️"
    },
    {
        id: 5,
        titulo: "API RESTful",
        descricao: "Serviço back-end escalável com autenticação segura, documentação e testes automatizados.",
        tecnologias: ["Node.js", "Express", "PostgreSQL"],
        githubLink: "https://github.com/osananleal2017-cloud",
        demoLink: null,
        icone: "⚙️"
    },
    {
        id: 6,
        titulo: "Painel de Analytics",
        descricao: "Visualização de dados com gráficos interativos, filtros avançados e exportação de relatórios.",
        tecnologias: ["React", "Chart.js", "API"],
        githubLink: "https://github.com/osananleal2017-cloud",
        demoLink: null,
        icone: "📈"
    }
];

// ========================================
// Renderizar Projetos
// ========================================
function renderizarProjetos() {
    const container = document.getElementById('projetosContainer');
    if (!container) return;
    
    container.innerHTML = '';
    projetos.forEach(projeto => {
        const card = document.createElement('div');
        card.className = 'projeto-card';
        card.innerHTML = `
            <div class="projeto-header">
                <span class="projeto-icone">${projeto.icone}</span>
            </div>
            <div class="projeto-conteudo">
                <h3 class="projeto-titulo">${projeto.titulo}</h3>
                <p class="projeto-descricao">${projeto.descricao}</p>
                <div class="projeto-tecnologias">
                    ${projeto.tecnologias.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="projeto-links">
                    ${projeto.githubLink ? `<a href="${projeto.githubLink}" target="_blank" rel="noopener" class="projeto-link"><i class="fab fa-github"></i> GitHub</a>` : ''}
                    ${projeto.demoLink ? `<a href="${projeto.demoLink}" target="_blank" rel="noopener" class="projeto-link"><i class="fas fa-external-link-alt"></i> Demo</a>` : ''}
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// ========================================
// Menu Mobile
// ========================================
function inicializarMenu() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');
    
    if (!toggle || !menu) return;
    
    toggle.addEventListener('click', () => {
        menu.classList.toggle('active');
        toggle.classList.toggle('active');
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active');
            toggle.classList.remove('active');
        });
    });
    
    // Fechar menu clicando fora
    document.addEventListener('click', (e) => {
        if (!menu.contains(e.target) && !toggle.contains(e.target)) {
            menu.classList.remove('active');
            toggle.classList.remove('active');
        }
    });
}

// ========================================
// Header Scroll
// ========================================
function inicializarHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;
    
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });
}

// ========================================
// Smooth Scroll
// ========================================
function inicializarSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#' || href === '') return;
            
            e.preventDefault();
            const target = document.getElementById(href.substring(1));
            if (target) {
                const offset = 80;
                const pos = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: pos, behavior: 'smooth' });
            }
        });
    });
}

// ========================================
// Animação das Barras de Habilidade
// ========================================
function inicializarBarras() {
    const barras = document.querySelectorAll('.hab-progresso');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const barra = entry.target;
                const width = barra.getAttribute('data-width');
                barra.style.width = width + '%';
                observer.unobserve(barra);
            }
        });
    }, { threshold: 0.3 });
    
    barras.forEach(barra => observer.observe(barra));
}

// ========================================
// Formulário
// ========================================
function inicializarFormulario() {
    const form = document.getElementById('contatoForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nome = document.getElementById('nome').value;
        alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);
        form.reset();
    });
}

// ========================================
// Init
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    renderizarProjetos();
    inicializarMenu();
    inicializarHeaderScroll();
    inicializarSmoothScroll();
    inicializarBarras();
    inicializarFormulario();
});
