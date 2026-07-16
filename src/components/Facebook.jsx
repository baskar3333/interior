import facebookImg from "../assets/images/Container.png";

const Facebook = () => {
  return (
    <>
      <section className="parent5">
        <h1>Watch Our Demo</h1>

        <p>
          Explore our design solutions in action and experience
          our quality craftsmanship.
        </p>
      </section>

      <section className="parentfb">
        <div className="fb">
          <img
            src={facebookImg}
            className="parent6media"
            alt="Facebook Demo"
          />
        </div>

        <div className="para4">
          <h1 className="Facebook">Facebook</h1>

          <p className="para10">
            Watch our demo video to experience our design solutions firsthand.
            We bring creativity, quality and precision to every project.
          </p>

          <h3 className="jhon">John Carter</h3>
        </div>
      </section>
    </>
  );
};

export default Facebook;