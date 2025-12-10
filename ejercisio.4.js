const edades = [12, 18, 20, 15, 30, 8];

const mayores = edades.filter(function(edad) {
  return edad >= 18;
});

console.log(mayores);
