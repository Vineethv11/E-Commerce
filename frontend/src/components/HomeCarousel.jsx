import { useState, useEffect, useRef } from "react";
import CarouselSkeleton from "./CarouselSkeleton";
import { useNavigate } from "react-router-dom";

export default function HomeCarousel() {
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate();
  const carouselRef = useRef(null);

  const banners = [
    {
      img: "https://us.v-cdn.net/cdn-cgi/image/quality=80,format=auto,fit=scale-down,height=2000,width=2000/6032561/uploads/OXGZYZBABLTC/banner-plp-iphone16-en-0.jpg",
      category: "mobiles"
    },
    {
      img: "https://media-ik.canto.com/generated/resizing/original/f0b1807d896144e59f4f6e5e5e5e5e5e/0/0/0/0/0/iphone-15-pro-max-banner-desktop.jpg",
      category: "mobiles"
    },
    {
      img: "https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/company/1/applications/645a057875d8c4882b096f7e/theme/pictures/free/original/theme-image-1749725086666.jpeg",
      category: "laptops"
    },
    {
      img: "https://www.portronics.com/cdn/shop/files/Computer_Accessories_Mobile_Prime_Banner.png?v=1708583215",
      category: "accessories"
    }
  ];

  /* 🛠️ MANUAL BOOTSTRAP INITIALIZATION */
  useEffect(() => {
    // Safety timeout: Ensure carousel shows even if onLoad doesn't fire
    const timer = setTimeout(() => setLoaded(true), 3000);

    if (loaded && window.bootstrap && carouselRef.current) {
      const carousel = new window.bootstrap.Carousel(carouselRef.current, {
        interval: 3500,
        ride: "carousel"
      });
      return () => carousel.dispose();
    }

    return () => clearTimeout(timer);
  }, [loaded]);

  return (
    <>
      {!loaded && <CarouselSkeleton />}

      <div
        id="homeCarousel"
        ref={carouselRef}
        className={`carousel slide ${loaded ? "d-block" : "invisible"}`}
        style={{ height: loaded ? "auto" : "0", overflow: "hidden" }}
      >
        <div className="carousel-inner">
          {banners.map((b, i) => (
            <div
              key={i}
              className={`carousel-item ${i === 0 ? "active" : ""}`}
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/products/${b.category}`)}
            >
              <img
                src={b.img}
                className="d-block w-100 carousel-img"
                onLoad={() => setLoaded(true)}
                alt={b.category}
              />
            </div>
          ))}
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#homeCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" />
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#homeCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" />
        </button>
      </div>
    </>
  );
}
