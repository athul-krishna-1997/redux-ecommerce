import React from 'react';
import Carousel from 'react-bootstrap/Carousel';

export default function CarouselBanner() {
  return (
    <div className="container my-4">
      <Carousel>
        <Carousel.Item>
          <img className="d-block w-100" src="https://via.placeholder.com/1200x300/7b61ff/ffffff?text=Sale+1" alt="First" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="https://via.placeholder.com/1200x300/ff6b6b/ffffff?text=Offer+2" alt="Second" />
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src="https://via.placeholder.com/1200x300/0fb9b1/ffffff?text=Deal+3" alt="Third" />
        </Carousel.Item>
      </Carousel>
    </div>
  );
}
