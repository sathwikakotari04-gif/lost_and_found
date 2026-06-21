document.addEventListener('DOMContentLoaded', () => {
    setGreeting();
    renderItems(itemsData); // Initial render
});

const itemsData = [
    {
        id: 'item1',
        name: 'Blue iPhone 13',
        category: 'electronics',
        type: 'Lost',
        location: 'Library, 2nd Floor',
        description: 'Navy blue iPhone 13 with a cracked screen protector. Has a sticker of a cat on the back.',
        date: '2023-10-25',
        imageUrl: 'https://via.placeholder.com/150/2f80ed/FFFFFF?text=iPhone' // Example image URL
    },
    {
        id: 'item2',
        name: 'Leather Wallet',
        category: 'wallets',
        type: 'Found',
        location: 'Cafeteria Entrance',
        description: 'Dark brown leather bifold wallet. Contains various cards and a small amount of cash.',
        date: '2023-10-24',
        imageUrl: 'https://via.placeholder.com/150/8B4513/FFFFFF?text=Wallet' // Example image URL
    },
    {
        id: 'item3',
        name: 'Small Terrier Dog',
        category: 'pets',
        type: 'Lost',
        location: 'Central Park',
        description: 'White and brown terrier, small size, wearing a red collar with tags. Name: "Buddy".',
        date: '2023-10-23',
        imageUrl: 'https://via.placeholder.com/150/FFD700/000000?text=Buddy' // Example image URL
    },
    {
        id: 'item4',
        name: 'Black Backpack',
        category: 'bags',
        type: 'Found',
        location: 'Gym Locker Room',
        description: 'Standard black backpack, possibly with a university logo. Found near locker #34.',
        date: '2023-10-22',
        imageUrl: 'https://via.placeholder.com/150/000000/FFFFFF?text=Backpack' // Example image URL
    },
    {
        id: 'item5',
        name: 'Silver Ring',
        category: 'jewelry',
        type: 'Lost',
        location: 'University Garden',
        description: 'Plain silver ring, possibly an engagement ring. Sentimental value.',
        date: '2023-10-21',
        imageUrl: 'https://via.placeholder.com/150/C0C0C0/000000?text=Ring' // Example image URL
    },
];

function setGreeting() {
    const greetingElement = document.getElementById('greeting');
    const hour = new Date().getHours();
    let greetingText = 'Welcome back, User!';

    if (hour < 12) {
        greetingText = 'Good morning, User!';
    } else if (hour < 18) {
        greetingText = 'Good afternoon, User!';
    } else {
        greetingText = 'Good evening, User!';
    }
    greetingElement.textContent = greetingText;
}

function renderItems(itemsToRender) {
    const itemFeed = document.getElementById('item-feed');
    itemFeed.innerHTML = ''; // Clear existing items

    if (itemsToRender.length === 0) {
        itemFeed.innerHTML = '<p style="text-align: center; color: #777; font-size: 1.1em; padding: 20px;">No items match your search or filter.</p>';
        return;
    }

    itemsToRender.forEach(item => {
        const itemCard = document.createElement('div');
        itemCard.className = 'item-card';
        itemCard.innerHTML = `
            <img src="${item.imageUrl}" alt="${item.name}" class="item-image">
            <div class="item-details">
                <h3>${item.name}</h3>
                <p class="item-location"><strong>Location:</strong> ${item.location}</p>
                <p class="item-description">${item.description}</p>
                <div class="item-meta">
                    <span class="item-type ${item.type.toLowerCase()}">${item.type}</span>
                    <span class="item-date">Date: ${item.date}</span>
                </div>
            </div>
        `;
        itemFeed.appendChild(itemCard);
    });
}

function filterItems() {
    const searchTerm = document.getElementById('itemSearch').value.toLowerCase();
    const activeTab = document.querySelector('.tab-link.active').dataset.tab || 'browse';

    let filtered = itemsData.filter(item =>
        item.name.toLowerCase().includes(searchTerm) ||
        item.category.toLowerCase().includes(searchTerm) ||
        item.location.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
    );

    // Apply tab filtering
    if (activeTab === 'my-lost') {
        // In a real app, you'd filter by current user's ID
        filtered = filtered.filter(item => item.type === 'Lost');
    } else if (activeTab === 'my-found') {
        // In a real app, you'd filter by current user's ID
        filtered = filtered.filter(item => item.type === 'Found');
    }

    renderItems(filtered);
}

