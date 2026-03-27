// WHAT WE OFFER
function showDetails(type) {
    let content = "";

    if (type === "academics") {
        content = `<div class="detail-card">
        <h3>Academics</h3>
        <p>Modern teaching and curriculum.</p></div>`;
    }

    else if (type === "placements") {
        content = `<div class="detail-card">
        <h3>Placements</h3>
        <p>Top companies hire students.</p></div>`;
    }

    else if (type === "research") {
        content = `<div class="detail-card">
        <h3>Research</h3>
        <p>Innovation and projects.</p></div>`;
    }

    else if (type === "campus") {
        content = `<div class="detail-card">
        <h3>Campus Life</h3>
        <p>Clubs and activities.</p></div>`;
    }

    else if (type === "facilities") {
        content = `<div class="detail-card">
        <h3>Facilities</h3>
        <p>Modern infrastructure.</p></div>`;
    }

    document.getElementById("details").innerHTML = content;
}

// SEARCH
function searchDept() {
    let input = document.getElementById("searchBox").value.toLowerCase();
    let items = document.querySelectorAll(".dept-item");

    items.forEach(item => {
        let name = item.getAttribute("data-name");
        item.style.display = name.includes(input) ? "block" : "none";
    });
}

// DEPARTMENT DETAILS
function showDept(dept) {
    let content = "";

    if (dept === "cse") {
        content = `<div class="detail-card">
        <h3>Computer Science</h3>
        <p>AI, Software, Data Science</p></div>`;
    }

    else if (dept === "ece") {
        content = `<div class="detail-card">
        <h3>Electronics</h3>
        <p>Communication & circuits</p></div>`;
    }

    else if (dept === "mech") {
        content = `<div class="detail-card">
        <h3>Mechanical</h3>
        <p>Machines & design</p></div>`;
    }

    document.getElementById("deptDetails").innerHTML = content;
}
// SEARCH FUNCTION
function searchDept() {
    let input = document.getElementById("searchBox").value.toLowerCase();
    let items = document.querySelectorAll(".dept-item");

    items.forEach(item => {
        let name = item.getAttribute("data-name");
        item.style.display = name.includes(input) ? "block" : "none";
    });
}

// SHOW DETAILS
function showDept(dept) {
    let content = "";

    if (dept === "cse") {
        content = `
        <div class="detail-card">
        <h3>💻 Computer Science</h3>
        <p><b>About:</b> Focus on AI, software and data science.</p>
        <p><b>Programs:</b> B.E, M.Tech</p>
        <p><b>Faculty:</b> Experienced professors</p>
        <p><b>Labs:</b> AI Lab, Cloud Lab</p>
        <p><b>Contact:</b> HOD - Dr. Sharma</p>
        </div>`;
    }

    else if (dept === "ece") {
        content = `
        <div class="detail-card">
        <h3>📡 Electronics</h3>
        <p><b>About:</b> Communication and embedded systems</p>
        <p><b>Labs:</b> VLSI Lab</p>
        <p><b>Contact:</b> HOD - Dr. Rao</p>
        </div>`;
    }

    else if (dept === "mech") {
        content = `
        <div class="detail-card">
        <h3>⚙️ Mechanical</h3>
        <p><b>About:</b> Core engineering and design</p>
        <p><b>Labs:</b> Thermal Lab</p>
        <p><b>Contact:</b> HOD - Dr. Kumar</p>
        </div>`;
    }

    document.getElementById("deptDetails").innerHTML = content;
}