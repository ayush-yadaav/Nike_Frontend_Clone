import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import "./Home.css";

const trendingItems = [
  { image: "img1.png", title: "Everyday essentials" },
  { image: "img2.png", title: "Made to move" },
  { image: "img3.png", title: "Fresh styles" }
];

const sports = [
  "Running",
  "Training",
  "Basketball",
  "Football",
  "Lifestyle"
];

function Home() {
  return (
    <main>
      <section className="home-hero">
        <video
          autoPlay
          muted
          loop
          playsInline
          src="/assets/NIKE  - JUST DO IT  Spec ad - Tyler Vandervort (VV Media) (1080p, h264).mp4"
        />

        <div className="home-hero-content">
          <p className="home-eyebrow">MOVE WITH PURPOSE</p>
          <h1>
            ELEVATE YOUR
            <br />
            PRE-GAME ROUTINE
          </h1>
          <p>
            Nike 24.7 Collection is tailored for the moments before
            competition.
          </p>
          <Link to="/shop/featured" className="primary-button">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="home-section">
        <div className="section-title-row">
          <h2>Featured</h2>
          <Link to="/shop/featured">
            Shop all <ArrowRight size={17} />
          </Link>
        </div>

        <div className="featured-grid">
          <Link to="/shop/men" className="featured-tile">
            <img src="/assets/featured/img1" alt="Nike men's collection" />
            
          </Link>

          <Link to="/shop/women" className="featured-tile">
            <img src="/assets/featured/im2" alt="Nike women's collection" />
           
          </Link>
        </div>
      </section>

      <section className="home-section">
        <div className="section-title-row">
          <h2>Trending Now</h2>
          <Link to="/shop/featured">
            Explore <ArrowRight size={17} />
          </Link>
        </div>

        <div className="trending-grid">
          {trendingItems.map((item) => (
            <Link
              to="/shop/featured"
              className="trending-tile"
              key={item.image}
            >
              <img src={`/assets/trending/${item.image}`} alt={item.title} />
              <strong>{item.title}</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="sports-section">
        <h2>Find your sport. Find your style.</h2>

        <div className="sports-grid">
          {sports.map((sport, index) => (
            <Link to="/shop/featured" className="sport-tile" key={sport}>
              <img
                src={`/assets/Shop-by-Sport/img${index + 1}`}
                alt={sport}
              />
              <strong>{sport}</strong>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;