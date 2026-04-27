"use client";

import { useEffect } from "react";

export default function Home() {

  useEffect(() => {

    // INTERSECTION OBSERVER
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateStats();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    const statistikSection = document.getElementById('statistik');
    if (statistikSection) observer.observe(statistikSection);

    function animateStats() {
      const stats = [
        { id: 'count1', target: 120, duration: 2000 },
        { id: 'count2', target: 80, duration: 2000 },
        { id: 'count3', target: 40, duration: 2000 }
      ];

      stats.forEach((stat, index) => {
        const element: any = document.getElementById(stat.id);
        const progressCircle: any = document.querySelectorAll('.progress-circle')[index];

        let start = 0;
        const increment = Math.ceil(stat.target / (stat.duration / 16));

        const counter = setInterval(() => {
          start += increment;
          if (start >= stat.target) {
            start = stat.target;
            clearInterval(counter);
          }
          element.textContent = start;
        }, 16);

        const max = 120;
        const percentage = (stat.target / max) * 100;
        const offset = 440 - (440 * percentage / 100);

        setTimeout(() => {
          progressCircle.style.strokeDashoffset = offset;
        }, 300);
      });
    }

    // TOGGLE ICON
    const btnIcon = document.getElementById('btnIcon');
    const formLaporan = document.getElementById('formLaporan');

    if (formLaporan && btnIcon) {
      formLaporan.addEventListener('show.bs.collapse', () => {
        btnIcon.classList.replace('fa-chevron-down', 'fa-chevron-up');
      });

      formLaporan.addEventListener('hide.bs.collapse', () => {
        btnIcon.classList.replace('fa-chevron-up', 'fa-chevron-down');
      });
    }

    // NAV ACTIVE
    const navLinks = document.querySelectorAll<HTMLElement>('.nav-link');

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      });
    });

    // BUTTON SCROLL
    const btnLapor = document.getElementById('btn-lapor');
    if (btnLapor) {
      btnLapor.addEventListener('click', () => {
        window.location.href = '#cta-section';
      });
    }

  }, []);

  return (
    <main>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">
                Laporkan Parkir Liar<br />dengan <span className="text-danger">Mudah & Cepat</span>
              </h1>

              <p className="lead mb-5 moto">
                Bantu ciptakan jalan yang tertib dan nyaman untuk semua pengguna jalan
              </p>

              <div className="d-flex gap-3">
                <button className="btn btn-lapor btn-lg" id="btn-lapor">Laporkan Sekarang</button>
                <button className="btn btn-outline-danger btn-lg">Lihat Laporan</button>
              </div>
            </div>

            <div className="col-lg-6 text-center">
              <img src="/image/Asset 1jukir 1.png" className="img-fluid" style={{ maxHeight: "420px" }} />
            </div>

          </div>
        </div>
      </section>

      {/* KENAPA */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 section-title fw-bold">Kenapa Harus Melapor?</h2>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="card h-100 text-center icon-box border-0 shadow-sm p-4">
                <img src="/image/MOBIL 1.png" className="mx-auto mb-3" />
                <h5 className="fw-semibold">Mewujudkan Kota Tertib</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 text-center icon-box border-0 shadow-sm p-4">
                <img src="/image/ORANG JALAN 1.png" className="mx-auto mb-3" />
                <h5 className="fw-semibold">Menjaga Kenyamanan</h5>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 text-center icon-box border-0 shadow-sm p-4">
                <img src="/image/MONEY 1.png" className="mx-auto mb-3" />
                <h5 className="fw-semibold">Mencegah Pungli</h5>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CARA KERJA */}
      <section className="py-5" id="cara-kerja">
        <div className="container">
          <h2 className="text-center mb-5 section-title fw-bold">Cara Kerja</h2>

          <div className="row g-4 justify-content-center">

            <div className="col-lg-4">
              <div className="card h-100 border-0 shadow-sm text-center p-4 icon-box">
                <img src="/image/NOTE.png" className="mx-auto mb-3" />
                <h5>1. Isi Laporan</h5>
                <p className="text-muted">Tentukan lokasi pelanggaran dengan mudah</p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card h-100 border-0 shadow-sm text-center p-4 icon-box">
                <img src="/image/VERIFIKASI.png" className="mx-auto mb-3" />
                <h5>2. Proses Verifikasi</h5>
                <p className="text-muted">Tim kami memverifikasi laporan Anda</p>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card h-100 border-0 shadow-sm text-center p-4 icon-box">
                <img src="/image/TINDAK LANJUT.png" className="mx-auto mb-3" />
                <h5>3. Tindak Lanjut</h5>
                <p className="text-muted">Petugas akan menindak lanjuti pelanggaran</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FITUR */}
      <section className="py-5 bg-light" id="fitur-utama">
        <div className="container">
          <h2 className="text-center mb-5 section-title fw-bold">Fitur Utama</h2>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="card h-100 text-center border-0 shadow-sm p-4 icon-box">
                <img src="/image/MAPS.png" className="mx-auto mb-3" />
                <h5><i className="fa-solid fa-location-dot"></i> Lokasi Akurat</h5>
                <p className="text-muted">Deteksi lokasi pelanggaran dengan GPS</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 text-center border-0 shadow-sm p-4 icon-box">
                <img src="/image/KAMERA.png" className="mx-auto mb-3" />
                <h5><i className="fa-solid fa-camera"></i> Upload Foto</h5>
                <p className="text-muted">Lampirkan bukti foto kejadian</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 text-center border-0 shadow-sm p-4 icon-box">
                <img src="/image/PANTAU STATUS.png" className="mx-auto mb-3" />
                <h5><i className="fa-solid fa-chart-bar"></i> Pantau Status</h5>
                <p className="text-muted">Lihat status laporan secara real-time</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* STATISTIK */}
      <section className="py-5 bg-light" id="statistik">
        <div className="container">
          <div className="row text-center g-5 justify-content-center">

            {/* 1 */}
            <div className="col-md-4">
              <div className="circular-progress mx-auto" data-target="120">
                <svg width="170" height="170" viewBox="0 0 170 170">
                  <circle className="bg-circle" cx="85" cy="85" r="72"></circle>
                  <circle className="progress-circle" cx="85" cy="85" r="72"></circle>
                </svg>
                <div className="progress-content">
                  <div className="stat-number" id="count1">0</div>
                  <span>+</span>
                </div>
              </div>
              <h5 className="mt-4 fw-semibold">Laporan Masuk</h5>
            </div>

            {/* 2 */}
            <div className="col-md-4">
              <div className="circular-progress mx-auto" data-target="80">
                <svg width="170" height="170" viewBox="0 0 170 170">
                  <circle className="bg-circle" cx="85" cy="85" r="72"></circle>
                  <circle className="progress-circle" cx="85" cy="85" r="72"></circle>
                </svg>
                <div className="progress-content">
                  <div className="stat-number" id="count2">0</div>
                  <span>+</span>
                </div>
              </div>
              <h5 className="mt-4 fw-semibold">Sudah Ditindak</h5>
            </div>

            {/* 3 */}
            <div className="col-md-4">
              <div className="circular-progress mx-auto" data-target="40">
                <svg width="170" height="170" viewBox="0 0 170 170">
                  <circle className="bg-circle" cx="85" cy="85" r="72"></circle>
                  <circle className="progress-circle" cx="85" cy="85" r="72"></circle>
                </svg>
                <div className="progress-content">
                  <div className="stat-number" id="count3">0</div>
                  <span>+</span>
                </div>
              </div>
              <h5 className="mt-4 fw-semibold">Dalam Proses</h5>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-5 text-white text-center bg-custom" id="cta-section">
        <div className="container">
          <h2 className="display-5 fw-bold mb-3">Masih Melihat Parkir Liar?</h2>
          <p className="lead mb-4">Jangan diam saja! Laporkan sekarang juga</p>

          <button id="toggleBtn" className="btn btn-danger btn-lg"
            data-bs-toggle="collapse"
            data-bs-target="#formLaporan">
            <span>Laporkan Sekarang</span>
            <i id="btnIcon" className="fas fa-chevron-down"></i>
          </button>
        </div>
      </section>

      {/* FORM */}
      <div className="collapse" id="formLaporan">
        <section className="py-5 bg-custom">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8 col-xl-7">

                <div className="card shadow-sm border-0">
                  <div className="card-body p-5">

                    <h2 className="text-center mb-2">
                      Formulir Laporan Parkir Liar
                    </h2>

                    <p className="text-center text-muted mb-5">
                      Bantu ciptakan jalan yang tertib dan nyaman untuk semua pengguna jalan
                    </p>

                    <form>

                      <div className="mb-4">
                        <label className="form-label fw-semibold">
                          Nama Pelapor
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-lg"
                          placeholder="Masukkan Nama Anda"
                        />
                      </div>

                      <div className="mb-4">
                        <label className="form-label fw-semibold">
                          Lokasi Kejadian
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-lg"
                          placeholder="Cantumkan Alamat Lokasi Kejadian"
                        />
                      </div>

                      <div className="mb-4">
                        <label className="form-label fw-semibold">
                          Deskripsi Laporan
                        </label>
                        <textarea
                          className="form-control form-control-lg"
                          rows={5}
                          placeholder="Ceritakan detail pelanggaran..."
                        ></textarea>
                      </div>

                      <div className="mb-5">
                        <label className="form-label fw-semibold">
                          Upload Foto Bukti
                        </label>

                        <div className="border border-dashed rounded-3 p-5 text-center bg-white">
                          <i className="fas fa-upload fa-3x text-muted mb-3"></i>
                          <p className="mb-1 fw-semibold">Upload Foto</p>
                          <small className="text-muted">
                            Format: JPG, PNG (maks. 5MB)
                          </small>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="btn btn-danger btn-lg w-100 py-3 fw-semibold"
                      >
                        Kirim Laporan
                      </button>

                    </form>

                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>
      </div>
      </main>
  );
}