import React from 'react';
import { Link } from 'react-router-dom';


function Hero() {
    return (
        <div className="container p-5 mb-5">
            <div className="row text-center">
                <img src="media/images/homeHero.png" alt="Hero-image" className="mb-5"/>
                <h2> Invest in everything</h2>
                <p>Online Platform to invest in Stocks , derivatives , mutual funds and more</p>

                 <Link to="/signup"type="button" class="btn-solid  theme-primary " style={{width:"20%",margin:"0 auto"}} >Signup Now</Link>
            </div>
        </div>
    );
}

export default Hero;