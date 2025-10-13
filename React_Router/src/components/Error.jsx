import React from 'react'
import { Navigate, useNavigate, useRouteError } from 'react-router-dom'

const Error = () => {

    const error = useRouteError()
    const navigate = useNavigate()


  return (
    <div class="job-details">
          <h3>An error occured</h3>
          <p>{error.message}</p>
          <button  onClick={()=>navigate('/')}>Go to homepage</button>
    </div>
  )
}

export default Error
