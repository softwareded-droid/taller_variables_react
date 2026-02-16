function Punto3() {

  function mensajeEstado(activo) {
    return activo ? <span>Activo</span> : <span>Inactivo</span>;
  }

  return (
    <div>
      <p>Usuario 1: {mensajeEstado(true)}</p>
      <p>Usuario 2: {mensajeEstado(false)}</p>
    </div>
  );
}

export default Punto3;
