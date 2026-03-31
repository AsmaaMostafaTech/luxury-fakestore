export default function Contact() {
  return (
    <div className="contact-page">
      <div className="container py-5">

        {/* Title */}
        <div className="text-center mb-5">
          <h2 className="contact-title">
            Contact <span>Us</span>
          </h2>
          <p className="contact-subtitle">
            We'd love to hear from you
          </p>
        </div>

        <div className="row">

          {/* Info */}
          <div className="col-md-5 mb-4 mb-md-0">
            <div className="contact-info">

              <div className="info-item">
                <i className="bi bi-geo-alt"></i>
                <span>Cairo, Egypt</span>
              </div>

              <div className="info-item">
                <i className="bi bi-envelope"></i>
                <span>support@fakestore.com</span>
              </div>

              <div className="info-item">
                <i className="bi bi-telephone"></i>
                <span>+20 123 456 789</span>
              </div>

            </div>
          </div>

          {/* Form */}
          <div className="col-md-7">
            <div className="contact-form">

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Your Name"
              />

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Your Email"
              />

              <textarea
                className="form-control mb-3"
                rows="4"
                placeholder="Your Message"
              ></textarea>

              <button className="contact-btn">
                Send Message
              </button>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
