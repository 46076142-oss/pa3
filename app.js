// 1. VALORES, TIPOS, OPERADORES Y MAPAS
let segundosRestantes = 300;
let categoriaActual = "Todos";

const mapaDescuentos = new Map([
    ["Fisico", 0.05],
    ["Digital", 0.15]
]);

// 2. CLASES, ENCAPSULAMIENTO, PROTOTIPOS Y POLIMORFISMO
class Producto {
    #precioBase;

    constructor(id, nombre, precio, tipo, imagenUrl) {
        this.id = id;
        this.nombre = nombre;
        this.#precioBase = precio;
        this.tipo = tipo;
        this.imagenUrl = imagenUrl;
    }

    get precio() {
        return this.#precioBase;
    }

    calcularPrecioFinal() {
        return this.#precioBase;
    }

    obtenerSubdetalle() {
        return "Producto estándar";
    }
}

class ProductoFisico extends Producto {
    constructor(id, nombre, precio, costoEnvio, imagenUrl) {
        super(id, nombre, precio, "Fisico", imagenUrl);
        this.costoEnvio = costoEnvio;
    }

    calcularPrecioFinal() {
        return this.precio + this.costoEnvio;
    }

    obtenerSubdetalle() {
        return `Incluye $${this.costoEnvio} de envío seguro`;
    }
}

class ProductoDigital extends Producto {
    constructor(id, nombre, precio, imagenUrl) {
        super(id, nombre, precio, "Digital", imagenUrl);
    }

    calcularPrecioFinal() {
        const desc = mapaDescuentos.get(this.tipo) || 0;
        return this.precio * (1 - desc);
    }

    obtenerSubdetalle() {
        return "Entrega inmediata + 15% DCTO aplicado";
    }
}

Producto.prototype.obtenerEtiqueta = function() {
    return this.tipo === "Fisico" ? "📦 Envío Físico" : "⚡ Descarga Digital";
};

