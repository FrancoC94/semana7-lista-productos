// ARREGLO DE PRODUCTOS ECUATORIANOS
const productos = [
  {
    nombre: "Café de Loja",
    precio: "$6.00",
    descripcion: "Café artesanal cultivado en el sur del Ecuador."
  },
  {
    nombre: "Chocolate Amazónico",
    precio: "$4.50",
    descripcion: "Chocolate elaborado con cacao fino de aroma."
  },
  {
    nombre: "Sombrero de Paja Toquilla",
    precio: "$25.00",
    descripcion: "Producto artesanal reconocido a nivel mundial."
  }
];

// REFERENCIA AL DOM
const lista = document.getElementById("listaProductos");
const boton = document.getElementById("btnAgregar");

// FUNCIÓN PARA RENDERIZAR PRODUCTOS
function renderizarProductos() {
  lista.innerHTML = "";

  productos.forEach(producto => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${producto.nombre}</strong><br>
      Precio: ${producto.precio}<br>
      ${producto.descripcion}
    `;
    lista.appendChild(li);
  });
}

// PRODUCTO NUEVO QUE SE AGREGA CON EL BOTÓN
boton.addEventListener("click", () => {
  const nuevoProducto = {
    nombre: "Queso Manaba",
    precio: "$3.00",
    descripcion: "Queso tradicional de la costa ecuatoriana."
  };

  productos.push(nuevoProducto);
  renderizarProductos();
});

// GENERAR LISTA AL CARGAR LA PÁGINA
renderizarProductos();
