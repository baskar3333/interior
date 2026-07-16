import client1 from "../assets/images/image11.jpg";
import client2 from "../assets/images/image12.webp";
import client3 from "../assets/images/image13.jpg";
import call from "../assets/images/call.png";
import mail from "../assets/images/mail.png";
import map from "../assets/images/map.png";

const About = () => {
  return (
    <section id="about">
      <div id="parent2">
        <h1>What Clients Say</h1>

        <p>
          Our clients rave about the transformation of their spaces,
          highlighting our attention to detail and creative flair.
        </p>
      </div>

      <div id="parent3">
        <div className="content4">
          <img
            src={client1}
            className="bmw-img"
            alt="Dream Homes"
          />

          <h2>Dream Homes</h2>

          <p className="para2">
            Our living room was completely transformed.
            The team captured our vision perfectly and exceeded our expectations.
          </p>

          <div className="map">
            <img src={call} alt="Call" />
            <img src={mail} alt="Mail" />
            <img src={map} alt="Location" />
          </div>
        </div>

        <div className="content2">
          <img
            src={client2}
            className="benz-img"
            alt="Home Designs"
          />

          <h2>Home Designs</h2>

          <p className="para2">
            Professional and creative! The design process was smooth and the
            results are stunning.
          </p>

          <div className="map">
            <img src={call} alt="Call" />
            <img src={mail} alt="Mail" />
            <img src={map} alt="Location" />
          </div>
        </div>

        <div className="content3">
          <img
            src={client3}
            className="mahindra-img"
            alt="Bed Rooms"
          />

          <h2>Bed Rooms</h2>

          <p className="para2">
            Their attention to detail and quality turned our house into a dream
            home.
          </p>

          <div className="map">
            <img src={call} alt="Call" />
            <img src={mail} alt="Mail" />
            <img src={map} alt="Location" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;