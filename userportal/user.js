// MOCK DATA
const items = [
    { name: "Blue Leather Wallet", status: "searching", loc: "Central Library", desc: "Contains ID and student card.", owner: "user" },
    { name: "Casio Digital Watch", status: "found", loc: "Science Block", desc: "Found on a desk in Room 204.", owner: "other" },
    { name: "iPhone 13 - Red", status: "searching", loc: "Gym Hall", desc: "Lost during evening workout.", owner: "user" },
    { name: "House Keys", status: "found", loc: "Cafeteria", desc: "Keyring with a small teddy bear.", owner: "user" }
];

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    updateGreeting(false, "John"); // Change to true for new user
    renderFeed('browse');
});

function updateGreeting(isNew, name) {
    const greeting = document.getElementById('greeting');
    greeting.innerText = isNew ? `Welcome, ${name}!` : `Welcome back, ${name}!`;
}


// TAB SWITCHING
function switchTab(event, type) {
    document.querySelectorAll('.tab-link').forEach(t => t.classList.remove('active'));
    if (event.target.classList.contains('tab-link')) {
        event.target.classList.add('active');
    }
    renderFeed(type);
}

// RENDER FEED
function renderFeed(filter) {
    const feed = document.getElementById('item-feed');
    feed.innerHTML = "";
    
    let filteredData = items;
    if (filter === 'my-lost') filteredData = items.filter(i => i.owner === 'user' && i.status === 'searching');
    if (filter === 'my-found') filteredData = items.filter(i => i.owner === 'user' && i.status === 'found');

    filteredData.forEach(item => {
        feed.innerHTML += `
            <div class="item-card">
                <span class="badge ${item.status}">${item.status === 'searching' ? 'Searching' : 'Found'}</span>
                <h3 style="margin-bottom:10px;">${item.name}</h3>
                <p style="font-size:14px; color:#64748b; margin-bottom:5px;">📍 ${item.loc}</p>
                <p style="font-size:13px; color:#94a3b8; line-height:1.4;">${item.desc}</p>
                <button class="btn-primary" style="width:100%; margin-top:15px; font-size:12px; background:#f1f5f9; color:#0f172a;">View Details</button>
            </div>`;
    });
}

// MODAL CONTROL
function toggleModal() {
    document.getElementById('report-modal').classList.toggle('hidden');
}

function handleFormSubmit(e) {
    e.preventDefault();
    alert("Report Submitted Successfully!");
    toggleModal();
}