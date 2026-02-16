function Punto4() {

  const productos = [
    { id: 1, nombre: "Laptop", precio: 2500 },
    { id: 2, nombre: "Mouse", precio: 80 },
    { id: 3, nombre: "Teclado", precio: 150 },
  ];

  return (
    <div>
      <h2>Punto 4 - Lista de Productos</h2>

      {productos.map((producto) => (
        <div
          key={producto.id}
          style={{ border: "1px solid black", margin: "10px", padding: "10px" }}
        >
          <p><strong>ID:</strong> {producto.id}</p>
          <p><strong>Nombre:</strong> {producto.nombre}</p>
          <p><strong>Precio:</strong> ${producto.precio}</p>
        </div>
      ))}
    </div>
  );
}

export default Punto4;
