import { useState } from "react";
import last from "../assets/images/last.png";
import last1 from "../assets/images/last1.png";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, message } = formData;

    if (!name || !email || !message) {
      alert("Please fill all fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email.");
      return;
    }

    alert("Message Sent Successfully");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section className="parent7" id="contact">
      <div className="content5">
        <h4 className="contact">CONTACT</h4>

        <h1 className="title3">
          Ready To Start Your
          <br />
          Design Journey?
        </h1>

        <p className="para5">
          Contact us today and let's transform your dream home into reality.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="input1"
            value={formData.name}
            onChange={handleChange}
          />

          <br />
          <br />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="input2"
            value={formData.email}
            onChange={handleChange}
          />

          <br />
          <br />

          <textarea
            name="message"
            rows="5"
            placeholder="Type your message here..."
            className="input3"
            value={formData.message}
            onChange={handleChange}
          />

          <br />

          <button type="submit" className="button10">
            Send Message
          </button>
        </form>
      </div>

      <div className="image-wrapper2">
        <img
          src={last}
          className="lastimg lastimg1"
          alt="Interior"
        />

        <img
          src={last1}
          className="lastimg lastimg2"
          alt="Interior Design"
        />
      </div>
    </section>
  );
};

export default Contact;