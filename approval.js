// Sample Data representing claims waiting for Admin approval
let pendingClaims = [
    {
        id: 101,
        itemName: "Blue iPhone 13",
        finderSecret: "Cracked screen protector",
        claimantAnswer: "The screen has a small crack on the top right.",
        status: "Pending"
    }
];

function processClaim(id, decision) {
    const claimIndex = pendingClaims.findIndex(c => c.id === id);
    
    if (decision === 'approve') {
        console.log("Item Approved based on matching description.");
        alert("Claim Approved! The owner has been notified.");
        // Logic to move item to 'Reunited' status
    } else {
        console.log("Item Rejected.");
        alert("Claim Rejected. Reason: Insufficient proof.");
    }

    // Task 2: Hide the item from the list after the decision
    document.getElementById(`claim-card-${id}`).style.display = "none";
    
    // Check if any requests are left
    checkForEmptyQueue();
}

function checkForEmptyQueue() {
    const cards = document.querySelectorAll('.admin-card');
    let visibleCards = 0;
    cards.forEach(card => {
        if (card.style.display !== 'none') visibleCards++;
    });

    if (visibleCards === 0) {
        document.getElementById('no-request-msg').style.display = "block";
    }
}