function switchTab(event, tabName) {
    // Remove 'active' from all tab links
    document.querySelectorAll('.tab-link').forEach(link => link.classList.remove('active'));

    // Add 'active' to the clicked tab link
    event.currentTarget.classList.add('active');
    
    // In case of dropdown, make sure parent tab link is active too if needed
    if(event.currentTarget.closest('.dropdown')) {
        event.currentTarget.closest('.dropdown').querySelector('.tab-link').classList.add('active');
    }

    // You can add logic here to load items specific to 'my-lost', 'my-found' etc.
    // For now, we'll just re-filter based on the tab's implied context
    filterItems();
}


// --- Modal & Form Logic ---
function toggleModal() {
    const modal = document.getElementById('report-modal');
    modal.classList.toggle('hidden');
    // Reset form when opening/closing
    if (modal.classList.contains('hidden')) {
        document.getElementById('report-form').reset();
        document.getElementById('imagePreview').src = "#";
        document.getElementById('imagePreview').classList.add('hidden');
    }
}

// IMAGE INTEGRATION START (Modal Upload Preview)
function previewUploadImage(event) {
    const reader = new FileReader();
    reader.onload = function(){
        const output = document.getElementById('imagePreview');
        output.src = reader.result;
        output.classList.remove('hidden');
    };
    if (event.target.files[0]) {
        reader.readAsDataURL(event.target.files[0]);
    } else {
        document.getElementById('imagePreview').src = "#";
        document.getElementById('imagePreview').classList.add('hidden');
    }
}
// IMAGE INTEGRATION END

function handleFormSubmit(event) {
    event.preventDefault(); // Prevent default form submission

    const itemName = document.getElementById('itemName').value;
    const itemCategory = document.getElementById('itemCategory').value;
    const itemType = document.querySelector('input[name="type"]:checked').value;
    const itemLocation = document.getElementById('itemLocation').value;
    const itemDescription = document.getElementById('itemDescription').value;
    const itemImageFile = document.getElementById('itemImageUpload').files[0]; // Get the file object

    let imageUrl = 'https://via.placeholder.com/150/CCCCCC/000000?text=No+Image'; // Default placeholder

    // In a real application, you would:
    // 1. Upload itemImageFile to a server (e.g., Firebase Storage, AWS S3)
    // 2. Get the hosted URL of the uploaded image
    // 3. Use that URL here

    // For demonstration, if an image is selected, we'll use a generic placeholder
    // In production, `imageUrl` would come from the server after upload.
    if (itemImageFile) {
        // You'd typically get a real URL from your backend after upload
        // For this frontend-only example, we'll just use a generic image.
        // Or, if you want to display the uploaded image immediately (frontend only), 
        // you'd convert it to a Data URL here as well and pass it to the new item.
        // For simplicity, we'll stick to a placeholder for new items.
        console.log("Image file selected:", itemImageFile.name);
        // If you actually wanted to use the data URL for a new item immediately:
        // const reader = new FileReader();
        // reader.onload = function(e) {
        //     imageUrl = e.target.result; // This would be the base64 string
        //     addNewItem(itemName, itemCategory, itemType, itemLocation, itemDescription, imageUrl);
        // };
        // reader.readAsDataURL(itemImageFile);
    }

    // Create a new item object
    const newItem = {
        id: 'item' + (itemsData.length + 1), // Simple unique ID
        name: itemName,
        category: itemCategory,
        type: itemType,
        location: itemLocation,
        description: itemDescription,
        date: new Date().toISOString().slice(0, 10), // Current date
        imageUrl: imageUrl // Use the generated/default image URL
    };

    // Add the new item to your data array (in a real app, this goes to a database)
    itemsData.push(newItem);

    // Re-render the items list
    renderItems(itemsData);

}