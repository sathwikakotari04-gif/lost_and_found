// script.js

function openVerification() {
    document.getElementById("verifyModal").style.display = "block";
}

function closeVerification() {
    document.getElementById("verifyModal").style.display = "none";
}

function submitClaim() {
    const answer = document.getElementById("claimAnswer").value;
    const statusMsg = document.getElementById("statusMsg");

    if (answer.trim().length < 3) {
        alert("Please provide a more detailed description.");
        return;
    }

    // Simulate API Call
    document.querySelector(".verification-box").style.opacity = "0.5";
    document.querySelector(".submit-btn").disabled = true;
    document.querySelector(".submit-btn").innerText = "Sending...";

    setTimeout(() => {
        statusMsg.classList.remove("hidden");
        statusMsg.innerText = "Claim request sent! The finder will review your answer. You will be notified if it matches.";
        
        // In a real app, you'd save 'answer' to your DB for the finder to see.
    }, 1500);
}

// Close modal if user clicks outside of it
window.onclick = function(event) {
    let modal = document.getElementById("verifyModal");
    if (event.target == modal) {
        closeVerification();
    }
}