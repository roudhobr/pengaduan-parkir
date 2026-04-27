export default async function Services() {

  // FETCH API
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "no-store"
  });

  const data = await res.json();

  // MAP DATA JADI LAPORAN PARKIR
  const laporan = data.slice(0, 6).map((item: any, index: number) => ({
    id: item.id,
    lokasi: `Jl. Contoh No.${index + 1}, Surabaya`,
    deskripsi: item.body,
    status: ["Menunggu", "Diproses", "Selesai"][index % 3]
  }));

  return (
    <section className="py-5 bg-light">
      <div className="container text-center">

        {/* TITLE */}
        <h1 className="fw-bold mb-2">Layanan Kami</h1>
        <p className="text-muted mb-5">
          Fitur lengkap untuk memudahkan pelaporan parkir liar
        </p>

        {/* FITUR */}
        <div className="row g-4 mb-5">

          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4 h-100">
              <img src="/image/MAPS.png" className="mx-auto mb-3" width="80" />
              <h5 className="fw-semibold">Lokasi Akurat</h5>
              <p className="text-muted small">
                Tentukan lokasi pelanggaran dengan pin map yang akurat.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4 h-100">
              <img src="/image/KAMERA.png" className="mx-auto mb-3" width="80" />
              <h5 className="fw-semibold">Upload Foto</h5>
              <p className="text-muted small">
                Lampirkan bukti foto kejadian di lokasi.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4 h-100">
              <img src="/image/PANTAU STATUS.png" className="mx-auto mb-3" width="80" />
              <h5 className="fw-semibold">Pantau Status</h5>
              <p className="text-muted small">
                Lihat perkembangan status laporan secara real-time.
              </p>
            </div>
          </div>

        </div>

        {/* CARA KERJA */}
        <h2 className="fw-bold mb-4">Cara Kerja</h2>

        <div className="row g-4 mb-5">

          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4 h-100 text-center">
              <span className="badge bg-danger rounded-circle mb-3 d-inline-flex align-items-center justify-content-center" style={{width: "35px", height: "35px"}}>
                1
              </span>
              <img src="/image/NOTE.png" className="mx-auto mb-3" width="70" />
              <h6 className="fw-semibold">Isi Laporan</h6>
              <p className="text-muted small">
                Tentukan lokasi dan detail pelanggaran parkir liar.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4 h-100 text-center">
              <span className="badge bg-danger rounded-circle mb-3 d-inline-flex align-items-center justify-content-center" style={{width: "35px", height: "35px"}}>
                2
              </span>
              <img src="/image/VERIFIKASI.png" className="mx-auto mb-3" width="70" />
              <h6 className="fw-semibold">Proses Verifikasi</h6>
              <p className="text-muted small">
                Laporan diverifikasi oleh petugas terkait.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow-sm p-4 h-100 text-center">
              <span className="badge bg-danger rounded-circle mb-3 d-inline-flex align-items-center justify-content-center" style={{width: "35px", height: "35px"}}>
                3
              </span>
              <img src="/image/TINDAK LANJUT.png" className="mx-auto mb-3" width="70" />
              <h6 className="fw-semibold">Tindak Lanjut</h6>
              <p className="text-muted small">
                Kami tindak lanjuti laporan hingga selesai.
              </p>
            </div>
          </div>

        </div>

        {/* DATA LAPORAN (HASIL API YANG SUDAH DIOLAH) */}
        <div className="card border-0 shadow-sm p-4">
          <h5 className="fw-bold mb-3">Data Laporan Parkir (Demo API)</h5>

          <p className="text-muted">
            Total Laporan: <span className="fw-bold text-danger">{laporan.length}</span>
          </p>

          <div className="row g-3 mt-3">

            {laporan.map((item: any) => (
              <div className="col-md-4" key={item.id}>
                <div className="card h-100 border-0 shadow-sm p-3 text-start">

                  <h6 className="fw-semibold text-danger">
                    {item.lokasi}
                  </h6>

                  <p className="text-muted small">
                    {item.deskripsi.substring(0, 80)}...
                  </p>

                  <span className={`badge ${
                    item.status === "Selesai"
                      ? "bg-success"
                      : item.status === "Diproses"
                      ? "bg-warning text-dark"
                      : "bg-secondary"
                  }`}>
                    {item.status}
                  </span>

                </div>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}