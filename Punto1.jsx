function Punto1() {
  const nombre = "Daniel";
  const ciudad = "Bogotá";
  const anio = new Date().getFullYear();

  return (
    <p>{`Hola, soy ${nombre} de ${ciudad} y estamos en ${anio}`}</p>
  );
}

export default Punto1;
