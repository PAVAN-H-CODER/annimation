// Load stored data
let points = localStorage.getItem("points") || 0;
let goals = localStorage.getItem("goals") || 0;
let tasks = localStorage.getItem("tasks") || 0;

updateUI();

// Add activity
function addData() {
    points = Number(points) + 10;
    goals = Number(goals) + 1;
    tasks = Number(tasks) + 2;

    localStorage.setItem("points", points);
    localStorage.setItem("goals", goals);
    localStorage.setItem("tasks", tasks);

    updateUI();
    updateChart();
}

// Update UI
function updateUI() {
    document.getElementById("points").innerText = points;
    document.getElementById("goals").innerText = goals;
    document.getElementById("tasks").innerText = tasks;
}

// Navigation
function showSection(id) {
    document.querySelectorAll(".section").forEach(sec => sec.classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

// Dark Mode
function toggleMode() {
    document.body.classList.toggle("dark");
}

// Chart
let chart;

function updateChart() {
    const ctx = document.getElementById("myChart");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ["Points", "Goals", "Tasks"],
            datasets: [{
                label: "Performance",
                data: [points, goals, tasks]
            }]
        }
    });
}

// Init chart
updateChart();