function Home() {
  return (
    <section className="home">

      <div className="left">

   <div className="image-box">
  <img
    src="https://i.imgur.com/2DhmtJ4.png"
    alt="profile"
  />
</div>
      </div>

      <div className="right">

        <h1>
          Hi, I'm <span>Kevine 👋</span>
        </h1>

        <h2>I'm a Frontend React Developer.</h2>

        <div className="info">

  

          <p>🌍 based in Rwanda</p>

          <p>😎 React Developer</p>

    

        </div>

        <div className="socials">

          <i className="fab fa-facebook-f"></i>

          <i className="fab fa-instagram"></i>

          <i className="fab fa-github"></i>

          <i className="fab fa-linkedin-in"></i>

          <i className="fab fa-twitter"></i>

        </div>

      </div>

    </section>
  );
}

export default Home;