import React from 'react'
import { useNavigate } from 'react-router-dom'

function contact() {

  const navigate = useNavigate();

  return (
    <div>
      <h1>Contact page</h1>
      <div className="contact-buttons">
        <button class='style2' onClick={() => navigate('info')}>Contact Info</button>
        <br />
        <button class='style2' onClick={()=> navigate('form')}>Contact Form</button>
      </div>
    </div>
  )
}

export default contact
