import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  // 1. Inicializar el estado desde Local Storage
  const [productos, setProductos] = useState(() => {
    const guardados = localStorage.getItem('productos_electronicos');
    if (guardados) {
      return JSON.parse(guardados);
    } else {
      return [];
    }
  });

 
  const formularioInicial = {
    codigo: '',
    producto: '',
    descripcion: '',
    precio: '',
    cantidad: '',
    descuento: ''
  };
  const [formData, setFormData] = useState(formularioInicial);
  const [editando, setEditando] = useState(false);
  const [busqueda, setBusqueda] = useState('');


  useEffect(() => {
    localStorage.setItem('productos_electronicos', JSON.stringify(productos));
  }, [productos]);

  // Manejar cambios en los inputs del formulario
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editando) {
      // Actualizar producto existente
      setProductos(productos.map(p => p.codigo === formData.codigo ? formData : p));
      setEditando(false);
    } else {
      // Validar que el código no se repita al crear
      if(productos.find(p => p.codigo.toLowerCase() === formData.codigo.toLowerCase())) {
         alert("Este código de producto ya existe.");
         return;
      }
      if(productos.find(p => p.producto.toLowerCase() === formData.producto.toLowerCase())) {
         alert("Este nombre de producto ya existe.");
         return;
      }
      setProductos([...productos, formData]);
    }

    setFormData(formularioInicial);
  };


  const handleEdit = (producto) => {
    setFormData(producto);
    setEditando(true);
  };


  const handleDelete = (codigo) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este producto?")) {
      setProductos(productos.filter(p => p.codigo !== codigo));
    }
  };


  const productosFiltrados = productos.filter(p =>
    p.producto.toLowerCase().includes(busqueda.toLowerCase()) ||
    p.codigo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Portal de Artículos Electrónicos</h2>
      
      {/* Sección del Formulario */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-dark text-white">
          {editando ? 'Modificar Producto' : 'Registrar Producto'}
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row mb-3">
              <div className="col-md-4">
                <span className="input-group-text bg-danger text-white" id="basic-addon1" width="10px">Código</span>
                <input type="text" className="form-control" name="codigo" value={formData.codigo} onChange={handleChange} required disabled={editando} />
              </div>
              <div className="col-md-4">
                <span className="input-group-text bg-danger text-white" id="basic-addon1" width="10px">Producto</span>
                <input type="text" className="form-control" name="producto" value={formData.producto} onChange={handleChange} required />
              </div>
              <div className="col-md-4">
                <span className="input-group-text bg-danger text-white" id="basic-addon1" width="10px">Precio$</span>
                <input type="number" className="form-control" name="precio"  value={formData.precio} onChange={handleChange} required />
              </div>
            </div>
            <div className="row mb-3">
              <div className="col-md-4">
                <span className="input-group-text bg-danger text-white" id="basic-addon1" width="10px">Cantidad</span>
                <input type="number" className="form-control" name="cantidad" value={formData.cantidad} onChange={handleChange} required />
              </div>
              <div className="col-md-4">
                <span className="input-group-text bg-danger text-white" id="basic-addon1" width="10px">Descuento%</span>
                <input type="number" className="form-control" name="descuento" value={formData.descuento} onChange={handleChange} required />
              </div>
              <div className="col-md-4">
                <span className="input-group-text bg-danger text-white" id="basic-addon1" width="10px">Descripción...</span>
                <input type="text" className="form-control" name="descripcion" value={formData.descripcion} onChange={handleChange} required />
              </div>
            </div>
            <button type="submit" className={editando ? "btn btn-warning" : "btn btn-success"}>
              {editando ? 'Guardar Cambios' : 'Agregar Producto'}
            </button>
            {editando && (
              <button type="button" className="btn btn-secondary ms-2" onClick={() => { setEditando(false); setFormData(formularioInicial); }}>
                Cancelar
              </button>
            )}
          </form>
        </div>
      </div>

      {/* Sección de Búsqueda */}
      <div className="mb-3">
        <input type="text" className="form-control border-danger" placeholder="Buscar producto por nombre o código..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
      </div>

      {/* Sección de la Tabla (Listado) */}
      <div className="table-responsive shadow-sm">
        <table className="table table-striped table-hover table-bordered mb-0">
          <thead className="table-dark">
            <tr>
              <th>Código</th>
              <th>Producto</th>
              <th>Descripción</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Descuento</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productosFiltrados.length > 0 ? (
              productosFiltrados.map((p) => (
                <tr key={p.codigo}>
                  <td>{p.codigo}</td>
                  <td>{p.producto}</td>
                  <td>{p.descripcion}</td>
                  <td>${p.precio}</td>
                  <td>{p.cantidad}</td>
                  <td>{p.descuento}%</td>
                  <td>
                    <button className="btn btn-sm btn-info me-2 text-white" onClick={() => handleEdit(p)}>Editar</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p.codigo)}>Eliminar</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-4">No hay productos registrados o que coincidan con la búsqueda.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;