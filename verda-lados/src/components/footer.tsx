import './Footer.css'; // Crearemos este archivo para los estilos

function Footer() {
  return (
    <footer>
      <p>Síguenos en nuestras redes sociales:</p>
      <div className="social-links">
        {/* Aquí irán los íconos o enlaces de redes sociales */}
        <a href="https://www.instagram.com/verdalados" target="_blank" rel="noopener noreferrer">
          <img src="/icons/instagram.svg" alt="Instagram" />
        </a>
        <a href="https://www.tiktok.com/@verdalados" target="_blank" rel="noopener noreferrer">
          <img src="/icons/tiktok.svg" alt="TikTok" />
        </a>
        <a href="https://www.facebook.com/verdalados" target="_blank" rel="noopener noreferrer">
          <img src="/icons/facebook.svg" alt="Facebook" />
        </a>
      </div>
      <p>&copy; {new Date().getFullYear()} Verdalados. Todos los derechos reservados.</p>
    </footer>
  );
}

export default Footer;