
  const user = localStorage.getItem("loggedInUser");

  if (user) {
    const userInfo = document.getElementById("user-info");
    userInfo.innerHTML = `
      <span class="nav-link fw-semibold text-success">Welcome, ${user}</span>
      <button class="btn btn-outline-secondary btn-sm ms-2" onclick="logout()">Logout</button>
    `;
  }

  function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.reload(); // refresh page to revert to Login/Register
  }

    function animateCounter(id, start, end, duration) {
    let range = end - start;
    let current = start;
    let increment = end > start ? 1 : -1;
    let stepTime = Math.abs(Math.floor(duration / range));
    const obj = document.getElementById(id);

    const timer = setInterval(() => {
      current += increment;

      // Format number with commas
      obj.textContent = current.toLocaleString();

      if (current === end) {
        clearInterval(timer);
      }
    }, stepTime);
  }

  // Start counting when the page loads
  window.onload = () => {
    animateCounter("jobCounter", 700000, 850000, 3000); // 3 seconds
  };


  window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

