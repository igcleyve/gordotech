// ATENÇÃO: Substitua pelo número real da assistência (DDD + Número)
const NUMERO_WHATSAPP = "5579996522891"; 

const produtos = [
    {
        id: 1,
        nome: "iPhone 13 128GB - Seminovo",
        preco: "R$ 2.800,00",
        imagem: "https://images.unsplash.com/photo-1512054502232-10a0a035d672?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 2,
        nome: "Samsung Galaxy S23 Ultra",
        preco: "R$ 4.500,00",
        imagem: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 3,
        nome: "AirPods Pro (2ª Geração)",
        preco: "R$ 1.200,00",
        imagem: "https://helios-i.mashable.com/imagery/articles/06p5PGAjzDSZysaktotmIwr/hero-image.fill.size_1200x675.v1699805275.jpg"
    },
    {
        id: 4,
        nome: "Capa Anti-Impacto Premium",
        preco: "R$ 49,90",
        imagem: "https://images.unsplash.com/photo-1601593346740-925612772716?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 5,
        nome: "Powerbank 10.000mAh",
        preco: "R$ 120,00",
        imagem: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 6,
        nome: "Headset Gamer com Microfone",
        preco: "R$ 250,00",
        imagem: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    }
];

function renderizarProdutos() {
    const containerVitrine = document.getElementById('lista-produtos');
    
    produtos.forEach(produto => {
        const mensagem = `Olá, vim pelo site! Tenho interesse no produto: *${produto.nome}* (${produto.preco}).`;
        const linkWhatsApp = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

        const cardHTML = `
            <div class="card">
                <img src="${produto.imagem}" alt="${produto.nome}">
                <h3>${produto.nome}</h3>
                <p class="preco">${produto.preco}</p>
                <a href="${linkWhatsApp}" target="_blank" class="btn-whatsapp-produto">Comprar</a>
            </div>
        `;
        containerVitrine.innerHTML += cardHTML;
    });
}

function configurarLinksWhatsApp() {
    const btnFlutuante = document.getElementById('btn-whatsapp-geral');
    if (btnFlutuante) {
        const msgGeral = "Olá! Vim pelo site da Gordo Tech e gostaria de tirar uma dúvida.";
        btnFlutuante.href = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(msgGeral)}`;
    }
}

function configurarFormulario() {
    const formOrcamento = document.getElementById('form-orcamento');
    
    if (formOrcamento) {
        formOrcamento.addEventListener('submit', function(evento) {
            evento.preventDefault();
            
            const nome = document.getElementById('cliente-nome').value;
            const problema = document.getElementById('cliente-problema').value;
            
            const mensagem = `Olá, me chamo *${nome}* e vim pelo site.\n\n*Gostaria de um orçamento para o seguinte caso:* \n${problema}`;
            const linkWhatsApp = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
            
            window.open(linkWhatsApp, '_blank');
        });
    }
}

function iniciarAnimacoesScroll() {
    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visivel');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const elementosAnimados = document.querySelectorAll('.fade-in');
    elementosAnimados.forEach(el => observer.observe(el));
}

function configurarMenuMobile() {
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

function configurarBotaoVoltar() {
    const btnVoltar = document.getElementById('btn-voltar-topo');
    if (btnVoltar) {
        btnVoltar.addEventListener('click', function(evento) {
            evento.preventDefault(); 
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

window.onload = () => {
    renderizarProdutos();
    configurarLinksWhatsApp();
    configurarFormulario();
    iniciarAnimacoesScroll();
    configurarMenuMobile();
    configurarBotaoVoltar();
};