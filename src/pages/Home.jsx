import React from "react";
import Carousel from "react-bootstrap/Carousel";
import OfferSection from "../components/OfferSection";

export default function Home() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#f1f3f6" }}>
      
      <Carousel className="mb-5 shadow rounded">
        <Carousel.Item>
          <img
            className="d-block w-100 rounded"
            src="https://rukminim1.flixcart.com/fk-p-flap/3240/540/image/705dfcfcdffd2671.jpg?q=60"
            alt="First slide"
          />
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100 rounded"
            src="https://rukminim1.flixcart.com/fk-p-flap/3240/540/image/78c3cfa787e8acbe.jpg?q=60"
            alt="Second slide"
          />
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100 rounded"
            src="https://rukminim1.flixcart.com/fk-p-flap/3240/540/image/edd13e546319db37.jpeg?q=60"
            alt="Third slide"
          />
        </Carousel.Item>
      </Carousel>

      
      <div className="container my-4">
        <div className="bg-white p-4 rounded shadow-sm">
          <h2 className="mb-4 pb-2 border-bottom border-primary" style={{ fontSize: "22px", fontWeight: "600", color: "#333" }}>
            Featured Categories
          </h2>

          <div className="row text-center">
            {[
              {
                name: "Electronics",
                img: "https://rukminim2.flixcart.com/image/300/300/xif0q/drone/2/i/7/100-45-1-e-88-wifi-fpv-with-wide-angle-hd-4k-1080p-camera-height-original-imahds8cx4nyvj2x.jpeg?q=90",
              },
              {
                name: "Fashion",
                img: "https://rukminim2.flixcart.com/image/612/612/xif0q/kids-dress/e/d/5/2-3-years-white-net-mjjz-original-imahfm75xrazdbxb.jpeg?q=70",
              },
              {
                name: "Home",
                img: "https://rukminim2.flixcart.com/image/612/612/xif0q/bedsheet/u/q/v/-original-imahept5hhyhg4sz.jpeg?q=70",
              },
              {
                name: "Beauty",
                img: "https://rukminim2.flixcart.com/image/612/612/xif0q/toothpaste/y/s/e/-original-imagv5yggya9xsrb.jpeg?q=70",
              },
            ].map((cat, index) => (
              <div key={index} className="col-6 col-md-3 mb-4">
                <div
                  className="card h-100 shadow-sm border-0 rounded category-card"
                  style={{ cursor: "pointer", transition: "transform 0.3s ease" }}
                  onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                  onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="card-img-top rounded"
                    style={{ objectFit: "cover", height: "200px" }}
                  />
                  <div className="card-body">
                    <h5 className="card-title" style={{ fontSize: "16px", fontWeight: "500" }}>
                      {cat.name}
                    </h5>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      
      <div className="container my-4">
        <OfferSection />
      </div>
    </div>
  );
}
