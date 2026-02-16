import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <div className="about-hero">
        <h1>About Our Shop</h1>
        <p>
          Welcome to our online store. We provide high quality products
          with the best prices and fast delivery.
        </p>
      </div>

      <div className="about-section">
        <h2>Our Mission</h2>
        <p>
          Our mission is to deliver premium products with excellent
          customer service and secure shopping experience.
        </p>
      </div>

      <div className="about-section">
        <h2>Why Choose Us?</h2>
        <ul>
          <li>✔ High Quality Products</li>
          <li>✔ Secure Payments</li>
          <li>✔ Fast Delivery</li>
          <li>✔ 24/7 Support</li>
        </ul>
      </div>

      <div className="about-section">
        <h2>Contact Us</h2>
        <p>Email: support@shop.com</p>
        <p>Phone: +91 9876543210</p>
      </div>
    </div>
  );
};

export default About;
