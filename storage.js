const codeList = [
  {
    id: "code-1",
    title: "Masro 4 Box Image",
    lang: "html-css",
    url: "https://www.solarnesia.com/",
    previewImage: null,
    content: `<!doctype html>
<html>
  <head>
    <style>
      /* Container utama */
      .grid-container {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
        background-color: transparent;
        padding: 10px 30px;
        max-width: 100%;
        margin: 0;
      }

      .grid-values {
        background-color: rgba(255, 255, 255, 0.8);
        /* border: 2px solid #00008b; */
        border-radius: 12px;
        padding: 15px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        height: auto;
      }

      .grid-values a {
        display: flex;
        width: 100%;
        height: auto;
        align-items: center;
        justify-content: center;
      }

      .grid-values img {
        max-width: 100%;
        max-height: 100%;
        width: auto;
        height: auto;
        object-fit: contain;
      }

      @media (max-width: 480px) {
        .grid-container {
          grid-template-columns: 1fr;
        }
      }
    </style>
  </head>
  <body>
    <div class="grid-container">
      <div class="grid-values">
        <a href="https://www.solarnesia.com/brand/osram-1956">
          <img
            src="https://image.solarnesia.com/s3/webp/s3/webp/co3137/personalwebsite/f9bf7c65-5543-4a79-ab76-79badfb290ae.jpg"
            alt="Osram"
          />
        </a>
      </div>

      <div class="grid-values">
        <a href="https://www.solarnesia.com/brand/osram-1956">
          <img
            src="http://image1ws.indotrading.com/s3/webp/s3/webp/co3137/personalwebsite/4606bdb9-ba49-4098-afdf-dcafec5bc453.webp"
            alt="Masro"
          />
        </a>
      </div>

      <div class="grid-values">
        <img
          src="http://image1ws.indotrading.com/s3/webp/s3/webp/co3137/personalwebsite/46b96b66-d005-4d5b-be04-0c9e29d45727.webp"
          alt="Inventronics"
        />
      </div>

      <div class="grid-values">
        <img
          alt=""
          class="img-fluid"
          src="https://image.solarnesia.com/s3/webp/s3/webp/co3137/personalwebsite/32b3e34f-c201-4979-8bda-636bd06f7eb4.jpg"
          alt="Traxon"
        />
      </div>
    </div>
  </body>
</html>
`,
  },
  {
    id: "code-2",
    title: "PT Armscoating Indo - About Us",
    lang: "html-css",
    url: "https://www.armsfloor.co.id/about",
    previewImage: null,
    content: `<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Profil Perusahaan | PT Armscoating Indo</title>
    <link rel="stylesheet" href="style.css" />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap"
      rel="stylesheet"
    />
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
    />
    <style>
      /* STYLE BAWAAN INDOTRADING */
      /* :root {
        --primary-color: #0077b6;
        --secondary-color: #023e8a;
        --text-dark: #2d3436;
        --text-light: #636e72;
        --bg-light: #f8f9fa;
        --white: #ffffff;
        --transition: all 0.3s ease;
      } */

      /* Style Armfloor */
      :root {
        --primary-color: #b60000;
        --secondary-color: #8a0602;
        --text-dark: #2d3436;
        --text-light: #636e72;
        --bg-light: #f8f9fa;
        --white: #ffffff;
        --transition: all 0.3s ease;
      }

      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }

      body {
        font-family: "Inter", sans-serif;
        background-color: var(--bg-light);
        color: var(--text-dark);
        line-height: 1.6;
      }

      .container {
        max-width: 80%;
        margin: 0 auto;
        padding: 60px 20px;
      }

      /* Header Styling */
      .header-content {
        text-align: center;
        margin-bottom: 50px;
      }

      .subtitle {
        display: block;
        font-weight: 600;
        letter-spacing: 2px;
        color: var(--primary-color);
        font-size: 0.9rem;
        margin-bottom: 10px;
      }

      h1 {
        font-size: 2rem;
        font-weight: 700;
      }

      .location {
        font-weight: 300;
        color: var(--text-light);
      }

      .underline {
        width: 60px;
        height: 4px;
        background: var(--primary-color);
        margin: 20px auto;
        border-radius: 2px;
      }

      /* Main Profile Content */
      .main-profile {
        display: grid;
        gap: 40px;
        margin-bottom: 60px;
        align-items: center;
      }

      .profile-text h2 {
        font-size: 1.8rem;
        margin-bottom: 30px;
        color: var(--secondary-color);
        position: relative;
      }

      .profile-text h2::after {
        content: "";
        position: absolute;
        bottom: -10px;
        left: 0;
        width: 60px;
        height: 4px;
        background: var(--primary-color);
        border-radius: 2px;
      }

      .profile-text p {
        margin-bottom: 15px;
        color: var(--text-light);
      }

      .services-highlight {
        background: var(--white);
        padding: 30px;
        border-left: 5px solid var(--primary-color);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        border-radius: 0 10px 10px 0;
      }

      /* Stats Cards Grid */
      /* Stats Cards Grid - Premium Version */
      .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        gap: 30px;
        perspective: 1000px; /* Memberikan efek kedalaman */
      }

      .stat-card {
        background: var(--white);
        padding: 45px 30px;
        border-radius: 24px; /* Lebih bulat untuk kesan modern */
        text-align: center;
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        border: 1px solid rgba(0, 0, 0, 0.05);
        position: relative;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        align-items: center;
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.02);
      }

      /* Dekorasi gradien halus di pojok card */
      .stat-card::before {
        content: "";
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: radial-gradient(
          circle,
          rgba(0, 119, 182, 0.03) 0%,
          transparent 70%
        );
        transition: var(--transition);
      }

      .stat-card:hover {
        transform: translateY(-12px) scale(1.02);
        box-shadow: 0 25px 50px rgba(0, 119, 182, 0.12);
        border-color: rgba(0, 119, 182, 0.2);
      }

      .icon-box {
        width: 70px;
        height: 70px;
        background: linear-gradient(
          135deg,
          var(--primary-color),
          var(--secondary-color)
        );
        color: var(--white); /* Icon jadi putih agar kontras dengan gradien */
        border-radius: 20px; /* Bentuk squircles */
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.8rem;
        margin-bottom: 25px;
        transition: var(--transition);
        box-shadow: 0 8px 15px rgba(0, 119, 182, 0.2);
        z-index: 1;
      }

      .stat-card:hover .icon-box {
        transform: rotateY(360deg); /* Animasi putar icon saat hover */
        box-shadow: 0 12px 20px rgba(0, 119, 182, 0.3);
      }

      .stat-card h3 {
        font-size: 1.2rem;
        margin-bottom: 12px;
        font-weight: 700;
        color: var(--secondary-color);
        z-index: 1;
      }

      /* Styling untuk teks penjelas */
      .stat-card p {
        font-size: 0.92rem;
        color: var(--text-light);
        line-height: 1.5;
        z-index: 1;
      }

      /* Styling khusus untuk teks highlight/besar */
      .stat-card .big-text {
        font-size: 1.3rem;
        font-weight: 800;
        color: var(--primary-color);
        margin: 8px 0;
        letter-spacing: 0.5px;
        display: block;
        background: linear-gradient(
          to right,
          var(--primary-color),
          var(--secondary-color)
        );
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent; /* Efek teks gradien */
      }

      .stat-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
      }

      .icon-box {
        width: 60px;
        height: 60px;
        background: rgba(0, 119, 182, 0.1);
        color: var(--primary-color);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.5rem;
        margin-bottom: 20px;
      }

      .stat-card h3 {
        font-size: 1.1rem;
        margin-bottom: 15px;
        font-weight: 600;
      }

      .stat-card p {
        font-size: 0.9rem;
        color: var(--text-light);
      }

      .stat-card .big-text {
        font-size: 1.8rem;
        font-weight: 700;
        color: var(--primary-color);
      }

      /* Visi Misi */
      /* Vision & Mission Styling */
      .vision-mission-section {
        display: grid;
        grid-template-columns: 1fr 1.2fr;
        gap: 50px;
        margin-top: 80px;
        padding-top: 60px;
        border-top: 1px solid rgba(0, 0, 0, 0.05);
      }

      .mini-title {
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 2px;
        color: var(--primary-color);
        text-transform: uppercase;
        margin-bottom: 10px;
        display: block;
      }

      .vision-box h2,
      .mission-box h2 {
        font-size: 1.8rem;
        margin-bottom: 20px;
        color: var(--secondary-color);
      }

      .vision-box p {
        font-size: 1.1rem;
        color: var(--text-dark);
        line-height: 1.8;
        font-style: italic;
      }

      .mission-list {
        list-style: none;
      }

      .mission-list li {
        display: flex;
        align-items: flex-start;
        gap: 15px;
        margin-bottom: 20px;
        background: var(--white);
        padding: 20px;
        border-radius: 15px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.02);
        transition: var(--transition);
      }

      .mission-list li:hover {
        transform: translateX(10px);
        box-shadow: 0 5px 20px rgba(0, 119, 182, 0.1);
      }

      .mission-list li i {
        color: var(--primary-color);
        font-size: 1.2rem;
        margin-top: 3px;
      }

      .mission-list li p {
        margin-bottom: 0;
        font-size: 0.95rem;
        color: var(--text-light);
      }

      /* Company Contact */
      /* Company Contact Section */
      .company-contact {
        display: flex;
        gap: 40px;
        margin-top: 80px;
        background: var(--white);
        padding: 20px;
        border-radius: 30px;
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.05);
        overflow: hidden;
        align-items: stretch;
      }

      .maps-container {
        flex: 1.2;
        min-height: 350px;
        border-radius: 20px;
        overflow: hidden;
        background: #e5e5e5; /* Placeholder warna jika maps belum load */
      }

      .contact-info {
        flex: 1;
        padding: 40px 20px;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }

      .address-box {
        display: flex;
        gap: 15px;
        margin: 25px 0 35px 0;
      }

      .address-box i {
        color: var(--primary-color);
        font-size: 1.5rem;
        margin-top: 5px;
      }

      .address-box p {
        color: var(--text-light);
        font-size: 1rem;
        line-height: 1.7;
      }

      /* WhatsApp Button Styling */
      .btn-whatsapp {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        background: #25d366;
        color: white;
        padding: 18px 30px;
        border-radius: 15px;
        text-decoration: none;
        font-weight: 700;
        font-size: 1rem;
        transition: all 0.3s ease;
        box-shadow: 0 10px 20px rgba(37, 211, 102, 0.2);
        width: fit-content;
      }

      .btn-whatsapp:hover {
        background: #128c7e;
        transform: translateY(-5px);
        box-shadow: 0 15px 30px rgba(37, 211, 102, 0.3);
      }

      .btn-whatsapp i {
        font-size: 1.4rem;
      }

      /* Responsive Contact */
      @media (max-width: 850px) {
        .company-contact {
          flex-direction: column;
        }

        .maps-container {
          height: 300px;
        }

        .contact-info {
          padding: 20px 10px;
        }
      }

      /* CONTACT US */
      .contact-us {
        margin-top: 80px;
        margin-bottom: 40px;
        padding: 50px 40px;
        background: linear-gradient(
          135deg,
          var(--secondary-color),
          var(--primary-color)
        );
        border-radius: 25px;
        text-align: center;
        color: var(--white);
        position: relative;
        overflow: hidden;
      }

      .cta-content {
        position: relative;
        z-index: 1;
      }

      .contact-us h2 {
        font-size: 2.2rem;
        font-weight: 700;
        margin-bottom: 15px;
      }

      .contact-us p {
        font-size: 1.1rem;
        opacity: 0.9;
        margin-bottom: 35px;
        max-width: 600px;
        margin-left: auto;
        margin-right: auto;
      }

      /* Button Styling */
      .btn-primary-outline {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        background: var(--white);
        color: var(--secondary-color);
        padding: 18px 40px;
        border-radius: 15px;
        text-decoration: none;
        font-weight: 700;
        font-size: 1.1rem;
        transition: all 0.3s ease;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
      }

      .btn-primary-outline:hover {
        transform: scale(1.05);
        background: var(--bg-light);
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
      }

      .btn-primary-outline i {
        font-size: 0.9rem;
      }

      /* Responsivitas untuk Visi Misi */
      @media (max-width: 992px) {
        .vision-mission-section {
          grid-template-columns: 1fr;
          gap: 40px;
        }
      }

      /* Mobile Screen */
      @media (max-width: 768px) {
        h1 {
          font-size: 2rem;
        }
        .contact-us {
          padding: 50px 20px;
        }
        .contact-us h2 {
          font-size: 1.6rem;
        }
      }
    </style>
  </head>
  <body>
    <section class="about-section">
      <div class="container">
        <div class="header-content">
          <span class="subtitle">TENTANG KAMI</span>
          <h1>
            PT. Armscoating Indo <span class="location">(Jawa Barat, ID)</span>
          </h1>
          <div class="underline"></div>
        </div>

        <div class="main-profile">
          <div class="profile-text">
            <h2>Profil Perusahaan</h2>
            <p>
              PT Arms Coating Indo merupakan produsen yang memproduksi sendiri
              cat epoxy dan polyurethane di pabrik kami yang berlokasi di
              Cikarang Utara, Bekasi. Fokus utama perusahaan adalah
              mengembangkan material epoxy berkualitas tinggi dengan kontrol
              kualitas yang sangat ketat di setiap tahap pembuatan. Karena
              memproduksi material sendiri, setiap produk yang dihasilkan
              memiliki standar performa yang stabil, durabilitas maksimal untuk
              kebutuhan industri, serta efisiensi biaya yang lebih kompetitif
              karena didistribusikan langsung dari tangan pertama.
            </p>
            <p>
              PT Arms Coating Indo merupakan produsen yang memproduksi sendiri
              cat epoxy dan polyurethane di pabrik kami yang berlokasi di
              Cikarang Utara, Bekasi. Fokus utama perusahaan adalah
              mengembangkan material epoxy berkualitas tinggi dengan kontrol
              kualitas yang sangat ketat di setiap tahap pembuatan. Karena
              memproduksi material sendiri, setiap produk yang dihasilkan
              memiliki standar performa yang stabil, durabilitas maksimal untuk
              kebutuhan industri, serta efisiensi biaya yang lebih kompetitif
              karena didistribusikan langsung dari tangan pertama.
            </p>
          </div>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="icon-box">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"
                ></path>
                <path d="M17 18h1"></path>
                <path d="M12 18h1"></path>
                <path d="M7 18h1"></path>
              </svg>
            </div>
            <h3>Bidang Perusahaan</h3>
            <p>
              Manufaktur cat Epoxy & Polyurethane, serta penyedia jasa aplikator
              lantai industri profesional.
            </p>
          </div>

          <div class="stat-card">
            <div class="icon-box">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8Z"></path>
              </svg>
            </div>
            <h3>Layanan Respon Cepat</h3>
            <p>24/7 Support</p>
            <p>
              Konsultasi teknis dan survei lokasi yang sigap untuk memastikan
              proyek Anda berjalan tepat waktu.
            </p>
          </div>

          <div class="stat-card">
            <div class="icon-box">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"></path>
                <path d="m9 12 2 2 4-4"></path>
              </svg>
            </div>
            <h3>Jaminan Kualitas</h3>
            <p>ISO Standard</p>
            <p>
              Material berkualitas tinggi dengan standar QC ketat dan garansi
              pengerjaan untuk ketahanan maksimal.
            </p>
          </div>

          <div class="stat-card">
            <div class="icon-box">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path
                  d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"
                ></path>
                <path d="M7 7h.01"></path>
              </svg>
            </div>
            <h3>Produk Kami</h3>
            <p>
              Lantai poliuretan, akrilik, lapangan olahraga, perekat, pengeras
              beton, hingga sistem anti-statis.
            </p>
          </div>
        </div>

        <div class="vision-mission-section">
          <div class="vision-box">
            <span class="mini-title">OUR VISION</span>
            <h2>Visi Perusahaan</h2>
            <p>
              Menjadi penyedia solusi pelapisan lantai epoxy dan cat industri
              terdepan, terpercaya, dan berkualitas tinggi untuk berbagai
              kebutuhan proyek konstruksi, gudang, dan pabrik di Indonesia.
            </p>
          </div>

          <div class="mission-box">
            <span class="mini-title">OUR MISSION</span>
            <h2>Misi Perusahaan</h2>
            <ul class="mission-list">
              <li>
                <i class="fas fa-check-circle"></i>
                <p>
                  Menghasilkan produk pelapisan (coating) lantai dan cat
                  industri yang tahan lama, berkualitas tinggi, dan memenuhi
                  standar industri.
                </p>
              </li>
              <li>
                <i class="fas fa-check-circle"></i>
                <p>
                  Menyediakan solusi pelapisan lantai epoxy dan pengecatan
                  industri (cat industrial) untuk mendukung perlindungan lantai
                  beton pada fasilitas industri dan pusat logistik.
                </p>
              </li>
              <li>
                <i class="fas fa-check-circle"></i>
                <p>
                  Melayani kebutuhan pelapisan untuk berbagai kebutuhan sektor
                  industri, seperti pabrik dan gudang.
                </p>
              </li>
            </ul>
          </div>
        </div>

        <!-- Display Flex Menyamping -->
        <div class="company-contact">
          <div class="maps-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.756247348982!2d107.150417!3d-6.295711!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6984e0307e53f5%3A0x6b44566f1e31d326!2sJl.%20Jababeka%20II%20No.11c%2C%20Pasirgombong%2C%20Kec.%20Cikarang%20Utara%2C%20Kabupaten%20Bekasi%2C%20Jawa%20Barat%2017530!5e0!3m2!1sid!2sid!4v1715000000000!5m2!1sid!2sid"
              width="100%"
              height="100%"
              style="border: 0"
              allowfullscreen=""
              loading="lazy"
            >
            </iframe>
          </div>

          <div class="contact-info">
            <span class="mini-title">HUBUNGI KAMI</span>
            <h2>Kontak Perusahaan</h2>
            <div class="address-box">
              <i class="fas fa-map-marker-alt"></i>
              <p>
                Jalan Jababeka 2 No.11c, Pasirgombong, Bekasi Regency, <br />
                West Java, Indonesia Bekasi 17550 <br />
                <strong>Jawa Barat, Indonesia</strong>
              </p>
            </div>

            <a
              href="https://wa.me/628123456789"
              class="btn-whatsapp"
              target="_blank"
            >
              <i class="fab fa-whatsapp"></i> Hubungi via WhatsApp
            </a>
          </div>
        </div>

        <div class="contact-us">
          <div class="cta-content">
            <h2>Punya Pertanyaan Mengenai Proyek Anda?</h2>
            <p>
              Kirim pertanyaan Anda langsung kepada tim ahli kami di PT.
              Armscoating Indo
            </p>
            <a
              href="https://www.armsfloor.co.id/contact"
              class="btn-primary-outline"
              target="_blank"
            >
              Kirim Pertanyaan <i class="fas fa-external-link-alt"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  </body>
</html>
`,
  },
  {
    id: "code-3",
    title: "Bihun Jagung - Portfolio",
    lang: "html-css",
    url: "https://www.bihun-jagung.com/inspirasi-resep",
    previewImage: null,
    content: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bihun Berkualitas - Keajaiban dalam Sehelai Bihun</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
    <style>
        :root {
            --red: #C8202A;
            --red-dark: #A01820;
            --red-light: #E8353F;
            --yellow: #F5C518;
            --yellow-dark: #D4A900;
            --yellow-light: #FFD84A;
            --white: #FFFFFF;
            --off-white: #FAFAF8;
            --light-gray: #F4F4F2;
            --text: #1A1A1A;
            --text-mid: #4A4A4A;
            --text-light: #8A8A8A;
        }

        *, *::before, *::after {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        section {
            font-family: 'DM Sans', sans-serif;
        }

        /* ── nav-c ── */
        .nav-c {
            position: fixed;
            top: 0; left: 0; right: 0;
            z-index: 100;
            padding: 20px 60px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: rgba(255,255,255,0.92);
            backdrop-filter: blur(12px);
            border-bottom: 1px solid rgba(0,0,0,0.06);
            transition: padding 0.3s;
        }

        .nav-c-logo {
            font-family: 'Playfair Display', serif;
            font-size: 1.5rem;
            font-weight: 900;
            color: var(--red);
            letter-spacing: -0.5px;
        }

        .nav-c-logo span {
            color: var(--yellow-dark);
        }

        .nav-c-links {
            display: flex;
            gap: 36px;
            list-style: none;
        }

        .nav-c-links a {
            text-decoration: none;
            color: var(--text);
            font-size: 0.88rem;
            font-weight: 500;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            transition: color 0.2s;
        }

        .nav-c-links a:hover { color: var(--red); }

        .nav-c-cta {
            background: var(--red);
            color: white !important;
            padding: 10px 24px;
            border-radius: 50px;
            transition: background 0.2s, transform 0.2s !important;
        }

        .nav-c-cta:hover {
            background: var(--red-dark) !important;
            color: white !important;
            transform: translateY(-1px);
        }

        /* ── hero-c ── */
        .hero-c {
            min-height: 100vh;
            position: relative;
            display: flex;
            align-items: center;
            overflow: hidden;
            background: var(--white);
            padding-top: 80px;
        }

        .hero-c-bg-shape {
            position: absolute;
            top: 0; right: 0;
            width: 55%;
            height: 100%;
            background: linear-gradient(160deg, var(--yellow-light) 0%, var(--yellow) 50%, var(--yellow-dark) 100%);
            clip-path: polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%);
            z-index: 0;
        }

        .hero-c-bg-shape::after {
            content: '';
            position: absolute;
            inset: 0;
            background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }

        .hero-c-dot-accent {
            position: absolute;
            top: 80px; right: 80px;
            width: 120px; height: 120px;
            border-radius: 50%;
            background: var(--red);
            opacity: 0.12;
            z-index: 1;
        }

        .hero-c-line-accent {
            position: absolute;
            bottom: 120px; right: 200px;
            width: 200px; height: 4px;
            background: var(--red);
            opacity: 0.25;
            transform: rotate(-20deg);
            z-index: 1;
        }

        .hero-c-inner {
            position: relative;
            z-index: 2;
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 60px;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 60px;
            align-items: center;
        }

        .hero-c-badge {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            background: var(--yellow);
            color: var(--text);
            padding: 6px 16px;
            border-radius: 50px;
            font-size: 0.78rem;
            font-weight: 600;
            letter-spacing: 1px;
            text-transform: uppercase;
            margin-bottom: 24px;
        }

        .hero-c-badge-dot {
            width: 6px; height: 6px;
            border-radius: 50%;
            background: var(--red);
        }

        .hero-c h1 {
            font-family: 'Playfair Display', serif;
            font-size: clamp(2.6rem, 4.5vw, 4.2rem);
            line-height: 1.1;
            font-weight: 900;
            color: var(--text);
            margin-bottom: 24px;
        }

        .hero-c h1 .highlight {
            color: var(--red);
            font-style: italic;
        }

        .hero-c p {
            font-size: 1.05rem;
            color: var(--text-mid);
            margin-bottom: 44px;
            max-width: 480px;
            line-height: 1.75;
            font-weight: 300;
        }

        .hero-c-btn-cs {
            display: flex;
            gap: 16px;
            flex-wrap: wrap;
        }

        .btn-c {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            padding: 15px 32px;
            border-radius: 6px;
            text-decoration: none;
            font-weight: 600;
            font-size: 0.9rem;
            letter-spacing: 0.3px;
            transition: all 0.25s ease;
        }

        .btn-c-red {
            background: var(--red);
            color: white;
            box-shadow: 0 8px 30px rgba(200, 32, 42, 0.3);
        }

        .btn-c-red:hover {
            background: var(--red-dark);
            transform: translateY(-3px);
            box-shadow: 0 14px 40px rgba(200, 32, 42, 0.4);
        }

        .btn-c-outline {
            background: transparent;
            color: var(--text);
            border: 2px solid var(--text);
        }

        .btn-c-outline:hover {
            background: var(--text);
            color: white;
            transform: translateY(-3px);
        }

        .hero-c-img-wrap {
            position: relative;
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .hero-c-img-card {
            background: white;
            border-radius: 20px;
            padding: 10px;
            box-shadow: 0 30px 80px rgba(0,0,0,0.15);
            transform: rotate(-2deg);
            position: relative;
            z-index: 2;
            width: 100%;
            max-width: 440px;
        }

        .hero-c-img-card img {
            width: 100%;
            height: 340px;
            object-fit: cover;
            border-radius: 12px;
        }

        .hero-c-img-float {
            position: absolute;
            background: var(--red);
            color: white;
            border-radius: 14px;
            padding: 16px 22px;
            font-weight: 700;
            font-size: 0.85rem;
            z-index: 3;
            box-shadow: 0 10px 30px rgba(200,32,42,0.3);
        }

        .hero-c-img-float.top-left {
            font-size: larger;
            top: -20px; left: -30px;
            transform: rotate(3deg);
        }

        .hero-c-img-float.bottom-right {
            bottom: -20px; right: -30px;
            background: var(--yellow-dark);
            color: var(--text);
            transform: rotate(-3deg);
        }

        .hero-c-stats {
            display: flex;
            gap: 40px;
            margin-top: 48px;
            margin-bottom: 20px;
            padding-top: 32px;
            border-top: 1px solid #E8E8E8;
        }

        .stat-item {}

        .stat-num {
            font-family: 'Playfair Display', serif;
            font-size: 2rem;
            font-weight: 900;
            color: var(--red);
            line-height: 1;
        }

        .stat-label {
            font-size: 0.78rem;
            color: var(--text-light);
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-top: 4px;
        }

        /* ── FEATURED PRODUCTS STRIP ── */
        .featured-strip {
            background: var(--red);
            padding: 18px 0;
            overflow: hidden;
        }

        .marquee-track {
            display: flex;
            gap: 60px;
            animation: marquee 20s linear infinite;
            white-space: nowrap;
        }

        .marquee-item {
            display: flex;
            align-items: center;
            gap: 14px;
            color: white;
            font-size: 0.85rem;
            font-weight: 600;
            letter-spacing: 1px;
            text-transform: uppercase;
            flex-shrink: 0;
        }

        .marquee-sep {
            width: 6px; height: 6px;
            background: var(--yellow);
            border-radius: 50%;
            flex-shrink: 0;
        }

        @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
        }

        /* ── SECTION COMMONS ── */
        .section-wrap {
            max-width: 1200px;
            margin: 0 auto;
            padding: 100px 60px;
        }

        .section-label {
            display: inline-block;
            background: var(--yellow);
            color: var(--text);
            padding: 4px 14px;
            border-radius: 4px;
            font-size: 0.72rem;
            font-weight: 700;
            letter-spacing: 2px;
            text-transform: uppercase;
            margin-bottom: 16px;
        }

        .section-label.red {
            background: var(--red);
            color: white;
        }

        .section-title {
            font-family: 'Playfair Display', serif;
            font-size: clamp(2rem, 3.5vw, 3rem);
            font-weight: 900;
            line-height: 1.15;
            margin-bottom: 16px;
        }

        .section-sub {
            font-size: 1rem;
            color: var(--text-mid);
            max-width: 520px;
            line-height: 1.7;
            font-weight: 300;
        }

        .section-header {
            display: flex;
            align-items: flex-end;
            justify-content: space-between;
            gap: 40px;
            margin-bottom: 60px;
        }

        /* ── katalog-c PRODUK PILIHAN ── */
        .featured-section {
            padding: 100px 0 60px;
            background: var(--off-white);
        }

        .featured-inner {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 60px;
        }

        .featured-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 28px;
            margin-top: 60px;
        }

        .featured-card {
            background: white;
            border-radius: 16px;
            overflow: hidden;
            transition: all 0.35s cubic-bezier(0.25, 0.8, 0.25, 1);
            border: 1px solid #EBEBEB;
            position: relative;
        }

        .featured-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 30px 60px rgba(0,0,0,0.1);
            border-color: var(--yellow);
        }

        .feat-card-top {
            padding: 32px 28px 20px;
        }

        .feat-badge {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 4px;
            font-size: 0.68rem;
            font-weight: 700;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            margin-bottom: 20px;
        }

        .feat-badge.unggulan {
            background: var(--red);
            color: white;
        }

        .feat-badge.klasik {
            background: var(--yellow);
            color: var(--text);
        }

        .feat-badge.autentik {
            background: var(--text);
            color: white;
        }

        .feat-card-top h3 {
            font-family: 'Playfair Display', serif;
            font-size: 1.4rem;
            font-weight: 700;
            color: var(--text);
            margin-bottom: 12px;
        }

        .feat-card-top p {
            font-size: 0.9rem;
            color: var(--text-mid);
            line-height: 1.65;
        }

        .feat-card-bottom {
            padding: 20px 28px 28px;
            border-top: 1px solid #F0F0F0;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .feat-card-arrow {
            width: 40px; height: 40px;
            background: var(--red);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: background 0.2s, transform 0.2s;
            cursor: pointer;
        }

        .featured-card:hover .feat-card-arrow {
            background: var(--red-dark);
            transform: scale(1.1);
        }

        .feat-card-arrow svg {
            width: 16px; height: 16px;
            fill: none;
            stroke: white;
            stroke-width: 2.5;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        /* ── PRODUCTS ── */
        .products-section {
            background: var(--white);
        }

        .products-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 24px;
        }

        .product-card {
            background: white;
            border-radius: 14px;
            padding: 36px 30px;
            border: 1.5px solid #EDEDED;
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }

        .product-card::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0;
            height: 4px;
            background: linear-gradient(90deg, var(--red), var(--yellow));
            transform: scaleX(0);
            transform-origin: left;
            transition: transform 0.3s ease;
        }

        .product-card:hover::before { transform: scaleX(1); }

        .product-card:hover {
            border-color: transparent;
            box-shadow: 0 20px 50px rgba(0,0,0,0.09);
            transform: translateY(-6px);
        }

        .product-icon {
            width: 52px; height: 52px;
            background: linear-gradient(135deg, var(--yellow-light), var(--yellow));
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 22px;
        }

        .product-icon svg {
            width: 26px; height: 26px;
            fill: none;
            stroke: var(--red-dark);
            stroke-width: 1.8;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        .product-card h3 {
            font-family: 'Playfair Display', serif;
            font-size: 1.25rem;
            font-weight: 700;
            color: var(--text);
            margin-bottom: 12px;
        }

        .product-card p {
            font-size: 0.9rem;
            color: var(--text-mid);
            line-height: 1.7;
        }

        .product-card-last {
            grid-column: span 3;
            background: var(--red);
            color: white;
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 40px 50px;
        }

        .product-card-last::before { display: none; }
        .product-card-last:hover {
            border-color: transparent;
            background: var(--red-dark);
        }

        .product-card-last h3 { color: white; font-size: 1.5rem; }
        .product-card-last p { color: rgba(255,255,255,0.8); max-width: 500px; }

        .product-card-last .product-icon {
            background: rgba(255,255,255,0.15);
        }

        .product-card-last .product-icon svg {
            stroke: white;
        }

        .card-last-left { display: flex; align-items: center; gap: 24px; }

        /* ── MENU SECTION ── */
        .menu-section {
            background: var(--light-gray);
        }

        .menu-grid {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 24px;
            align-items: start;
        }

        .menu-card {
            background: white;
            border-radius: 16px;
            overflow: hidden;
            transition: all 0.3s ease;
            border: 1px solid #E8E8E8;
            min-height: 450px;
        }

        .menu-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 24px 50px rgba(0,0,0,0.1);
        }

        .menu-card-hero-c {
            height: 220px;
            background: linear-gradient(135deg, var(--red) 0%, var(--red-dark) 100%);
            display: flex;
            align-items: flex-end;
            padding: 28px;
            position: relative;
            overflow: hidden;
        }

        .menu-card-hero-c::before {
            content: '';
            position: absolute;
            top: -40px; right: -40px;
            width: 180px; height: 180px;
            border-radius: 50%;
            background: rgba(255,255,255,0.07);
        }

        .menu-card-hero-c::after {
            content: '';
            position: absolute;
            bottom: -60px; right: 40px;
            width: 140px; height: 140px;
            border-radius: 50%;
            background: rgba(255,255,255,0.05);
        }

        .menu-card-hero-c h3 {
            font-family: 'Playfair Display', serif;
            font-size: 1.4rem;
            font-weight: 700;
            color: white;
            line-height: 1.25;
            position: relative;
            z-index: 1;
        }

        .menu-card-hero-c.yellow {
            background: linear-gradient(135deg, var(--yellow-dark) 0%, var(--yellow) 100%);
        }

        .menu-card-hero-c.yellow h3 { color: var(--text); }

        .menu-card-body {
            padding: 24px 28px 28px;
        }

        .menu-card-body p {
            font-size: 0.9rem;
            color: var(--text-mid);
            line-height: 1.7;
        }

        .menu-card-large .menu-card-hero-c {
            height: 280px;
        }

        /* PRODUCT */

        .img-product-highlight{
            border-radius: 5px;
            width: 100%;
        }

        /* ── USP ── */
        .usp-section {
            background: var(--white);
        }

        .usp-layout {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 80px;
            align-items: center;
        }

        .usp-left {}

        .usp-list {
            margin-top: 48px;
            display: flex;
            flex-direction: column;
            gap: 28px;
        }

        .usp-item {
            display: flex;
            gap: 20px;
            align-items: flex-start;
        }

        .usp-num {
            width: 44px; height: 44px;
            background: var(--yellow);
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: 'Playfair Display', serif;
            font-size: 1.2rem;
            font-weight: 900;
            color: var(--text);
            flex-shrink: 0;
        }

        .usp-text h4 {
            font-size: 1.05rem;
            font-weight: 600;
            color: var(--text);
            margin-bottom: 6px;
        }

        .usp-text p {
            font-size: 0.88rem;
            color: var(--text-mid);
            line-height: 1.65;
        }

        .usp-right {
            position: relative;
        }

        .usp-big-card {
            background: var(--red);
            border-radius: 24px;
            padding: 60px 50px;
            color: white;
            text-align: center;
            position: relative;
            overflow: hidden;
        }

        .usp-big-card::before {
            content: '';
            position: absolute;
            top: -60px; right: -60px;
            width: 200px; height: 200px;
            border-radius: 50%;
            background: rgba(255,255,255,0.06);
        }

        .usp-big-card::after {
            content: '';
            position: absolute;
            bottom: -80px; left: -40px;
            width: 240px; height: 240px;
            border-radius: 50%;
            background: rgba(255,255,255,0.04);
        }

        .usp-big-number {
            font-family: 'Playfair Display', serif;
            font-size: 6rem;
            font-weight: 900;
            line-height: 1;
            color: var(--yellow);
            position: relative;
            z-index: 1;
        }

        .usp-big-label {
            font-size: 1rem;
            font-weight: 300;
            opacity: 0.85;
            margin-top: 12px;
            position: relative;
            z-index: 1;
            line-height: 1.5;
        }

        .usp-mini-cards {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
            margin-top: 20px;
        }

        .usp-mini {
            background: var(--off-white);
            border-radius: 14px;
            padding: 24px 20px;
            text-align: center;
            border: 1.5px solid #EDEDED;
            transition: all 0.3s;
        }

        .usp-mini:hover {
            border-color: var(--yellow);
            transform: translateY(-4px);
        }

        .usp-mini-icon {
            width: 40px; height: 40px;
            background: var(--yellow);
            border-radius: 10px;
            margin: 0 auto 12px;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .usp-mini-icon svg {
            width: 22px; height: 22px;
            fill: none;
            stroke: var(--red-dark);
            stroke-width: 2;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        .usp-mini h5 {
            font-size: 0.82rem;
            font-weight: 600;
            color: var(--text);
        }

        /* ── CTA footer-c BAND ── */
        .cta-band {
            background: linear-gradient(135deg, var(--text) 0%, #2D2D2D 100%);
            padding: 100px 60px;
            text-align: center;
            position: relative;
            overflow: hidden;
        }

        .cta-band::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Ccircle cx='40' cy='40' r='3'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }

        .cta-band-inner {
            position: relative;
            z-index: 1;
            max-width: 700px;
            margin: 0 auto;
        }

        .cta-band h2 {
            font-family: 'Playfair Display', serif;
            font-size: clamp(2.2rem, 4vw, 3.2rem);
            font-weight: 900;
            color: white;
            line-height: 1.2;
            margin-bottom: 20px;
        }

        .cta-band h2 span {
            color: var(--yellow);
            font-style: italic;
        }

        .cta-band p {
            color: rgba(255,255,255,0.6);
            font-size: 1rem;
            margin-bottom: 44px;
            font-weight: 300;
        }

        .cta-band-btn-cs {
            display: flex;
            gap: 16px;
            justify-content: center;
            flex-wrap: wrap;
        }

        .btn-c-yellow {
            background: var(--yellow);
            color: var(--text);
            box-shadow: 0 8px 30px rgba(245, 197, 24, 0.35);
        }

        .btn-c-yellow:hover {
            background: var(--yellow-dark);
            transform: translateY(-3px);
            box-shadow: 0 14px 40px rgba(245, 197, 24, 0.45);
        }

        .btn-c-ghost {
            background: transparent;
            color: white;
            border: 2px solid rgba(255,255,255,0.3);
        }

        .btn-c-ghost:hover {
            background: rgba(255,255,255,0.1);
            border-color: rgba(255,255,255,0.6);
            transform: translateY(-3px);
        }

        /* ── footer-c ── */
        .footer-c {
            background: var(--text);
            color: rgba(255,255,255,0.55);
            padding: 40px 60px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 0.82rem;
        }

        .footer-c-c-logo {
            font-family: 'Playfair Display', serif;
            font-size: 1.2rem;
            font-weight: 900;
            color: white;
        }

        .footer-c-logo span { color: var(--yellow); }

        .footer-c a {
            color: rgba(255,255,255,0.55);
            text-decoration: none;
            transition: color 0.2s;
        }

        .footer-c a:hover { color: var(--yellow); }

        /* No js mode */
        .fade-up {
            transform: translateY(30px);
            transition: opacity 0.65s ease, transform 0.65s ease;
        }

        /* Reminder ---- > Kalo mau pake js */
        /* .fade-up.visible {
            opacity: 1;
            transform: translateY(0);
        } */

        .fade-up-delay-1 { transition-delay: 0.1s; }
        .fade-up-delay-2 { transition-delay: 0.2s; }
        .fade-up-delay-3 { transition-delay: 0.3s; }
        .fade-up-delay-4 { transition-delay: 0.4s; }

        /* ── RESPONSIVE ── */
        @media (max-width: 1024px) {
            nav-c { padding: 18px 30px; }
            .hero-c-inner, .section-wrap { padding: 0 30px; }
            .featured-inner { padding: 0 30px; }
            .featured-grid, .products-grid { grid-template-columns: 1fr 1fr; }
            .product-card-last { grid-column: span 2; }
            .usp-layout { grid-template-columns: 1fr; gap: 50px; }
            .menu-grid { grid-template-columns: 1fr 1fr; }
            .cta-band { padding: 80px 30px; }
            footer-c { padding: 30px; flex-direction: column; gap: 12px; text-align: center; }
        }

        @media (max-width: 768px) {
            .nav-c { padding: 16px 20px; }
            .nav-c-links { display: none; }
            .hero-c {padding-top: 20px;}
            .hero-c-inner { grid-template-columns: 1fr; gap: 40px; padding: 60px 20px 40px; }
            .hero-c-bg-shape { width: 100%; clip-path: polygon(0% 80%, 100% 70%, 100% 100%, 0% 100%); }
            .hero-c-line-accent {display: none;}
            .hero-c-img-wrap { display: none; }
            .section-wrap { padding: 70px 20px; }
            .featured-inner { padding: 0 20px; }
            .featured-grid, .products-grid, .menu-grid { grid-template-columns: 1fr; }
            .product-card-last { grid-column: span 1; flex-direction: column; text-align: center; padding: 32px 28px; }
            .card-last-left { flex-direction: column; }
            .section-header { flex-direction: column; align-items: flex-start; gap: 16px; }
            .hero-c-stats { gap: 24px; }
            .stat-num {
            font-family: 'Playfair Display', serif;
            font-size: 1.3rem;
            font-weight: 900;
            color: var(--red);
            line-height: 1;
        }
        }

        .yt-container {
            position: relative;
            overflow: hidden;
            width: 100%;
            padding-top: 56.25%;
            min-height: 200px;
        }

.menu-yt-video {
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    width: 100%;
    height: 100%;
    border: none;
}

.yt-container h3 {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    margin: 0;
    padding: 40px 25px 15px;
    color: white;
    z-index: 2;

    background: linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0) 100%);
    box-sizing: border-box;
}

