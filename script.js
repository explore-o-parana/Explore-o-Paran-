
/* =========================================================
   EXPLORE PARANÁ
   JavaScript — Interações e galerias
========================================================= */

/* =========================================================
   01. DADOS DAS GALERIAS — 29 FOTOGRAFIAS
========================================================= */

const galleryData = {

    /* -----------------------------------------------------
       NATUREZA — 5 FOTOGRAFIAS
    ----------------------------------------------------- */

    natureza: [

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Zig_Koch_Parque_Nacional_do_Iguaçu_Cataratas_do_Iguaçu_Foz_do_Iguaçu_PR_(27690977158).jpg",

            title: "Cataratas do Iguaçu",

            alt: "Cataratas do Iguaçu, fotografadas por Zig Koch",

            description: "As Cataratas do Iguaçu são um dos maiores destaques naturais do Paraná, reunindo centenas de quedas de água em meio à vegetação do Parque Nacional do Iguaçu e formando uma das paisagens mais impressionantes e reconhecidas do estado."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Parque_Estadual_do_Guartelá_Bruno_Bastos_de_Oliveira_22.jpg",

            title: "Parque Estadual do Guartelá",

            alt: "Paisagem do Parque Estadual do Guartelá",

            description: "O Parque Estadual do Guartelá abriga paisagens naturais marcantes, com grandes paredões rochosos, cânions, formações geológicas e áreas de vegetação nativa que revelam a riqueza natural dos Campos Gerais do Paraná."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Parque_Estadual_de_Vila_Velha_9.jpg",

            title: "Parque Estadual de Vila Velha",

            alt: "Formações rochosas do Parque Estadual de Vila Velha",

            description: "O Parque Estadual de Vila Velha é conhecido por suas formações rochosas de arenito, esculpidas ao longo de milhares de anos pela ação do vento, da chuva e de outros processos naturais, que deram origem a estruturas de formas curiosas e marcantes."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Parque_Estadual_Ilha_do_Mel.jpg",

            title: "Ilha do Mel",

            alt: "Paisagem natural da Ilha do Mel",

            description: "A Ilha do Mel reúne praias, trilhas em meio à vegetação nativa e paisagens preservadas, sendo um dos destinos naturais mais conhecidos do litoral paranaense."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Salto_São_Francisco_em_Prudentópolis.jpg",

            title: "Salto São Francisco",

            alt: "Salto São Francisco, em Prudentópolis",

            description: "Localizado entre os municípios de Prudentópolis, Guarapuava e Turvo, o Salto São Francisco impressiona por sua grandiosa queda de água, com aproximadamente 196 metros de altura, sendo uma das maiores cachoeiras da região Sul do Brasil."
        }

    ],

    /* -----------------------------------------------------
       HISTÓRIA — 5 FOTOGRAFIAS
    ----------------------------------------------------- */

    historia: [

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Lapa,_Pr.jpg",

            title: "Lapa, Paraná",

            alt: "Construções históricas da cidade da Lapa",

            description: "A cidade da Lapa conserva um importante patrimônio histórico, com construções antigas, ruas tradicionais e espaços que ajudam a preservar a memória de acontecimentos marcantes da história do Paraná."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Curitiba_debret.jpg",

            title: "Curitiba na obra de Debret",

            alt: "Registro artístico histórico relacionado a Curitiba",

            description: "Obras de arte e registros históricos permitem conhecer os costumes, os acontecimentos e os modos de vida de diferentes épocas, ajudando a compreender as transformações da sociedade brasileira ao longo do tempo."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/ParcialCuritiba1973.JPG",

            title: "Curitiba em 1973",

            alt: "Vista de Curitiba em 1973",

            description: "A fotografia retrata um período da história de Curitiba, registrando mudanças na paisagem urbana e mostrando aspectos de como a capital paranaense se transformou ao longo dos anos."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Terminal_Guadalupe,_Quando_Ainda_Era_Rodoviária_De_Curitiba.jpg",

            title: "Antiga rodoviária de Curitiba",

            alt: "Antiga rodoviária de Curitiba",

            description: "A imagem retrata um espaço importante para a história dos transportes em Curitiba, ajudando a compreender as mudanças na mobilidade e no desenvolvimento urbano da capital paranaense ao longo do tempo."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Antiga_Estação_Ferroviária_Curitiba_2015_(8).JPG",

            title: "Antiga Estação Ferroviária de Curitiba",

            alt: "Antiga estação ferroviária de Curitiba",

            description: "As antigas estações ferroviárias tiveram um papel importante na expansão dos transportes e na conexão entre diferentes regiões, contribuindo para o crescimento econômico e o desenvolvimento de muitas cidades paranaenses."
        }

    ],

    /* -----------------------------------------------------
       CULTURA — 5 FOTOGRAFIAS
    ----------------------------------------------------- */

    cultura: [

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/MORRETES_(Feira_de_Artesanato),_Paraná,_Brasil_by_Ude_Dalcomuni_Cit_-_panoramio.jpg",

            title: "Feira de artesanato de Morretes",

            alt: "Feira de artesanato de Morretes",

            description: "A Feira de Artesanato de Morretes reúne peças produzidas por artistas e artesãos locais, valorizando o trabalho manual, a criatividade e as tradições culturais da região."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Casa_de_Cultura_de_Missal.JPG",

            title: "Casa de Cultura de Missal",

            alt: "Casa de Cultura de Missal",

            description: "A Casa de Cultura de Missal é um espaço voltado à preservação e à valorização da identidade cultural do município, promovendo o contato com as tradições, a história e as manifestações artísticas locais."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/CWB_Olho_Niemeyer_11_2013_7268.JPG",

            title: "Museu Oscar Niemeyer",

            alt: "Museu Oscar Niemeyer em Curitiba",

            description: "Localizado em Curitiba, o espaço reúne exposições e manifestações artísticas em um ambiente que também se destaca por sua arquitetura, contribuindo para a valorização e a divulgação da arte e da cultura."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Teatro_Guaíra_in_2006_2.jpg",

            title: "Teatro Guaíra",

            alt: "Teatro Guaíra em Curitiba",

            description: "Considerado um importante espaço cultural do Paraná, o local recebe apresentações de teatro, dança e música, oferecendo ao público diferentes experiências artísticas e contribuindo para a valorização da cultura no estado."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Ópera_de_arame_-_Curitiba.jpg",

            title: "Ópera de Arame",

            alt: "Ópera de Arame em Curitiba",

            description: "Um dos espaços culturais mais reconhecidos de Curitiba, destaca-se por sua arquitetura singular e por receber apresentações de diferentes expressões artísticas, como teatro, música e dança."
        }

    ],

    /* -----------------------------------------------------
       CIDADES — 5 FOTOGRAFIAS
    ----------------------------------------------------- */

    cidades: [

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Vista_parcial_da_Lapa_PR.JPG",

            title: "Lapa, Paraná",

            alt: "Vista parcial da cidade da Lapa",

            description: "A vista parcial da Lapa revela a paisagem urbana de um município que conserva construções históricas e características arquitetônicas que ajudam a contar parte da trajetória do Paraná."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/1920_Antonina_PR.jpg",

            title: "Antonina em 1920",

            alt: "Registro histórico da cidade de Antonina",

            description: "O registro histórico retrata Antonina em um período passado, permitindo observar aspectos de sua paisagem urbana e compreender as mudanças que ocorreram na cidade ao longo dos anos."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Morretes,_Paraná,_Brasil._5.jpg",

            title: "Morretes, Paraná",

            alt: "Paisagem urbana de Morretes",

            description: "Morretes conserva construções históricas, ruas tradicionais e elementos arquitetônicos que revelam parte de sua trajetória e ajudam a preservar a memória e a identidade cultural do litoral paranaense."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Paranagua_parana_brazil_1885.jpg",

            title: "Paranaguá em 1885",

            alt: "Registro histórico de Paranaguá em 1885",

            description: "O registro antigo retrata Paranaguá em um período de sua história, permitindo conhecer aspectos de sua paisagem e compreender a importância da cidade para a formação histórica e o desenvolvimento do Paraná."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Curitiba_Eixos_e_densidade_78_(24160257688).jpg",

            title: "Curitiba: eixos e densidade urbana",

            alt: "Organização urbana de Curitiba",

            description: "A imagem apresenta aspectos da organização urbana de Curitiba, revelando características de sua ocupação territorial, da distribuição dos espaços e do desenvolvimento da capital paranaense ao longo do tempo."
        }

    ],

    /* -----------------------------------------------------
       GASTRONOMIA — 5 FOTOGRAFIAS
    ----------------------------------------------------- */

    gastronomia: [

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Barreado.jpg",

            title: "Barreado paranaense",

            alt: "Prato tradicional de barreado",

            description: "O barreado é um dos pratos mais tradicionais do litoral paranaense, especialmente de Morretes. Preparado com carne bovina cozida lentamente em uma panela de barro, destaca-se pelo longo tempo de preparo e pela forte ligação com a história e os costumes da região."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Entrevero_de_pinhão_de_Telemaco_Borba04.jpg",

            title: "Entrevero de pinhão",

            alt: "Prato de entrevero de pinhão",

            description: "O entrevero de pinhão é um prato típico que combina o pinhão com diferentes carnes e ingredientes, valorizando uma semente muito presente na culinária, na cultura e nas tradições do Paraná."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Chimarrão-e-bandeira-do-Parana.jpg",

            title: "Chimarrão e bandeira do Paraná",

            alt: "Chimarrão ao lado da bandeira do Paraná",

            description: "A erva-mate tem grande importância na história e na cultura paranaense, tanto por sua presença na economia regional quanto por seu papel nos costumes locais. Uma das formas mais tradicionais de consumi-la é o chimarrão, bebida preparada com erva-mate e água quente, muito presente nos momentos de convivência e socialização."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Broas_de_Centeio.jpg",

            title: "Broas de centeio",

            alt: "Broas de centeio",

            description: "As broas de centeio fazem parte das tradições de panificação presentes no Sul do Brasil, refletindo influências de diferentes povos na culinária regional e preservando receitas transmitidas entre gerações."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Pig_roast_(3).jpg",

            title: "Porco assado",

            alt: "Porco assado no rolete",

            description: "O porco no rolete é uma das tradições gastronômicas mais conhecidas de Toledo, no oeste do Paraná. O prato é preparado com o animal assado inteiro em um espeto giratório e está ligado à história, às festas e aos costumes da região."
        }

    ],

    /* -----------------------------------------------------
       LENDAS — 4 FOTOGRAFIAS
    ----------------------------------------------------- */

    lendas: [

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Gruta%20das%20Encantadas%20na%20Ilha%20do%20Mel.JPG",

            title: "Gruta das Encantadas",

            alt: "Gruta das Encantadas na Ilha do Mel",

            description: "Localizada na Ilha do Mel, a Gruta das Encantadas é cercada por histórias e lendas populares que fazem parte do imaginário local, tornando-se um dos pontos mais conhecidos e misteriosos da ilha."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Parque%20Estadual%20de%20Vila%20Velha%20Flora%20de%20Oliveira%20Benedito%20%2815%29.jpg",

            title: "Parque Estadual de Vila Velha",

            alt: "Paisagem do Parque Estadual de Vila Velha",

            description: "Localizado em Ponta Grossa, o Parque Estadual de Vila Velha é conhecido por suas curiosas formações rochosas e pela lenda de Abaretama, uma narrativa indígena que faz parte do imaginário popular associado à região."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Buraco%20do%20Padre%20-%20Ponta%20Grossa%20-%20PR.jpg",

            title: "Buraco do Padre",

            alt: "Buraco do Padre em Ponta Grossa",

            description: "Uma das atrações naturais de Ponta Grossa, conhecida por suas impressionantes formações rochosas e pela queda-d’água que compõe sua paisagem, reunindo características marcantes da natureza dos Campos Gerais do Paraná."
        },

        {
            src: "https://commons.wikimedia.org/wiki/Special:FilePath/Cataratas%20do%20Igua%C3%A7u%20-%20Foz%20do%20Igua%C3%A7u%20-%20Paran%C3%A1%20%289%29.jpg",

            title: "Cataratas do Iguaçu",

            alt: "Cataratas do Iguaçu em Foz do Iguaçu",

            description: "Localizadas em Foz do Iguaçu, as Cataratas do Iguaçu também fazem parte do imaginário popular por meio da lenda indígena de Naipi e Tarobá, uma narrativa que conta a origem das impressionantes quedas-d’água e permanece presente na cultura da região."
        }

    ]

};

