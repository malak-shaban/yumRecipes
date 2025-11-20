import React from 'react';


export default function Contact() {
    return (
        <>
            <div className="contact">
                <div className="title"><h3>Contact Us.</h3></div>
                <div className="info">
                    <div className="item">
                        <span className="icon"><i className="fa fa-location-arrow"></i></span>
                        <h6>Address</h6>
                        <p>6834 Hollywood Blvd - Los Angeles CA</p>
                    </div>
                    <div className="item">
                        <span className="icon"><i className="fa fa-envelope"></i></span>
                        <h6>Email</h6>
                        <p>Support@website.com</p>
                    </div>
                    <div className="item">
                        <span className="icon"><i className="fa fa-phone"></i></span>
                        <h6>Phone</h6>
                        <p>+20 010 2517 8918</p>
                    </div>
                </div>
                <div className="grop">
                    <input className="text" type="text" name="text" placeholder="Name" required />
                    <input className="email" type="email" name="email" placeholder="Email" required />
                </div>
                <div className="btn">
                    <button><a href="">Submit</a></button>
                </div>
            </div>
        </>
    );
}
