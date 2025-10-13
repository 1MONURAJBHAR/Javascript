import React from 'react'
import { useLoaderData, useParams } from 'react-router-dom'

const JobDetails = () => {

    const jobDetails = useLoaderData()  //This useLoaderData() will contain object in which all the info returned by jobDetails() function lies.This useLoaderData() is connected to loader() function
    //console.log(jobDetails);
    
  return (
    <div class="job-details">
          <p><b>Job Title:</b>{ jobDetails.title}</p>
          <p><b>Job salary:</b>{ jobDetails.salary}</p>
          <p><b>Job Location:</b>{ jobDetails.location}</p>
          <p><b>Description:</b>{jobDetails.description}</p>
          <button  onClick={()=> window.open(jobDetails.applyLink, "_blank")} >Apply Now</button>
    </div>
  )
}

export default JobDetails

//First it will load the data using loader function in App.jsx and then it will render the "jobDetails()"
export const jobDetailsLoader = async ({params}) => {  //This params will contain the data from url, (i.e: params => {id='1'})
    //console.log(params);  //--> see in browsers console
    
    const { id } = params;
    const res = await fetch("http://localhost:5000/jobs/" + id);
    if (!res.ok) {
      throw Error("could not found job details")
    }  
    return res.json(); //convert it to json and return to useLoaderData()
}