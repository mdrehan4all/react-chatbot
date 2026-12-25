export default function Footer() {
  return (
    <footer className="footer mt-auto">
      <div className="container py-5">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6">
            <a className="footer-brand" href="#" aria-label="Chatbot home">
              <span className="footer-brand-mark" aria-hidden="true">
                <span></span>
              </span>
              Chatbot
            </a>
            <p className="footer-description">
              Friendly, fast answers whenever you need them. Start a
              conversation and get help in seconds.
            </p>
          </div>

          <div className="col-lg-2 col-md-3 col-6">
            <h2 className="footer-heading">Explore</h2>
            <ul className="footer-links">
              <li><a href="#">Home</a></li>
              <li><a href="#">Features</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">About</a></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-3 col-6">
            <h2 className="footer-heading">Support</h2>
            <ul className="footer-links">
              <li><a href="#">Help center</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Terms</a></li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-12">
            <h2 className="footer-heading">Stay in the loop</h2>
            <p className="footer-description">Get product updates and helpful tips.</p>
            <form className="footer-form" onSubmit={(event) => event.preventDefault()}>
              <label className="visually-hidden" htmlFor="footer-email">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Email address"
                aria-label="Email address"
              />
              <button type="submit" aria-label="Subscribe">
                <span aria-hidden="true">&rarr;</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2">
          <p>&copy; {new Date().getFullYear()} Chatbot. All rights reserved.</p>
          <div className="footer-socials" aria-label="Social media">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">in</a>
            <a href="#" aria-label="LinkedIn">li</a>
          </div>
        </div>
      </div>
    </footer>
  )
}