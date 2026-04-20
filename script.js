// ==========================
// NAVBAR LOGIN STATUS
// ==========================
const loginNavItem = document.getElementById("loginNavItem");
const registerNavItem = document.getElementById("registerNavItem");
const welcomeNavItem = document.getElementById("welcomeNavItem");
const logoutNavItem = document.getElementById("logoutNavItem");
const welcomeUser = document.getElementById("welcomeUser");

const savedStudentForNavbar = JSON.parse(localStorage.getItem("studentData"));
const isLoggedInForNavbar = localStorage.getItem("isLoggedIn");

if (savedStudentForNavbar && isLoggedInForNavbar === "true") {
  // Hide Login and Register
  if (loginNavItem) loginNavItem.classList.add("d-none");
  if (registerNavItem) registerNavItem.classList.add("d-none");

  // Show Welcome and Logout
  if (welcomeNavItem) welcomeNavItem.classList.remove("d-none");
  if (logoutNavItem) logoutNavItem.classList.remove("d-none");

  // Show student name
  if (welcomeUser) {
    welcomeUser.textContent = `Hi, ${savedStudentForNavbar.name}`;
  }
} else {
  // Show Login and Register
  if (loginNavItem) loginNavItem.classList.remove("d-none");
  if (registerNavItem) registerNavItem.classList.remove("d-none");

  // Hide Welcome and Logout
  if (welcomeNavItem) welcomeNavItem.classList.add("d-none");
  if (logoutNavItem) logoutNavItem.classList.add("d-none");
}

// ==========================
// REGISTER FUNCTION
// ==========================
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const studentData = {
      name: document.getElementById("regName").value,
      roll: document.getElementById("regRoll").value,
      dept: document.getElementById("regDept").value,
      semester: document.getElementById("regSemester").value,
      email: document.getElementById("regEmail").value,
      password: document.getElementById("regPassword").value
    };

    localStorage.setItem("studentData", JSON.stringify(studentData));

    alert("Registration successful!");
    window.location.href = "login.html";
  });
}

// ==========================
// LOGIN FUNCTION
// ==========================
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const savedStudent = JSON.parse(localStorage.getItem("studentData"));

    if (!savedStudent) {
      alert("Please register first!");
      return;
    }

    if (email === savedStudent.email && password === savedStudent.password) {
      localStorage.setItem("isLoggedIn", "true");
      alert("Login successful!");
      window.location.href = "index.html"; // Changed from feedback.html
    } else {
      alert("Invalid credentials!");
    }
  });
}

// ==========================
// LOGOUT FUNCTION
// ==========================
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("isLoggedIn");
    alert("Logged out!");
    window.location.href = "login.html";
  });
}

// ==========================
// CHECK LOGIN (FEEDBACK PAGE)
// ==========================
if (document.getElementById("facultyCards")) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (isLoggedIn !== "true") {
    alert("Please login first!");
    window.location.href = "login.html";
  }
}

// ==========================
// FACULTY LIST
// ==========================
const facultyList = [
  { faculty: "Mrs. Haritha", subject: "Web Technologies" },
  { faculty: "Mrs. VijayLaxmi", subject: "CSCL" },
  { faculty: "Ms. Sreedhar", subject: "AIDL" },
  { faculty: "Ms. Meeravali", subject: "Operating System" },
  { faculty: "Mrs. Pavani", subject: "Introduction to IOT" }
];

// ==========================
// STAR RATING SYSTEM
// ==========================
const ratingData = {};

function initStarRatings() {
  document.querySelectorAll(".star-rating").forEach((container) => {
    container.innerHTML = "";
    const name = container.getAttribute("data-name");
    ratingData[name] = 0;

    for (let i = 1; i <= 5; i++) {
      const star = document.createElement("span");
      star.innerHTML = "★";
      star.classList.add("star");

      star.addEventListener("click", () => {
        ratingData[name] = i;

        const stars = container.querySelectorAll(".star");
        stars.forEach((s, index) => {
          s.classList.toggle("active", index < i);
        });
      });

      container.appendChild(star);
    }
  });
}

// ==========================
// SHOW FACULTY CARDS + PROGRESS
// ==========================
const facultyCards = document.getElementById("facultyCards");
const feedbackSection = document.getElementById("feedbackSection");
const selectedFacultyName = document.getElementById("selectedFacultyName");
const selectedSubjectName = document.getElementById("selectedSubjectName");

let selectedFaculty = null;
let selectedSubject = null;

if (facultyCards) {
  const savedStudent = JSON.parse(localStorage.getItem("studentData"));
  const allFeedback = JSON.parse(localStorage.getItem("allFeedback")) || [];

  let completed = 0;
  const total = facultyList.length;

  facultyList.forEach((item, index) => {
    const alreadySubmitted = allFeedback.find(
      (f) => f.roll === savedStudent.roll && f.subject === item.subject
    );

    if (alreadySubmitted) completed++;

    facultyCards.innerHTML += `
      <div class="col-md-6 col-lg-4">
        <div class="faculty-card">
          <div class="d-flex justify-content-between align-items-start mb-3">
            <h5 class="fw-bold mb-0">${item.faculty}</h5>
            <span class="status-badge ${alreadySubmitted ? "status-submitted" : "status-pending"}">
              ${alreadySubmitted ? "Submitted" : "Pending"}
            </span>
          </div>
          <p class="text-muted mb-4">${item.subject}</p>
          <button class="btn btn-primary w-100" onclick="openFeedback(${index})" ${alreadySubmitted ? "disabled" : ""}>
            ${alreadySubmitted ? "Already Submitted" : "Give Feedback"}
          </button>
        </div>
      </div>
    `;
  });

  // Progress
  const progressText = document.getElementById("progressText");
  const progressBar = document.getElementById("progressBar");

  if (progressText && progressBar) {
    progressText.textContent = `${completed} / ${total} Completed`;
    progressBar.style.width = (completed / total) * 100 + "%";
  }

  // ==========================
  // SHOW FINAL SUBMIT BUTTON
  // ==========================
  const finalSubmitSection = document.getElementById("finalSubmitSection");

  if (finalSubmitSection && completed === total) {
    finalSubmitSection.classList.remove("d-none");
  }

  initStarRatings();
}

