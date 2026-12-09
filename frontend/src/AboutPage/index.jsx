   // src/AboutUs.js
import React from 'react';
import './About.css'; // Optional: for styling
import myimage from '../assets/images/Rohit1.jpg'; // Adjust the path as necessary

const AboutUs = () => {
    return (
        <div className="about-us">
            <div className="image-section">
                <img src={myimage} alt="Our Team" className="team-image img-fluid" style={{ height: '650px', width: '650px' }} />
            </div>
            <div className="text-section">
                <h1>About Us</h1>
                <p>
                    Welcome to our eCommerce platform! We are dedicated to providing the best online shopping experience for our customers.
                </p>
                <h2>Our Mission</h2>
                <p>
                    Our mission is to offer a wide range of high-quality products at competitive prices while ensuring excellent customer service.
                </p>
                <h2>Our Values</h2>
                <ul>
                    <li>Customer Satisfaction</li>
                    <li>Integrity</li>
                    <li>Innovation</li>
                    <li>Community Engagement</li>
                </ul>
                 
                <h2>Contact Us</h2>
                <p>
                    If you have any questions or feedback, feel free to reach out to us at <a href="mailto:support@ecommerce.com">rohiraj20@gmail.com</a>.
                </p>
            </div>
        </div>
    );
};

export default AboutUs;