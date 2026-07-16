import chair from "../assets/images/image3.png";
import table from "../assets/images/image2.png";
import bed from "../assets/images/image1.png";

const Services = () => {
  return (
    <section id="service">
      <div id="parent2">
        <h1>Our Services</h1>

        <p>
          We offer bespoke interior design solutions tailored to your needs,
          ensuring every space is beautiful and functional.
        </p>
      </div>

      <div className="parent4">
        <div className="parent4-card">
          <img
            src={chair}
            className="images"
            alt="Chair"
          />

          <p className="para3">
            Discover our curated collection of chairs and furniture,
            designed to blend comfort with style.
          </p>
        </div>

        <div className="parent4-card">
          <img
            src={table}
            className="images"
            alt="Table"
          />

          <p className="para3">
            Explore our elegant range of tables crafted with premium
            materials and timeless designs.
          </p>
        </div>

        <div className="parent4-card">
          <img
            src={bed}
            className="images"
            alt="Bed"
          />

          <p className="para3">
            Transform your bedroom with stylish beds that combine luxury,
            durability and comfort.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;