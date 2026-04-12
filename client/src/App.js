import { useState, useEffect } from 'react';
import './App.css';

function App() {


  //memoria del formulario
  //crear los estados
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [titulo, setTitulo] = useState("");
  const [areaAcademica, setAreaAcademica] = useState("");
  const [dedicacion, setDedicacion] = useState("");
  const [aniosExperiencia, setAniosExperiencia] = useState(0);

  const [registros, setRegistros] = useState([]);

  const [editIndex, setEditIndex] = useState(null);


  useEffect(() => {
    cargarDocentes();
  }, []);


  const cargarDocentes = async () => {
    try {
      const response = await fetch('http://localhost:3001/docentes');
      const data = await response.json();
      setRegistros(data);
    } catch (error) {
      alert('Error al cargar los docentes');
    }
  };

  const limpiarFormulario = () => {
    setNombre('');
    setEmail('');
    setTelefono('');
    setTitulo('');
    setAreaAcademica('');
    setDedicacion('');
    setAniosExperiencia(0);
    setEditIndex(null);
    
  };


  const registrarDatos = async (e) => {

    e.preventDefault();

    const payload = {
      nombre,
      email,
      telefono,
      titulo,
      area_academica: areaAcademica,
      dedicacion,
      anios_experiencia: aniosExperiencia,
    };

    if (editIndex !== null) {
      //camino de ACTUALIZAR
      try {
        const docente = registros[editIndex];
        const response = await fetch(`http://localhost:3001/docentes/${docente.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (response.ok) {
          const nuevosRegistros = [...registros];
          nuevosRegistros[editIndex] = {
            ...docente,
            nombre,
            email,
            telefono,
            titulo,
            area_academica: areaAcademica,
            dedicacion,
            anios_experiencia: aniosExperiencia,
          };
          setRegistros(nuevosRegistros);
          setEditIndex(null);
          alert('Docente actualizado correctamente');
        } else {
          const err = await response.json().catch(() => ({}));
          alert(err.error || 'Error al actualizar el docente');
        }
      } catch (error) {
        alert('Error de conexion al actualizar un docente');
      }

    } else {
      try{
      //camino de GUARDAR 
      const response = await fetch('http://localhost:3001/docentes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (response.ok) {
        setRegistros([...registros, data]);
        alert('Docente guardado correctamente');
      } else {
        alert(data.error || 'Error al guardar el docente');
      }
    } catch (error) {
      alert('Error de conexion al guardar');
    }
  }
  limpiarFormulario();
  };
  

  const eliminarRegistros = async (idx) => {
    const docente = registros[idx];

    try {
      const response = await fetch(`http://localhost:3001/docentes/${docente.id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setRegistros(registros.filter((_, i) => i !== idx));
        if (editIndex === idx) {
          setEditIndex(null);
          limpiarFormulario();
        }
        alert('Docente eliminado');
      } else {
        alert('Error al eliminar el docente');
      }
    } catch (error) {
      alert('Error de conexion');
    }
  };


  const editarRegistros = (idx) => {
    const reg = registros[idx];
    setNombre(reg.nombre);
    setEmail(reg.email);
    setTelefono(reg.telefono);
    setTitulo(reg.titulo);
    setAreaAcademica(reg.area_academica);
    setDedicacion(reg.dedicacion);
    setAniosExperiencia(reg.anios_experiencia);
    setEditIndex(idx);

  };


return (
    <div className="container">
      <h1>Gestión de Docentes</h1>
      
      <form onSubmit={registrarDatos}>
        <div>
          <label>Nombre:</label>
          <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
        </div>
        <div>
          <label>Correo:</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div>
          <label>Teléfono:</label>
          <input type="text" value={telefono} onChange={(e) => setTelefono(e.target.value)} required />
        </div>
        <div>
          <label>Título:</label>
          <input type="text" value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
        </div>
        <div>
          <label>Área Académica:</label>
          <input type="text" value={areaAcademica} onChange={(e) => setAreaAcademica(e.target.value)} required />
        </div>
        <div>
          <label>Dedicación:</label>
          <select value={dedicacion} onChange={(e) => setDedicacion(e.target.value)} required>
            <option value="">Seleccione...</option>
            <option value="Tiempo Completo">Tiempo Completo</option>
            <option value="Medio Tiempo">Medio Tiempo</option>
            <option value="Cátedra">Cátedra</option>
          </select>
        </div>
        <div>
          <label>Años de Experiencia:</label>
          <input type="number" value={aniosExperiencia} onChange={(e) => setAniosExperiencia(parseInt(e.target.value) || 0)} required />
        </div>
        
        <button type="submit">{editIndex !== null ? 'Actualizar' : 'Registrar'}</button>
        {editIndex !== null && <button type="button" className="cancel-btn" onClick={limpiarFormulario}>Cancelar Edición</button>}
      </form>

      <hr />

      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Teléfono</th>
            <th>Título</th>
            <th>Área</th>
            <th>Dedicación</th>
            <th>Años de Experiencia</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {registros.map((reg, index) => (
            <tr key={reg.id || index}>
              <td>{reg.nombre}</td>
              <td>{reg.email}</td>
              <td>{reg.telefono}</td>
              <td>{reg.titulo}</td>
              <td>{reg.area_academica}</td>
              <td>{reg.dedicacion}</td>
              <td>{reg.anios_experiencia}</td>
              <td className="actions-cell">
                <button className="edit-btn" onClick={() => editarRegistros(index)}>Editar</button>
                <button className="delete-btn" onClick={() => eliminarRegistros(index)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
