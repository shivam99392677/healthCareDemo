const API = "http://localhost:5000/api";

// Verify UIID
async function verify() {
    const uiid = document.getElementById("uiid").value;

    const res = await fetch(API + "/verify-uiid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uiid })
    });

    const data = await res.json();

    if (!data.valid) {
        document.getElementById("error").innerText = "Invalid UIID";
        return;
    }

    localStorage.setItem("uiid", uiid);
    window.location.href = "dashboard.html";
}

// Load Dashboard
async function loadDashboard() {
    const uiid = localStorage.getItem("uiid");

    if (!uiid) return;

    const res = await fetch(API + "/insurance/" + uiid);
    const data = await res.json();

    let html = "";

    data.policies.forEach(p => {
        html += `
  <div class="card">
    <h3>🏥 ${p.provider}</h3>
    <p>💰 Coverage: ₹${p.coverage}</p>
    <p style="color:#22c55e;">✔ Active Policy</p>
  </div>
`;
    });

    document.getElementById("userData").innerHTML = html;
}

if (window.location.pathname.includes("dashboard.html")) {
    loadDashboard();
}

// Send OTP
async function sendOTP() {
    await fetch(API + "/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile: "9999999999" })
    });

    document.getElementById("otpSection").style.display = "block";
}

// Verify OTP + Preauth
async function verifyOTP() {
    showLoader();

    const otp = document.getElementById("otp").value;

    const res = await fetch(API + "/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile: "9999999999", otp })
    });

    const data = await res.json();

    if (!data.consent) {
        hideLoader();
        alert("Invalid OTP");
        return;
    }

    const uiid = localStorage.getItem("uiid");

    const pre = await fetch(API + "/preauth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uiid })
    });

    const result = await pre.json();

    hideLoader();

    document.getElementById("result").innerHTML =
        `<h2>Approved: ₹${result.amount}</h2>`;
}

function verifyNormal() {
    const uiid = document.getElementById("uiidNormal").value;
    verifyCommon(uiid);
}

function verifyEmergency() {
    const uiid = document.getElementById("uiidEmergency").value;
    verifyCommon(uiid);
}

async function verifyCommon(uiid) {
    showLoader();

    const res = await fetch(API + "/verify-uiid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uiid })
    });

    const data = await res.json();

    hideLoader();

    if (!data.valid) {
        alert("Invalid UIID");
        return;
    }

    localStorage.setItem("uiid", uiid);
    window.location.href = "dashboard.html";
}

document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", function (e) {
        let ripple = document.createElement("span");
        ripple.classList.add("ripple");
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// SHOW LOADER
function showLoader() {
    document.getElementById("loader").classList.remove("hidden");
}

// HIDE LOADER
function hideLoader() {
    document.getElementById("loader").classList.add("hidden");
}
window.addEventListener("load", () => {
    setTimeout(() => {
        hideLoader();
    }, 800); // slight delay for smooth feel
});