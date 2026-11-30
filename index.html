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

    constructor(id, nombre, precio, tipo, icono, colorFondo, etiquetaBanner) {
        this.id = id;
        this.nombre = nombre;
        this.#precioBase = precio;
        this.tipo = tipo;
        this.icono = icono;
        this.colorFondo = colorFondo;
        this.etiquetaBanner = etiquetaBanner;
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
    constructor(id, nombre, precio, costoEnvio, icono, colorFondo, etiquetaBanner) {
        super(id, nombre, precio, "Fisico", icono, colorFondo, etiquetaBanner);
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
    constructor(id, nombre, precio, icono, colorFondo, etiquetaBanner) {
        super(id, nombre, precio, "Digital", icono, colorFondo, etiquetaBanner);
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

// 3. ARRAYS Y OBJETOS
const catalogoProductos = [
    new ProductoFisico(1, "Laptop Gamer Pro 16", 1200, 25, "💻", "linear-gradient(135deg, #1e1b4b, #4f46e5)", "HARDWARE PRO"),
    new ProductoDigital(2, "Suite Antivirus Total 2026", 50, "🛡️", "linear-gradient(135deg, #064e3b, #10b981)", "SEGURIDAD DIGITAL"),
    new ProductoFisico(3, "Teclado Mecanico RGB", 85, 10, "⌨️", "linear-gradient(135deg, #311042, #9333ea)", "PERIFERICOS"),
    new ProductoDigital(4, "Curso FullStack JavaScript", 60, "🎓", "linear-gradient(135deg, #1e3a8a, #0284c7)", "FORMACION ONLINE"),
    new ProductoFisico(5, "Audifonos Noise Cancelling", 150, 15, "🎧", "linear-gradient(135deg, #0f172a, #334155)", "AUDIO PREMIUM"),
    new ProductoDigital(6, "Plantillas UI/UX Premium", 35, "🎨", "linear-gradient(135deg, #701a75, #db2777)", "DISENO WEB")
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
            <div class="tarjeta-banner" style="background: ${prod.colorFondo};">
                <span class="banner-icono">${prod.icono}</span>
                <span class="banner-sub">${prod.etiquetaBanner}</span>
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
            <div>
                <strong>${item.producto.icono} ${item.producto.nombre}</strong>
                <br><small>Cant: ${item.cantidad} • Orden #${item.transaccion}</small>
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
// Ejecución inmediata de respaldo
renderizarCatalogo(catalogoProductos);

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