// ==========================
// OPEN FEEDBACK FORM
// ==========================
function openFeedback(index) {
  selectedFaculty = facultyList[index].faculty;
  selectedSubject = facultyList[index].subject;

  selectedFacultyName.textContent = selectedFaculty;
  selectedSubjectName.textContent = selectedSubject;

  feedbackSection.classList.remove("d-none");
  feedbackSection.scrollIntoView({ behavior: "smooth" });

  document.getElementById("comments").value = "";
  initStarRatings();
}

// ==========================
// SUBMIT FEEDBACK
// ==========================
const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {
  feedbackForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const savedStudent = JSON.parse(localStorage.getItem("studentData"));
    let allFeedback = JSON.parse(localStorage.getItem("allFeedback")) || [];

    const alreadySubmitted = allFeedback.find(
      (f) => f.roll === savedStudent.roll && f.subject === selectedSubject
    );

    if (alreadySubmitted) {
      alert("You already submitted feedback!");
      return;
    }

    const feedbackData = {
      name: savedStudent.name,
      roll: savedStudent.roll,
      subject: selectedSubject,
      faculty: selectedFaculty,
      teaching: ratingData.teaching,
      communication: ratingData.communication,
      knowledge: ratingData.knowledge,
      interaction: ratingData.interaction,
      overall: ratingData.overall,
      comments: document.getElementById("comments").value
    };

    allFeedback.push(feedbackData);
    localStorage.setItem("allFeedback", JSON.stringify(allFeedback));

    alert("Feedback submitted successfully!");
    window.location.reload();
  });
}

// ==========================
// REPORTS PAGE DISPLAY
// ==========================
const feedbackContainer = document.getElementById("feedbackContainer");
const totalFeedback = document.getElementById("totalFeedback");

if (feedbackContainer && totalFeedback) {
  const allFeedback = JSON.parse(localStorage.getItem("allFeedback")) || [];

  totalFeedback.textContent = allFeedback.length;

  if (allFeedback.length === 0) {
    feedbackContainer.innerHTML = `
      <div class="col-12 text-center">
        <div class="alert alert-warning">No feedback yet</div>
      </div>
    `;
  } else {
    allFeedback.forEach((f) => {
      feedbackContainer.innerHTML += `
        <div class="col-md-6 col-lg-4">
          <div class="card shadow border-0 h-100 p-3">
            <div class="card-body">
              <h5 class="fw-bold text-primary">${f.name}</h5>
              <p><strong>Subject:</strong> ${f.subject}</p>
              <p><strong>Faculty:</strong> ${f.faculty}</p>
              <hr>
              <p>⭐ Teaching: ${f.teaching}</p>
              <p>⭐ Communication: ${f.communication}</p>
              <p>⭐ Knowledge: ${f.knowledge}</p>
              <p>⭐ Interaction: ${f.interaction}</p>
              <p>⭐ Overall: ${f.overall}</p>
              <hr>
              <p>${f.comments || "No comments"}</p>
            </div>
          </div>
        </div>
      `;
    });
  }
}

// ==========================
// FACULTY PERFORMANCE GRAPH
// ==========================
const facultyChartCanvas = document.getElementById("facultyChart");

if (facultyChartCanvas) {
  const allFeedback = JSON.parse(localStorage.getItem("allFeedback")) || [];

  if (allFeedback.length > 0) {
    const facultyMap = {};

    allFeedback.forEach((f) => {
      if (!facultyMap[f.faculty]) {
        facultyMap[f.faculty] = { total: 0, count: 0 };
      }

      const avg =
        (Number(f.teaching) +
          Number(f.communication) +
          Number(f.knowledge) +
          Number(f.interaction) +
          Number(f.overall)) / 5;

      facultyMap[f.faculty].total += avg;
      facultyMap[f.faculty].count++;
    });

    const labels = Object.keys(facultyMap);
    const data = labels.map(
      (name) => (facultyMap[name].total / facultyMap[name].count).toFixed(2)
    );

    const colors = [
      "#4e54c8",
      "#28a745",
      "#ffc107",
      "#dc3545",
      "#17a2b8"
    ];

    new Chart(facultyChartCanvas, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Average Rating",
            data: data,
            backgroundColor: colors,
            borderRadius: 10
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            max: 5
          }
        }
      }
    });
  }
}

// ==========================
// FINAL SUBMIT BUTTON
// ==========================
const finalSubmitBtn = document.getElementById("finalSubmitBtn");

if (finalSubmitBtn) {
  finalSubmitBtn.addEventListener("click", function () {
    alert("All feedback submitted successfully! Thank you.");
    window.location.href = "reports.html";
  });
}
// ==========================
// GET STARTED BUTTON LOGIC
// ==========================
const getStartedBtn = document.getElementById("getStartedBtn");

if (getStartedBtn) {
  getStartedBtn.addEventListener("click", function () {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn === "true") {
      window.location.href = "feedback.html";
    } else {
      window.location.href = "login.html";
    }
  });
}