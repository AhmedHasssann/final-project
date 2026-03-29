function Contact() {
  return (
    <div className="contact-section">
      <div className="container mt-5">
        
        <div className="contact-card mx-auto">
          <h2 className="text-center mb-4">📩 Contact Us</h2>

          <form>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control input-custom"
                placeholder="Enter your email"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea
                className="form-control input-custom"
                rows="4"
                placeholder="Write your message..."
              ></textarea>
            </div>

            <button className="btn btn-dark w-100">
              Send Message 🚀
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Contact;