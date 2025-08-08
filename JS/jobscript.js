const jobList = document.getElementById("jobList");
const jobType = document.getElementById("jobType");
const jobCategory = document.getElementById("jobCategory");
const salaryRange = document.getElementById("salaryRange");
const joblocation = document.getElementById("location");
const jobDescription = document.getElementById("jobDescription");
let jobs = [];

// Fetch jobs from JSON
fetch("JSON/data.json")
  .then(response => response.json())
  .then(data => {
    const postedJobs = JSON.parse(localStorage.getItem("postedJobs")) || [];
    jobs = [...data, ...postedJobs]; // merge posted jobs with static JSON
    displayJobs(jobs);
  });


  function displayJobs(jobsToDisplay) {
    const jobList = document.getElementById("jobList");
    jobList.innerHTML = "";
  
    if (jobsToDisplay.length === 0) {
      jobList.innerHTML = "<p>No jobs found.</p>";
      return;
    }
  
    jobsToDisplay.forEach(job => {
      const jobCard = document.createElement("div");
      jobCard.className = "job-card";
      jobCard.innerHTML = `
        <h3>${job.title}</h3>
        <p><strong>Company:</strong> ${job.company}</p>
        <p><strong>Type:</strong> ${job.type}</p>
        <p><strong>Salary:</strong> ₹${job.salary.toLocaleString()}</p>
        <p><strong>Location:</strong> ${job.location}</p>
        <button class="save-btn">Save to Job</button>
        <button class="view-btn">View</button>
      `;
  
      // Add event to Save button
      jobCard.querySelector(".save-btn").addEventListener("click", () => {
        saveJob(job);
      });
      jobCard.querySelector(".view-btn").addEventListener("click", () => {
        viewJob(job);
      });
      jobList.appendChild(jobCard);
    });
  }
  
  function saveJob(job) {
    let savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
  
    // Check for duplicates by job title and company
    const isDuplicate = savedJobs.some(saved =>
      saved.title === job.title && saved.company === job.company
    );
  
    if (!isDuplicate) {
      savedJobs.push(job);
      localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
      alert(`Saved "${job.title}" to your jobs!`);
    } else {
      alert(`"${job.title}" is already saved.`);
    }
  }
  const savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];
  displayJobs(savedJobs);
   
  
  function viewJob(job) {
  
      localStorage.setItem("selectedJob", JSON.stringify(job));
      window.location.href = "JobDetails.html" ; // redirect to job details page
  }
 
  

// Filter logic
[jobType, jobCategory, salaryRange, joblocation].forEach(filter => {
  filter.addEventListener("change", filterJobs);
});

function filterJobs() {
  const type = jobType.value;
  const category = jobCategory.value;
  const salary = salaryRange.value;
  const loc = joblocation.value;

  const filtered = jobs.filter(job => {
    const matchType = !type || job.type === type;
    const matchCategory = !category || job.category === category;
    const matchLocation = !loc || job.location === loc;
    let matchSalary = true;

    if (salary === "0-30000") {
      matchSalary = job.salary < 30000;
    } else if (salary === "30000-60000") {
      matchSalary = job.salary >= 30000 && job.salary <= 60000;
    } else if (salary === "60000") {
      matchSalary = job.salary > 60000;
    }

    return matchType && matchCategory && matchLocation && matchSalary;
  });

  displayJobs(filtered);
}

