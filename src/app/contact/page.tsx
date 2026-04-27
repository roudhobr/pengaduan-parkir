export default function Contact() {
  return (
    <section className="contact-section py-5">
      <div className="container">

        <div className="row align-items-center">

          {/* LEFT */}
          <div className="col-lg-4 mb-4">
            <h2 className="fw-bold mb-3">Hubungi Kami</h2>
            <p className="text-muted mb-4">
              Punya pertanyaan atau masukan?
              Silakan hubungi kami melalui informasi di bawah ini.
            </p>

            <div className="contact-info">
              <div className="d-flex align-items-start mb-3">
                <i className="fa-solid fa-phone me-3 mt-1"></i>
                <div>
                  <small className="fw-semibold d-block">Telepon</small>
                  <span className="text-muted">0812-3456-7890</span>
                </div>
              </div>

              <div className="d-flex align-items-start mb-3">
                <i className="fa-solid fa-envelope me-3 mt-1"></i>
                <div>
                  <small className="fw-semibold d-block">Email</small>
                  <span className="text-muted">info@pengaduanparkirliar.id</span>
                </div>
              </div>

              <div className="d-flex align-items-start mb-3">
                <i className="fa-solid fa-location-dot me-3 mt-1"></i>
                <div>
                  <small className="fw-semibold d-block">Alamat</small>
                  <span className="text-muted">
                    Jl. Merdeka No. 123, Jakarta Pusat
                  </span>
                </div>
              </div>

              <div className="d-flex align-items-start">
                <i className="fa-solid fa-clock me-3 mt-1"></i>
                <div>
                  <small className="fw-semibold d-block">Jam Operasional</small>
                  <span className="text-muted">
                    Senin - Jumat: 08.00 - 17.00
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* FORM (CENTER) */}
          <div className="col-lg-4 mb-4">
            <div className="contact-card">

              <h5 className="fw-semibold mb-4 text-center">
                Kirim Pesan
              </h5>

              <form>
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Nama Lengkap"
                />

                <input
                  type="email"
                  className="form-control mb-3"
                  placeholder="Email"
                />

                <textarea
                  className="form-control mb-4"
                  rows={5}
                  placeholder="Pesan"
                ></textarea>

                <button className="btn btn-danger w-100 fw-semibold">
                  Kirim Pesan
                </button>
              </form>

            </div>
          </div>

          {/* IMAGE RIGHT */}
          <div className="col-lg-4 text-center">
            <img
              src="/image/CONTACT.png"
              alt="contact"
              className="img-fluid contact-img"
            />
          </div>

        </div>
      </div>
    </section>
  );
}