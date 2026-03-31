export default function About() {
  return (
    <div className="about-page">
      <div className="container py-5">

        {/* Title */}
        <div className="text-center mb-5">
          <h2 className="about-title">
            About <span>FakeStore</span>
          </h2>
          <p className="about-subtitle">
            Elegant shopping experience built for learning and growth
          </p>
        </div>

        <div className="row align-items-center">

          {/* Text */}
          <div className="col-md-6 mb-4 mb-md-0">
            <p className="about-text">
              FakeStore is a simple e-commerce project created as a school
              assignment. The goal of this project is to practice building
              modern user interfaces using React and Bootstrap.
            </p>

            <p className="about-text">
              We focused on clean design, smooth interactions, and a premium
              look using warm brown and gold colors to deliver an enjoyable
              shopping experience.
            </p>
          </div>

          {/* Features */}
          <div className="col-md-6">
            <div className="about-features">

              <div className="feature-item">
                <i className="bi bi-lightning-charge"></i>
                <span>Fast & Simple UI</span>
              </div>

              <div className="feature-item">
                <i className="bi bi-phone"></i>
                <span>Fully Responsive Design</span>
              </div>

              <div className="feature-item">
                <i className="bi bi-palette"></i>
                <span>Modern Luxury Style</span>
              </div>

              <div className="feature-item">
                <i className="bi bi-code-slash"></i>
                <span>Built with React & Bootstrap</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