/* =========================================================
   02. GERADOR DE GALERIAS
========================================================= */

function createElement(tag, className, text = "") {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text) {
        element.textContent = text;
    }

    return element;
}

function createGallery(container, images, category) {

    if (!container || !images || images.length === 0) {
        return;
    }

    let currentIndex = 0;

    const frame = createElement("div", "gallery-frame");

    const mainImage = document.createElement("img");
    mainImage.alt = images[0].alt;
    mainImage.src = images[0].src;
    mainImage.loading = "lazy";

    frame.appendChild(mainImage);

    const caption = createElement("div", "gallery-caption");

    const title = createElement("h4");
    const description = createElement("p");

    caption.append(title, description);

    const toolbar = createElement("div", "gallery-toolbar");

    const counter = createElement("span", "gallery-counter");

    const progress = createElement("div", "gallery-progress");
    const progressBar = createElement("span");

    progress.appendChild(progressBar);

    const navigation = createElement("div", "gallery-nav");

    const previousButton = createElement("button", "gallery-prev", "←");
    const nextButton = createElement("button", "gallery-next", "→");

    previousButton.type = "button";
    nextButton.type = "button";

    previousButton.setAttribute("aria-label", "Fotografia anterior");
    nextButton.setAttribute("aria-label", "Próxima fotografia");

    navigation.append(previousButton, nextButton);

    toolbar.append(counter, progress, navigation);

    const thumbnails = createElement("div", "gallery-thumbnails");

    thumbnails.setAttribute("aria-label", "Miniaturas das fotografias");

    /* Atualiza a fotografia exibida */

    function updateGallery(index) {

        currentIndex = (index + images.length) % images.length;

        const image = images[currentIndex];

        mainImage.style.opacity = "0";

        setTimeout(() => {

            mainImage.src = image.src;
            mainImage.alt = image.alt;

            title.textContent = image.title;
            description.textContent = image.description;

            mainImage.onload = () => {
    mainImage.style.opacity = "1";
};

mainImage.onerror = () => {
    mainImage.style.opacity = "1";
    mainImage.alt = "Não foi possível carregar esta fotografia.";
};

            if (mainImage.complete) {
                mainImage.style.opacity = "1";
            }

        }, 150);

        counter.textContent =
            `${String(currentIndex + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;

        progressBar.style.width =
            `${((currentIndex + 1) / images.length) * 100}%`;

        const thumbnailButtons = thumbnails.querySelectorAll("button");

        thumbnailButtons.forEach((button, i) => {

            const isActive = i === currentIndex;

            button.classList.toggle("active", isActive);

            button.setAttribute("aria-pressed", String(isActive));

        });

    }

    /* Cria as miniaturas */

    images.forEach((image, index) => {

        const thumbnailButton = createElement("button");

        thumbnailButton.type = "button";

        thumbnailButton.setAttribute(
            "aria-label",
            `Ver fotografia ${index + 1}: ${image.title}`
        );

        thumbnailButton.setAttribute("aria-pressed", "false");

        const thumbnailImage = document.createElement("img");

        thumbnailImage.src = image.src;
        thumbnailImage.alt = "";
        thumbnailImage.loading = "lazy";

        thumbnailButton.appendChild(thumbnailImage);

        thumbnailButton.addEventListener("click", () => {
            updateGallery(index);
        });

        thumbnails.appendChild(thumbnailButton);

    });

    /* Navegação */

    previousButton.addEventListener("click", () => {
        updateGallery(currentIndex - 1);
    });

    nextButton.addEventListener("click", () => {
        updateGallery(currentIndex + 1);
    });

    /* Navegação pelo teclado */

    container.addEventListener("keydown", (event) => {

        if (event.key === "ArrowLeft") {
            updateGallery(currentIndex - 1);
        }

        if (event.key === "ArrowRight") {
            updateGallery(currentIndex + 1);
        }

    });

    /* Montagem */

    container.setAttribute("tabindex", "0");

    container.setAttribute(
        "aria-label",
        `Galeria de fotografias: ${category}`
    );

    container.append(
        frame,
        caption,
        toolbar,
        thumbnails
    );

    updateGallery(0);

}

/* Inicializa todas as galerias */

document.querySelectorAll(".gallery[data-gallery]").forEach(gallery => {

    const category = gallery.dataset.gallery;

    createGallery(
        gallery,
        galleryData[category],
        category
    );

});

/* =========================================================
   03. ABRIR E FECHAR CATEGORIAS
========================================================= */

const categoryButtons = document.querySelectorAll(".category-open");
const categoryDetails = document.querySelectorAll(".category-detail");

function closeAllCategories() {

    categoryDetails.forEach(detail => {
        detail.hidden = true;
    });

    categoryButtons.forEach(button => {
        button.setAttribute("aria-expanded", "false");
    });

}

function openCategory(category) {

    const selectedDetail = document.querySelector(
        `[data-detail="${category}"]`
    );

    if (!selectedDetail) {
        return;
    }

    const wasAlreadyOpen = !selectedDetail.hidden;

    closeAllCategories();

    if (wasAlreadyOpen) {
        return;
    }

    selectedDetail.hidden = false;

    const selectedButton = document.querySelector(
        `.category-open[data-category="${category}"]`
    );

    if (selectedButton) {
        selectedButton.setAttribute("aria-expanded", "true");
    }

    setTimeout(() => {

        selectedDetail.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 100);

}

categoryButtons.forEach(button => {

    button.setAttribute("aria-expanded", "false");

    button.addEventListener("click", () => {

        const category = button.dataset.category;

        openCategory(category);

    });

});

/* Botões de fechar */

document.querySelectorAll(".detail-close").forEach(button => {

    button.addEventListener("click", () => {

        closeAllCategories();

        document.querySelector("#explorar").scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});

/* =========================================================
   04. MENU RESPONSIVO
========================================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

function closeMenu() {

    if (!menuToggle || !navigation) {
        return;
    }

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");

    navigation.classList.remove("active");

}

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const isOpen =
            menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute("aria-expanded", String(!isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Abrir menu" : "Fechar menu"
        );

        navigation.classList.toggle("active", !isOpen);

    });

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

}

/* =========================================================
   05. CURIOSIDADES
========================================================= */

const curiosityFacts = [

    "As Cataratas do Iguaçu, em Foz do Iguaçu, são reconhecidas como Patrimônio Natural da Humanidade pela UNESCO.",

    "A araucária, também conhecida como pinheiro-do-paraná, é um dos símbolos naturais mais conhecidos do estado.",

    "Curitiba é conhecida internacionalmente por suas experiências de planejamento urbano e transporte coletivo.",

    "O barreado é um prato tradicional do litoral paranaense, especialmente associado aos municípios de Morretes, Antonina e Paranaguá.",

    "A Ilha do Mel é uma importante área de preservação ambiental localizada no litoral do Paraná.",

    "O Parque Estadual de Vila Velha, em Ponta Grossa, é conhecido por suas formações rochosas de arenito.",

    "A erva-mate possui uma relação histórica com a economia, a cultura e os costumes de diferentes regiões do Paraná.",

    "O município de Morretes é conhecido por seu conjunto arquitetônico histórico e por sua ligação com a gastronomia paranaense.",

    "A Gruta das Encantadas, na Ilha do Mel, está relacionada a histórias e lendas populares do litoral paranaense.",

    "O Salto São Francisco, localizado na região de Prudentópolis, é uma das grandes quedas-d'água do Paraná.",

    "A cidade de Lapa preserva construções históricas importantes para a memória do estado.",

    "O Museu Oscar Niemeyer, em Curitiba, é um dos espaços culturais mais conhecidos do Paraná."

];

const curiosityButton = document.querySelector("#curiosity-button");
const curiosityResult = document.querySelector("#curiosity-result");

let lastFactIndex = -1;

if (curiosityButton && curiosityResult) {

    curiosityButton.addEventListener("click", () => {

        let randomIndex;

        do {

            randomIndex = Math.floor(
                Math.random() * curiosityFacts.length
            );

        } while (
            randomIndex === lastFactIndex &&
            curiosityFacts.length > 1
        );

        lastFactIndex = randomIndex;

        curiosityResult.style.opacity = "0";

        setTimeout(() => {

            curiosityResult.textContent =
                curiosityFacts[randomIndex];

            curiosityResult.style.opacity = "1";

        }, 200);

    });

}

/* =========================================================
   06. ANO AUTOMÁTICO NO RODAPÉ
========================================================= */

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =========================================================
   CARREGAMENTO REFINADO
========================================================= */

const pageLoader = document.querySelector(".page-loader");

function hideLoader() {
    if (!pageLoader) return;

    pageLoader.classList.add("loaded");
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
        setTimeout(hideLoader, 450);
    });
} else {
    setTimeout(hideLoader, 450);
}

/* Segurança para carregamentos demorados */
setTimeout(hideLoader, 2500);


/* =========================================================
   CABEÇALHO AO ROLAR
========================================================= */

const header = document.querySelector(".header");

function updateHeader() {
    if (!header) return;

    header.classList.toggle(
        "scrolled",
        window.scrollY > 80
    );
}

window.addEventListener("scroll", updateHeader, {
    passive: true
});

updateHeader();


/* =========================================================
   ANIMAÇÃO DE CURIOSIDADES
========================================================= */

if (curiosityResult) {
    curiosityResult.style.opacity = "1";
}

/* =========================================================
   08. ANIMAÇÕES AO ROLAR A PÁGINA
========================================================= */

const revealElements = document.querySelectorAll(
    ".introduction, .explore-heading, .category-card, .detail-lead, .detail-text, .about-layout"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {
        element.classList.add("is-visible");
    });

}

/* =========================================================
   09. FECHAR MENU E CATEGORIAS COM ESC
========================================================= */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeMenu();

        closeAllCategories();

    }

});

/* =========================================================
   10. PROTEÇÃO DE LINKS INTERNOS
========================================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (!target) {
            return;
        }

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});

/* =========================================================
   FIM DO JAVASCRIPT
   EXPLORE PARANÁ
========================================================= */

console.log(
    "Explore Paraná iniciado com sucesso. 🌿"
);
