import React from 'react';
import Bob from '../assets/images/Bob.png'


const Home = () => {
  return (
    <div className="sb-container">
      

      <nav className="sb-nav">
        <h1 className="logo">Pixel PiRaTeS</h1>
        <ul className="nav-links">
          <li>Ana Səhifə</li>
          <li>Krab Burger</li>
          <li>Dostlar</li>
        </ul>
      </nav>

      <header className="sb-hero">
        <div className="hero-content">
          <span className="tagline">Afsana</span>
          <h1>SÜNGƏR BOB <br/> KVADRAT ŞALVAR</h1>
          <p>
            Okeanın dibində, ananas evdə yaşayan, Krasti Krabın ən yaxşı aşbazı 
            və hamının sevimli dostu ilə tanış olun.
          </p>
          <button className="cta-btn">Macəraya Başla</button>
        </div>
        <div className="hero-image">
        <img style={{width: "300px"}} src={Bob} alt="" />
         
        </div>
      </header>

      <section className="sb-characters">
        <h2>Ən Yaxın Dostlar</h2>
        <div className="card-grid d-flex">
          <div className="char-card patrick">
            <h3>Patrik Star</h3>
            <p>Ən yaxın dost. Daşın altında yaşayır və heç nə etməməkdə ustadır.</p>
          </div>
          <div className="char-card squidward">
            <h3>Skvidvard</h3>
            <p>Klarnet çalmağı sevir, amma səs-küyə nifrət edir.</p>
          </div>
          <div className="char-card sandy">
            <h3>Sendi Çiks</h3>
            <p>Texzasdan gələn, karate ustası və elm adamı.</p>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;