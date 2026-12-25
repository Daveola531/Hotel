
import React, { useState } from "react";
import "./App.css";

const hotels = [
  {
    id: 1,
    name: "The Grand Palace",
    location: "Lagos, Nigeria",
    price: 85000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    category: "Luxury"
  },
  {
    id: 2,
    name: "Ocean View Resort",
    location: "Accra, Ghana",
    price: 65000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
    category: "Resort"
  },
  {
    id: 3,
    name: "Royal Heritage Hotel",
    location: "Abuja, Nigeria",
    price: 55000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    category: "Luxury"
  },
  {
    id: 4,
    name: "Paradise Suites",
    location: "Dubai, UAE",
    price: 120000,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800",
    category: "Resort"
  },
  {
    id: 5,
    name: "City Comfort Hotel",
    location: "London, UK",
    price: 95000,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    category: "Budget"
  },
  {
    id: 6,
    name: "Mountain Escape",
    location: "Cape Town, South Africa",
    price: 75000,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=800",
    category: "Resort"
  }
];

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-white py-3">
      <div className="container">
        <a className="navbar-brand fw-bold fs-3" href="#">
          Stay<span>Lux.</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#hotelNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="hotelNav">
          <ul className="navbar-nav mx-auto gap-lg-3">
            <li className="nav-item">
              <a className="nav-link" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#hotels">Hotels</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#about">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contact">Contact</a>
            </li>
          </ul>

          <a href="#hotels" className="btn btn-dark rounded-pill px-4">
            Explore Hotels
          </a>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content">
          <span className="hero-tag">YOUR PERFECT STAY STARTS HERE</span>
          <h1>Find Your Perfect Place To Stay.</h1>
          <p>
            Discover beautiful hotels and unforgettable destinations.
            Book your next stay with comfort and confidence.
          </p>
          <a href="#hotels" className="btn btn-warning rounded-pill px-4 py-3">
            Explore Hotels <i className="bi bi-arrow-right ms-2"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

const SearchHotels = ({ search, setSearch }) => {
  return (
    <div className="container search-container">
      <div className="search-box row align-items-end g-3">
        <div className="col-md-5">
          <label className="form-label fw-semibold">Destination</label>
          <div className="input-group">
            <span className="input-group-text bg-white">
              <i className="bi bi-geo-alt"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Where do you want to go?"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="col-md-3">
          <label className="form-label fw-semibold">Check-in</label>
          <input type="date" className="form-control" />
        </div>

        <div className="col-md-2">
          <label className="form-label fw-semibold">Guests</label>
          <select className="form-select">
            <option>1 Guest</option>
            <option>2 Guests</option>
            <option>3 Guests</option>
            <option>4 Guests</option>
          </select>
        </div>

        <div className="col-md-2">
          <a href="#hotels" className="btn btn-dark w-100 py-2">
            Search
          </a>
        </div>
      </div>
    </div>
  );
};

const HotelCard = ({ hotel, setSelectedHotel }) => {
  return (
    <div className="col-lg-4 col-md-6">
      <div className="hotel-card">
        <div className="hotel-image">
          <img src={hotel.image} alt={hotel.name} />
          <span className="hotel-category">{hotel.category}</span>
        </div>

        <div className="p-3">
          <div className="d-flex justify-content-between align-items-center">
            <span className="text-warning">
              <i className="bi bi-star-fill"></i> {hotel.rating}
            </span>
            <span className="text-secondary small">Available</span>
          </div>

          <h5 className="fw-bold mt-2">{hotel.name}</h5>

          <p className="text-secondary">
            <i className="bi bi-geo-alt me-1"></i>
            {hotel.location}
          </p>

          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h5 className="fw-bold mb-0">
                ₦{hotel.price.toLocaleString()}
              </h5>
              <small className="text-secondary">per night</small>
            </div>

            <button
              className="btn btn-dark rounded-pill px-3"
              onClick={() => setSelectedHotel(hotel)}
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const BookingModal = ({ hotel, setSelectedHotel }) => {
  const [guestName, setGuestName] = useState("");
  const [email, setEmail] = useState("");
  const [guests, setGuests] = useState("1");
  const [message, setMessage] = useState("");

  const handleBooking = (e) => {
    e.preventDefault();
    setMessage("Your booking request has been submitted!");
  };

  return (
    <div className="booking-overlay" onClick={() => setSelectedHotel(null)}>
      <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h4 className="fw-bold">Book Your Stay</h4>
          <button
            className="btn-close"
            onClick={() => setSelectedHotel(null)}
          ></button>
        </div>

        <img src={hotel.image} alt={hotel.name} className="modal-hotel-image" />

        <h5 className="mt-3">{hotel.name}</h5>
        <p className="text-secondary">{hotel.location}</p>
        <h5 className="fw-bold">₦{hotel.price.toLocaleString()} / night</h5>

        <form onSubmit={handleBooking}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Number of Guests</label>
            <select
              className="form-select"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
            </select>
          </div>

          <button className="btn btn-dark w-100 py-2">
            Submit Booking
          </button>
        </form>

        {message && (
          <div className="alert alert-success mt-3 mb-0">
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="footer-section" id="contact">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-5">
            <h3 className="fw-bold">Stay<span>Lux.</span></h3>
            <p>
              Discover beautiful destinations and find the perfect place
              for your next adventure.
            </p>
          </div>

          <div className="col-md-3">
            <h5>Quick Links</h5>
            <p><a href="#">Home</a></p>
            <p><a href="#hotels">Hotels</a></p>
            <p><a href="#about">About Us</a></p>
          </div>

          <div className="col-md-4" id="about">
            <h5>Contact Us</h5>
            <p><i className="bi bi-envelope me-2"></i> hello@staylux.com</p>
            <p><i className="bi bi-telephone me-2"></i> +234 800 000 0000</p>
          </div>
        </div>

        <hr />
        <p className="text-center mb-0">
          © 2026 StayLux. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

const App = () => {
  const [search, setSearch] = useState("");
  const [selectedHotel, setSelectedHotel] = useState(null);

  const filteredHotels = hotels.filter((hotel) =>
    hotel.name.toLowerCase().includes(search.toLowerCase()) ||
    hotel.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <Hero />
      <SearchHotels search={search} setSearch={setSearch} />

      <section className="hotels-section" id="hotels">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-tag">EXPLORE OUR COLLECTION</span>
            <h2 className="fw-bold mt-2">Popular Hotels</h2>
            <p className="text-secondary">
              Find the perfect hotel for your next getaway.
            </p>
          </div>

          <div className="row g-4">
            {filteredHotels.length > 0 ? (
              filteredHotels.map((hotel) => (
                <HotelCard
                  key={hotel.id}
                  hotel={hotel}
                  setSelectedHotel={setSelectedHotel}
                />
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <h5>No hotels found.</h5>
                <p className="text-secondary">Try another destination.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="offer-section">
        <div className="container text-center">
          <h2 className="fw-bold">Ready For Your Next Adventure?</h2>
          <p>Discover amazing places and enjoy unforgettable stays.</p>
          <a href="#hotels" className="btn btn-warning rounded-pill px-4 py-3">
            Find Your Hotel
          </a>
        </div>
      </section>

      <Footer />

      {selectedHotel && (
        <BookingModal
          hotel={selectedHotel}
          setSelectedHotel={setSelectedHotel}
        />
      )}
    </>
  );
};

export default App;
