import { useState } from "react";

function ChallengeForm({ onAddChallenge }) {
  const [form, setForm] = useState({
    nombre: "",
    contexto: "",
    solucion: "",
    tecnologia: "",
    dificultad: "",
    fecha: "",
    estado: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.nombre.trim()) {
      alert("Ingresa el nombre del reto");
      return;
    }

    if (!form.contexto.trim()) {
      alert("Ingresa el contexto del problema");
      return;
    }

    if (!form.solucion.trim()) {
      alert("Ingresa una solución propuesta");
      return;
    }

    if (!form.tecnologia) {
      alert("Selecciona una tecnología sugerida");
      return;
    }

    if (!form.dificultad) {
      alert("Selecciona el nivel de dificultad");
      return;
    }

    if (!form.fecha) {
      alert("Selecciona una fecha límite");
      return;
    }

    if (!form.estado) {
      alert("Selecciona un estado");
      return;
    }

    const newChallenge = {
      id: Date.now(),
      ...form,
    };

    onAddChallenge(newChallenge);

    setForm({
      nombre: "",
      contexto: "",
      solucion: "",
      tecnologia: "",
      dificultad: "",
      fecha: "",
      estado: "",
    });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Registrar nuevo reto</h2>

      <label>Nombre del reto</label>
      <input
        name="nombre"
        placeholder="Escribe el nombre del reto"
        value={form.nombre}
        onChange={handleChange}
      />

      <label>Contexto del problema</label>
      <textarea
        name="contexto"
        placeholder="Describe el problema"
        value={form.contexto}
        onChange={handleChange}
      />

      <label>Solución propuesta</label>
      <textarea
        name="solucion"
        placeholder="Escribe una solución"
        value={form.solucion}
        onChange={handleChange}
      />

      <label>Tecnología sugerida</label>
      <select name="tecnologia" value={form.tecnologia} onChange={handleChange}>
        <option value="">Selecciona una tecnología</option>
        <option value="React">React</option>
        <option value="Node.js">Node.js</option>
        <option value="IA">IA</option>
        <option value="IoT">IoT</option>
        <option value="APIs">APIs</option>
        <option value="Base de datos">Base de datos</option>
      </select>

      <label>Nivel de dificultad</label>
      <select name="dificultad" value={form.dificultad} onChange={handleChange}>
        <option value="">Selecciona el nivel</option>
        <option value="Bajo">Bajo</option>
        <option value="Medio">Medio</option>
        <option value="Alto">Alto</option>
      </select>

      <label>Fecha límite</label>
      <input
        type="date"
        name="fecha"
        value={form.fecha}
        onChange={handleChange}
      />

      <label>Estado</label>
      <select name="estado" value={form.estado} onChange={handleChange}>
        <option value="">Selecciona un estado</option>
        <option value="Propuesto">Propuesto</option>
        <option value="En análisis">En análisis</option>
        <option value="En desarrollo">En desarrollo</option>
        <option value="Resuelto">Resuelto</option>
      </select>

      <button type="submit">Guardar reto</button>
    </form>
  );
}

export default ChallengeForm;