// Carga de productos desde API
async function cargarProductos() {
    const contenedor = document.getElementById("lista-productos");

    try {
        const res = await fetch("https://fakestoreapi.com/products");
        const productos = await res.json();

        contenedor.innerHTML = "";

        productos.forEach(prod => {
            const card = document.createElement("div");
            card.classList.add("card");

            card.innerHTML = `
                <img src="${prod.image}" alt="${prod.title}">
                <h3>${prod.title}</h3>
                <p>$${prod.price}</p>
                <button class="agregar" 
                        data-id="${prod.id}"
                        data-titulo="${prod.title}"
                        data-precio="${prod.price}">
                    Agregar al carrito
                </button>
            `;

            contenedor.appendChild(card);
        });

        document.querySelectorAll(".agregar").forEach(btn =>
            btn.addEventListener("click", agregarAlCarrito)
        );

    } catch (err) {
        console.log("Error cargando productos", err);
    }
}

// CARRITO
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function agregarAlCarrito(e) {
    const id = e.target.dataset.id;
    const titulo = e.target.dataset.titulo;
    const precio = parseFloat(e.target.dataset.precio);

    const existe = carrito.find(p => p.id === id);

    if (existe) {
        existe.cantidad++;
    } else {
        carrito.push({ id, titulo, precio, cantidad: 1 });
    }

    guardarCarrito();
    renderCarrito();
}

function renderCarrito() {
    const lista = document.getElementById("lista-carrito");
    const total = document.getElementById("total-carrito");
    const contador = document.getElementById("contador-carrito");

    lista.innerHTML = "";
    let suma = 0;

    carrito.forEach(item => {
        suma += item.precio * item.cantidad;

        const li = document.createElement("li");
        li.innerHTML = `
            ${item.titulo} - $${item.precio} x 
            <input type="number" min="1" value="${item.cantidad}" 
                   data-id="${item.id}" class="edit-cantidad">
            <button class="eliminar" data-id="${item.id}">X</button>
        `;

        lista.appendChild(li);
    });

    total.textContent = suma.toFixed(2);
    contador.textContent = carrito.reduce((acc, p) => acc + p.cantidad, 0);

    document.querySelectorAll(".edit-cantidad").forEach(inp => 
        inp.addEventListener("input", editarCantidad)
    );

    document.querySelectorAll(".eliminar").forEach(btn => 
        btn.addEventListener("click", eliminarProducto)
    );
}

function editarCantidad(e) {
    const id = e.target.dataset.id;
    const cant = parseInt(e.target.value);

    const producto = carrito.find(p => p.id === id);
    producto.cantidad = cant;

    guardarCarrito();
    renderCarrito();
}

function eliminarProducto(e) {
    const id = e.target.dataset.id;
    carrito = carrito.filter(p => p.id !== id);

    guardarCarrito();
    renderCarrito();
}

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

/* FINALIZAR COMPRA */
document.getElementById("finalizar-compra").addEventListener("click", () => {
    if (carrito.length === 0) {
        alert("El carrito está vacío.");
        return;
    }

    alert("¡Su compra fue exitosa!");

    carrito = [];
    guardarCarrito();
    renderCarrito();
});

// Inicialización
cargarProductos();
renderCarrito();
