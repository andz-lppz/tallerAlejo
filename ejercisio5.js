const productos = [
  { id: 1, nombre: "mouse", precio: 50000 },
  { id: 2, nombre: "teclado", precio: 150000 },
  { id: 3, nombre: "monitor", precio: 900000 }
];

const encontradoNombre = productos.find(function(prod) {
  return prod.nombre === "teclado";
});

console.log(encontradoNombre);

const encontradoPrecio = productos.find(function(prod) {
  return prod.precio > 100000;
});

console.log(encontradoPrecio);
