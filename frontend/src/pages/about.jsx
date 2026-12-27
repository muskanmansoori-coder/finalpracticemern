import { Link } from "react-router-dom"
import { useAuth } from "../../store/Auth"
export const About = () => {
    const {user}=useAuth()
    return(
        <section className="home-section">
            <main className="home-main">
                <div className="home-container">
                 <div className="home-content">
                    <p className="home-tag">welcome, {user.username? `${user.username} to our website`:"to our website"}</p>

                    <h1 className="home-title">Why Choose Us?</h1>

                    <p className="home-description">
                    Learn from well-structured resources and practical guidance that help you understand technology and improve your skills.
                    </p>
                    <p className="home-description">
                    We focus on practical knowledge, real-world projects, and hands-on experience to make learning easier.
                    </p>
                    <p className="home-description">
                    Stay updated with modern technologies, web development trends, and the latest industry tools.
                    </p>
                    <p className="home-description">
                    Our learning approach is simple and beginner-friendly, making it easy for everyone to start their tech journey.
                    </p>
                    <p className="home-description">
                    Develop your technical skills, build confidence, and prepare yourself for exciting opportunities in the IT industry.
                    </p>
                    <div className="home-buttons">
                       <Link to="/contact"> <button className="connect-btn">Connect Now</button></Link>
                       <Link to="/about"> <button className="learn-btn">Learn More</button></Link>
                      
                    </div>
                    </div>

                 <div className="home-image">
                    <img src="/images/mernabout.png" alt="home1image"/>
                    </div>
                </div>
            </main>
     
        </section>
    )
}