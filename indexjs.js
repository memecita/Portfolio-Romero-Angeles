const proyectos = [
    {
        nombre: "Portfolio 2025",
        descripcion: 'Mi primer proyecto "Portfolio".',
        imagen: "proyecto1.png",
        tecnologias: ["HTML", "CSS"],
        enlace: "https://memecita.github.io/Portafolio-2025/"
    },
    {
        nombre: "Primer Formulario",
        descripcion: "Mi primer formulario, es solo una estructura.",
        imagen: "proyecto2.PNG",
        tecnologias: ["HTML", "CSS"],
        enlace: "https://memecita.github.io/Primer-Formulario/"
    },
     {
        nombre: "Hotel El Prisma",
        descripcion: "Página de hotel de ejemplo.",
        imagen: "proyecto7.PNG",
        tecnologias: ["CANVA"],
        enlace: "https://boar-mcjyms.my.canva.site/"
    },
    {
        nombre: "Página Veterinaria",
        descripcion: "Página con temática de veterinaria y varias secciones.",
        imagen: "proyecto3.png",
        tecnologias: ["HTML", "CSS"],
        enlace: "https://memecita.github.io/P-gina-Veterinaria/"
    },
    {
        nombre: "Calculadora con JS",
        descripcion: "Calculadora de suma, resta, división y multiplicación.",
        imagen: "proyecto4.png",
        tecnologias: ["HTML", "CSS", "JAVASCRIPT"],
        enlace: "https://memecita.github.io/Calculadora/"
    },
    {
        nombre: "Carrusel de productos",
        descripcion: "Mi favorito, un carrusel basado en una pastelería.",
        imagen: "proyecto5.png",
        tecnologias: ["HTML", "CSS", "JAVASCRIPT"],
        enlace: "https://memecita.github.io/Carrusel-Pastel/"
    },
    {
        nombre: "Página con Figma",
        descripcion: "Biblioteca virtual con varias secciones.",
        imagen: "Proyecto 6.png",
        tecnologias: ["FIGMA"],
        enlace: "https://www.figma.com/design/9rvaevp0sTdJCTIq0Fka0f/Sin-t%C3%ADtulo?node-id=14-144&t=hcdxjgM12nItZGRp-0"
    }
];

let cuantasVeVisible = 4;
let posicion = 0;

const track = document.getElementById("carrusel-track");
const indicadores = document.getElementById("indicadores-proyectos");
const btnAnterior = document.getElementById("btn-anterior");
const btnSiguiente = document.getElementById("btn-siguiente");

function obtenerCantidadVisible() {
    if (window.innerWidth <= 650) {
        return 1;
    } else if (window.innerWidth <= 950) {
        return 2;
    }
    return 4;
}

function renderizarProyectos() {
    track.innerHTML = "";

    proyectos.forEach(function(proyecto) {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("proyecto-card");

        const etiquetas = proyecto.tecnologias.map(function(tecnologia) {
            return `<span>${tecnologia}</span>`;
        }).join("");

        tarjeta.innerHTML = `
            <img src="${proyecto.imagen}" alt="Vista previa de ${proyecto.nombre}">
            <div class="proyecto-info">
                <h3>${proyecto.nombre}</h3>
                <p>${proyecto.descripcion}</p>
                <div class="tags">${etiquetas}</div>
                <a href="${proyecto.enlace}" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        `;

        track.appendChild(tarjeta);
    });

    renderizarIndicadores();
    actualizarCarrusel();
}

function renderizarIndicadores() {
    indicadores.innerHTML = "";
    const totalPaginas = Math.ceil(proyectos.length / cuantasVeVisible);

    for (let i = 0; i < totalPaginas; i++) {
        const punto = document.createElement("button");
        punto.type = "button";
        punto.classList.add("punto-proyecto");
        punto.setAttribute("aria-label", "Ir a la página " + (i + 1));

        punto.addEventListener("click", function() {
            posicion = i;
            actualizarCarrusel();
        });

        indicadores.appendChild(punto);
    }
}

function actualizarCarrusel() {
    const tarjeta = track.querySelector(".proyecto-card");
    if (!tarjeta) return;

    const espacio = parseFloat(getComputedStyle(track).gap) || 0;
    const anchoTarjeta = tarjeta.getBoundingClientRect().width;
    const totalPaginas = Math.ceil(proyectos.length / cuantasVeVisible);

    if (posicion >= totalPaginas) {
        posicion = totalPaginas - 1;
    }

    let primeraTarjeta = posicion * cuantasVeVisible;

    if (posicion === totalPaginas - 1) {
        primeraTarjeta = Math.max(0, proyectos.length - cuantasVeVisible);
    }

    const desplazamiento = primeraTarjeta * (anchoTarjeta + espacio);
    track.style.transform = `translateX(-${desplazamiento}px)`;

    btnAnterior.disabled = posicion === 0;
    btnSiguiente.disabled = posicion === totalPaginas - 1;

    document.querySelectorAll(".punto-proyecto").forEach(function(punto, indice) {
        punto.classList.toggle("activo", indice === posicion);
        punto.setAttribute("aria-current", indice === posicion ? "true" : "false");
    });
}