/* Container buat img */
.image-container {
    position: relative;
    overflow: hidden;
    width: 100%;
    padding-top: 56.25%;
    background-color: #f0f0f0;
    min-height: 200px;
}

.menu-img-content {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.image-container h3 {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    margin: 0;
    padding: 40px 25px 15px;
    color: white;
    z-index: 2;

    background: linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0) 100%);
    box-sizing: border-box;
}

.menu-card:hover .menu-img-content {
    transform: scale(1.05);
}

.recipe-checkbox {
    display: none;
}

.show-more-text {
    display: none;
    margin-top: 15px;
    padding: 10px;
    background-color: #f9f9f9;
    border-left: 3px solid #e67e22;
}

.btn-c-recipe {
    display: inline-block;
    margin-top: 10px;
    padding: 8px 20px;
    background-color: #e67e22;
    color: white;
    border-radius: 5px;
    cursor: pointer;
    font-weight: bold;
    transition: background 0.3s;
}

.btn-c-recipe:hover {
    background-color: #d35400;
}

.recipe-checkbox:checked ~ .show-more-text {
    display: block;
}

.recipe-checkbox:checked ~ .btn-c-recipe {
    background-color: #7f8c8d;
}

.recipe-checkbox:checked ~ .btn-c-recipe::before {
    content: "Tutup ";
}

