import './Contacto.css';

function Contacto() {
  return (
    <section id="contacto" className="contacto-section">
      <div className="contacto-container">
        <h2>Contáctanos</h2>
        <form className="contacto-form">
          <label htmlFor="nombre">Nombre</label>
          <input type="text" id="nombre" name="nombre" required />

          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />

          <label htmlFor="mensaje">Mensaje</label>
          <textarea id="mensaje" name="mensaje" rows={4} required></textarea>

          <button type="submit">Enviar</button>
        </form>
      </div>
    </section>
  );
}

export default Contacto;