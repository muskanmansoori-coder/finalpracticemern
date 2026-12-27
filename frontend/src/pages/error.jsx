
import { Link, useNavigate } from "react-router-dom";


export const Error = () => {
   const navigate= useNavigate();
    //handleClick
    const handleClick = () => {
        navigate(-1)
    }
  return (
    <section className="error-section">
      <div className="error-container">

        <img
          src="/images/erremoji.png"
          alt="404 Error"
          className="error-image"
        />

        <h1>404</h1>
        <h2>Oops! Page Not Found</h2>

        <p>
          The page you are looking for might have been removed,
          had its name changed, or is temporarily unavailable.
        </p>
<div className="btns">

<Link to="/" className="error-btn">
          Go Back Home
        </Link>
        <button onClick={handleClick} className="error-btn back-btn">Go Back</button>
</div>

      </div>
    </section>
  );
}