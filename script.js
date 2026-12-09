
//==========================================================================
// DADOS DE CADA ACESSÓRIO (VITRINE ESTILO "THE OUTFIT" DA 1ª IMAGEM)
// ==========================================================================
const categoriesData = {
    "capacetes": {
        num: "01",
        bigTitle: "THE<br>CAPACETES",
        breadcrumb: "CAPACETES",
        tagline: "Cuide da sua proteção e estilo nas pistas e ruas",
        desc: "Linha completa de capacetes esportivos, articulados e urbanos com certificação máxima, aerodinâmica avançada e visor antirrisco.",
        img: "img/capacete.jpg.jpeg",
        subMenu: ["ESPORTIVOS", "ARTICULADOS", "ABERTOS / URBANO", "VISEIRAS & PEÇAS"],
        sideNote: "Proteção de alto impacto com conforto térmico e design agressivo.",
        products: [
            { 
                name: "Capacete Esportivo Pro", 
                info: "Casco aerodinâmico, entrada de ar frontal e viseira cristal.", 
                img: "img/capacete2.jpg",   // <-- COLOQUE A FOTO DO PRODUTO 1 AQUI
                tag: "ALTA PERFORMANCE" 
            },
            { 
                name: "Capacete Articulado Tour", 
                info: "Abertura frontal prática com óculos solar interno integrado.", 
                img: "img/capacete3.jpg",  // <-- COLOQUE A FOTO DO PRODUTO 2 AQUI
                tag: "CONFORTO URBANO" 
            },
            { 
                name: "Capacete Off-Road / Cross", 
                info: "Pala ajustável e ventilação reforçada para trilha e terra.", 
                img: "img/capacete4.jpg",  // <-- COLOQUE A FOTO DO PRODUTO 3 AQUI
                tag: "LINHA ADVENTURE" 
            }
        ]
        
    },
    "kit-relacao": {
        num: "02",
        bigTitle: "THE<br>KIT RELAÇÃO",
        breadcrumb: "KIT RELAÇÃO & TRANSMISSÃO",
        tagline: "Transferência máxima de potência para sua moto",
        desc: "Correntes com retentor O-Ring/X-Ring, coroas e pinhões em aço temperado 1045 para baixa, média e alta cilindrada.",
        img: "img/acessorio2.jpg",
        subMenu: ["COM RETENTOR", "AÇO 1045 REFORÇADO", "CORRENTES GOLD", "COROAS & PINHÕES"],
        sideNote: "Durabilidade superior e encaixe preciso para uso diário ou estrada.",
        products: [
           { 
                name: "Kit Relação Aço 1045", 
                info: "Conjunto completo para motos de 125cc a 300cc com alta resistência.", 
                img: "img/acessorio.jpg",   // <-- COLOQUE A FOTO DO PRODUTO 1 AQUI
                tag: "MAIS VENDIDO" 
            },
            { 
                name: "Kit Relação c/ Retentor", 
                info: "Menor ruído, lubrificação duradoura e vida útil estendida.", 
                img: "img/acessorio2.jpg",     // <-- COLOQUE A FOTO DO PRODUTO 2 AQUI
                tag: "ALTA DURABILIDADE" 
            },
            { 
                name: "Corrente Racing Gold", 
                info: "Acabamento dourado reforçado para média e alta cilindrada.", 
                img: "img/acessorio3.jpg",     // <-- COLOQUE A FOTO DO PRODUTO 3 AQUI
                tag: "LINHA SPORT" 
            }
        ]
    },
    "oleos": {
        num: "03",
        bigTitle: "THE<br>LUBRIFICANTES",
        breadcrumb: "ÓLEOS & LUBRIFICANTES",
        tagline: "Proteção térmica extrema para o coração da sua moto",
        desc: "Trabalhamos com óleos 100% sintéticos, semissintéticos, filtros originais e lubrificantes de corrente das melhores marcas.",
        img: "img/acessorio3.jpg",
        subMenu: ["100% SINTÉTICO", "SEMISSINTÉTICO", "FILTROS DE ÓLEO/AR", "CHAIN LUBE"],
        sideNote: "Mantenha a troca em dia e evite desgaste prematuro do motor.",
        products: [
            { 
                name: "Óleo 10W30 / 10W40 Sintético", 
                info: "Motul, Mobil e Yamalube para máxima proteção em altas rotações.", 
                img: "img/os1.jpg",   // <-- COLOQUE A FOTO DO PRODUTO 1 AQUI
                tag: "ORIGINAL" 
            },
            { 
                name: "Kit Revisão Óleo + Filtro", 
                info: "Combo completo com filtro de óleo e anel de vedação.", 
                img: "img/os2.jpg",        // <-- COLOQUE A FOTO DO PRODUTO 2 AQUI
                tag: "COMBO REVISÃO" 
            },
            { 
                name: "Lubrificante de Corrente", 
                info: "Spray de alta aderência que não respinga na roda.", 
                img: "img/os3.jpg",        // <-- COLOQUE A FOTO DO PRODUTO 3 AQUI
                tag: "MANUTENÇÃO" 
            }
        ]
    },
    "freios-pneus": {
        num: "04",
        bigTitle: "THE<br>FREIOS & PNEUS",
        breadcrumb: "FREIOS & PNEUS",
        tagline: "Controle absoluto e aderência em qualquer curva",
        desc: "Pastilhas sinterizadas, lonas, discos de freio e pneus para cidade, estrada ou pista seca e molhada.",
        img: "img/pneu.jpeg",
        subMenu: ["PASTILHAS DE FREIO", "DISCOS & LONAS", "PNEUS STREET", "CÂMARAS DE AR"],
        sideNote: "Frenagem segura e estabilidade garantida em todas as condições.",
        products: [
            { 
                name: "Pastilhas de Freio Dianteira/Traseira", 
                info: "Frenagem silenciosa e precisa sem danificar o disco.", 
                img: "img/fp1.jpg",   // <-- COLOQUE A FOTO DO PRODUTO 1 AQUI
                tag: "SEGURANÇA" 
            },
            { 
                name: "Pneus Urbanos & Esportivos", 
                info: "Medidas originais com excelente rendimento quilométrico.", 
                img: "img/fp2.jpg",  // <-- COLOQUE A FOTO DO PRODUTO 2 AQUI
                tag: "PRONTA ENTREGA" 
            },
            { 
                name: "Discos de Freio Ventilados", 
                info: "Dissipação rápida de calor para frenagens intensas.", 
                img: "img/fp3.jpg",  // <-- COLOQUE A FOTO DO PRODUTO 3 AQUI
                tag: "ALTA PRECISÃO" 
            }
        ]
    },
    "acessorios-gerais": {
        num: "05",
        bigTitle: "THE<br>ACESSÓRIOS",
        breadcrumb: "BAÚS, LUVAS & ACESSÓRIOS",
        tagline: "Equipe sua moto com praticidade e visual agressivo",
        desc: "Baús reforçados, suportes de celular, retrovisores esportivos, manoplas, capas de chuva e protetores de carenagem.",
        img: "img/luvas.jpeg",
        subMenu: ["BAÚS & BAGAGEIROS", "LUVAS & CAPAS", "RETROVISORES", "PROTETORES / SLIDERS"],
        sideNote: "Tudo para o conforto do motociclista no trabalho ou viagem.",
        products: [
           { 
                name: "Baús 28L a 45L c/ Base", 
                info: "Trava reforçada e espaço ideal para capacete e mochila.", 
                img: "img/ag1.jpg",   // <-- COLOQUE A FOTO DO PRODUTO 1 AQUI
                tag: "PRATICIDADE" 
            },
            { 
                name: "Luvas & Capas de Chuva", 
                info: "Proteção impermeável e luvas com proteção nos dedos.", 
                img: "img/ag2.jpg", // <-- COLOQUE A FOTO DO PRODUTO 2 AQUI
                tag: "DIA A DIA" 
            },
            { 
                name: "Retrovisores & Manoplas", 
                info: "Design esportivo e acabamento em alumínio anodizado.", 
                img: "img/ag3.jpg", // <-- COLOQUE A FOTO DO PRODUTO 3 AQUI
                tag: "ESTILO" 
            }
        ]
    }
};

