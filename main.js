// Variables globales
const productos = [
    {
        id: 1,
        nombre: "Monitor",
        precio: 149.99,
        imagen: "https://pbs.twimg.com/profile_images/1872747345017778176/w2qU4ihm_400x400.jpg"
    },
    {
        id: 2,
        nombre: "Auris de virgo",
        precio: 49.99,
        imagen: "https://http2.mlstatic.com/D_NQ_NP_677628-MLA74952567305_032024-O.webp"
    },
    {
        id: 3,
        nombre: "Remera de virgo",
        precio: 24.99,
        imagen: "https://www.ole.com.ar/images/2021/02/09/5xoZCyeDq_720x0__1.jpg"
    },
    {
        id: 4,
        nombre: "Cabezal de virgo",
        precio: 19.99,
        imagen: "https://www.ole.com.ar/2022/06/25/naVg1UrDC_660x385__1.jpg"   
    },
    {
        id: 5,
        nombre: "Remera de militancia",
        precio: 9.99,
        imagen: "https://pbs.twimg.com/media/Fqlf2OIWcAEVdVM.jpg"
    }
];

const carrito = [];

// Función para filtrar productos
function filtrarProductos(termino) {
    const productosFiltrados = productos.filter(producto => 
        producto.nombre.toLowerCase().includes(termino.toLowerCase())
    );
    mostrarProductos(productosFiltrados);
}

// Función para mostrar productos (ahora acepta una lista de productos)
function mostrarProductos(listaProductos = productos) {
    const contenedor = document.getElementById('productos');
    contenedor.innerHTML = '';
    listaProductos.forEach(producto => {
        const div = document.createElement('div');
        div.className = 'producto';
        div.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>Precio: $${producto.precio.toFixed(2)}</p>
            <button onclick="agregarAlCarrito(${producto.id})">Agregar al carrito</button>
        `;
        contenedor.appendChild(div);
    });
}

function agregarAlCarrito(id) {
    const producto = productos.find(p => p.id === id);
    const item = carrito.find(p => p.id === id);
    if (item) {
        item.cantidad += 1;
    } else {
        carrito.push({...producto, cantidad: 1});
    }
    mostrarCarrito();
}

function mostrarCarrito() {
    const lista = document.getElementById('carrito-lista');
    lista.innerHTML = '';
    let total = 0;
    carrito.forEach(item => {
        total += item.precio * item.cantidad;
        const li = document.createElement('li');
        li.textContent = `${item.nombre} x${item.cantidad} - $${(item.precio * item.cantidad).toFixed(2)}`;
        lista.appendChild(li);
    });
    document.getElementById('total').textContent = `Total: $${total.toFixed(2)}`;
}

function limpiarCarrito() {
    carrito.length = 0; // Vacía el array del carrito
    mostrarCarrito(); // Actualiza la visualización
}

// Event listener para el buscador
document.getElementById('buscador').addEventListener('input', function(e) {
    const termino = e.target.value;
    if (termino.trim() === '') {
        mostrarProductos(); // Mostrar todos los productos si está vacío
    } else {
        filtrarProductos(termino);
    }
});

mostrarProductos();