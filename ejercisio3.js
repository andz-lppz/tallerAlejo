const precios = [100, 200, 300];

const preciosConIVA = precios.map(function(precio) {
  return precio * 1.19;
});

console.log(preciosConIVA);
