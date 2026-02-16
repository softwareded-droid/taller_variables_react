function Punto5() {

  const productos = [
    { id: 1, nombre: "Laptop", precio: 2500, stock: 5 },
    { id: 2, nombre: "Mouse", precio: 80, stock: 0 },
    { id: 3, nombre: "Teclado", precio: 150, stock: 2 },
  ];

  return (
    <div>
      <h2>Punto 5 - Estado de Stock</h2>

      {productos.map((producto) => (
        <div
          key={producto.id}
          style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}
        >
          <p><strong>Nombre:</strong> {producto.nombre}</p>
          <p><strong>Precio:</strong> ${producto.precio}</p>

          <p>
            <strong>Estado:</strong>{" "}
            {producto.stock > 0 ? "Disponible" : "Agotado"}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Punto5;
