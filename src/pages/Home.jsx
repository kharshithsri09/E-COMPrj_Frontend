import React from "react";

function Home() {
  return (
    <>
      {/* BOOTSTRAP 5 */}
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />

      {/* CUSTOM STYLE */}
      <style>{`
        .hero-img {
          height: 90vh;
          object-fit: cover;
        }

        .about-section {
          padding: 80px 20px;
          background: #f5f5f5;
        }

        .about-title {
          font-size: 42px;
          font-weight: bold;
          color: #202124;
        }

        .about-text {
          color: #5f6368;
          font-size: 18px;
          line-height: 1.8;
        }

        .feature-card {
          border: none;
          border-radius: 15px;
          transition: 0.3s;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 6px 20px rgba(150, 191, 72, 0.15);
        }

        .footer {
          background: #202124;
          color: white;
          padding: 50px 20px;
        }

        .footer h5 {
          color: #96bf48;
          margin-bottom: 20px;
        }

        .footer p,
        .footer li {
          color: #dadce0;
        }

        .footer ul {
          list-style: none;
          padding: 0;
        }

        .footer li {
          margin-bottom: 10px;
        }

        .copyright {
          text-align: center;
          border-top: 1px solid #3f4246;
          margin-top: 30px;
          padding-top: 20px;
          color: #9aa0a6;
        }

        @media(max-width:768px){
          .hero-img{
            height: 50vh;
          }

          .about-title{
            font-size: 32px;
          }

          .about-text{
            font-size: 16px;
          }
        }
      `}</style>

      {/* CAROUSEL */}

      <div
        id="carouselExampleCaptions"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="0"
            className="active"
          ></button>

          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="1"
          ></button>

          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="2"
          ></button>
        </div>

        <div className="carousel-inner">

          <div className="carousel-item active">
            <img
              src="https://static.vecteezy.com/system/resources/thumbnails/031/691/573/small_2x/e-commerce-shopping-cart-with-multiple-products-a-sunlit-abstract-background-e-commerce-concept-ai-generative-free-photo.jpg"
              className="d-block w-100 hero-img"
              alt="shopping"
            />

            <div className="carousel-caption d-none d-md-block">
              <h1>Welcome To Shopify</h1>
              <p>Your favorite online shopping destination</p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="https://3dlook.ai/wp-content/uploads/2023/03/fashion-ecommerce-in-2023_-the-retailers-handbook-_v1-1.jpg"
              className="d-block w-100 hero-img"
              alt="fashion"
            />

            <div className="carousel-caption d-none d-md-block">
              <h1>Latest Fashion</h1>
              <p>Explore trending collections and styles</p>
            </div>
          </div>

          <div className="carousel-item">
            <img
              src="https://5.imimg.com/data5/SELLER/Default/2021/4/CL/LC/NB/29238126/gadget-collage.jpeg"
              className="d-block w-100 hero-img"
              alt="electronics"
            />

            <div className="carousel-caption d-none d-md-block">
              <h1>Best Electronics</h1>
              <p>Top gadgets at affordable prices</p>
            </div>
          </div>

        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* ABOUT SECTION */}

      <section className="about-section">
        <div className="container">
          <div className="row align-items-center">

            <div className="col-lg-6 mb-4">
              <img
                src="https://smartfocusdigital.com/wp-content/uploads/2024/01/Shopify-E-Commerce-Trends.jpg"
                className="img-fluid rounded"
                alt="about"
              />
            </div>

            <div className="col-lg-6">
              <h1 className="about-title">About Shopify</h1>

              <p className="about-text">
                Shopify is a modern eCommerce platform designed to make
                online shopping fast, secure, and enjoyable. We provide
                high-quality products, best prices, and excellent customer
                service.
              </p>

              <p className="about-text">
                From fashion to electronics, discover thousands of products
                with seamless shopping experience and fast delivery.
              </p>
            </div>

          </div>

          {/* FEATURES */}

          <div className="row mt-5 g-4">

            <div className="col-md-4">
              <div className="card feature-card p-4 text-center">
                <h3>Fast Delivery</h3>
                <p>Quick and reliable shipping across the country.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card feature-card p-4 text-center">
                <h3>Secure Payment</h3>
                <p>100% safe and secure payment methods with Trust.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card feature-card p-4 text-center">
                <h3>24/7 Support</h3>
                <p>Dedicated customer support anytime you need.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <div className="container">
          <div className="row">

            <div className="col-md-4 mb-4">
              <h5>Shopify</h5>
              <p>
                Best online shopping platform for fashion, electronics,
                accessories, and more.
              </p>
            </div>

            <div className="col-md-4 mb-4">
              <h5>Quick Links</h5>

              <ul>
                <li>Home</li>
                <li>Products</li>
                <li>Cart</li>
                <li>Contact</li>
              </ul>
            </div>

            <div className="col-md-4 mb-4">
              <h5>Contact</h5>

              <p>Email: support@shopease.com</p>
              <p>Phone: +91 9999999911</p>
              <p>Location: India</p>
            </div>

          </div>

          <div className="copyright">
            © 2026 Shopify. All Rights Reserved.
          </div>
        </div>
      </footer>

    
     </>
  );
}

export default Home;