const categoryKeys = Object.keys(categoriesData);
let currentCategoryIndex = 0;

const mainLandingView = document.getElementById("main-landing-view");
const accessoryPage = document.getElementById("pagina-vitrine-acessorio");

// Preenche os dados da vitrine
function renderCategory(catKey) {
    const data = categoriesData[catKey];
    if (!data) return;

    currentCategoryIndex = categoryKeys.indexOf(catKey);

    document.getElementById("cat-number").textContent = data.num;
    document.getElementById("cat-big-title").innerHTML = data.bigTitle;
    document.getElementById("cat-tagline").textContent = data.tagline;
    document.getElementById("cat-desc").textContent = data.desc;
    document.getElementById("dash-cat-name").textContent = data.breadcrumb;
    document.getElementById("path-cat-label").textContent = data.breadcrumb;
    document.getElementById("dash-num").textContent = data.num;
    document.getElementById("dash-side-desc").textContent = data.sideNote;

    const heroImg = document.getElementById("cat-hero-img");
    if (heroImg) {
        heroImg.src = data.img;
        heroImg.alt = data.breadcrumb;
    }

    const subList = document.getElementById("dash-sub-list");
    subList.innerHTML = data.subMenu
        .map((item, idx) => `<li class="${idx === 0 ? "active" : ""}">${item}</li>`)
        .join("");

    const cardsContainer = document.getElementById("dash-cards-container");
    cardsContainer.innerHTML = data.products
        .map(prod => {
            const whatsMsg = encodeURIComponent(`Olá Moto Nacional! Vi o item "${prod.name}" na categoria ${data.breadcrumb} e gostaria de cotar.`);
            return `
                <div class="sq-product-card">
                    <div class="sq-card-visual">
                        <img src="${prod.img}" alt="${prod.name}">
                    </div>
                    <h3>${prod.name}</h3>
                    <p>${prod.info}</p>
                    <div class="sq-card-footer">
                        <span class="sq-tag">${prod.tag}</span>
                        <a href="https://wa.me/5515999999999?text=${whatsMsg}" target="_blank" class="sq-details-link">
                            COTAR <i class="fas fa-chevron-right"></i>
                        </a>
                    </div>
                </div>
            `;
        })
        .join("");

    const ctaBtn = document.getElementById("dash-cta-btn");
    ctaBtn.href = `https://wa.me/5515999999999?text=${encodeURIComponent("Olá Moto Nacional! Quero cotar itens da linha: " + data.breadcrumb)}`;

    document.querySelectorAll(".idx-item").forEach(idx => {
        idx.classList.toggle("active", idx.dataset.cat === catKey);
    });
}

