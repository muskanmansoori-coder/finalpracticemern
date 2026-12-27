import { Link } from "react-router-dom"


export const Home = () => {
    return(
        <>
        <section className="home-section">
            <main className="home-main">
                <div className="home-container">
                 <div className="home-content">
                    <p className="home-tag">We are the world best IT company</p>

                    <h1 className="home-title">Welcome to the Muskan Technical Hub</h1>

                    <p className="home-description">
                    Welcome to Muskan Technical Hub, your one-stop destination for learning, innovation, and technology. We are dedicated to providing the latest tech knowledge, web development solutions, and useful resources to help you grow your skills. Explore new opportunities, enhance your knowledge, and stay updated with the world of technology. Let's learn, create, and grow together!
                    </p>

                    <div className="home-buttons">
                       <Link to="/contact"> <button className="connect-btn">Connect Now</button></Link>
                       <Link to="/about"> <button className="learn-btn">Learn More</button></Link>
                      
                    </div>
                    </div>

                 <div className="home-image">
                    <img src="/images/mernh1.png" alt="home1image"/>
                    </div>
                </div>
            </main>
     
        </section>
          {/* second  div*/}
       <div className="grid-four--column four-col">
       <div className="div1">
        <h1>50+</h1>
        <p>Registered Companies</p>
       </div>
       <div className="div2">
        <h1>100,00+</h1>
       <p>Happy Clients</p>
       </div>
       <div className="div3">
       <h1>500+</h1>
       <p>Well Known Developers</p>
       </div>
       <div className="div4">
       <h1>24/7</h1>
       <p>Service</p>
       </div>
      </div>
      {/*third div*/}
      <div className="home-section">
            <div className="home-main">
                <div className="home-container">
                <div className="home-image">
                    <img src="/images/mernh2.png" alt="home1image"/>
                    </div>
                 <div className="home-content">
                   

                    <h1 className="home-title">Learn, Build and Grow with Modern Technology</h1>

                    <p className="home-description">
                  
  Explore the exciting world of technology with Muskan Technical Hub.
  Learn modern web development, improve your technical skills, build
  real-world projects, and discover new opportunities. Whether you are
  a beginner or an aspiring developer, we are here to help you learn,
  create, and grow with confidence.
</p>

                    <div className="home-buttons">
                       <Link to="/contact"> <button className="connect-btn">Connect Now</button></Link>
                       <Link to="/about"> <button className="learn-btn">Learn More</button></Link>
                      
                    </div>
                    </div>

                 
                </div>
            </div>
     
        </div>
      </>
    )
}
