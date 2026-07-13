/* ----------- 1) Lista de productos disponibles ----------- */

/* Cada producto es un objeto con nombre, precio e imagen. */

const productos = [
    {
        nombre: "Daredevil Helmet",
        precio: 250,
        imagen: "imagenes/helmet.jpg"
    },
    {
        nombre: "Billy Club",
        precio: 180,
        imagen: "imagenes/billyclub.jpg"
    },
    {
        nombre: "Sai",
        precio: 160,
        imagen: "imagenes/sai.jpg"
    },
    {
        nombre: "Tactical Knife",
        precio: 140,
        imagen: "imagenes/knife.jpg"
    },
    {
        nombre: "Punisher Skull",
        precio: 90,
        imagen: "imagenes/skull.jpg"
    }
];

/* ----------- 2) El módulo del carrito (visto en clase) ----------- */

let carrito = [];

// Nombre de la "caja" donde guardamos el carrito en el navegador.
const CLAVE_CARRITO = "carrito_daredevil";

// Guarda el carrito en el localStorage del navegador.
// Como localStorage solo guarda texto, convertimos el array a JSON.

function guardarCarrito() {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}

// Lee el carrito guardado (si existe) y lo vuelve a cargar en memoria.
function cargarCarrito() {
    let guardado = localStorage.getItem(CLAVE_CARRITO);

    if (guardado) {

        // JSON.parse convierte el texto de vuelta a un array de objetos.
        carrito = JSON.parse(guardado);
    }
}

// Agrega un producto al carrito.
function agregarProducto(indice) {
    carrito.push(productos[indice]);

    // Cada vez que agregamos algo, actualizamos lo que se ve en pantalla.
    actualizarCarrito();
}

// Calcula el precio total de todos los productos del carrito.

function calcularTotal() {
    let total = 0;

    for (let producto of carrito) {
        total += producto.precio;
    }

    return total;
}

// Muestra los productos actuales del carrito en consola.

function mostrarCarrito() {
    console.log("Productos del carrito:");

    for (let producto of carrito) {
        console.log(producto.nombre + " - $" + producto.precio);
    }
}

/* ----------- 3) Funciones para mostrar todo en la página ----------- */

// Dibuja las tarjetas de los productos disponibles.
function mostrarProductos() {
    let lista = document.getElementById("lista-productos");
    lista.innerHTML = "";

    for (let i = 0; i < productos.length; i++) {
        let producto = productos[i];
        let item = document.createElement("li");
        item.className = "producto-card";
        item.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>$${producto.precio}</p>
            <button class="btn btn-red btn-agregar" data-indice="${i}">
                Agregar al carrito
            </button>
        `;

        lista.appendChild(item);
    }

    // Le ponemos el evento click a cada botón "Agregar".
    let botones = document.querySelectorAll(".btn-agregar");

    for (let boton of botones) {
        boton.addEventListener("click", function () {
            let indice = boton.getAttribute("data-indice");
            agregarProducto(indice);
        });
    }
}

// Saca un producto del carrito según su posición.
function quitarProducto(indice) {
    let producto = carrito[indice];
    carrito.splice(indice, 1);
    console.log(producto.nombre + " quitado del carrito");

    actualizarCarrito();
}

// Vacía el carrito completo.
function vaciarCarrito() {
    carrito = [];
    console.log("Carrito vaciado");

    actualizarCarrito();
}

// Refresca lo que se ve del carrito: productos, total y cantidad.

function actualizarCarrito() {
    let listaCarrito = document.getElementById("items-carrito");
    let totalTexto = document.getElementById("total-carrito");
    let cantidadTexto = document.getElementById("cantidad-carrito");

    listaCarrito.innerHTML = "";

    if (carrito.length === 0) {
        listaCarrito.innerHTML = 
        "<li class='carrito-vacio'>Tu carrito está vacío.</li>";
    } else {
        for (let i = 0; i < carrito.length; i++) {
            let producto = carrito[i];

            let item = document.createElement("li");
            item.className = "carrito-item";

            item.innerHTML = `
                <span>${producto.nombre}</span>
                <span class="carrito-precio">$${producto.precio}</span>
                <button class="btn-quitar" data-indice="${i}">
                    ✕
                </button>
            `;

            listaCarrito.appendChild(item);
        }

        // Evento para los botones de quitar.
        let botonesQuitar = document.querySelectorAll(".btn-quitar");

        for (let boton of botonesQuitar) {
            boton.addEventListener("click", function () {
                let indice = boton.getAttribute("data-indice");
                quitarProducto(indice);
            });
        }
    }

    totalTexto.textContent = "$" + calcularTotal();
    cantidadTexto.textContent = carrito.length;

    // Guardamos el estado actual del carrito para no perderlo al recargar.
    guardarCarrito();

    // También lo mostramos en la consola.
    mostrarCarrito();
}


/* ----------- 4) Pago (solo maquetado, sin funcionalidad real) ----------- */

function finalizarCompra() {
    if (carrito.length === 0) {
        Swal.fire({
            icon: "warning",
            title: "Carrito vacío",
            text: "Agrega productos antes de finalizar la compra."
        });
        return;
    }

    Swal.fire({
        icon: "success",
        title: "¡Compra realizada!",
        html:
        "Total a pagar: <strong>$" + calcularTotal() + "</strong><br><br>" +
        "<small>Gracias por visitar Hell's Kitchen Shop.</small>"
    });
    carrito = [];

    actualizarCarrito();
}


/* ----------- 5) Arranque: cuando carga la página ----------- */

document.addEventListener("DOMContentLoaded", function () {
    // Primero recuperamos el carrito guardado.
    cargarCarrito();

    mostrarProductos();
    actualizarCarrito();

    let botonVaciar = document.getElementById("btn-vaciar");
    let botonPagar = document.getElementById("btn-pagar");

    botonVaciar.addEventListener("click", vaciarCarrito);
    botonPagar.addEventListener("click", finalizarCompra);
});