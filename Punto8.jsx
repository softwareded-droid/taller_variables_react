function Punto8() {
  const logueado = true;
  const rol = "admin";

  return (
    <div>
      {
        !logueado
          ? "Inicie sesión"
          : rol === "admin"
            ? "Panel Admin"
            : "Panel Usuario"
      }
    </div>
  );
}

export default Punto8;
