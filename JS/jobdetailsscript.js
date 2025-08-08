document.addEventListener("DOMContentLoaded", () => {
    const jobDetailContainer = document.getElementById("jobDetail");
    const job = JSON.parse(localStorage.getItem("selectedJob"));
  
    if (!job) {
      jobDetailContainer.innerHTML = "<p>No job selected.</p>";
      return;
    }
  
    jobDetailContainer.innerHTML = `
      <div class="job-card">
        <h2>${job.title}</h2>
        <p><strong>Company:</strong> ${job.company}</p>
        <p><strong>Type:</strong> ${job.type}</p>
        <p><strong>Salary:</strong> ₹${job.salary.toLocaleString()}</p>
        <p><strong>Location:</strong> ${job.location}</p>
        <p><strong>Description:</strong> ${job.description || 'No description available.'}</p>
        <input type="file" id="file-upload" name="uploaded_file" accept=".docx,.doc,.pdf"><br>
        <button type="submit"id="resume">Upload Resume</button>
        <button onclick="apply()"id="apply-btn">Apply for a Job</button>
      </div>
    `;
  });
  function apply(){
    alert(`Your application for the post is submitted`)
    document.getElementById("apply-btn").innerHTML="Applied"
    
  }