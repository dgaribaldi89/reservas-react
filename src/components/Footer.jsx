// src/components/Footer.jsx
export default function Footer() {
  return (
    <>
      <div className="payment-footer">
        <p>Aceptamos todas las tarjetas</p>
        <br />
        <div className="cards">
          <img src="/img/Visa_Logo.png" alt="Visa" />
          <img src="/img/MasterCard.png" alt="MasterCard" />
          <img src="/img/American_Express.png" alt="American Express" />
          <img src="/img/Diners_Club_Logo.png" alt="Diners Club" />
        </div>
      </div>

      <footer className="social-footer">
        <div className="footer-container">
          <div className="footer-links">
            <a href="#">Soporte</a>
            <a href="#">Políticas de cookies</a>
            <a href="#">Términos y condiciones</a>
          </div>
          <div className="footer-social">
            <a href="#"><img src="/img/FB.png" alt="Facebook" /></a>
            <a href="#"><img src="/img/IG_01.png" alt="Instagram" /></a>
            <a href="#"><img src="/img/twitter.png" alt="Twitter" /></a>
            <a href="#"><img src="/img/tiktok.png" alt="TikTok" /></a>
          </div>
        </div>
      </footer>
    </>
  );
}
