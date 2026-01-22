export default function Footer() {
  return (
    <footer className="luxury-footer mt-5">
      <div className="container py-4">

        <div className="row align-items-center text-center text-md-start">

          {/* Brand */}
          <div className="col-md-4 mb-3 mb-md-0">
            <h5 className="footer-logo">
              Fake<span>Store</span>
            </h5>
            <p className="footer-text">
              Simple. Elegant. Shopping made easy.
            </p>
          </div>

          {/* Links */}
          <div className="col-md-4 mb-3 mb-md-0">
            <ul className="footer-links">
              <li>Home</li>
              <li>Products</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>

          {/* Social */}
          <div className="col-md-4 text-md-end">
            <div className="footer-icons">
              <i className="bi bi-facebook"></i>
              <i className="bi bi-instagram"></i>
              <i className="bi bi-twitter-x"></i>
            </div>
          </div>

        </div>

        <hr className="footer-line" />

        <p className="footer-copy text-center mb-0">
          &copy; {new Date().getFullYear()} FakeStore. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