function moverCarrusel(direccion) {
    const totalPaginas = Math.ceil(proyectos.length / cuantasVeVisible);
    posicion += direccion;

    if (posicion < 0) posicion = 0;
    if (posicion >= totalPaginas) posicion = totalPaginas - 1;

    actualizarCarrusel();
}

function ajustarCarrusel() {
    const nuevaCantidad = obtenerCantidadVisible();

    if (nuevaCantidad !== cuantasVeVisible) {
        cuantasVeVisible = nuevaCantidad;
        posicion = 0;
        renderizarIndicadores();
    }

    actualizarCarrusel();
}

function cambiarTema() {
    document.body.classList.toggle("oscuro");

    const boton = document.getElementById("btn-tema");
    const estaOscuro = document.body.classList.contains("oscuro");

    boton.textContent = estaOscuro ? "Modo Claro" : "Modo Oscuro";
    boton.setAttribute("aria-pressed", estaOscuro ? "true" : "false");
}

function configurarMenu() {
    const boton = document.getElementById("menu-toggle");
    const menu = document.getElementById("menu-principal");

    boton.addEventListener("click", function() {
        const abierto = menu.classList.toggle("menu-abierto");
        boton.classList.toggle("activo", abierto);
        boton.setAttribute("aria-expanded", abierto ? "true" : "false");
        boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    });

    menu.querySelectorAll("a").forEach(function(enlace) {
        enlace.addEventListener("click", function() {
            menu.classList.remove("menu-abierto");
            boton.classList.remove("activo");
            boton.setAttribute("aria-expanded", "false");
            boton.setAttribute("aria-label", "Abrir menú");
        });
    });
}

document.addEventListener("DOMContentLoaded", function() {
    cuantasVeVisible = obtenerCantidadVisible();

    renderizarProyectos();
    configurarMenu();

    btnAnterior.addEventListener("click", function() {
        moverCarrusel(-1);
    });

    btnSiguiente.addEventListener("click", function() {
        moverCarrusel(1);
    });

    document.getElementById("btn-tema").addEventListener("click", cambiarTema);


    window.addEventListener("resize", ajustarCarrusel);

    // Animaciones de aparición al desplazarse por la página.
    const elementosAnimados = document.querySelectorAll(
        ".acerca, .seccion, .subtitulos, .pregunta, .datos-contenedor, .contacto-contenedor, footer"
    );

    elementosAnimados.forEach(function(elemento) {
        elemento.classList.add("animar-entrada");
    });

    if ("IntersectionObserver" in window) {
        const observador = new IntersectionObserver(function(entradas, observer) {
            entradas.forEach(function(entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visible");
                    observer.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.12 });

        elementosAnimados.forEach(function(elemento) {
            observador.observe(elemento);
        });
    } else {
        elementosAnimados.forEach(function(elemento) {
            elemento.classList.add("visible");
        });
    }

    // Barra que muestra cuánto se recorrió de la página.
    const barraProgreso = document.getElementById("barra-progreso");
    const botonArriba = document.getElementById("volver-arriba");

    function actualizarProgreso() {
        const recorrido = document.documentElement.scrollHeight - window.innerHeight;
        const porcentaje = recorrido > 0 ? (window.scrollY / recorrido) * 100 : 0;

        barraProgreso.style.width = porcentaje + "%";
        botonArriba.classList.toggle("mostrar", window.scrollY > 450);
    }

    window.addEventListener("scroll", actualizarProgreso, { passive: true });
    actualizarProgreso();

    botonArriba.addEventListener("click", function() {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Resalta el enlace de la sección que se está viendo.
    const secciones = document.querySelectorAll("main section[id]");
    const enlacesMenu = document.querySelectorAll("#menu-principal a[href^='#']");

    if ("IntersectionObserver" in window) {
        const observadorSecciones = new IntersectionObserver(function(entradas) {
            entradas.forEach(function(entrada) {
                if (entrada.isIntersecting) {
                    enlacesMenu.forEach(function(enlace) {
                        const activo = enlace.getAttribute("href") === "#" + entrada.target.id;
                        if (activo) {
                            enlace.setAttribute("aria-current", "location");
                        } else {
                            enlace.removeAttribute("aria-current");
                        }
                    });
                }
            });
        }, { rootMargin: "-35% 0px -55% 0px" });

        secciones.forEach(function(seccion) {
            observadorSecciones.observe(seccion);
        });
    }
});
