import { Link } from 'react-router-dom';

const categories = [
  { name: 'Dum Biryani', emoji: '🍛', color: '#fff0d8', to: '/nonveg' },
  { name: 'Wood-Fired Pizza', emoji: '🍕', color: '#ffe9e4', to: '/veg' },
  { name: 'Tandoor & Grill', emoji: '🔥', color: '#fde7df', to: '/nonveg' },
  { name: 'Royal Curries', emoji: '🥘', color: '#fce8dd', to: '/veg' },
  { name: 'South Indian', emoji: '🥞', color: '#f8ead7', to: '/veg' },
  { name: 'Artisan Burgers', emoji: '🍔', color: '#fff1d9', to: '/nonveg' },
  { name: 'Wok & Noodles', emoji: '🍜', color: '#fff0cf', to: '/nonveg' },
  { name: 'Fresh Bowls', emoji: '🥗', color: '#e9f2df', to: '/veg' },
];

const signaturePlates = [
  {
    name: 'Smoked Paneer Makhani',
    course: 'Pure Veg · Chef’s Signature',
    rating: '4.9',
    prep: '18–22 min',
    price: '₹180',
    tag: 'VEG FAVORITE',
    isVeg: true,
    image: 'photo-1631452180519-c014fe946bc7',
    to: '/veg',
  },
  {
    name: 'Awadhi Chicken Dum Biryani',
    course: 'Slow-Cooked · Saffron & Spices',
    rating: '4.8',
    prep: '25–30 min',
    price: '₹180',
    tag: 'HOUSE SPECIAL',
    isVeg: false,
    image: 'photo-1563379091339-03246963d96c',
    to: '/nonveg',
  },
  {
    name: 'Wood-Fired Garden Pizza',
    course: 'Stone-Baked · Fresh Basil',
    rating: '4.7',
    prep: '20–25 min',
    price: '₹200',
    tag: 'WOOD FIRED',
    isVeg: true,
    image: 'photo-1571407970349-bc81e7e96d47',
    to: '/veg',
  },
  {
    name: 'Charcoal Chicken Tikka',
    course: 'Clay Oven · Mint Chutney',
    rating: '4.8',
    prep: '20–25 min',
    price: '₹200',
    tag: 'TANDOOR',
    isVeg: false,
    image: 'photo-1599487488170-d11ec9c172f0',
    to: '/nonveg',
  },
  {
    name: 'Crispy Masala Dosa',
    course: 'South Indian · Coconut Chutney',
    rating: '4.6',
    prep: '15–20 min',
    price: '₹80',
    tag: 'CLASSIC',
    isVeg: true,
    image: 'photo-1668236543090-82eba5ee5976',
    to: '/veg',
  },
  {
    name: 'Coastal Prawn Curry',
    course: 'Coconut & Curry Leaf · Spiced',
    rating: '4.9',
    prep: '25–30 min',
    price: '₹230',
    tag: 'COASTAL SPECIAL',
    isVeg: false,
    image: 'photo-1625944525533-473f1a3d54e7',
    to: '/nonveg',
  },
];

const imageUrl = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;