// Abre a página dedicada da vitrine ao clicar no nome do acessório
function openAccessoryPage(catKey) {
    renderCategory(catKey);
    mainLandingView.classList.add("hidden-page");
    accessoryPage.classList.remove("hidden-page");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Volta para a tela principal (lista de acessórios)
function closeAccessoryPage() {
    accessoryPage.classList.add("hidden-page");
    mainLandingView.classList.remove("hidden-page");
    document.getElementById("selecao-acessorios").scrollIntoView({ behavior: "smooth" });
}

// Eventos nos botões de nome dos acessórios
document.querySelectorAll(".acc-name-item").forEach(button => {
    button.addEventListener("click", () => {
        openAccessoryPage(button.dataset.category);
    });
});

// Botão de voltar
document.getElementById("btn-back-categories").addEventListener("click", closeAccessoryPage);

// Links do menu superior/rodapé voltam para a view principal se estiver na página do acessório
document.querySelectorAll(".nav-link-reset").forEach(link => {
    link.addEventListener("click", () => {
        if (!accessoryPage.classList.contains("hidden-page")) {
            accessoryPage.classList.add("hidden-page");
            mainLandingView.classList.remove("hidden-page");
        }
        document.getElementById("nav-menu").classList.remove("active");
    });
});

// Navegação dentro da vitrine (números 01..05 e setas < >)
document.querySelectorAll(".idx-item").forEach(item => {
    item.addEventListener("click", () => renderCategory(item.dataset.cat));
});

document.getElementById("dash-prev").addEventListener("click", () => {
    currentCategoryIndex = (currentCategoryIndex - 1 + categoryKeys.length) % categoryKeys.length;
    renderCategory(categoryKeys[currentCategoryIndex]);
});

document.getElementById("dash-next").addEventListener("click", () => {
    currentCategoryIndex = (currentCategoryIndex + 1) % categoryKeys.length;
    renderCategory(categoryKeys[currentCategoryIndex]);
});

// Menu mobile
document.getElementById("menu-toggle").addEventListener("click", () => {
    document.getElementById("nav-menu").classList.toggle("active");
});

// ==========================================================================
// 1. INDICADOR DE SCROLL DINÂMICO (CONTA-GIROS 01 A 04)
// ==========================================================================
window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? scrollTop / docHeight : 0;

    const thumb = document.querySelector(".scroll-thumb");
    const firstSpan = document.querySelector(".hero-scroll-indicator span:first-child");

    if (thumb) {
        // Move a barrinha laranja dentro da trilha de 70px
        const maxMove = 46; // 70px da trilha - 24px do thumb
        thumb.style.transform = `translateY(${scrollPercent * maxMove}px)`;
    }

    if (firstSpan) {
        const currentStep = Math.min(4, Math.max(1, Math.ceil(scrollPercent * 4)));
        firstSpan.textContent = `0${currentStep}`;
    }
});

