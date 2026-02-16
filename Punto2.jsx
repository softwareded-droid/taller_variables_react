function Punto2() {

  function calcularEdad(anioNacimiento) {
    const anioActual = new Date().getFullYear();
    return anioActual - anioNacimiento;
  }

  return (
    <div>
      <h3>Punto 2 - Cálculo de Edad</h3>

      <p>Edad 2000: {calcularEdad(2000)} años</p>
      <p>Edad 1995: {calcularEdad(1995)} años</p>
      <p>Edad 2010: {calcularEdad(2010)} años</p>
    </div>
  );
}

export default Punto2;