function Home() {
  return (
    <main className="restaurant-home">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="eyebrow-dot" />
            OPEN DAILY · 11:00 AM – 11:30 PM · DINE-IN &amp; EXPRESS DELIVERY
          </div>
          <h1>
            Wood-fired flavors.
            <br />
            <span>Crafted fresh.</span>
            <br />
            Served warm.
          </h1>
          <p>
            Welcome to Saffron &amp; Ember — where slow-simmered Indian classics, clay-oven
            grills, and wood-fired favorites come straight from our kitchen to your table.
          </p>
          <div className="hero-actions">
            <Link to="/veg" className="hero-primary">
              Explore Veg Menu <span>↗</span>
            </Link>
            <Link to="/nonveg" className="hero-secondary">
              Non-Veg Kitchen <span>→</span>
            </Link>
          </div>
          <div className="hero-proof">
            <div className="proof-avatars">
              <span>👩🏽</span>
              <span>👨🏻</span>
              <span>👩🏼</span>
              <span>🧑🏾</span>
            </div>
            <div>
              <b>4.9 / 5 Guest Rating</b>
              <small>Loved by 2,400+ diners every week</small>
            </div>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-image-wrap">
            <img src={imageUrl('photo-1546069901-ba9599a7e63c')} alt="Chef signature plated bowl" />
          </div>
          <div className="hero-float-card float-rating">
            <span className="float-star">★</span>
            <div>
              <b>4.9 <small>/ 5</small></b>
              <em>Chef’s Table Choice</em>
            </div>
          </div>
          <div className="hero-float-card float-delivery">
            <span className="delivery-icon">🔥</span>
            <div>
              <b>Freshly Plated</b>
              <em>Made to order in 25 mins</em>
            </div>
          </div>
          <span className="hero-spark spark-one">✦</span>
          <span className="hero-spark spark-two">✳</span>
          <div className="hero-sticker">
            COOKED WITH
            <br />
            AUTHENTIC
            <br />
            <b>SPICES</b> ♥
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">CURATED BY OUR CHEFS</span>
            <h2>Explore Our Kitchen Courses</h2>
          </div>
          <a href="#signature-menu" className="text-link">
            Signature plates <span>→</span>
          </a>
        </div>
        <div className="category-list">
          {categories.map((category) => (
            <Link to={category.to} className="category-item" key={category.name}>
              <span className="category-icon" style={{ backgroundColor: category.color }}>
                {category.emoji}
              </span>
              <span>{category.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="promo-strip">
        <div className="promo-copy">
          <span className="promo-kicker">CHEF’S TABLE INVITATION</span>
          <h2>
            Freshly cooked,
            <br />
            straight from our <em>hearth.</em>
          </h2>
          <p>
            From crispy dosas and rich paneer curries to charcoal-kissed tandoori platters,
            every plate is prepared fresh when you order.
          </p>
          <div className="promo-actions">
            <Link to="/veg" className="promo-button">
              Order Veg Specials <span>↗</span>
            </Link>
            <Link to="/cart" className="promo-outline">
              View Order Bag
            </Link>
          </div>
        </div>
        <div className="promo-visual">
          <img src={imageUrl('photo-1565299624946-b28f40a0ae38')} alt="Freshly baked wood-fired dish" />
          <div className="promo-burst">
            CHEF’S
            <br />
            <b>100%</b>
            <br />
            FRESH
          </div>
          <span className="promo-scribble">bon appétit!</span>
        </div>
      </section>

      <section className="restaurant-section page-section" id="signature-menu">
        <div className="section-heading restaurant-heading">
          <div>
            <span className="section-kicker">FROM THE PASS</span>
            <h2>
              Chef’s Signature Plates <span className="heading-spark">✳</span>
            </h2>
            <p>Our most-ordered vegetarian and non-vegetarian favorites crafted daily.</p>
          </div>
          <div className="menu-switch-pills">
            <Link to="/veg" className="switch-pill veg-pill">
              <span className="diet-dot veg-dot" /> Pure Veg
            </Link>
            <Link to="/nonveg" className="switch-pill nonveg-pill">
              <span className="diet-dot nonveg-dot" /> Non-Veg Grill
            </Link>
          </div>
        </div>

        <div className="dish-grid">
          {signaturePlates.map((dish) => (
            <Link to={dish.to} className="dish-card" key={dish.name}>
              <div className="dish-photo">
                <img src={imageUrl(dish.image)} alt={dish.name} />
                <span className="dish-tag">{dish.tag}</span>
                <span className={`diet-badge ${dish.isVeg ? 'is-veg' : 'is-nonveg'}`}>
                  <span className="diet-dot-square" />
                  {dish.isVeg ? 'VEG' : 'NON-VEG'}
                </span>
                <span className="price-ribbon">{dish.price}</span>
              </div>
              <div className="dish-info">
                <div className="dish-title">
                  <h3>{dish.name}</h3>
                  <span className="rating-pill">★ {dish.rating}</span>
                </div>
                <p>{dish.course}</p>
                <div className="dish-meta">
                  <span>Prep time: {dish.prep}</span>
                  <span className="meta-dot">·</span>
                  <span>View in menu →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <Link to="/veg" className="browse-more">
          Ready to build your meal? <span>Browse full restaurant menu →</span>
        </Link>
      </section>

      <section className="dining-banner">
        <div className="app-banner-icon">🍽️</div>
        <div className="dining-banner-copy">
          <span className="section-kicker">DINE-IN · TAKEAWAY · DELIVERY</span>
          <h2>
            Visit our dining room or
            <br />
            order hot to your door.
          </h2>
          <p>
            42 Spice Lane, Culinary District · Open Monday–Sunday, 11:00 AM to 11:30 PM.
          </p>
        </div>
        <div className="app-banner-action">
          <Link to="/veg">Veg Menu</Link>
          <Link to="/nonveg" className="alt-action">
            Non-Veg Menu <b>→</b>
          </Link>
        </div>
      </section>

      <footer className="restaurant-footer">
        <div className="footer-top">
          <div>
            <Link to="/home" className="footer-brand">
              Saffron &amp; Ember<span>.</span>
            </Link>
            <p>Honest ingredients, slow-simmered spices, and warm hospitality.</p>
          </div>
          <div className="footer-hours">
            <strong>Kitchen Hours</strong>
            <span>Mon – Sun · 11:00 AM – 11:30 PM</span>
          </div>
        </div>
        <div className="footer-links">
          <Link to="/home">Home</Link>
          <Link to="/veg">Veg Menu</Link>
          <Link to="/nonveg">Non-Veg Menu</Link>
          <Link to="/cart">Your Order Cart</Link>
        </div>
        <small>© 2026 Saffron &amp; Ember Restaurant &amp; Kitchen. Crafted fresh daily.</small>
      </footer>
    </main>
  );
}

export default Home;
