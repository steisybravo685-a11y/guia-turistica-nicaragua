/* ======================================================
   PANTALLAS
====================================================== */

const pantallas = {
    bienvenida: document.getElementById("pantallaBienvenida"),
    login: document.getElementById("pantallaLogin"),
    registro: document.getElementById("pantallaRegistro"),
    inicio: document.getElementById("pantallaInicio"),
    explorar: document.getElementById("pantallaExplorar"),
    detalle: document.getElementById("pantallaDetalle"),
    favoritos: document.getElementById("pantallaFavoritos"),
    perfil: document.getElementById("pantallaPerfil")
};


/* ======================================================
   DESTINOS
====================================================== */

const destinos = [

    {
        id: "granada",
        nombre: "Granada",
        departamento: "Granada",
        categoria: "Ciudades",
        imagen: "imagenes/granada.jpg",
        emoji: "⛪",
        fondo: "linear-gradient(135deg,#E5A748,#D96A48)",
        descripcionCorta: "Ciudad colonial famosa por sus iglesias, arquitectura y coloridas calles.",
        descripcion: "Granada es una de las ciudades coloniales más representativas de Nicaragua. Su arquitectura, iglesias, calles coloridas y cercanía al Lago Cocibolca la convierten en un importante destino turístico.",
        horario: "Acceso libre",
        precio: "Según actividad",
        recomendacion: "Recorre el centro histórico, el Parque Central y sus principales iglesias.",
        mapa: "https://www.google.com/maps/search/?api=1&query=Granada+Nicaragua"
    },

    {
        id: "leon",
        nombre: "Catedral de León",
        departamento: "León",
        categoria: "Cultura",
        imagen: "imagenes/leon.jpg",
        emoji: "⛪",
        fondo: "linear-gradient(135deg,#F4D584,#D89145)",
        descripcionCorta: "Importante monumento histórico y religioso ubicado en el centro de León.",
        descripcion: "La Catedral de León es uno de los principales atractivos culturales e históricos de Nicaragua y constituye un punto destacado dentro del centro histórico de la ciudad.",
        horario: "Consultar horarios",
        precio: "Según recorrido",
        recomendacion: "Combina la visita con un recorrido por el centro histórico de León.",
        mapa: "https://www.google.com/maps/search/?api=1&query=Catedral+de+Leon+Nicaragua"
    },

    {
        id: "cerro-negro",
        nombre: "Cerro Negro",
        departamento: "León",
        categoria: "Volcanes",
        imagen: "imagenes/cerro-negro.jpg",
        emoji: "🌋",
        fondo: "linear-gradient(135deg,#222B2A,#6D6355)",
        descripcionCorta: "Joven volcán nicaragüense reconocido por sus paisajes y actividades de aventura.",
        descripcion: "Cerro Negro es un atractivo volcánico ubicado en el departamento de León. Su particular paisaje oscuro lo convierte en uno de los destinos de aventura más conocidos del país.",
        horario: "Horario diurno",
        precio: "Según actividad",
        recomendacion: "Utiliza calzado adecuado, protección solar y sigue las instrucciones de los guías.",
        mapa: "https://www.google.com/maps/search/?api=1&query=Cerro+Negro+Leon+Nicaragua"
    },

    {
        id: "masaya",
        nombre: "Volcán Masaya",
        departamento: "Masaya",
        categoria: "Volcanes",
        imagen: "imagenes/masaya.jpg",
        emoji: "🌋",
        fondo: "linear-gradient(135deg,#173B38,#D75832)",
        descripcionCorta: "Uno de los principales atractivos volcánicos y naturales de Nicaragua.",
        descripcion: "El Volcán Masaya es uno de los principales atractivos volcánicos del país y un importante destino para conocer la actividad geológica y los paisajes naturales de Nicaragua.",
        horario: "8:00 a. m. - 5:00 p. m.",
        precio: "Consultar tarifa",
        recomendacion: "Verifica las condiciones de acceso antes de visitar el parque.",
        mapa: "https://www.google.com/maps/search/?api=1&query=Volcan+Masaya+Nicaragua"
    },

    {
        id: "laguna-apoyo",
        nombre: "Laguna de Apoyo",
        departamento: "Masaya / Granada",
        categoria: "Naturaleza",
        imagen: "imagenes/laguna-apoyo.jpg",
        emoji: "💧",
        fondo: "linear-gradient(135deg,#2196B2,#54B68B)",
        descripcionCorta: "Laguna de origen volcánico rodeada de naturaleza y paisajes tranquilos.",
        descripcion: "La Laguna de Apoyo es un importante destino natural de Nicaragua. Sus aguas y entorno natural permiten disfrutar de actividades recreativas y momentos de descanso.",
        horario: "Según establecimiento",
        precio: "Varía por acceso",
        recomendacion: "Lleva ropa cómoda y consulta los servicios disponibles en el sitio que visitarás.",
        mapa: "https://www.google.com/maps/search/?api=1&query=Laguna+de+Apoyo+Nicaragua"
    },

    {
        id: "ometepe",
        nombre: "Isla de Ometepe",
        departamento: "Rivas",
        categoria: "Islas",
        imagen: "imagenes/ometepe.jpg",
        emoji: "🏝️",
        fondo: "linear-gradient(135deg,#207C73,#55A85B)",
        descripcionCorta: "Isla del Lago Cocibolca caracterizada por sus dos volcanes.",
        descripcion: "La Isla de Ometepe se encuentra en el Lago Cocibolca y destaca por sus dos volcanes, paisajes naturales, comunidades y riqueza cultural.",
        horario: "Según actividad",
        precio: "Varía por actividad",
        recomendacion: "Organiza el transporte en ferry con anticipación y reserva tiempo para recorrer la isla.",
        mapa: "https://www.google.com/maps/search/?api=1&query=Isla+de+Ometepe+Nicaragua"
    },

    {
        id: "san-juan",
        nombre: "San Juan del Sur",
        departamento: "Rivas",
        categoria: "Playas",
        imagen: "imagenes/san-juan.jpg",
        emoji: "🌊",
        fondo: "linear-gradient(135deg,#159AC2,#F0C55D)",
        descripcionCorta: "Destino costero conocido por su bahía, playas y ambiente turístico.",
        descripcion: "San Juan del Sur es uno de los destinos costeros más conocidos de Nicaragua. Su bahía, playas cercanas y oferta turística atraen a visitantes nacionales y extranjeros.",
        horario: "Acceso libre",
        precio: "Según actividad",
        recomendacion: "Aprovecha el atardecer y explora también las playas cercanas.",
        mapa: "https://www.google.com/maps/search/?api=1&query=San+Juan+del+Sur+Nicaragua"
    },

    {
        id: "corn-island",
        nombre: "Corn Island",
        departamento: "Región Caribe Sur",
        categoria: "Islas",
        imagen: "imagenes/corn-island.jpg",
        emoji: "🏖️",
        fondo: "linear-gradient(135deg,#00A8B5,#4DD5B1)",
        descripcionCorta: "Isla caribeña destacada por sus playas, aguas claras y ambiente tropical.",
        descripcion: "Corn Island es un destacado destino turístico del Caribe nicaragüense, reconocido por sus playas, paisajes tropicales y actividades relacionadas con el mar.",
        horario: "Acceso libre",
        precio: "Según actividad",
        recomendacion: "Planifica con anticipación el transporte y alojamiento debido a su ubicación insular.",
        mapa: "https://www.google.com/maps/search/?api=1&query=Corn+Island+Nicaragua"
    },

    {
        id: "somoto",
        nombre: "Cañón de Somoto",
        departamento: "Madriz",
        categoria: "Naturaleza",
        imagen: "imagenes/somoto.jpg",
        emoji: "🏞️",
        fondo: "linear-gradient(135deg,#4D7D5B,#93B96B)",
        descripcionCorta: "Formación natural reconocida por sus paredes rocosas y recorrido acuático.",
        descripcion: "El Cañón de Somoto es un atractivo natural ubicado en Madriz. Su paisaje rocoso y recorrido por el agua lo convierten en un destino destacado para el turismo de naturaleza.",
        horario: "Horario diurno",
        precio: "Según recorrido",
        recomendacion: "Realiza el recorrido con guías locales y utiliza equipo adecuado para actividades acuáticas.",
        mapa: "https://www.google.com/maps/search/?api=1&query=Canon+de+Somoto+Nicaragua"
    },

    {
        id: "miraflor",
        nombre: "Reserva Natural Miraflor",
        departamento: "Estelí",
        categoria: "Naturaleza",
        imagen: "imagenes/miraflor.jpg",
        emoji: "🌿",
        fondo: "linear-gradient(135deg,#2D6B3F,#80A960)",
        descripcionCorta: "Reserva natural con bosques, biodiversidad y experiencias de turismo rural.",
        descripcion: "La Reserva Natural Miraflor es un destino del norte de Nicaragua caracterizado por sus bosques, biodiversidad, paisajes y actividades relacionadas con el turismo rural y comunitario.",
        horario: "Horario diurno",
        precio: "Según actividad",
        recomendacion: "Considera utilizar guías locales para conocer mejor los senderos y atractivos naturales.",
        mapa: "https://www.google.com/maps/search/?api=1&query=Reserva+Natural+Miraflor+Nicaragua"
    }

];


