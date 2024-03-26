import React from 'react';


export const AboutUs = () => {

    return (
        <body>
            {/* background stuff, block div exists to make the video darker */}
            <video autoPlay muted loop>
                <source src="vid/earth_night.mp4" type="video/mp4" alt="the earth's surface captured at night from space, showing its rotation" />
            </video>
            <div className="block"></div>

            {/* Title */}
            <div className="content">
                <h1>Cyberattack Visualization Tool</h1>
                <p>We make analyzing cyberattacks easy for all</p>
                <a href="index2.html"><button className="btn btn-light">Get Started</button></a>
                <a href="#aboutSection"><button className="btn btn-dark">About Us</button></a>
            </div>

            {/* About Section */}
            <div className="centered" id="aboutSection">
                <h2>About Us</h2>
                <p className="ourGoal">Our team aims to help people visualize cyberattacks tracked over the last 10 years in the easiest way possible. We've developed an easy-to-use, dynamic graph system and have collected geolocational data to help achieve this goal.</p>
                <div className="cards">
                    <div className="card1">
                        <h1> TJ Harrison </h1>
                        <ul>
                            <li>Computer Science Major</li>
                            <li>Gamer</li>
                            <li>Pittsburgh sports sufferer</li>
                            <li>Contributed to site theming, layout, and linking pages together</li>
                        </ul>
                    </div>
                    <div className="card2">
                        <h1> James Donlon </h1>
                        <ul>
                            <li>Cybersecurity Major</li>
                            <li>Animal Lover</li>
                        </ul>
                    </div>
                    <div className="card3">
                        <h1>Sean Diep</h1>
                        <ul>
                            <li>Cybersecurity Major</li>
                            <li>Drifter</li>
                            <li>:)</li>
                            <li>Contributed to site layouts and some features</li>
                        </ul>
                    </div>
                </div>
                <h2>Contact Us</h2>
                <p className="contactInfo">Email us: <a href="mailto:abc@example.com">abc@example.com</a></p>
                <p className="contactInfo">Call us at: <a href="tel:8005882300">(800) 588-2300</a></p>
            </div>
        </body>
    );
}