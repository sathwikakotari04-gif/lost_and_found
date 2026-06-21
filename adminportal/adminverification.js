// 1. User Side: Convert image to a string so it can be 'sent'
function previewImage() {
    const file = document.getElementById('imageUpload').files[0];
    const reader = new FileReader();

    reader.onloadend = function() {
        // This 'reader.result' is the image data
        document.getElementById('preview').src = reader.result;
        document.getElementById('preview').style.display = "block";
        
        // In a real app, you send 'reader.result' to your database
        console.log("Image Data Ready:", reader.result);
    }

    if (file) {
        reader.readAsDataURL(file);
    }
}

// 2. Admin Side: Display the image from the database
function displayImageForAdmin(imageDataFromDatabase) {
    const adminImg = document.getElementById('adminViewImage');
    adminImg.src = imageDataFromDatabase; // This sets the source to the uploaded file
}

function resolveClaim(cardId) {
    // 1. Find the specific claim card
    const card = document.getElementById(cardId);
    
    // 2. Add a fade-out effect (Optional but looks nice)
    card.style.opacity = "0";
    card.style.transition = "0.3s";

    // 3. Wait for the fade, then remove it and check the list
    setTimeout(() => {
        card.remove(); 
        checkEmptyState();
    }, 300);
}

function checkEmptyState() {
    const claimsList = document.getElementById('claimsList');
    const emptyMessage = document.getElementById('emptyMessage');

    // If there are no more 'admin-card' divs left inside the list
    if (claimsList.querySelectorAll('.admin-card').length === 0) {
        emptyMessage.style.display = "block"; // Show "No requests"
    }
}