// 3. ARRAYS Y OBJETOS (Con fotografías reales)
// Función auxiliar para generar ilustraciones vectoriales limpias que siempre cargan
const crearImagenSVG = (fondo1, fondo2, emoji, etiqueta) => {
    const svg = `<svg xmlns="http://w3.org" width="600" height="400" viewBox="0 0 600 400">
        <defs>
            <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${fondo1}"/>
                <stop offset="100%" stop-color="${fondo2}"/>
            </linearGradient>
        </defs>
        <rect width="600" height="400" fill="url(#g)"/>
        <circle cx="300" cy="175" r="85" fill="rgba(255,255,255,0.18)"/>
        <text x="300" y="205" font-size="95" text-anchor="middle" dominant-baseline="middle">${emoji}</text>
        <text x="300" y="325" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="rgba(255,255,255,0.85)" text-anchor="middle" letter-spacing="2">${etiqueta}</text>
    </svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

// 3. ARRAYS Y OBJETOS (Con gráficos vectoriales de carga instantánea)
const catalogoProductos = [
    new ProductoFisico(
        1,
        "Laptop Gamer Pro 16\"",
        1200,
        25,
        crearImagenSVG("#1e1b4b", "#4f46e5", "💻", "HARDWARE PRO")
    ),
    new ProductoDigital(
        2,
        "Suite Antivirus Total 2026",
        50,
        crearImagenSVG("#064e3b", "#10b981", "🛡️", "SEGURIDAD DIGITAL")
    ),
    new ProductoFisico(
        3,
        "Teclado Mecánico RGB",
        85,
        10,
        crearImagenSVG("#311042", "#9333ea", "⌨️", "PERIFÉRICOS")
    ),
    new ProductoDigital(
        4,
        "Curso FullStack JavaScript",
        60,
        crearImagenSVG("#1e3a8a", "#0284c7", "🎓", "FORMACIÓN ONLINE")
    ),
    new ProductoFisico(
        5,
        "Audífonos Noise Cancelling",
        150,
        15,
        crearImagenSVG("#0f172a", "#334155", "🎧", "AUDIO PREMIUM")
    ),
    new ProductoDigital(
        6,
        "Plantillas UI/UX Premium",
        35,
        crearImagenSVG("#701a75", "#db2777", "🎨", "DISEÑO WEB")
    )
];


let carrito = [];

// 4. FUNCIONES (Recursiva, Creciente y Flecha)
function calcularDescuentoRecursivo(cantidadItems) {
    if (cantidadItems <= 1) return 0;
    return 5 + calcularDescuentoRecursivo(cantidadItems - 1);
}

const generarIdTransaccion = (() => {
    let contador = 1000;
    return () => ++contador;
})();

const buscarProductoPorId = (id) => catalogoProductos.find(prod => prod.id === id);

// 5. ESTRUCTURAS DE CONTROL Y MANIPULACIÓN DEL DOM
const contenedorCatalogo = document.getElementById("catalogo");
const inputBuscador = document.getElementById("buscador");

function filtrarYRenderizar() {
    const texto = inputBuscador.value.toLowerCase();
    
    const filtrados = catalogoProductos.filter(prod => {
        const coincideTexto = prod.nombre.toLowerCase().includes(texto);
        const coincideCategoria = categoriaActual === "Todos" || prod.tipo === categoriaActual;
        return coincideTexto && coincideCategoria;
    });

    renderizarCatalogo(filtrados);
}

function renderizarCatalogo(lista) {
    contenedorCatalogo.innerHTML = "";
    
    if (lista.length === 0) {
        contenedorCatalogo.innerHTML = "<p>No se encontraron productos con esos filtros.</p>";
        return;
    }

    for (const prod of lista) {
        const card = document.createElement("article");
        card.className = "tarjeta";
        card.innerHTML = `
            <div class="tarjeta-img-wrapper">
                <img src="${prod.imagenUrl}" alt="${prod.nombre}" loading="lazy">
            </div>
            <div class="tarjeta-body">
                <div>
                    <span class="etiqueta">${prod.obtenerEtiqueta()}</span>
                    <h3>${prod.nombre}</h3>
                    <p class="detalle-extra">${prod.obtenerSubdetalle()}</p>
                </div>
                <div>
                    <p class="precio">$${prod.calcularPrecioFinal().toFixed(2)}</p>
                    <button class="btn-agregar" onclick="agregarAlCarrito(${prod.id})">
                        + Agregar al carrito
                    </button>
                </div>
            </div>
        `;
        contenedorCatalogo.appendChild(card);
    }
}

function agregarAlCarrito(id) {
    const producto = buscarProductoPorId(id);
    const itemExistente = carrito.find(item => item.producto.id === id);

    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({ producto, cantidad: 1, transaccion: generarIdTransaccion() });
    }
    actualizarCarritoUI();
}

function actualizarCarritoUI() {
    const listaUI = document.getElementById("lista-carrito");
    const contadorUI = document.getElementById("contador-carrito");
    listaUI.innerHTML = "";

    let subtotal = 0;
    let totalItems = 0;

    let i = 0;
    while (i < carrito.length) {
        const item = carrito[i];
        const costoItem = item.producto.calcularPrecioFinal() * item.cantidad;
        subtotal += costoItem;
        totalItems += item.cantidad;

        const li = document.createElement("li");
        li.innerHTML = `
            <div class="item-info-mini">
                <img src="${item.producto.imagenUrl}" alt="${item.producto.nombre}">
                <div>
                    <strong>${item.producto.nombre}</strong>
                    <br><small>Cant: ${item.cantidad} • Orden #${item.transaccion}</small>
                </div>
            </div>
            <strong>$${costoItem.toFixed(2)}</strong>
        `;
        listaUI.appendChild(li);
        i++;
    }

    const descuento = calcularDescuentoRecursivo(totalItems);
    const total = Math.max(0, subtotal - descuento);

    contadorUI.textContent = totalItems;
    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("descuento").textContent = descuento.toFixed(2);
    document.getElementById("total").textContent = total.toFixed(2);
}

// 6. EVENTOS (Carga, Foco, Teclado, Scroll, Temporizador y Propagación)
document.addEventListener("DOMContentLoaded", () => {
    renderizarCatalogo(catalogoProductos);
});

// Delegación de eventos en botones de categoría
document.getElementById("filtros-categoria").addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-filtro")) {
        document.querySelectorAll(".btn-filtro").forEach(btn => btn.classList.remove("activo"));
        e.target.classList.add("activo");
        categoriaActual = e.target.dataset.categoria;
        filtrarYRenderizar();
    }
});

const ayudaBuscador = document.getElementById("ayuda-buscador");

inputBuscador.addEventListener("focus", () => {
    inputBuscador.classList.add("enfocado");
    ayudaBuscador.classList.remove("oculto");
});

inputBuscador.addEventListener("blur", () => {
    inputBuscador.classList.remove("enfocado");
    ayudaBuscador.classList.add("oculto");
});

inputBuscador.addEventListener("keyup", () => {
    filtrarYRenderizar();
});

window.addEventListener("scroll", () => {
    const scrollActual = window.scrollY;
    const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
    const porcentaje = alturaTotal > 0 ? (scrollActual / alturaTotal) * 100 : 0;
    document.getElementById("barra-progreso").style.width = `${porcentaje}%`;
});

const intervalo = setInterval(() => {
    if (segundosRestantes <= 0) {
        clearInterval(intervalo);
        document.getElementById("tiempo").textContent = "¡Expirado!";
        return;
    }
    segundosRestantes--;
    const min = String(Math.floor(segundosRestantes / 60)).padStart(2, "0");
    const seg = String(segundosRestantes % 60).padStart(2, "0");
    document.getElementById("tiempo").textContent = `${min}:${seg}`;
}, 1000);

const panelCarrito = document.getElementById("panel-carrito");
const cajaCarrito = document.getElementById("caja-carrito");

document.getElementById("btn-ver-carrito").addEventListener("click", () => {
    panelCarrito.classList.remove("carrito-oculto");
});

document.getElementById("btn-cerrar-carrito").addEventListener("click", () => {
    panelCarrito.classList.add("carrito-oculto");
});

panelCarrito.addEventListener("click", () => {
    panelCarrito.classList.add("carrito-oculto");
});

cajaCarrito.addEventListener("click", (e) => {
    e.stopPropagation();
});

document.querySelector(".carrito-acciones").addEventListener("click", (e) => {
    switch (e.target.id) {
        case "btn-vaciar":
            carrito = [];
            actualizarCarritoUI();
            break;
        case "btn-comprar":
            if (carrito.length > 0) {
                alert("¡Gracias por tu compra! Tu pedido ha sido procesado.");
                carrito = [];
                actualizarCarritoUI();
                panelCarrito.classList.add("carrito-oculto");
            } else {
                alert("Tu carrito está vacío.");
            }
            break;
    }
});