.recipe-checkbox:not(:checked) ~ .btn-c-recipe::before {
    content: "Buka ";
}
    </style>
</head>
<body>

    <!-- hero-c -->
    <header class="hero-c">
        <div class="hero-c-bg-shape"></div>
        <div class="hero-c-dot-accent"></div>
        <div class="hero-c-line-accent"></div>
        <div class="hero-c-inner">
            <div class="hero-c-text">
                <div class="hero-c-badge">
                    <div class="hero-c-badge-dot"></div>
                    Produk Bihun Terpercaya
                </div>
                <h1>Jadikan Setiap Masakan <span class="highlight">Istimewa</span> dengan Bihun Terbaik</h1>
                <p>Dari dapur rumahan hingga restoran profesional, bihun kami menghadirkan tekstur sempurna, aroma autentik, dan kualitas yang tidak pernah mengecewakan.</p>
                <div class="hero-c-btn-cs">
                    <a href="https://www.bihun-jagung.com/product" class="btn-c btn-c-red">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
                        Lihat katalog-c
                    </a>
                    <a href="https://www.bihun-jagung.com/contact" class="btn-c btn-c-outline">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.14 9.81 19.79 19.79 0 01.06 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                        WhatsApp
                    </a>
                </div>
                <div class="hero-c-stats">
                    <div class="stat-item">
                        <div class="stat-num">Aman</div>
                        <div class="stat-label">Bersertifikat</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-num">100%</div>
                        <div class="stat-label">Bahan Alami</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-num">Higienis</div>
                        <div class="stat-label">Standar Produksi</div>
                    </div>
                </div>
            </div>
            <div class="hero-c-img-wrap">
                <div class="hero-c-img-float top-left">SEJAK 1979</div>
                <div class="hero-c-img-card">
                    <img src="http://image1ws.indotrading.com/s3/webp/s3/webp/co3188/personalwebsite/74b75649-b0cf-4c3c-9eef-d22e97c0bea3.webp" alt="Bihun berkualitas">
                </div>
                <div class="hero-c-img-float bottom-right">Produk Pilihan</div>
            </div>
        </div>
    </header>

    <!-- MARQUEE STRIP -->
    <div class="featured-strip">
        <div class="marquee-track" id="marqueeTrack">
            <div class="marquee-item"><div class="marquee-sep"></div> Bihun Beras Pilihan</div>
            <div class="marquee-item"><div class="marquee-sep"></div> Bihun Jagung Pioneer</div>
            <div class="marquee-item"><div class="marquee-sep"></div> Bihun Beras Ceret Gelas</div>
            <div class="marquee-item"><div class="marquee-sep"></div> Bihun Beras Mina Padi</div>
            <div class="marquee-item"><div class="marquee-sep"></div> Mie Bihun Premium</div>
            <div class="marquee-item"><div class="marquee-sep"></div> Pengiriman ke Seluruh Indonesia</div>
            <div class="marquee-item"><div class="marquee-sep"></div> Bihun Beras Pilihan</div>
            <div class="marquee-item"><div class="marquee-sep"></div> Bihun Jagung Pioneer</div>
            <div class="marquee-item"><div class="marquee-sep"></div> Bihun Beras Ceret Gelas</div>
            <div class="marquee-item"><div class="marquee-sep"></div> Bihun Beras Mina Padi</div>
            <div class="marquee-item"><div class="marquee-sep"></div> Mie Bihun Premium</div>
            <div class="marquee-item"><div class="marquee-sep"></div> Pengiriman ke Seluruh Indonesia</div>
        </div>
    </div>

    <!-- FEATURED / katalog-c PRODUK PILIHAN -->
    <section class="featured-section" id="katalog-c">
        <div class="featured-inner">
            <div class="section-header fade-up">
                <div>
                    <div class="section-label">katalog-c Pilihan</div>
                    <h2 class="section-title">Produk Kami</h2>
                    <h5 class="section-sub">Kami Menyediakan <span style="font-weight: 1000; color: #b99401;">Bihun Beras</span> & <span style="font-weight: 1000; color: #C8202A;">Bihun Jagung</span></h5>
                </div>
                <p class="section-sub">Dua produk andalan yang telah dipercaya oleh pelanggan setia kami.</p>
            </div>
            <div class="featured-grid">
                <div class="featured-card fade-up fade-up-delay-1">
                    <div class="feat-card-top">
                        <span class="feat-badge unggulan">Bihun Jagung</span>
                        <img class="img-product-highlight" src="https://image.bihun-jagung.com/s3/productimages/webp/co3188/p1068612/w600-h600/d20676c7-2a4d-44e8-abdb-62ff84f85ce0.jpg" alt="">
                        <h3>Bihun Jagung Pioneer</h3>
                        <p>Tekstur kenyal, tidak mudah hancur, dan bebas gluten. Pilihan sehat dan lezat bagi koki profesional dan keluarga.</p>
                    </div>
                    <div class="feat-card-bottom">
                        <span style="font-size:0.8rem; color:var(--text-light); font-weight:500; text-transform:uppercase; letter-spacing:0.5px;">Bebas Gluten</span>
                        <a href="https://www.bihun-jagung.com/product">
                            <div class="feat-card-arrow">
                                <svg viewBox="0 0 24 24"><polyline points="5 12 19 12"/><polyline points="13 6 19 12 13 18"/></svg>
                            </div>
                        </a>
                    </div>
                </div>
                <div class="featured-card fade-up fade-up-delay-2">
                    <div class="feat-card-top">
                        <span class="feat-badge klasik">Bihun Beras</span>
                        <img class="img-product-highlight" src="https://image.bihun-jagung.com/s3/productimages/webp/co3188/p1068626/w600-h600/91ebbc06-2de5-4495-836f-4d43972dec6f.jpg" alt="">    
                        <h3>Bihun Beras Ceret Gelas</h3>
                        <p>Produk legendaris dengan aroma alami dan kelembutan yang pas. Sangat cocok untuk soto, bihun goreng, atau sup.</p>
                    </div>
                    <div class="feat-card-bottom">
                        <span style="font-size:0.8rem; color:var(--text-light); font-weight:500; text-transform:uppercase; letter-spacing:0.5px;">Pilihan Klasik</span>
                        <a href="https://www.bihun-jagung.com/product">
                            <div class="feat-card-arrow">
                                <svg viewBox="0 0 24 24"><polyline points="5 12 19 12"/><polyline points="13 6 19 12 13 18"/></svg>
                            </div>
                        </a>
                    </div>
                </div>
                <div class="featured-card fade-up fade-up-delay-3">
                    <div class="feat-card-top">
                        <span class="feat-badge autentik">Bihun Beras</span>
                        <img class="img-product-highlight" src="https://image.indonetwork.co.id/f-webp/products/thumbs/400x400/2018/11/22/7d2f04eb-36f1-4f02-97ad-9418d0b4fd52.jpg" alt="">
                        <h3>Bihun Beras Mina Padi</h3>
                        <p>Menjaga cita rasa tradisional dengan proses higienis. Memberikan tekstur lembut yang menyerap bumbu secara sempurna.</p>
                    </div>
                    <div class="feat-card-bottom">
                        <span style="font-size:0.8rem; color:var(--text-light); font-weight:500; text-transform:uppercase; letter-spacing:0.5px;">Cita Rasa Nusantara</span>
                        <a href="https://www.bihun-jagung.com/product">
                            <div class="feat-card-arrow">
                                <svg viewBox="0 0 24 24"><polyline points="5 12 19 12"/><polyline points="13 6 19 12 13 18"/></svg>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- ALL PRODUCTS -->
    <section class="products-section">
        <div class="section-wrap">
            <div class="section-header fade-up">
                <div>
                    <div class="section-label red">Semua Produk</div>
                    <h2 class="section-title">Pilih Bihun yang Tepat</h2><br>
                </div>
                <p class="section-sub">~ Setiap variasi dirancang untuk kebutuhan masakan yang berbeda.</p>
            </div>
            <div class="products-grid">
                <div class="product-card fade-up fade-up-delay-1">
                    <div class="product-icon">
                        <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/><path d="M7 13s.5-6 5-6 5 6 5 6"/></svg>
                    </div>
                    <h3>Bihun Beras</h3>
                    <p>Tekstur lembut dan autentik, pilihan tepat untuk bihun goreng tradisional atau bihun kuah yang menghangatkan.</p>
                </div>
                <div class="product-card fade-up fade-up-delay-2">
                    <div class="product-icon">
                        <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
                    </div>
                    <h3>Bihun Jagung</h3>
                    <p>Lebih kenyal, tidak mudah hancur saat dimasak lama, dan merupakan pilihan serat yang baik untuk keluarga.</p>
                </div>

                <div class="product-card fade-up fade-up-delay-2 product-card-last card-last-left">
                    <div class="card-last-left">
                        <div class="product-icon">
                            <svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                        </div>
                        <div>
                            <h3>Bihun Jagung Pioneer</h3>
                            <p>Satu rasa, sejuta kreasi masakan istimewa.</p>
                        </div>
                    </div>
                    <a href="https://www.bihun-jagung.com/contact" class="btn-c btn-c-yellow" style="flex-shrink:0;">Pesan Sekarang</a>
                </div>
                
                <div class="product-card fade-up fade-up-delay-2 product-card-last card-last-left">
                    <div class="card-last-left">
                        <div class="product-icon">
                            <svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                        </div>
                        <div>
                            <h3>Bihun Beras Ceret Gelas</h3>
                            <p>Pilihan legendaris yang dipercaya secara turun-temurun karena aroma khas dan kelembutan helainya.</p>
                        </div>
                    </div>
                    <a href="https://www.bihun-jagung.com/contact" class="btn-c btn-c-yellow" style="flex-shrink:0;">Pesan Sekarang</a>
                </div>
            </div>
        </div>
    </section>

    <!-- MENU INSPIRASI -->
    <section class="menu-section" id="menu">
        <div class="section-wrap">
            <div class="section-header fade-up">
                <div>
                    <div class="section-label">Inspirasi Masakan</div>
                    <h2 class="section-title">Kreasi Menu Kreatif</h2>
                </div>
                <p class="section-sub">Bihun kami adalah kanvas kosong untuk kelezatan masakan Anda dari masakan Nusantara hingga internasional.</p>
            </div>
            <div class="menu-grid">
                
                <div class="menu-card fade-up fade-up-delay-1">
                    <div class="menu-card-image yt-container">
                        <iframe 
                            class="menu-yt-video"
                            src="https://www.youtube.com/embed/eEU7XZt3kaU" 
                            title="Beef Broccoli" 
                            frameborder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                            referrerpolicy="strict-origin-when-cross-origin" 
                            allowfullscreen>
                        </iframe>
                        <h3>Beef Broccoli</h3>
                    </div>

                    <div class="menu-card-body">
                        <p>Tumisan sehat yang praktis. Tekstur bihun tetap terjaga meski dipadukan dengan daging dan sayur segar.</p>

                        <input type="checkbox" id="toggle-recipe-1" class="recipe-checkbox">
                        
                        <p class="show-more-text">Tonton Video Lengkapnya di Youtube kami!</p>
                        
                        <label for="toggle-recipe-1" class="btn-c-recipe">Recipe</label>
                    </div>
                </div>

                <div class="menu-card menu-card-large fade-up fade-up-delay-2">
                    <div class="menu-card-image image-container">
                        <img 
                            src="http://image1ws.indotrading.com/s3/webp/s3/webp/co3188/personalwebsite/f6b95a49-b9a7-487c-9971-fc5177e0d926.webp" 
                            alt="Bihun Chicken Curry" 
                            class="menu-img-content"
                        >
                        <h3>Bihun Chicken Curry</h3>
                    </div>
                    <div class="menu-card-body">
                        <p>Kombinasi sempurna antara rempah kari yang kuat dengan bihun yang menyerap kuah secara maksimal. Hidangan yang hangat dan penuh cita rasa untuk momen istimewa.</p>
                        
                        <input type="checkbox" id="toggle-recipe-2" class="recipe-checkbox">
                        
                        <p class="show-more-text">
                            <strong>Bahan:</strong> 500g Ayam, 250g Bihun (seduh), 500ml Santan, 2 Kentang (potong dadu), Rempah Kari (Serai, Daun Jeruk, Kayu Manis, Bunga Lawang).<br><br>
                            <strong>Bumbu Halus:</strong> Bawang M/P, Kunyit, Jahe, Kemiri, Ketumbar, Cabai.<br><br>
                            <strong>Cara:</strong> Tumis bumbu halus & rempah aromatik hingga harum. Masukkan ayam, masak hingga berubah warna. Tuang santan dan kentang, masak api kecil hingga bumbu meresap. Sajikan kuah kari di atas bihun panas.
                        </p>
                        
                        <label for="toggle-recipe-2" class="btn-c-recipe">Recipe</label>
                    </div>
                </div>
                
                <div class="menu-card fade-up fade-up-delay-3">
                    <div class="menu-card-image image-container">
                        <img 
                            src="http://image1ws.indotrading.com/s3/webp/s3/webp/co3188/personalwebsite/7df41642-2a0a-4c30-8fe8-7fe9c46e6408.webp" 
                            alt="Bihun Kukus Sayur" 
                            class="menu-img-content"
                        >
                        <h3>Bihun Kukus Daun Sayur</h3>
                    </div>
                    <div class="menu-card-body">
                        <p>Kelembutan bihun pilihan yang dikukus sempurna dengan perpaduan sayuran segar yang renyah. Hidangan ringan yang kaya rasa, disajikan dengan aroma bawang putih goreng yang menggoda.</p>

                        <input type="checkbox" id="toggle-recipe-3" class="recipe-checkbox">
                        
                        <p class="show-more-text">
                            <strong>Bahan:</strong> 1 bks Bihun Jagung (seduh), 3 Telur, 1/2 Wortel (dadu), 1 Daun Bawang (iris), Daun Pisang, Garam, & Lada bubuk.<br><br>
                            <strong>Cara Masak:</strong> 
                            1. Kocok telur dengan garam dan lada. 
                            2. Masukkan wortel, daun bawang, dan bihun, aduk rata. 
                            3. Bungkus adonan dengan daun pisang (bentuk segitiga/sesuai selera). 
                            4. Kukus selama +/- 20 menit hingga matang. 
                            5. Angkat dan sajikan selagi hangat.
                        </p>
                        
                        <label for="toggle-recipe-3" class="btn-c-recipe">Recipe</label>
                    </div>
                </div>
                
                <div class="menu-card fade-up fade-up-delay-3">
                    <div class="menu-card-image image-container">
                        <img 
                            src="http://image1ws.indotrading.com/s3/webp/s3/webp/co3188/personalwebsite/482b9cfb-c297-431c-9dd4-a8d6d78b0760.webp" 
                            alt="Bihun Kukus Daun Pandan" 
                            class="menu-img-content"
                        >
                        <h3>Bihun Kukus Daun Pandan</h3>
                    </div>
                    <div class="menu-card-body">
                        <p>Inovasi hidangan manis dengan aroma pandan alami yang sangat harum. Tekstur bihun yang lembut dipadukan dengan parutan kelapa gurih, menciptakan sensasi jajanan pasar yang otentik.</p>

                        <input type="checkbox" id="toggle-recipe-4" class="recipe-checkbox">
                        
                        <p class="show-more-text">
                            <strong>Bahan:</strong> 125gr Bihun Jagung (rendam lembut), 65ml Santan + 95ml Air, 4 sdm Maizena, 10 sdm Gula, Garam, Pasta Pandan, & Kelapa Parut muda.<br><br>
                            <strong>Langkah:</strong> 
                            1. Campur maizena, santan, gula, garam, dan pasta pandan, lalu masukkan bihun, aduk rata. 
                            2. Masukkan ke cetakan hingga penuh. 
                            3. Kukus selama +/- 18 menit hingga matang. 
                            4. Angkat, dinginkan, dan sajikan dengan taburan kelapa parut.
                        </p>
                        
                        <label for="toggle-recipe-4" class="btn-c-recipe">Recipe</label>
                    </div>
                </div>
                <div class="menu-card fade-up fade-up-delay-3">
                    <div class="menu-card-image image-container">
                        <img 
                            src="http://image1ws.indotrading.com/s3/webp/s3/webp/co3188/personalwebsite/3b343b56-95b3-4311-a566-69f798255888.webp" 
                            alt="Cenil Bihun Rasa Buah" 
                            class="menu-img-content"
                        >
                        <h3>Cenil Bihun Rasa Buah</h3>
                    </div>
                    <div class="menu-card-body">
                        <p>Camilan kenyal dengan tampilan warna-warni ceria dan aroma buah yang menyegarkan. Perpaduan unik tekstur bihun dan sensasi manis buah, sempurna untuk hidangan penutup keluarga.</p>

                        <input type="checkbox" id="toggle-recipe-5" class="recipe-checkbox">
                        
                        <p class="show-more-text">
                            <strong>Bahan:</strong> 1 bks Bihun Jagung (rendam & tiriskan), Jus Buah (Naga/Nanas), 5 sdm Gula, 4 sdm Tapioka, Garam, & Kelapa Parut.<br><br>
                            <strong>Langkah:</strong> 
                            1. Campur bihun, gula, jus buah, dan tapioka hingga merata. 
                            2. Masukkan ke loyang, lalu kukus selama 15 menit dengan api sedang. 
                            3. Setelah dingin, potong dadu kecil-kecil. 
                            4. Taburi dengan kelapa parut dan sajikan sebagai camilan segar.
                        </p>
                        
                        <label for="toggle-recipe-5" class="btn-c-recipe">Recipe</label>
                    </div>
                </div>
                
                <div class="menu-card fade-up fade-up-delay-3">
                    <div class="menu-card-image image-container">
                        <img 
                            src="http://image1ws.indotrading.com/s3/webp/s3/webp/co3188/personalwebsite/bcb65d9b-492b-4383-bc87-f0141585d883.webp" 
                            alt="Petulo Bihun Jagung" 
                            class="menu-img-content"
                        >
                        <h3>Petulo Bihun Jagung</h3>
                    </div>
                    <div class="menu-card-body">
                        <p>Kue tradisional dengan bentuk cantik menyerupai mi gulung. Terbuat dari bihun jagung pilihan yang disajikan bersama siraman kuah santan kental dan saus gula merah yang legit.</p>

                        <input type="checkbox" id="toggle-recipe-6" class="recipe-checkbox">
                        
                        <p class="show-more-text">
                            <strong>Bahan Petulo:</strong> 1 keping Bihun Jagung (rendam lunak), 2 sdm Kanji (larutkan air), Garam, & Pewarna merah.<br>
                            <strong>Bahan Kuah:</strong> 500ml Santan, 3 sdm Gula, Jahe (geprek), Pandan, & Garam.<br><br>
                            <strong>Cara:</strong> 
                            1. Campur bihun lunak dengan garam dan larutan kanji, beri pewarna. 
                            2. Cetak dan kukus selama 20 menit. 
                            3. Masak semua bahan kuah hingga mendidih (aduk agar santan tidak pecah). 
                            4. Siram petulo dengan kuah hangat dan sajikan.
                        </p>
                        
                        <label for="toggle-recipe-6" class="btn-c-recipe">Recipe</label>
                    </div>
                </div>

                <div class="menu-card fade-up fade-up-delay-3">
                    <div class="menu-card-image image-container">
                        <img 
                            src="http://image1ws.indotrading.com/s3/webp/s3/webp/co3188/personalwebsite/405226c5-6d22-4349-a8b8-37ab98c830d5.webp" 
                            alt="Bihun Pioneer Goreng Jawa" 
                            class="menu-img-content"
                        >
                        <h3>Bihun Pioneer Goreng Jawa</h3>
                    </div>
                    <div class="menu-card-body">
                        <p>Cita rasa klasik nusantara dengan bumbu rempah tradisional dan kecap manis pilihan. Disajikan dengan rasa yang khas.</p>

                        <input type="checkbox" id="toggle-recipe-7" class="recipe-checkbox">
                        
                        <p class="show-more-text">
                            <strong>Bahan:</strong> 200g Bihun Pioneer (rebus lunak), 2 Telur (orak-arik), Bakso, Sosis, Kol, Daun Bawang, Cabai Rawit utuh, & 4 sdm Kecap Manis.<br><br>
                            <strong>Bumbu Halus:</strong> Bawang M/P, Kemiri, & Cabai Rawit Merah.<br><br>
                            <strong>Cara:</strong> 
                            1. Tumis bumbu halus hingga harum. 
                            2. Masukkan bakso, sosis, daun bawang, dan kol, aduk rata. 
                            3. Tambahkan kecap, garam, gula, dan telur orak-arik. 
                            4. Masukkan bihun dan cabai rawit utuh, masak hingga bumbu meresap sempurna. 
                            5. Sajikan selagi hangat.
                        </p>
                        
                        <label for="toggle-recipe-7" class="btn-c-recipe">Recipe</label>
                    </div>
                </div>
                
                <div class="menu-card fade-up fade-up-delay-3">
                    <div class="menu-card-image image-container">
                        <img 
                            src="http://image1ws.indotrading.com/s3/webp/s3/webp/co3188/personalwebsite/e7c1bac0-4b06-4785-ae81-ddaf9d9912ce.webp" 
                            alt="Bihun Pioneer Goreng Pedas" 
                            class="menu-img-content"
                        >
                        <h3>Bihun Pioneer Goreng Pedas</h3>
                    </div>
                    <div class="menu-card-body">
                        <p>Kombinasi sempurna antara tekstur bihun yang kenyal dengan ledakan bumbu cabai pilihan. Pilihan tepat bagi pecinta sensasi pedas yang berani dan menggugah selera.</p>

                        <input type="checkbox" id="toggle-recipe-8" class="recipe-checkbox">
                        
                        <p class="show-more-text">
                            <strong>Bahan:</strong> 1 bks Bihun Pioneer (seduh), Bakso, Hati Ayam, Jamur Kuping (bersihkan), Sawi, Daun Bawang, Peterseli, Lada, & Jahe.<br><br>
                            <strong>Bumbu Halus:</strong> Bawang M/P, Cabai Merah & Rawit (sesuai selera), serta Kemiri.<br><br>
                            <strong>Cara:</strong> 
                            1. Tumis bumbu halus hingga harum. 
                            2. Masukkan daun bawang, hati ayam, jamur, dan bakso. 
                            3. Tambahkan sedikit air, lada, penyedap, dan garam. 
                            4. Masukkan bihun dan sawi, aduk rata hingga matang sempurna. 
                            5. Sajikan dengan taburan bawang goreng dan hiasan peterseli.
                        </p>
                        
                        <label for="toggle-recipe-8" class="btn-c-recipe">Recipe</label>
                    </div>
                </div>

                <div class="menu-card fade-up fade-up-delay-3">
                    <div class="menu-card-image image-container">
                        <img 
                            src="http://image1ws.indotrading.com/s3/webp/s3/webp/co3188/personalwebsite/11d47074-a641-4c6d-a8cb-1343af7f77d9.webp" 
                            alt="Bihun Pioneer Goreng Chinese" 
                            class="menu-img-content"
                        >
                        <h3>Bihun Pioneer Goreng Chinese</h3>
                    </div>
                    <div class="menu-card-body">
                        <p>Tumisan ala oriental yang elegan dengan dominasi aroma minyak wijen dan saus tiram. Menampilkan rasa yang gurih, ringan, dan dipadukan dengan sayuran crunchy berkualitas.</p>

                        <input type="checkbox" id="toggle-recipe-9" class="recipe-checkbox">
                        
                        <p class="show-more-text">
                            <strong>Bahan:</strong> 1 bks Bihun Pioneer, 5 Bakso (iris), 1 Telur (ceplok), 1 Daun Bawang, 1 sdm Ebi Bubuk, Bawang M/P, Kemiri, Garam, & Merica.<br><br>
                            <strong>Saus Chinese:</strong> 1 sdm Kecap Manis, 1 sdt Kecap Asin, 1 sdt Kecap Inggris, 1 sdm Saus Tiram, & ½ sdt Minyak Wijen.<br><br>
                            <strong>Cara Masak:</strong> 
                            1. Haluskan bawang M/P, kemiri, ebi, garam, dan merica, lalu tumis hingga harum. 
                            2. Masukkan bakso dan bihun, aduk rata. 
                            3. Tambahkan semua bahan saus, aduk hingga bumbu meresap sempurna ke bihun. 
                            4. Masukkan irisan daun bawang, aduk sebentar lalu angkat. 
                            5. Sajikan dengan telur ceplok dan pelengkap segar.
                        </p>
                        
                        <label for="toggle-recipe-9" class="btn-c-recipe">Recipe</label>
                    </div>
                </div>
            
            </div>
        </div>
    </section>

    <section class="usp-section" id="mengapa">
        <div class="section-wrap">
            <div class="usp-layout">
                <div class="usp-left fade-up">
                    <div class="section-label">Keunggulan Kami</div>
                    <h2 class="section-title">Mengapa Banyak Pelanggan Memilih Kami?</h2>
                    <div class="usp-list">
                        <div class="usp-item">
                            <div class="usp-num">01</div>
                            <div class="usp-text">
                                <h4>Kualitas Bahan Baku Terjaga</h4>
                                <p>Dibuat dari beras dan jagung pilihan dengan proses seleksi ketat dan standar higienis tinggi di setiap tahap produksi.</p>
                            </div>
                        </div>
                        <div class="usp-item">
                            <div class="usp-num">02</div>
                            <div class="usp-text">
                                <h4>Tekstur Sempurna, Tidak Mudah Lembek</h4>
                                <p>Teknologi produksi modern memastikan setiap helai bihun memiliki kekuatan dan elastisitas yang optimal saat dimasak.</p>
                            </div>
                        </div>

                        <div class="usp-item">
                            <div class="usp-num">03</div>
                            <div class="usp-text">
                                <h4>Harga Kompetitif untuk Semua Segmen</h4>
                                <p>Solusi hemat tanpa mengorbankan kualitas, cocok untuk pengusaha kuliner maupun kebutuhan harian keluarga.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="usp-right fade-up fade-up-delay-2">
                    <div class="usp-big-card">
                        <div class="usp-big-number">45+</div>
                        <div class="usp-big-label"><strong>Tahun</strong><br>Lebih telah menjual produk yang dikonsumsi dari generasi ke generasi. banyak pelanggan</div>
                    </div>
                    <div class="usp-mini-cards">
                        <div class="usp-mini">
                            <div class="usp-mini-icon">
                                <svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                            </div>
                            <h5>Bersertifikat Halal</h5>
                        </div>
                        <div class="usp-mini">
                            <div class="usp-mini-icon">
                                <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                            </div>
                            <h5>Higienis & Aman</h5>
                        </div>
                        <div class="usp-mini">
                            <div class="usp-mini-icon">
                                <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                            </div>
                            <h5>Pengiriman Cepat</h5>
                        </div>
                        <div class="usp-mini">
                            <div class="usp-mini-icon">
                                <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
                            </div>
                            <h5>Menggunakan Mesin Teknologi Canggih</h5>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA BAND -->
    <section class="cta-band" id="kontak">
        <div class="cta-band-inner fade-up">
            <h2>Siap Memulai <span>Kreasi Masakan</span> Terbaik Anda?</h2>
            <p>Hubungi kami sekarang untuk konsultasi produk, pemesanan, atau sekadar bertanya. Kami siap membantu anda.</p>
            <div class="cta-band-btn-cs">
                <a href="https://www.bihun-jagung.com/contact" class="btn-c btn-c-yellow">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.14 9.81 19.79 19.79 0 01.06 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                    Hubungi via WhatsApp
                </a>
                <a href="https://www.bihun-jagung.com/product" class="btn-c btn-c-ghost">
                    Lihat Semua Produk
                </a>
            </div>
        </div>
    </section>

    <footer class="footer-c">
    </footer>
