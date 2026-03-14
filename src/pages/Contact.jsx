import React from "react"
import owner from "../assets/owner.jpeg"
import "./Contact.css"
function Contact() {
  return (
    <div className = "contact-page">
      <h1>Contact Us To The Owner Of The RK Enterprises</h1>
      <img src={owner} alt="Owner"></img>
      <p>Email: rkenterprises@email.com</p>
      <p>Phone: +919336850089</p>
    </div>
  )
}

export default Contact
