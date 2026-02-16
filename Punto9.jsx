function Punto9() {

  const notificaciones = ["Mensaje nuevo", "Tarea pendiente"];
  const mostrarNotificaciones = true;

  return (
    <div>
      {
        mostrarNotificaciones && notificaciones.length > 0
          ? notificaciones.map((n, i) => <p key={i}>{n}</p>)
          : "No hay notificaciones"
      }
    </div>
  );
}

export default Punto9;
