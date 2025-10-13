import React from 'react'
import { useLoaderData } from 'react-router-dom'
import { Link } from 'react-router-dom'

function Jobs() {

    const jobsData = useLoaderData()  //useLoaderData() contains data returned by jobLoader()

  return (
      <div class='jobs'>
          {jobsData.map((job) => {
              return (
                  <Link key={job.id} to={job.id.toString()}>  {/**to={job.id.toString()-->Whenever you click on this link it will open a route with this "id", for more info see below */}
                  <h4>{job.title}</h4>
                   <p><strong>Company:</strong> {job.company}</p>
                </Link>
              );
      })}
    </div>
  )
}

export default Jobs;

export const JobsLoader = async () => {
    const res = await fetch("http://localhost:5000/jobs");
  if (!res.ok) {
    throw Error("Could not found Job list")
  }  
  return res.json();
}




// Your Code (with small fix)

// <Link key={job.id} to={job.id.toString()}>
//   {/* When you click this link, it navigates to /jobs/:id */}
//   <h4>{job.title}</h4>
//   <p><strong>Company:</strong> {job.company}</p>
// </Link>

// ✅ Explanation
// key={job.id} → React requires a unique key for each list item.
// to={job.id.toString()} → Converts the numeric ID to a string (React Router expects a string).
// This makes the link go to a relative route like:
// /jobs/1
// /jobs/2
// /jobs/3

// If your parent route is /jobs, this will correctly navigate to /jobs/1, /jobs/2, etc.
// React Router automatically combines the relative route with its parent.

// ⚙️ Make sure you also have a route defined:
// In your App.jsx:

// <Route path="jobs" element={<Jobs />} loader={JobsLoader} />
// <Route path="jobs/:id" element={<JobDetails />} loader={jobDetailsLoader} />


// This tells React Router:
// /jobs → show all jobs
// /jobs/:id → show details for a single job

// 💡 Optional improvement
// If you ever want to make the path absolute, you can do:

// <Link to={`/jobs/${job.id}`}>...</Link>

// Both versions work fine — the first (to={job.id.toString()}) is relative, the second is absolute.



//To run JSON server (i.e a mock REST API server)

/**PS C:\ReactRouter\React_Router\src\assets> npx json-server --watch data.json --port 5000
>>
--watch/-w can be omitted, JSON Server 1+ watches for file changes by default
JSON Server started on PORT :5000
Press CTRL-C to stop
Watching data.json...

♡( ◡‿◡ )

Index:
http://localhost:5000/

Static files:
Serving ./public directory if it exists

Endpoints:
http://localhost:5000/jobs */