/* ======================================================
   ESTADO
====================================================== */

let destinoActual = null;
let pantallaAnterior = pantallas.inicio;
let filtroExplorar = "Todos";


/* ======================================================
   NAVEGACIÓN
====================================================== */

function mostrarPantalla(pantalla) {

    document
        .querySelectorAll(".pantalla")
        .forEach(item => item.classList.remove("activa"));

    pantalla.classList.add("activa");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


function irA(nombre) {

    if (nombre === "inicio") {
        renderInicio();
        mostrarPantalla(pantallas.inicio);
    }

    if (nombre === "explorar") {
        renderExplorar();
        mostrarPantalla(pantallas.explorar);
    }

    if (nombre === "favoritos") {
        renderFavoritos();
        mostrarPantalla(pantallas.favoritos);
    }

    if (nombre === "perfil") {
        prepararPerfil();
        mostrarPantalla(pantallas.perfil);
    }

}


/* ======================================================
   BIENVENIDA
====================================================== */

document
    .getElementById("btnComenzar")
    .addEventListener("click", () => {

        mostrarPantalla(pantallas.login);

    });


document
    .getElementById("btnVolverBienvenida")
    .addEventListener("click", () => {

        mostrarPantalla(pantallas.bienvenida);

    });


document
    .getElementById("btnCrearCuenta")
    .addEventListener("click", () => {

        mostrarPantalla(pantallas.registro);

    });


document
    .getElementById("btnVolverLogin")
    .addEventListener("click", () => {

        mostrarPantalla(pantallas.login);

    });


/* ======================================================
   MOSTRAR CONTRASEÑA
====================================================== */

document
    .querySelectorAll(".ver-password")
    .forEach(boton => {

        boton.addEventListener("click", () => {

            const campo =
                document.getElementById(
                    boton.dataset.campo
                );

            if (campo.type === "password") {

                campo.type = "text";
                boton.textContent = "Ocultar";

            } else {

                campo.type = "password";
                boton.textContent = "Ver";

            }

        });

    });


/* ======================================================
   REGISTRO
====================================================== */

document
    .getElementById("formRegistro")
    .addEventListener("submit", event => {

        event.preventDefault();

        const nombre =
            document
                .getElementById("nombreRegistro")
                .value
                .trim();

        const correo =
            document
                .getElementById("correoRegistro")
                .value
                .trim();

        const contrasena =
            document
                .getElementById("contrasenaRegistro")
                .value;

        const confirmar =
            document
                .getElementById("confirmarContrasena")
                .value;


        if (nombre.length < 3) {

            alert("Ingresa tu nombre completo.");

            return;

        }


        if (contrasena.length < 6) {

            alert("La contraseña debe tener al menos 6 caracteres.");

            return;

        }


        if (contrasena !== confirmar) {

            alert("Las contraseñas no coinciden.");

            return;

        }


        const usuario = {
            nombre,
            correo,
            contrasena
        };


        localStorage.setItem(
            "usuarioGuiaNicaragua",
            JSON.stringify(usuario)
        );


        alert("Cuenta creada correctamente.");


        document
            .getElementById("correoLogin")
            .value = correo;


        event.target.reset();


        mostrarPantalla(
            pantallas.login
        );

    });


/* ======================================================
   LOGIN
====================================================== */

document
    .getElementById("formLogin")
    .addEventListener("submit", event => {

        event.preventDefault();


        const correo =
            document
                .getElementById("correoLogin")
                .value
                .trim();


        const contrasena =
            document
                .getElementById("contrasenaLogin")
                .value;


        const datos =
            localStorage.getItem(
                "usuarioGuiaNicaragua"
            );


        if (!datos) {

            alert("Primero debes crear una cuenta.");

            return;

        }


        const usuario =
            JSON.parse(datos);


        if (
            usuario.correo === correo &&
            usuario.contrasena === contrasena
        ) {

            prepararUsuario(usuario);

            renderInicio();

            mostrarPantalla(
                pantallas.inicio
            );

            document
                .getElementById("contrasenaLogin")
                .value = "";

        } else {

            alert("Correo o contraseña incorrectos.");

        }

    });


/* ======================================================
   USUARIO
====================================================== */

function obtenerUsuario() {

    const datos =
        localStorage.getItem(
            "usuarioGuiaNicaragua"
        );

    return datos
        ? JSON.parse(datos)
        : null;

}


function prepararUsuario(usuario) {

    const primerNombre =
        usuario.nombre.split(" ")[0];

    const inicial =
        primerNombre
            .charAt(0)
            .toUpperCase();


    document
        .getElementById("nombreInicio")
        .textContent = primerNombre;


    document
        .getElementById("inicialInicio")
        .textContent = inicial;

}


/* ======================================================
   FAVORITOS
====================================================== */

function obtenerFavoritos() {

    const datos =
        localStorage.getItem(
            "favoritosGuiaNicaragua"
        );

    return datos
        ? JSON.parse(datos)
        : [];

}


function guardarFavoritos(favoritos) {

    localStorage.setItem(
        "favoritosGuiaNicaragua",
        JSON.stringify(favoritos)
    );

}


function esFavorito(id) {

    return obtenerFavoritos()
        .includes(id);

}


function cambiarFavorito(id) {

    let favoritos =
        obtenerFavoritos();


    if (favoritos.includes(id)) {

        favoritos =
            favoritos.filter(item => item !== id);

    } else {

        favoritos.push(id);

    }


    guardarFavoritos(favoritos);

    renderInicio();
    renderExplorar();
    renderFavoritos();
    actualizarFavoritoDetalle();

}


/* ======================================================
   CREAR TARJETA
====================================================== */

function crearTarjeta(destino) {

    const guardado =
        esFavorito(destino.id);

    return `
        <article class="tarjeta-destino">

            <div class="destino-portada">

                <img
                    src="${destino.imagen}"
                    alt="${destino.nombre}"
                    class="foto-destino"
                >

                <div class="degradado-foto"></div>

                <span class="categoria-sobre-foto">
                    ${destino.categoria}
                </span>

                <button
                    class="corazon-destino ${guardado ? "guardado" : ""}"
                    data-favorito="${destino.id}"
                    aria-label="Guardar ${destino.nombre}"
                >
                    ${guardado ? "♥" : "♡"}
                </button>

            </div>

            <div class="destino-info">

                <h3>
                    ${destino.nombre}
                </h3>

                <p class="ubicacion">
                    📍 ${destino.departamento}, Nicaragua
                </p>

                <p class="descripcion">
                    ${destino.descripcionCorta}
                </p>

                <button
                    class="ver-mas"
                    data-detalle="${destino.id}"
                >
                    Ver detalles →
                </button>

            </div>

        </article>
    `;

}


/* ======================================================
   ACTIVAR TARJETAS
====================================================== */

function activarTarjetas(contenedor) {

    contenedor
        .querySelectorAll("[data-favorito]")
        .forEach(boton => {

            boton.addEventListener(
                "click",
                () => {

                    cambiarFavorito(
                        boton.dataset.favorito
                    );

                }
            );

        });


    contenedor
        .querySelectorAll("[data-detalle]")
        .forEach(boton => {

            boton.addEventListener(
                "click",
                () => {

                    const id =
                        boton.dataset.detalle;

                    pantallaAnterior =
                        document
                            .querySelector(
                                ".pantalla.activa"
                            );


                    abrirDetalle(id);

                }
            );

        });

}


/* ======================================================
   INICIO
====================================================== */

function renderInicio() {

    const contenedor =
        document.getElementById(
            "destinosInicio"
        );


    let texto =
        document
            .getElementById(
                "buscadorInicio"
            )
            .value
            .toLowerCase()
            .trim();


    let filtrados =
        destinos.filter(destino => {

            return (
                destino.nombre
                    .toLowerCase()
                    .includes(texto) ||

                destino.categoria
                    .toLowerCase()
                    .includes(texto) ||

                destino.departamento
                    .toLowerCase()
                    .includes(texto)
            );

        });


    if (!texto) {

        filtrados =
            destinos.slice(0, 4);

    }


    contenedor.innerHTML =
        filtrados
            .map(crearTarjeta)
            .join("");


    activarTarjetas(contenedor);

}


document
    .getElementById("buscadorInicio")
    .addEventListener(
        "input",
        renderInicio
    );


document
    .querySelectorAll(
        ".categoria-inicio"
    )
    .forEach(boton => {

        boton.addEventListener(
            "click",
            () => {

                filtroExplorar =
                    boton.dataset.categoria;

                document
                    .getElementById(
                        "buscadorExplorar"
                    )
                    .value = "";

                actualizarFiltros();

                renderExplorar();

                mostrarPantalla(
                    pantallas.explorar
                );

            }
        );

    });


document
    .getElementById("btnHeroExplorar")
    .addEventListener(
        "click",
        () => {

            filtroExplorar = "Todos";
            actualizarFiltros();
            renderExplorar();
            mostrarPantalla(pantallas.explorar);

        }
    );


document
    .getElementById("btnVerTodos")
    .addEventListener(
        "click",
        () => {

            filtroExplorar = "Todos";
            actualizarFiltros();
            renderExplorar();
            mostrarPantalla(pantallas.explorar);

        }
    );


document
    .getElementById("btnTodasCategorias")
    .addEventListener(
        "click",
        () => {

            mostrarPantalla(
                pantallas.explorar
            );

        }
    );


document
    .getElementById("btnAvatar")
    .addEventListener(
        "click",
        () => {

            irA("perfil");

        }
    );


/* ======================================================
   EXPLORAR
====================================================== */

function actualizarFiltros() {

    document
        .querySelectorAll(".filtro")
        .forEach(boton => {

            boton.classList.toggle(
                "activo",
                boton.dataset.filtro === filtroExplorar
            );

        });

}


function renderExplorar() {

    const texto =
        document
            .getElementById("buscadorExplorar")
            .value
            .toLowerCase()
            .trim();


    const filtrados =
        destinos.filter(destino => {

            const coincideTexto =
                destino.nombre
                    .toLowerCase()
                    .includes(texto) ||

                destino.categoria
                    .toLowerCase()
                    .includes(texto) ||

                destino.departamento
                    .toLowerCase()
                    .includes(texto);


            const coincideCategoria =
                filtroExplorar === "Todos" ||
                destino.categoria === filtroExplorar;


            return (
                coincideTexto &&
                coincideCategoria
            );

        });


    const contenedor =
        document.getElementById(
            "destinosExplorar"
        );


    contenedor.innerHTML =
        filtrados
            .map(crearTarjeta)
            .join("");


    document
        .getElementById("cantidadResultados")
        .textContent =
            `${filtrados.length} ${
                filtrados.length === 1
                    ? "destino"
                    : "destinos"
            }`;


    document
        .getElementById("sinResultadosExplorar")
        .style
        .display =
            filtrados.length === 0
                ? "block"
                : "none";


    activarTarjetas(contenedor);

}


document
    .getElementById("buscadorExplorar")
    .addEventListener(
        "input",
        renderExplorar
    );


document
    .querySelectorAll(".filtro")
    .forEach(boton => {

        boton.addEventListener(
            "click",
            () => {

                filtroExplorar =
                    boton.dataset.filtro;

                actualizarFiltros();

                renderExplorar();

            }
        );

    });


/* ======================================================
   DETALLE
====================================================== */

function abrirDetalle(id) {

    const destino =
        destinos.find(
            item => item.id === id
        );


    if (!destino) {
        return;
    }


    destinoActual =
        destino;


    document
        .getElementById("detalleCategoria")
        .textContent =
            destino.categoria.toUpperCase();


    document
        .getElementById("detalleNombre")
        .textContent =
            destino.nombre;


    document
        .getElementById("detalleUbicacion")
        .textContent =
            `📍 ${destino.departamento}, Nicaragua`;


    document
        .getElementById("detalleDescripcion")
        .textContent =
            destino.descripcion;


    document
        .getElementById("detalleHorario")
        .textContent =
            destino.horario;


    document
        .getElementById("detallePrecio")
        .textContent =
            destino.precio;


    document
        .getElementById("detalleRecomendacion")
        .textContent =
            destino.recomendacion;


    document
    .getElementById("detalleEmoji")
    .innerHTML =
        `<img 
            src="${destino.imagen}" 
            alt="${destino.nombre}"
            class="foto-detalle"
        >`;


    document
    .getElementById("detallePortada")
    .style
    .background =
        "#083B55";


    actualizarFavoritoDetalle();


    mostrarPantalla(
        pantallas.detalle
    );

}


function actualizarFavoritoDetalle() {

    if (!destinoActual) {
        return;
    }


    const boton =
        document.getElementById(
            "btnFavoritoDetalle"
        );


    const favorito =
        esFavorito(
            destinoActual.id
        );


    boton.textContent =
        favorito
            ? "♥"
            : "♡";


    boton.classList.toggle(
        "guardado",
        favorito
    );

}


document
    .getElementById("btnFavoritoDetalle")
    .addEventListener(
        "click",
        () => {

            if (destinoActual) {

                cambiarFavorito(
                    destinoActual.id
                );

            }

        }
    );


document
    .getElementById("btnVolverDetalle")
    .addEventListener(
        "click",
        () => {

            if (
                pantallaAnterior ===
                pantallas.favoritos
            ) {

                renderFavoritos();

            }


            mostrarPantalla(
                pantallaAnterior
            );

        }
    );


document
    .getElementById("btnMapa")
    .addEventListener(
        "click",
        () => {

            if (!destinoActual) {
                return;
            }


            window.open(
                destinoActual.mapa,
                "_blank"
            );

        }
    );


/* ======================================================
   FAVORITOS
====================================================== */

function renderFavoritos() {

    const favoritos =
        obtenerFavoritos();


    const favoritosCompletos =
        destinos.filter(
            destino =>
                favoritos.includes(destino.id)
        );


    const lista =
        document.getElementById(
            "listaFavoritos"
        );


    const vacio =
        document.getElementById(
            "favoritosVacio"
        );


    if (
        favoritosCompletos.length === 0
    ) {

        lista.innerHTML = "";

        vacio.style.display =
            "block";

        return;

    }


    vacio.style.display =
        "none";


    lista.innerHTML =
        favoritosCompletos
            .map(crearTarjeta)
            .join("");


    activarTarjetas(lista);

}


document
    .getElementById("btnExplorarFavoritos")
    .addEventListener(
        "click",
        () => {

            irA("explorar");

        }
    );


/* ======================================================
   PERFIL
====================================================== */

function prepararPerfil() {

    const usuario =
        obtenerUsuario();


    if (!usuario) {
        return;
    }


    const inicial =
        usuario.nombre
            .charAt(0)
            .toUpperCase();


    document
        .getElementById("perfilInicial")
        .textContent =
            inicial;


    document
        .getElementById("perfilNombre")
        .textContent =
            usuario.nombre;


    document
        .getElementById("perfilCorreo")
        .textContent =
            usuario.correo;


    document
        .getElementById("perfilNombreDato")
        .textContent =
            usuario.nombre;


    document
        .getElementById("perfilCorreoDato")
        .textContent =
            usuario.correo;


    document
        .getElementById("perfilCantidadFavoritos")
        .textContent =
            obtenerFavoritos().length;

}


document
    .getElementById("btnPerfilFavoritos")
    .addEventListener(
        "click",
        () => {

            irA("favoritos");

        }
    );


/* ======================================================
   CERRAR SESIÓN
====================================================== */

document
    .getElementById("btnCerrarSesion")
    .addEventListener(
        "click",
        () => {

            const confirmar =
                window.confirm(
                    "¿Deseas cerrar sesión?"
                );


            if (!confirmar) {
                return;
            }


            document
                .getElementById("formLogin")
                .reset();


            mostrarPantalla(
                pantallas.login
            );

        }
    );


/* ======================================================
   MENÚ INFERIOR
====================================================== */

document
    .querySelectorAll("[data-ir]")
    .forEach(boton => {

        boton.addEventListener(
            "click",
            () => {

                irA(
                    boton.dataset.ir
                );

            }
        );

    });


/* ======================================================
   INICIAL
====================================================== */

renderInicio();
renderExplorar();
renderFavoritos();