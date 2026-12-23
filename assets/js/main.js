/* LearnGrid Admin Dashboard - Main Script */
document.addEventListener("DOMContentLoaded", function () {
  // 1. Mobile Sidebar Toggle & Backdrop Close
  var sidebarToggle = document.getElementById("sidebarToggle");
  var sidebar = document.getElementById("sidebar");

  if (sidebarToggle && sidebar) {
    sidebarToggle.addEventListener("click", function (event) {
      event.stopPropagation();
      sidebar.classList.toggle("show");
    });

    document.addEventListener("click", function (event) {
      var clickedInsideSidebar = sidebar.contains(event.target);
      var clickedToggle = sidebarToggle.contains(event.target);
      if (!clickedInsideSidebar && !clickedToggle && sidebar.classList.contains("show")) {
        sidebar.classList.remove("show");
      }
    });
  }

  // 2. Helper for Chart.js Sparklines
  function drawSparkline(canvasId, data, color) {
    var canvas = document.getElementById(canvasId);
    if (!canvas || typeof Chart === "undefined") return;

    new Chart(canvas, {
      type: "line",
      data: {
        labels: data.map(function (_, index) { return index + 1; }),
        datasets: [{
          data: data,
          borderColor: color,
          borderWidth: 2,
          pointRadius: 0,
          tension: 0.35
        }]
      },
      options: {
        responsive: false,
        animation: false,
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false }
        },
        scales: {
          x: { display: false },
          y: { display: false }
        }
      }
    });
  }

  // 3. Admin Dashboard Charts (index.html)
  drawSparkline("spark1", [12, 18, 15, 22, 19, 25], "#2563eb");
  drawSparkline("spark2", [10, 14, 20, 24, 28, 34], "#0d9488");
  drawSparkline("spark3", [2, 3, 3, 5, 6, 7], "#0284c7");
  drawSparkline("spark4", [45, 58, 62, 74, 81, 89], "#d97706");
  drawSparkline("widgetSpark", [12, 18, 15, 22, 19, 25], "#2563eb");

  var enrollmentCanvas = document.getElementById("enrollmentChart");
  if (enrollmentCanvas && typeof Chart !== "undefined") {
    new Chart(enrollmentCanvas, {
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        datasets: [
          {
            type: "bar",
            label: "Completion",
            data: [52, 58, 64, 70, 76, 82, 74, 68, 72, 75, 71, 69],
            backgroundColor: "#0d9488",
            borderRadius: 4,
            barPercentage: 0.45
          },
          {
            type: "line",
            label: "Enrollment",
            data: [68, 74, 82, 96, 92, 108, 98, 90, 95, 102, 94, 92],
            borderColor: "#2563eb",
            backgroundColor: "#2563eb",
            tension: 0.25,
            pointRadius: 3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true, max: 120 }
        }
      }
    });
  }

  // 4. School Dashboard Charts (school-dashboard.html)
  var overviewCanvas = document.getElementById("schoolOverviewChart");
  if (overviewCanvas && typeof Chart !== "undefined") {
    new Chart(overviewCanvas, {
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
        datasets: [
          {
            type: "bar",
            label: "Fee Collection ($k)",
            data: [42, 45, 44, 48, 50, 46, 49, 48],
            backgroundColor: "#2563eb",
            borderRadius: 4,
            barPercentage: 0.5
          },
          {
            type: "line",
            label: "Attendance (%)",
            data: [91, 93, 92, 95, 94, 93, 96, 94.5],
            borderColor: "#0d9488",
            backgroundColor: "#0d9488",
            tension: 0.3,
            pointRadius: 3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true, max: 100 }
        }
      }
    });
  }

  var deptCanvas = document.getElementById("departmentChart");
  if (deptCanvas && typeof Chart !== "undefined") {
    new Chart(deptCanvas, {
      type: "doughnut",
      data: {
        labels: ["Science", "Commerce", "Arts"],
        datasets: [{
          data: [48, 30, 22],
          backgroundColor: ["#2563eb", "#0d9488", "#d97706"],
          borderWidth: 2,
          borderColor: "#ffffff"
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "65%",
        plugins: {
          legend: { position: "bottom" }
        }
      }
    });
  }

  // 5. Teacher Dashboard Chart (teacher-dashboard.html)
  var teacherActivityCanvas = document.getElementById("teacherActivityChart");
  if (teacherActivityCanvas && typeof Chart !== "undefined") {
    new Chart(teacherActivityCanvas, {
      data: {
        labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6"],
        datasets: [
          {
            type: "bar",
            label: "Teaching Hours",
            data: [18, 22, 20, 24, 21, 25],
            backgroundColor: "#0d9488",
            borderRadius: 4,
            barPercentage: 0.48
          },
          {
            type: "line",
            label: "Quiz Avg (%)",
            data: [78, 81, 80, 85, 84, 88],
            borderColor: "#2563eb",
            backgroundColor: "#2563eb",
            tension: 0.3,
            pointRadius: 3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true, max: 100 }
        }
      }
    });
  }

  // 6. Student Dashboard Chart (student-dashboard.html)
  var studentStudyCanvas = document.getElementById("studentStudyChart");
  if (studentStudyCanvas && typeof Chart !== "undefined") {
    new Chart(studentStudyCanvas, {
      data: {
        labels: ["Mar", "Apr", "May", "Jun", "Jul", "Aug"],
        datasets: [
          {
            type: "bar",
            label: "Study Hours",
            data: [10, 12, 11, 14, 15, 13],
            backgroundColor: "#2563eb",
            borderRadius: 4,
            barPercentage: 0.48
          },
          {
            type: "line",
            label: "Test Score (%)",
            data: [82, 85, 84, 88, 91, 89],
            borderColor: "#0d9488",
            backgroundColor: "#0d9488",
            tension: 0.3,
            pointRadius: 3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true, max: 100 }
        }
      }
    });
  }
});