// ==========================================================================
// 2. EFEITO 3D TILT NOS CARDS (VITRINE E AVALIAÇÕES)
// ==========================================================================
document.addEventListener("mousemove", (e) => {
    const cards = document.querySelectorAll(".sq-product-card, .review-box");
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Só aplica se o mouse estiver sobre o card
        if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -6; // Inclinação vertical
            const rotateY = ((x - centerX) / centerX) * 6;  // Inclinação horizontal
            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        } else {
            card.style.transform = "";
        }
    });
});

// ==========================================================================
// 3. SUBMENU DA VITRINE CLICÁVEL COM ANIMAÇÃO NOS CARDS
// ==========================================================================
document.getElementById("dash-sub-list").addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
        // Troca o item ativo
        document.querySelectorAll("#dash-sub-list li").forEach(li => li.classList.remove("active"));
        e.target.classList.add("active");

        // Anima os cards dando um "salto" visual para indicar atualização
        const cards = document.querySelectorAll(".sq-product-card");
        cards.forEach((card, index) => {
            card.style.opacity = "0";
            card.style.transform = "translateY(15px)";
            setTimeout(() => {
                card.style.opacity = "1";
                card.style.transform = "translateY(0)";
            }, 80 * (index + 1));
        });
    }
});

// ==========================================================================
// 4. PARALLAX SUTIL NA MOTO DO HERO AO MOVER O MOUSE
// ==========================================================================
const heroSection = document.querySelector(".moto-hero");
const heroBg = document.querySelector(".hero-bg-image");

if (heroSection && heroBg) {
    heroSection.addEventListener("mousemove", (e) => {
        const moveX = (e.clientX / window.innerWidth - 0.5) * -15;
        const moveY = (e.clientY / window.innerHeight - 0.5) * -15;
        heroBg.style.backgroundPosition = `calc(50% + ${moveX}px) calc(50% + ${moveY}px)`;
    });
}