</body>
</html>`,
  },
  {
    id: "code-4",
    title: "PT Sras - About Us",
    lang: "html-css",
    url: "https://www.ptsras.com/tentang-kami",
    previewImage: null,
    content: `<style type="text/css">:root {
        --navy: #f8fafc;
        --navy-mid: #ffffff;
        --navy-light: #e2e8f0;

        /* Warna Aksen Biru */
        --gold: #0284c7; /* Biru utama (Primary Blue) */
        --gold-light: #38bdf8; /* Biru terang untuk hover */
        --gold-pale: rgba(2, 132, 199, 0.08); /* Background badge/icon */

        /* Text & UI */
        --white: #0f172a; /* Warna teks utama (Biru Gelap/Hitam) */
        --off-white: #1e293b; /* Teks sekunder */
        --muted: #64748b; /* Teks redup/keterangan */
        --border: rgba(2, 132, 199, 0.15); /* Border konsisten */

        --radius-lg: 24px;
        --radius-xl: 40px;
      }

      *,
      *::before,
      *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }

      html {
        scroll-behavior: smooth;
      }

      body {
        font-family: "DM Sans", sans-serif;
        background-color: var(--navy);
        color: var(--white);
        -webkit-font-smoothing: antialiased;
        overflow-x: hidden;
      }

      /* =============================================
           PAGE WRAPPER
        ============================================= */
      .page-wrapper {
        position: relative;
        background: var(--navy);
        width: 100%;
        overflow-x: hidden;
      }

      .page-wrapper::before {
        content: "";
        position: fixed;
        inset: 0;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
        pointer-events: none;
        z-index: 0;
        opacity: 0.4;
      }

      .container {
        max-width: 1280px;
        margin: 0 auto;
        padding: 0 48px;
        position: relative;
        z-index: 1;
      }

      /* =============================================
           PAGE HEADER BADGE
        ============================================= */
      .page-header {
        padding: 60px 0 0;
        display: flex;
        align-items: center;
        gap: 16px;
      }

      .page-badge {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: var(--gold-pale);
        border: 1px solid var(--border);
        border-radius: 100px;
        padding: 8px 20px;
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 2px;
        text-transform: uppercase;
        color: var(--gold);
      }

      .page-badge::before {
        content: "";
        width: 6px;
        height: 6px;
        background: var(--gold);
        border-radius: 50%;
        display: inline-block;
        animation: pulse-dot 2s ease-in-out infinite;
      }

      @keyframes pulse-dot {
        0%,
        100% {
          opacity: 1;
          transform: scale(1);
        }
        50% {
          opacity: 0.5;
          transform: scale(0.7);
        }
      }

      /* =============================================
           HERO SECTION
        ============================================= */
      .hero-section {
        padding: 60px 0 80px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 80px;
        align-items: center;
        position: relative;
      }

      /* Decorative glow */
      .hero-section::after {
        content: "";
        position: absolute;
        right: -100px;
        top: 50%;
        transform: translateY(-50%);
        width: 500px;
        height: 500px;
        background: radial-gradient(
          circle,
          rgba(200, 169, 110, 0.07) 0%,
          transparent 70%
        );
        pointer-events: none;
      }

      .hero-eyebrow {
        font-size: 0.78rem;
        font-weight: 600;
        letter-spacing: 3px;
        text-transform: uppercase;
        color: var(--gold);
        margin-bottom: 24px;
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .hero-eyebrow::before {
        content: "";
        display: inline-block;
        width: 32px;
        height: 1px;
        background: var(--gold);
      }

      .hero-content h1 {
        font-family: "Playfair Display", serif;
        font-size: clamp(2.8rem, 5vw, 4.2rem);
        font-weight: 900;
        line-height: 1.05;
        letter-spacing: -1px;
        color: var(--white);
        margin-bottom: 32px;
      }

      .hero-content h1 em {
        font-style: italic;
        color: var(--gold);
      }

      .hero-content .lead-text {
        font-size: 1.05rem;
        color: var(--muted);
        line-height: 1.8;
        margin-bottom: 16px;
        max-width: 500px;
      }

      .hero-content .lead-text strong {
        color: var(--off-white);
        font-weight: 500;
      }

      .hero-cta-row {
        margin-top: 40px;
        display: flex;
        align-items: center;
        gap: 24px;
      }

      .btn-primary {
        min-width: 190px;
        width: auto;
        display: inline-flex;
        align-items: center;
        gap: 10px;
        background: var(--gold);
        color: var(--navy);
        font-family: "DM Sans", sans-serif;
        font-size: 0.9rem;
        font-weight: 700;
        padding: 16px 32px;
        border-radius: 100px;
        text-decoration: none;
        letter-spacing: 0.3px;
        transition: all 0.3s ease;
      }

      .btn-primary:hover {
        background: var(--gold-light);
        transform: translateY(-2px);
        box-shadow: 0 16px 40px rgba(200, 169, 110, 0.3);
      }

      .btn-primary svg {
        width: 16px;
        height: 16px;
        transition: transform 0.3s;
      }

      .btn-primary:hover svg {
        transform: translateX(4px);
      }

      .hero-meta {
        font-size: 0.85rem;
        color: var(--muted);
      }

      .hero-meta strong {
        color: var(--white);
        font-weight: 600;
      }

      /* Hero Image Stack */
      .hero-visual {
        position: relative;
      }

      .hero-img-main {
        width: 100%;
        height: 520px;
        object-fit: cover;
        border-radius: var(--radius-xl);
        display: block;
        filter: brightness(0.85) saturate(0.9);
      }

      .hero-img-overlay {
        position: absolute;
        bottom: -24px;
        left: -24px;
        width: 180px;
        height: 180px;
        border-radius: var(--radius-lg);
        object-fit: cover;
        border: 4px solid var(--navy);
        filter: brightness(0.9) saturate(0.8);
      }

      .hero-badge-float {
        position: absolute;
        top: 28px;
        right: -20px;
        background: var(--gold);
        color: var(--navy);
        border-radius: var(--radius-lg);
        padding: 20px 24px;
        text-align: center;
        font-weight: 700;
        box-shadow: 0 20px 50px rgba(200, 169, 110, 0.35);
        min-width: 130px;
      }

      .hero-badge-float .badge-num {
        display: block;
        font-family: "Playfair Display", serif;
        font-size: 2.4rem;
        line-height: 1;
        font-weight: 900;
      }

      .hero-badge-float .badge-lbl {
        display: block;
        font-size: 0.72rem;
        letter-spacing: 1px;
        text-transform: uppercase;
        margin-top: 4px;
        font-weight: 600;
      }

      /* =============================================
           DIVIDER
        ============================================= */
      .section-divider {
        border: none;
        height: 1px;
        background: var(--border);
        margin: 0;
      }

      /* =============================================
           STATS STRIP
        ============================================= */
      .stats-strip {
        padding: 64px 0;
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 0;
      }

      .stat-item {
        padding: 0 40px;
        border-right: 1px solid var(--border);
        position: relative;
      }

      .stat-item:first-child {
        padding-left: 0;
      }
      .stat-item:last-child {
        border-right: none;
      }

      .stat-item .stat-num {
        font-family: "Playfair Display", serif;
        font-size: 3.2rem;
        font-weight: 900;
        color: var(--white);
        line-height: 1;
        margin-bottom: 8px;
        display: flex;
        align-items: flex-start;
        gap: 2px;
      }

      .stat-item .stat-num sup {
        font-size: 1.4rem;
        color: var(--gold);
        margin-top: 6px;
        font-family: "DM Sans", sans-serif;
        font-weight: 700;
      }

      .stat-item .stat-label {
        font-size: 0.88rem;
        color: var(--muted);
        line-height: 1.5;
      }

      .stat-item .stat-bar {
        margin-top: 18px;
        height: 3px;
        background: var(--navy-light);
        border-radius: 99px;
        overflow: hidden;
      }

      .stat-item .stat-bar-fill {
        height: 100%;
        background: linear-gradient(90deg, var(--gold), var(--gold-light));
        border-radius: 99px;
        animation: bar-grow 1.5s ease-out forwards;
        transform-origin: left;
      }

      @keyframes bar-grow {
        from {
          width: 0%;
        }
      }

      /* =============================================
           ABOUT STORY SECTION
        ============================================= */
      .story-section {
        padding: 100px 0;
      }

      .section-tag {
        font-size: 0.75rem;
        font-weight: 600;
        letter-spacing: 3px;
        text-transform: uppercase;
        color: var(--gold);
        margin-bottom: 16px;
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .section-tag::after {
        content: "";
        flex: 1;
        height: 1px;
        background: var(--border);
        max-width: 60px;
      }

      .section-title {
        font-family: "Playfair Display", serif;
        font-size: clamp(2rem, 3.5vw, 2.8rem);
        font-weight: 700;
        line-height: 1.15;
        color: var(--white);
        margin-bottom: 40px;
      }

      .section-title em {
        font-style: italic;
        color: var(--gold);
      }

      /* Cards Grid (rebranded for chemical company) */
      .pillars-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
      }

      .pillar-card {
        background: var(--navy-mid);
        border: 1px solid var(--border);
        border-radius: var(--radius-lg);
        overflow: hidden;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
      }

      .pillar-card::before {
        content: "";
        position: absolute;
        inset: 0;
        border-radius: var(--radius-lg);
        background: linear-gradient(
          135deg,
          rgba(200, 169, 110, 0.05),
          transparent
        );
        opacity: 0;
        transition: opacity 0.4s;
      }

      .pillar-card:hover::before {
        opacity: 1;
      }

      .pillar-card:hover {
        transform: translateY(-8px);
        border-color: rgba(200, 169, 110, 0.45);
        box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4);
      }

      .pillar-img {
        width: 100%;
        height: 200px;
        object-fit: cover;
        display: block;
        filter: brightness(0.8) saturate(0.75);
        transition: 0.6s ease;
      }

      .pillar-card:hover .pillar-img {
        filter: brightness(0.9) saturate(0.9);
        transform: scale(1.04);
      }

      .pillar-img-wrap {
        overflow: hidden;
        position: relative;
      }

      .pillar-img-wrap .pillar-tag {
        position: absolute;
        top: 16px;
        left: 16px;
        background: rgba(11, 15, 30, 0.75);
        backdrop-filter: blur(8px);
        border: 1px solid var(--border);
        border-radius: 100px;
        padding: 5px 14px;
        font-size: 0.7rem;
        font-weight: 600;
        letter-spacing: 1.5px;
        text-transform: uppercase;
        color: var(--gold);
      }

      .pillar-body {
        padding: 28px;
      }

      .pillar-body h3 {
        font-family: "Playfair Display", serif;
        font-size: 1.35rem;
        font-weight: 700;
        color: var(--white);
        margin-bottom: 12px;
      }

      .pillar-body p {
        font-size: 0.9rem;
        color: var(--muted);
        line-height: 1.7;
      }

      /* =============================================
           FEATURES / INFO GRID
        ============================================= */
      .features-section {
        padding: 100px 0;
        background: var(--navy-mid);
        border-top: 1px solid var(--border);
        border-bottom: 1px solid var(--border);
      }

      .features-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 80px;
        align-items: center;
      }

      .features-visual {
        position: relative;
      }

      .features-img {
        width: 100%;
        height: 560px;
        object-fit: cover;
        border-radius: var(--radius-xl);
        filter: brightness(0.75) saturate(0.8);
        display: block;
      }

      .features-img-badge {
        position: absolute;
        bottom: 32px;
        right: -20px;
        background: var(--navy-mid);
        border: 1px solid var(--border);
        border-radius: var(--radius-lg);
        padding: 24px 28px;
        max-width: 220px;
      }

      .features-img-badge .fib-icon {
        width: 44px;
        height: 44px;
        background: var(--gold-pale);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 12px;
      }

      .features-img-badge .fib-icon svg {
        width: 22px;
        height: 22px;
        fill: var(--gold);
      }

      .features-img-badge p {
        font-size: 0.85rem;
        color: var(--muted);
        line-height: 1.5;
      }

      .features-img-badge strong {
        font-size: 0.95rem;
        color: var(--white);
        display: block;
        margin-bottom: 4px;
      }

      .feat-list {
        margin-top: 40px;
        display: flex;
        flex-direction: column;
        gap: 20px;
      }

      .feat-item {
        display: flex;
        gap: 20px;
        align-items: flex-start;
        padding: 24px;
        border-radius: var(--radius-lg);
        background: var(--navy);
        border: 1px solid transparent;
        transition: all 0.3s ease;
      }

      .feat-item:hover {
        border-color: var(--border);
        transform: translateX(6px);
      }

      .feat-icon {
        flex-shrink: 0;
        width: 48px;
        height: 48px;
        background: var(--gold-pale);
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 1px solid var(--border);
      }

      .feat-icon svg {
        width: 22px;
        height: 22px;
        fill: var(--gold);
      }

      .feat-text h4 {
        font-size: 1rem;
        font-weight: 600;
        color: var(--white);
        margin-bottom: 6px;
      }

      .feat-text p {
        font-size: 0.88rem;
        color: var(--muted);
        line-height: 1.65;
      }

      /* =============================================
           TIMELINE SECTION (NEW)
        ============================================= */
      .timeline-section {
        padding: 100px 0;
      }

      .timeline-header {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 60px;
        align-items: end;
        margin-bottom: 80px;
      }

      .timeline-header p {
        font-size: 1rem;
        color: var(--muted);
        line-height: 1.75;
      }

      .timeline-body {
        position: relative;
      }

      /* Central line */
      .timeline-body::before {
        content: "";
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        top: 0;
        bottom: 0;
        width: 1px;
        background: linear-gradient(
          to bottom,
          transparent,
          var(--border) 10%,
          var(--border) 90%,
          transparent
        );
      }

      .tl-items {
        display: flex;
        flex-direction: column;
        gap: 60px;
      }

      .tl-item {
        display: grid;
        grid-template-columns: 1fr 60px 1fr;
        align-items: center;
        gap: 0;
        position: relative;
      }

      .tl-item:nth-child(odd) .tl-content {
        grid-column: 1;
        text-align: right;
        padding-right: 48px;
      }
      .tl-item:nth-child(odd) .tl-empty {
        grid-column: 3;
      }
      .tl-item:nth-child(even) .tl-content {
        grid-column: 3;
        text-align: left;
        padding-left: 48px;
      }
      .tl-item:nth-child(even) .tl-empty {
        grid-column: 1;
      }

      .tl-dot {
        grid-column: 2;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2;
      }

      .tl-dot-inner {
        width: 48px;
        height: 48px;
        background: var(--navy-mid);
        border: 2px solid var(--gold);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 0 0 8px var(--navy);
        transition: all 0.3s ease;
        cursor: default;
      }

      .tl-item:hover .tl-dot-inner {
        background: var(--gold);
        box-shadow:
          0 0 0 8px var(--navy),
          0 0 30px rgba(200, 169, 110, 0.4);
      }

      .tl-dot-inner svg {
        width: 18px;
        height: 18px;
        fill: var(--gold);
        transition: fill 0.3s;
      }

      .tl-item:hover .tl-dot-inner svg {
        fill: var(--navy);
      }

      .tl-content {
        background: var(--navy-mid);
        border: 1px solid var(--border);
        border-radius: var(--radius-lg);
        padding: 28px 32px;
        transition: all 0.35s ease;
      }

      .tl-item:hover .tl-content {
        border-color: rgba(200, 169, 110, 0.45);
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
        transform: scale(1.02);
      }

      .tl-year {
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 2px;
        text-transform: uppercase;
        color: var(--gold);
        margin-bottom: 8px;
      }

      .tl-content h4 {
        font-family: "Playfair Display", serif;
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--white);
        margin-bottom: 8px;
      }

      .tl-content p {
        font-size: 0.88rem;
        color: var(--muted);
        line-height: 1.65;
      }

      /* =============================================
           VALUES SECTION (NEW)
        ============================================= */
      .values-section {
        padding: 100px 0;
        background: var(--navy-mid);
        border-top: 1px solid var(--border);
      }

      .values-header {
        text-align: center;
        max-width: 600px;
        margin: 0 auto 64px;
      }

      .values-header .section-tag {
        justify-content: center;
      }

      .values-header .section-tag::after {
        display: none;
      }

      .values-header .section-title {
        margin-bottom: 16px;
      }

      .values-header p {  
        font-size: 1rem;
        color: var(--muted);
        line-height: 1.75;
      }

      .values-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
      }

      .map-container {
        width: 100%;
      }

      .value-card {
        background: var(--navy);
        border: 1px solid var(--border);
        border-radius: var(--radius-lg);
        padding: 36px 28px;
        text-align: center;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
      }

      .value-card::after {
        content: "";
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 3px;
        background: linear-gradient(90deg, var(--gold), var(--gold-light));
        transform: scaleX(0);
        transform-origin: left;
        transition: transform 0.4s ease;
      }

      .value-card:hover::after {
        transform: scaleX(1);
      }

      .value-card:hover {
        border-color: rgba(200, 169, 110, 0.4);
        transform: translateY(-8px);
        box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4);
      }

      .value-icon {
        width: 64px;
        height: 64px;
        background: var(--gold-pale);
        border: 1px solid var(--border);
        border-radius: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 24px;
        transition: all 0.3s ease;
      }

      .value-card:hover .value-icon {
        background: var(--gold);
        border-color: var(--gold);
      }

      .value-icon svg {
        width: 28px;
        height: 28px;
        fill: var(--gold);
        transition: fill 0.3s;
      }

      .value-card:hover .value-icon svg {
        fill: var(--navy);
      }

      .value-card h4 {
        font-family: "Playfair Display", serif;
        font-size: 1.15rem;
        font-weight: 700;
        color: var(--white);
        margin-bottom: 12px;
      }

      .value-card p {
        font-size: 0.87rem;
        color: var(--muted);
        line-height: 1.7;
      }

      /* =============================================
           CTA / BOTTOM BANNER
        ============================================= */
      .cta-section {
        padding: 100px 0;
      }

      .cta-inner {
        background: linear-gradient(
          135deg,
          var(--navy-light) 0%,
          var(--navy-mid) 100%
        );
        border: 1px solid var(--border);
        border-radius: 48px;
        padding: 80px;
        display: grid;
        grid-template-columns: 1fr auto;
        gap: 60px;
        align-items: center;
        position: relative;
        overflow: hidden;
      }

      .cta-inner::before {
        content: "";
        position: absolute;
        top: -100px;
        right: -100px;
        width: 400px;
        height: 400px;
        background: radial-gradient(
          circle,
          rgba(200, 169, 110, 0.1) 0%,
          transparent 70%
        );
        pointer-events: none;
      }

      .cta-text .section-tag {
        margin-bottom: 12px;
      }

      .cta-title {
        font-family: "Playfair Display", serif;
        font-size: clamp(1.8rem, 3vw, 2.5rem);
        font-weight: 700;
        color: var(--white);
        line-height: 1.2;
        margin-bottom: 16px;
      }

      .cta-title em {
        font-style: italic;
        color: var(--gold);
      }

      .cta-desc {
        font-size: 1rem;
        color: var(--muted);
        line-height: 1.7;
        max-width: 480px;
      }

      .cta-actions {
        display: flex;
        flex-direction: column;
        gap: 16px;
        align-items: flex-end;
        flex-shrink: 0;
      }

      .btn-gold {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        background: var(--gold);
        color: var(--navy);
        font-family: "DM Sans", sans-serif;
        font-size: 0.92rem;
        font-weight: 700;
        padding: 18px 36px;
        border-radius: 100px;
        text-decoration: none;
        white-space: nowrap;
        transition: all 0.3s ease;
      }

      .btn-gold:hover {
        background: var(--gold-light);
        transform: translateY(-3px);
        box-shadow: 0 16px 40px rgba(200, 169, 110, 0.4);
      }

      .btn-outline {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        background: transparent;
        color: var(--muted);
        font-family: "DM Sans", sans-serif;
        font-size: 0.88rem;
        font-weight: 500;
        padding: 16px 32px;
        border-radius: 100px;
        text-decoration: none;
        white-space: nowrap;
        border: 1px solid var(--border);
        transition: all 0.3s ease;
      }

      .btn-outline:hover {
        border-color: var(--gold);
        color: var(--gold);
      }

      /* =============================================
           FOOTER STRIP
        ============================================= */
      .footer-strip {
        border-top: 1px solid var(--border);
        padding: 32px 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .footer-strip .brand {
        font-family: "Playfair Display", serif;
        font-size: 1rem;
        font-weight: 700;
        color: var(--white);
      }

      .footer-strip .brand span {
        color: var(--gold);
      }

      .footer-strip p {
        font-size: 0.82rem;
        color: var(--muted);
      }

      /* =============================================
           RESPONSIVE
        ============================================= */
      @media (max-width: 1100px) {
        .values-grid {
          grid-template-columns: repeat(2, 1fr);
        }
        .hero-badge-float {
          right: 16px;
        }
      }

      @media (max-width: 900px) {
        .container {
          padding: 0 24px;
        }
        .hero-section {
          grid-template-columns: 1fr;
          gap: 40px;
        }
        .hero-content h1 {
          font-size: 2.4rem;
        }
        .hero-img-main {
          height: 320px;
        }
        .hero-badge-float {
          top: 16px;
          right: 16px;
        }
        .hero-img-overlay {
          display: none;
        }
        .stats-strip {
          grid-template-columns: repeat(2, 1fr);
          gap: 40px;
        }
        .stat-item {
          border-right: none;
          border-bottom: 1px solid var(--border);
          padding: 0 0 40px;
        }
        .stat-item:nth-child(odd) {
          padding-right: 40px;
        }
        .pillars-grid {
          grid-template-columns: 1fr;
        }
        .features-grid {
          grid-template-columns: 1fr;
        }
        .features-img {
          height: 300px;
        }
        .features-img-badge {
          display: none;
        }
        .timeline-header {
          grid-template-columns: 1fr;
        }
        .timeline-body::before {
          left: 24px;
          transform: none;
        }
        .tl-items {
          gap: 40px;
        }
        .tl-item {
          grid-template-columns: 60px 1fr;
        }
        .tl-item:nth-child(odd) .tl-content,
        .tl-item:nth-child(even) .tl-content {
          grid-column: 2;
          text-align: left;
          padding-left: 24px;
          padding-right: 0;
        }
        .tl-item:nth-child(odd) .tl-empty,
        .tl-item:nth-child(even) .tl-empty {
          display: none;
        }
        .tl-dot {
          grid-column: 1;
        }
        .values-grid {
          grid-template-columns: 1fr 1fr;
        }
        .cta-inner {
          grid-template-columns: 1fr;
          padding: 48px 32px;
        }
        .cta-actions {
          align-items: flex-start;
          flex-direction: row;
          flex-wrap: wrap;
        }
      }

      @media (max-width: 600px) {
        .stats-strip {
          grid-template-columns: 1fr;
        }
        .values-grid {
          grid-template-columns: 1fr;
        }
        .hero-cta-row {
          flex-direction: column;
          align-items: flex-start;
        }
        .footer-strip {
          flex-direction: column;
          gap: 12px;
          text-align: center;
        }
      }
</style>
<div class="page-wrapper">
<div class="container">
<div class="page-header">
<div class="page-badge">Tentang Perusahaan</div>
</div>

<section class="hero-section">
<div class="hero-content">
<div class="hero-eyebrow">Didirikan sejak tahun 2000</div>

<h1>Solusi Kimia <em>Terpercaya</em> untuk Industri Indonesia</h1>

<p class="lead-text"><strong>PT. Sumber Rejeki Abadi Sentosa</strong> adalah distributor bahan kimia terkemuka yang telah melayani kebutuhan industri makanan, farmasi, dan laboratorium dengan standar mutu internasional.</p>

<p class="lead-text">Berlokasi di <strong>Tangerang</strong>, kami berkomitmen untuk memberikan produk berkualitas tinggi dengan distribusi yang efisien dan pengiriman tepat waktu.</p>

<div class="hero-cta-row"><a class="btn-primary" href="#">Hubungi Kami <svg fill="none" stroke="currentColor" stroke-width="2.5" viewbox="0 0 24 24"> <line x1="5" x2="19" y1="12" y2="12"></line> <polyline points="12 5 19 12 12 19"></polyline> </svg> </a>

<div class="hero-meta"><strong>ISO Certified</strong><br />
Standar Mutu Internasional</div>

<div class="hero-meta"><strong>Sertifikasi Halal MUI</strong><br />
Sertifikasi Halal dari Majelis Ulama Indonesia</div>
</div>
</div>

<div class="hero-visual"><img alt="Chemical Laboratory" class="hero-img-main" src="http://image1ws.indotrading.com/s3/webp/s3/webp/co213779/personalwebsite/bc7d6a6d-9e2a-4f7c-b9ec-28b116a541fe.webp" /></div>
</section>
</div>

<div class="container">
<section class="story-section">
<div class="section-tag">Sumber Rejeki Abadi Sentosa</div>

<h2 class="section-title">Komitmen Kami</h2>

<div class="pillars-grid">
<div class="pillar-card">
<div class="pillar-img-wrap"><img alt="Food Chemical" class="pillar-img" src="http://image1ws.indotrading.com/s3/webp/s3/webp/co213779/personalwebsite/d5586a75-fb2f-42d1-84dc-30457bf7f065.webp" /> <span class="pillar-tag">Experience</span></div>

<div class="pillar-body">
<h3>✔ Pengalaman dan Keandalan</h3>

<p>Didukung pengalaman panjang di bidang distribusi bahan kimia, kami tumbuh sebagai mitra yang stabil, terpercaya, dan memahami dinamika kebutuhan berbagai sektor industri.</p>
</div>
</div>

<div class="pillar-card">
<div class="pillar-img-wrap"><img alt="Pharma" class="pillar-img" src="http://image1ws.indotrading.com/s3/webp/s3/webp/co213779/personalwebsite/b6faf88e-f600-4813-a622-6c6c52bed915.webp" /> <span class="pillar-tag">Service</span></div>

<div class="pillar-body">
<h3>✔ Pelayanan Profesional</h3>

<p>Didukung oleh tim yang berpengalaman dan responsif, kami memberikan pelayanan yang cepat, komunikatif, dan berorientasi solusi untuk setiap pelanggan.</p>
</div>
</div>

<div class="pillar-card">
<div class="pillar-img-wrap"><img alt="Industrial" class="pillar-img" src="http://image1ws.indotrading.com/s3/webp/s3/webp/co213779/personalwebsite/86b7d0ee-eb3a-495d-8b11-572c12dc1758.webp" /> <span class="pillar-tag">Industry</span></div>

<div class="pillar-body">
<h3>✔ Kualitas Terjaga</h3>

<p>Kami menjaga konsistensi mutu melalui proses penyimpanan, penanganan, dan distribusi yang terkontrol, sehingga kualitas produk tetap optimal hingga diterima pelanggan.</p>
</div>
</div>
</div>
</section>
</div>

<hr class="section-divider" />
<div class="container">
<div class="stats-strip">
<div class="stat-item">
<div class="stat-num">20<sup>+</sup></div>

<div class="stat-label">Telah Melayanin Lebih Dari 20 Tahun</div>

<div class="stat-bar">
<div class="stat-bar-fill" style="width: 80%">&nbsp;</div>
</div>
</div>

<div class="stat-item">
<div class="stat-num">25<sup>+</sup></div>

<div class="stat-label">Jenis produk kimia tersedia</div>

<div class="stat-bar">
<div class="stat-bar-fill" style="width: 65%">&nbsp;</div>
</div>
</div>

<div class="stat-item">
<div class="stat-num">100<sup>+</sup></div>

<div class="stat-label">Pelanggan dari berbagai industri</div>

<div class="stat-bar">
<div class="stat-bar-fill" style="width: 90%">&nbsp;</div>
</div>
</div>

<div class="stat-item">
<div class="stat-num">99<sup>%</sup></div>

<div class="stat-label">Tingkat kepuasan pelanggan</div>

<div class="stat-bar">
<div class="stat-bar-fill" style="width: 99%">&nbsp;</div>
</div>
</div>
</div>
</div>

<hr class="section-divider" />
<section class="features-section">
<div class="container">
<div class="features-grid">
<div class="features-visual"><img alt="Warehouse Distribution" class="features-img" src="https://images.unsplash.com/photo-1486825586573-7131f7991bdd?auto=format&amp;fit=crop&amp;w=900&amp;q=80" />
<div class="features-img-badge">
<div class="fib-icon"><svg viewbox="0 0 24 24"> <path d="M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path> </svg></div>
<strong>Bersertifikat Resmi</strong>

<p>Terdaftar &amp; bersertifikat sesuai regulasi kimia nasional</p>
</div>
</div>

<div class="features-content">
<div class="section-tag">Keunggulan Kami</div>

<h2 class="section-title">Mengapa <em>Banyak</em> Industri Mempercayai Kami?</h2>

<div class="feat-list">
<div class="feat-item">
<div class="feat-icon"><svg viewbox="0 0 24 24"> <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path> </svg></div>

<div class="feat-text">
<h4>Stok Selalu Tersedia</h4>

<p>Gudang berkapasitas besar memastikan ketersediaan produk 24/7 tanpa gangguan rantai pasok bisnis Anda.</p>
</div>
</div>

<div class="feat-item">
<div class="feat-icon"><svg viewbox="0 0 24 24"> <path d="M1 3h15v13H1zM16 8h4l3 3v5h-7V8zM5.5 21a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM19.5 21a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"></path> </svg></div>

<div class="feat-text">
<h4>Pengiriman Cepat &amp; Tepat</h4>

<p>Armada pengiriman yang handal menjamin produk tiba tepat waktu di seluruh wilayah Jabodetabek dan sekitarnya.</p>
</div>
</div>

<div class="feat-item">
<div class="feat-icon"><svg viewbox="0 0 24 24"> <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75M9 7a4 4 0 110 8 4 4 0 010-8z"></path> </svg></div>

<div class="feat-text">
<h4>Menjawab Pertanyaan Teknis</h4>

<p>Tim ahli kami siap memberikan rekomendasi produk yang tepat sesuai kebutuhan spesifik proses produksi Anda.</p>
</div>
</div>
</div>
</div>
</div>
</div>
</section>

<section class="values-section">
<div class="container">
<div class="values-header" id="values-1">
<div class="section-tag">Kontak Kami</div>

<h2 class="section-title">Terhubung <em>dengan</em> Kami</h2>

<p>Tim kami siap membantu menjawab setiap pertanyaan dan memberikan informasi yang Anda butuhkan. Hubungi kami untuk mendapatkan dukungan yang cepat, profesional, dan solusi yang tepat bagi kebutuhan bisnis Anda.</p>
</div>

<div class="values-grid">
<div class="value-card">
<div class="value-icon"><svg fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24" width="24"> <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z"></path> <circle cx="12" cy="10" r="3"></circle> </svg></div>

<h4>Navigasi Maps</h4>

<div class="map-container" style="margin: 15px 0; border-radius: 8px; overflow: hidden"><iframe allowfullscreen="" height="300" loading="lazy" src="https://maps.google.com/maps?q=Ruko%20Boulevard%20Tekno%20Setu%20Tangerang%20Selatan&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=&amp;output=embed" style="border: 0" width="100%"></iframe></div>

<p><strong>Ruko Boulevard Tekno</strong><br />
Jalan Tekno Widya, Setu, Tangerang Selatan,<br />
Banten, Indonesia</p>
</div>

<div class="right-custom-value-card" style="display: flex; flex-direction: column; gap: 30px">
<div class="value-card" style="height: 100%">
<div class="value-icon"><svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24"> <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path> <polyline points="9 22 9 12 15 12 15 22"></polyline> </svg></div>

<h4>Alamat</h4>

<p>Ruko Boulevard Tekno, Jalan Tekno Widya, Setu, South Tangerang City, Banten, Indonesia Tangerang Banten , Indonesia</p>
</div>

<div class="value-card" style="
              height: 100%;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
            ">
<div class="value-icon"><svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24"> <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path> <circle cx="12" cy="7" r="4"></circle> </svg></div>

<h4>Email</h4>

<p>admin@ptsras.com</p>
</div>

<div class="value-card" style="
              height: 100%;
              display: flex;
              flex-direction: column;
              align-items: center;
              justify-content: center;
            ">
<div class="value-icon"><svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewbox="0 0 24 24"> <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path> </svg></div>

<h4>Whatsapp</h4>

<p>+62812-8888-1341</p>
</div>
</div>
</div>
</div>
</section>

<div class="container">
<section class="cta-section">
<div class="cta-inner">
<div class="cta-text">
<div class="section-tag">Mulai Bermitra</div>

<h3 class="cta-title">Siap Mendukung Kebutuhan <em>Kimia Industri</em> Anda?</h3>

<p class="cta-desc">Jika Anda memiliki pertanyaan atau memerlukan informasi lebih lanjut, silakan menghubungi tim kami. Kami siap memberikan solusi distribusi kimia yang tepat, profesional, dan sesuai dengan kebutuhan bisnis Anda.</p>
</div>

<div class="cta-actions"><a class="btn-gold" href="https://www.ptsras.com/contact">Kirim Pertanyaan</a> <a class="btn-outline" href="https://www.ptsras.com/product">Lihat Produk Kami</a></div>
</div>
</section>

<div class="footer-strip">
<div class="brand">PT. Sumber Rejeki <span>Abadi Sentosa</span></div>

<p>Tangerang, Indonesia &mdash; Distributor Bahan Kimia Terpercaya</p>
</div>
</div>
</div>
`,
  },
  {
    id: "code-5",
    title: "Game MageWar - Battle",
    lang: "html-css-js",
    url: "https://magewar.gamer.gd/",
    previewImage: null,
    content: `No Code Available from me!`,
  },
  {
    id: "code-6",
    title: "Qoovy - Play Your Local Music",
    lang: "html-css-js",
    url: "https://qoovy.free.nf/",
    previewImage: null,
    content: `No Code Available from me!`,
  },
  {
    id: "code-7",
    title: "Indotrading - Profile Widget Design",
    lang: "html-css",
    url: "",
    previewImage:
      "https://i.postimg.cc/FFM5tKtD/Screenshot-2026-04-18-200116.png",
    content: `COMPANY PROFILE

<style type="text/css">.btn-modern{
    display: inline-block;
    padding: 10px 22px;
    background: linear-gradient(135deg,#e53935,#ff6b6b);
    color: #fff;
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    border-radius: 6px;
    transition: all 0.3s ease;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

.btn-modern:hover{
    background: linear-gradient(135deg,#c62828,#e53935);
    transform: translateY(-2px);
    box-shadow: 0 6px 14px rgba(0,0,0,0.15);
}

.company-profile{
    max-width: 800px;
    margin: 40px auto;
    padding: 30px;
    background: #f9f9f9;
    border-radius: 10px;
    line-height: 1.7;
    font-family: Arial, sans-serif;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.company-profile h2{
    text-align: center;
    margin-bottom: 20px;
    font-size: 26px;
}

.company-profile p{
    margin-bottom: 15px;
    color: #333;
}

.company-profile strong{
    color: #e53935;
}
</style>
<div class="company-profile">
<h2 style="text-align: left;"><strong>PT. ARMSCOATING INDO</strong></h2>

<p><strong>PT. ??</strong> Teks Deskripsi 1</p>

<p>Teks Deskripsi 2</p>
<a class="btn-modern" href="##">Informasi Lebih Lanjut &rarr; </a></div>


-- IMAGE MODERN

<div class="img-modern"><img alt="image" src="##" /></div>
<style type="text/css">.img-modern{
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 30px auto;
    padding: 12px;
}

.img-modern img{
    width: 100%;
    max-width: 320px; /* ukuran normal desktop */
    border-radius: 14px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.08);
    transition: all 0.3s ease;
}

.img-modern img:hover{
    transform: translateY(-4px) scale(1.02);
    box-shadow: 0 14px 30px rgba(0,0,0,0.12);
}

@media (max-width: 480px){
    .img-modern img{
        max-width: 220px; /* diperkecil di HP */
        border-radius: 10px;
    }
}
</style>`,
  },
  {
    id: "code-8",
    title: "Indontrading - WDGT COMPRO Flex",
    lang: "html-css",
    url: "",
    previewImage:
      "https://i.postimg.cc/8cJSRF2y/Screenshot-2026-04-18-200843.png",
    content: `COMPRO 1 PAKET DISPLAY FLEX


<style type="text/css">/* Wrapper Layout */
.wrapper-modern{
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 50px;
    max-width: 1000px;
    margin: 40px auto;
    padding: 20px;
}

/* Image */
.img-modern{
    flex: 1;
    display: flex;
    justify-content: center;
}

.img-modern img{
    width: 100%;
min-width: 350px;
    max-width: 300px;
    border-radius: 14px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.08);
    transition: all 0.3s ease;
}

.img-modern img:hover{
    transform: translateY(-4px) scale(1.02);
    box-shadow: 0 14px 30px rgba(0,0,0,0.12);
}

/* Company Profile */
.company-profile{
    flex: 2;
    padding: 30px;
    background: #f4f9ff;
    border-radius: 12px;
    line-height: 1.7;
    font-family: Arial, sans-serif;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.company-profile h2{
    margin-bottom: 20px;
    font-size: 26px;
    color: #1e3a8a;
}

.company-profile p{
    margin-bottom: 15px;
    color: #334155;
}

.company-profile strong{
    color: #1e88e5;
}

/* Button */
.btn-modern{
    display: inline-block;
    margin-top: 10px;
    padding: 10px 22px;
    background: linear-gradient(135deg,#42a5f5,#90caf9);
    color: #fff;
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    border-radius: 6px;
    transition: all 0.3s ease;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

.btn-modern:hover{
    background: linear-gradient(135deg,#1e88e5,#42a5f5);
    transform: translateY(-2px);
    box-shadow: 0 6px 14px rgba(0,0,0,0.15);
}

/* Responsive (Mobile → jadi column) */
@media (max-width: 768px){
    .wrapper-modern{
        flex-direction: column;
        text-align: center;
    }

    .company-profile{
        padding: 25px;
    }

    .img-modern img{
        max-width: 220px;
    }
}
</style>
<div class="wrapper-modern"><!-- Image -->
<div class="img-modern"><img alt="image" src="http://image1ws.indotrading.com/s3/webp/s3/webp/co15104/personalwebsite/f41d4f84-7f55-4555-9162-494a1ca0a49a.webp" /></div>
<!-- Company Profile -->

<div class="company-profile">
<h2><strong>PD. Garuda Jaya Tehnik</strong></h2>

<p><strong>PD. Garuda Jaya Tehnik</strong> adalah agen dan distributor yang bergerak di bidang mesin, peralatan pertanian, pompa, dan genset. Berdiri sejak tahun 2000, perusahaan ini menyediakan berbagai produk berkualitas seperti generator, mesin diesel, mesin las, dan peralatan industri dari merek terpercaya seperti Firman dan Ruby Series.</p>

<p>Dengan jangkauan distribusi ke seluruh Indonesia, perusahaan berkomitmen memberikan produk berkualitas, harga kompetitif, serta layanan yang cepat dan terpercaya untuk mendukung kebutuhan operasional Anda.</p>
<a class="btn-modern" href="https://www.anekagensetmurah.com/about">More Information &rarr;</a></div>
</div>`,
  },
  {
    id: "code-9",
    title: "Indotrading - WDGT 3 Card New",
    lang: "html-css",
    url: "",
    previewImage:
      "https://i.postimg.cc/J4zT2V0q/Screenshot-2026-04-18-201328.png",
    content: `New 3 Card information - idt-ecommerce3 top TEMPALTE

<style>
.container-card{
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
    justify-content: center;
    margin: 40px 0;
}

.card{
    width: 300px;
    padding: 20px;
    border-radius: 12px;
    background: #fff5f5;
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    transition: 0.3s;
    font-family: Arial, sans-serif;
    border-top: 4px solid #e53935;
}

.card:hover{
    transform: translateY(-6px);
    box-shadow: 0 8px 18px rgba(229,57,53,0.2);
}

.card h3{
    margin-bottom: 10px;
    color: #c62828;
    font-size: 18px;
}

.card p{
    font-size: 14px;
    color: #444;
    line-height: 1.6;
}
</style>

<div class="container-card">

    <div class="card">
        <h3>Profil Perusahaan</h3>
        <p>Vatten Valve Group adalah perusahaan global asal Jerman yang fokus pada pengembangan dan produksi katup kontrol otomatis seperti ball valve, butterfly valve, dan regulating valve untuk berbagai industri strategis.</p>
    </div>

</div>`,
  },
  {
    id: "code-10",
    title: "Indotrading 3 Height Card",
    lang: "html-css",
    url: "",
    previewImage:
      "https://i.postimg.cc/RV2cQjHL/Screenshot-2026-04-18-201513.png",
    content: `
<div class="thumbnail">
<div><a href="https://en.chemicare-laboratory.co.id/microbial-count-plate-208419"><img alt="Produk Microbial" src="http://image1ws.indotrading.com/s3/webp/s3/webp/co286148/personalwebsite/0f9ac9ec-aea3-475b-98f9-b7102632b071.webp" /></a></div>

<div class="caption">
<h4 style="text-align: center;">Caption Teks</h4>

<div style="text-align: center;">&nbsp;</div>

<h3 style="text-align: center;">Nama Produk</h3>

<p style="text-align: center;">Deskripsi Singkat Teks</p>

<p style="text-align: center;"><a href="https://en.chemicare-laboratory.co.id/microbial-count-plate-208419">Selengkapnya</a></p>
</div>
</div>`,
  },
  {
    id: "code-11",
    title: "Indotrading - Compro Bawah",
    lang: "html-css",
    url: "https://www.solarnesia.com/",
    previewImage: null,
    content: `- COMPANY PROFILE BAGIAN BAWAH VER 2

<style type="text/css">.company-wrapper{
    max-width:1200px;
    margin:auto;
    padding:40px 20px;
    font-family:Arial, Helvetica, sans-serif;
    color:#333;
}

.company-header{
    text-align:center;
    margin-bottom:30px;
}

.company-header h2{
    font-size:32px;
    margin-bottom:10px;
    color:#00b050;
}

.company-header p{
    max-width:750px;
    margin:auto;
    line-height:1.7;
    color:#555;
}

.company-grid{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(300px,1fr));
    gap:20px;
}

.company-card{
    background:#ffffff;
    padding:25px;
    border-radius:12px;
    box-shadow:0 8px 25px rgba(0,0,0,0.08);
    border-top:4px solid #00b050;
    transition:transform 0.3s ease, box-shadow 0.3s ease;
}

.company-card:hover{
    transform:scale(1.05);
    box-shadow:0 15px 35px rgba(0,0,0,0.15);
}

.company-card h3{
    margin-bottom:10px;
    font-size:20px;
    color:#00b050;
}

.company-card p{
    line-height:1.7;
    font-size:15px;
}

.product-list{
    display:grid;
    grid-template-columns:1fr 1fr;
    gap:10px;
    font-size:14px;
}

.product-list div{
    background:#e8f7ee;
    padding:10px 12px;
    border-radius:6px;
}

.contact-box{
    background:#e8f7ee;
    padding:20px;
    border-radius:10px;
    font-size:14px;
}
</style>
<div class="company-wrapper">
<div class="company-header">
<h2>Vendor First Aid Kits &amp; Emergency Medical Equipment</h2>

<p><strong>Caduceus, LLC</strong> menyediakan berbagai perlengkapan <strong>first aid kits, tourniquet, dan emergency medical equipment</strong> yang dirancang untuk kebutuhan darurat, outdoor, otomotif, dan aplikasi taktis.</p>
</div>

<div class="company-grid">
<div class="company-card">
<h3>Tentang Perusahaan</h3>

<p>Berbasis di <strong>Moscow, Russia</strong>, Caduceus merupakan distributor resmi produk pertolongan pertama modern dengan desain praktis, tangguh, dan siap digunakan dalam berbagai situasi darurat di lapangan.</p>
</div>

<div class="company-card">
<h3>Produk Utama</h3>

<div class="product-list">
<div>Hemostatic Tourniquet</div>

<div>First Aid Kits</div>

<div>Modular Medical Pouches</div>

<div>Evacuation Slings</div>
</div>
</div>

<div class="company-card">
<h3>Keunggulan</h3>

<p>✔ Produk original distributor resmi<br />
✔ Desain untuk penggunaan lapangan<br />
✔ Cocok untuk sipil, otomotif &amp; outdoor<br />
✔ Standar keselamatan terpercaya</p>
</div>

<div class="company-card contact-box">
<h3>Kontak</h3>

<p><strong>Caduceus, LLC</strong></p>

<p><strong>📍Alamat</strong><br />
Kiyevskoye Shosse, 22nd Km, 4, Building 2<br />
Premise 68н/2 Moscow 108811<br />
Moscow, Russia</p>
</div>
</div>
</div>`,
  },
  {
    id: "code-1",
    title: "Indotrading - Youtube Widget",
    lang: "html-css",
    url: "",
    previewImage: null,
    content: `- YOUTUBE WIDGET

<style type="text/css">.profile-title{
    max-width:500px;
    margin:40px auto 20px auto;
    text-align:center;
    position:relative;
}

.profile-title h3{
    font-size:28px;
    font-weight:700;
    margin:0;
    color:#222;
}

/* garis modern */
.profile-title::after{
    content:"";
    width:60px;
    height:4px;
    background:#ff0000;
    display:block;
    margin:12px auto 0 auto;
    border-radius:10px;
}
</style>
<div class="profile-title">
<h3>Profile Kami</h3>
</div>
<style type="text/css">.youtube-modern {
    max-width: 500px;
    margin: auto;
}

.youtube-frame {
margin-bottom: 30px;
    position: relative;
    padding-bottom: 56.25%;
    height: 0;
    overflow: hidden;
    border-radius: 18px;
    box-shadow: 0 15px 40px rgba(0,0,0,0.2);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.youtube-frame:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 50px rgba(0,0,0,0.25);
}

.youtube-frame iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: none;
}
</style>
<div class="youtube-modern">
<div class="youtube-frame"><iframe allowfullscreen="" src="https://www.youtube.com/embed/9tK2EqX47EA" title="YouTube video player"></iframe></div>
</div>`
 }

  // Last code 11
  // Lang: html-css-js, html, css, js, html-css
];

// BUAT CLONING
//  {
//     id: "code-1",
//     title: "Masro 4 Box Image",
//     lang: "html-css",
//     url: "https://www.solarnesia.com/",
//     previewImage: null,
//     content: `<!doctype html>`
//  }
