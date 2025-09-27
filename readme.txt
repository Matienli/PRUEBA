COMENTARIOS DE FUNCIONES - TIENDA DE PRODUCTOS MOMO MANIA
========================================================

FUNCIONES JAVASCRIPT (main.js):
===============================

1. filtrarProductos(termino)
   - Propósito: Filtra los productos según el término de búsqueda
   - Parámetros: termino (string) - texto a buscar
   - Funcionamiento: 
     * Convierte el término a minúsculas para búsqueda insensible a mayúsculas
     * Filtra el array 'productos' buscando coincidencias en el nombre
     * Llama a mostrarProductos() con los productos filtrados
   - Uso: Se ejecuta automáticamente cuando el usuario escribe en el buscador

2. mostrarProductos(listaProductos = productos)
   - Propósito: Renderiza los productos en la página
   - Parámetros: listaProductos (array) - lista de productos a mostrar (opcional, por defecto usa todos)
   - Funcionamiento:
     * Obtiene el contenedor de productos del DOM
     * Limpia el contenido anterior
     * Crea elementos HTML para cada producto (imagen, nombre, precio, botón)
     * Agrega cada producto al contenedor
   - Uso: Se ejecuta al cargar la página y cuando se filtran productos

3. agregarAlCarrito(id)
   - Propósito: Agrega un producto al carrito de compras
   - Parámetros: id (number) - ID del producto a agregar
   - Funcionamiento:
     * Busca el producto en el array 'productos' por su ID
     * Verifica si el producto ya existe en el carrito
     * Si existe: incrementa la cantidad
     * Si no existe: agrega el producto con cantidad 1
     * Actualiza la visualización del carrito
   - Uso: Se ejecuta cuando el usuario hace clic en "Agregar al carrito"

4. mostrarCarrito()
   - Propósito: Actualiza la visualización del carrito de compras
   - Parámetros: Ninguno
   - Funcionamiento:
     * Limpia la lista del carrito en el DOM
     * Calcula el total sumando precio × cantidad de cada item
     * Crea elementos <li> para cada producto en el carrito
     * Actualiza el total mostrado
   - Uso: Se ejecuta cada vez que se modifica el carrito

5. limpiarCarrito()
   - Propósito: Vacía completamente el carrito de compras
   - Parámetros: Ninguno
   - Funcionamiento:
     * Vacía el array 'carrito' usando carrito.length = 0
     * Llama a mostrarCarrito() para actualizar la visualización
   - Uso: Se ejecuta cuando el usuario hace clic en "Limpiar Carrito"

EVENT LISTENERS:
================

1. Buscador de productos
   - Elemento: input con id="buscador"
   - Evento: 'input' (se ejecuta mientras el usuario escribe)
   - Funcionamiento:
     * Obtiene el valor del campo de búsqueda
     * Si está vacío: muestra todos los productos
     * Si tiene texto: filtra los productos con ese término
   - Uso: Búsqueda en tiempo real

VARIABLES GLOBALES:
==================

1. productos (array)
   - Contiene la lista de todos los productos disponibles
   - Cada producto tiene: id, nombre, precio, imagen
   - Se usa para mostrar productos y buscar

2. carrito (array)
   - Contiene los productos agregados al carrito
   - Cada item tiene: id, nombre, precio, imagen, cantidad
   - Se modifica al agregar/limpiar productos

ESTRUCTURA HTML:
================

- Header: Logo + título de la tienda
- Buscador: Campo de búsqueda con ícono de lupa
- Productos: Grid de productos con imagen, nombre, precio y botón
- Carrito: Lista de productos, total y botón de limpiar

ESTILOS CSS PRINCIPALES:
========================

- Diseño responsive con flexbox
- Colores: Verde para botones de agregar, rojo para limpiar
- Efectos hover en botones
- Bordes redondeados y sombras para elementos
- Alineación centrada de elementos
