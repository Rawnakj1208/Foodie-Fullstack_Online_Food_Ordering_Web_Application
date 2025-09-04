import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <img src={assets.logo} alt="" />
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Perspiciatis quia obcaecati cumque ipsa ipsum, temporibus mollitia consectetur unde sit aliquam.</p>
                <div className="footer-social-icons">
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
            </div>
            
            <div className="footer-content-center">
                 <h2>COMPANY</h2>
                 <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy policy</li>
                 </ul>

            </div>
            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>01965357676</li>
                    <li><a href="https://mail.google.com/mail/?view=cm&fs=1&to=foodiecontact@gmail.com.com&su=Hello&body=Hi%20there" target="_blank">foodiecontact@gmail.com</a></li>
                </ul>

            </div>
            
        </div>
      <hr />
       <p className='footer-copyright'>
        Copyrigt © Foodie.com -All Rigt Reserved
       </p>
    </div>
  )
}

export default Footer
