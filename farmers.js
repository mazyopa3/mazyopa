document.addEventListener('DOMContentLoaded', () => {
    const farmerListDiv = document.getElementById('farmer-list');

    // --- Mock Farmer Data ---
    const farmers = [
        {
            id: 1,
            name: 'Savenda',
            location: 'Lusaka Province',
            banner: 'https://savendagroup.com/divisions/savenda', // Farm field
            profilePic: '', // Random user avatar
            description: 'Specializing in organic tomatoes and leafy greens, Chibesa Farms is dedicated to sustainable agriculture and delivering the freshest produce to your table.'
        },
        {
            id: 2,
            name: 'Green Fields Co-op',
            location: 'Central Province',
            banner: 'https://images.unsplash.com/photo-1582236940809-5a557a26f43e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80', // Maize field
            profilePic: 'https://randomuser.me/api/portraits/women/44.jpg',
            description: 'A collective of smallholder farmers focused on high-quality maize, groundnuts, and pulses. We use traditional methods combined with modern insights for optimal yield.'
        },
        {
            id: 3,
            name: 'Mwape Vegetables',
            location: 'Copperbelt Province',
            banner: 'https://images.unsplash.com/photo-1629851694212-094d0e6b8a24?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80', // Vegetable crop
            profilePic: 'https://randomuser.me/api/portraits/men/50.jpg',
            description: 'Mwape Vegetables brings you a variety of garden eggs, okra, and other indigenous vegetables. Grown with passion and commitment to fresh, healthy eating.'
        },
        {
            id: 4,
            name: 'Sunshine Orchards',
            location: 'Southern Province',
            banner: 'https://images.unsplash.com/photo-1580227181057-08b534449832?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80', // Fruit orchard
            profilePic: 'https://randomuser.me/api/portraits/women/62.jpg',
            description: 'Producer of premium Hass avocados and other seasonal fruits. Our orchards are nestled in the sunny landscapes of Southern Province, ensuring naturally sweet and flavorful produce.'
        }
    ];

    // --- Function to display farmers ---
    function displayFarmers() {
        farmerListDiv.innerHTML = ''; // Clear existing content
        farmers.forEach(farmer => {
            const farmerCard = document.createElement('div');
            farmerCard.classList.add('farmer-card');
            farmerCard.dataset.farmerId = farmer.id;

            farmerCard.innerHTML = `
                <img src="${farmer.banner}" alt="${farmer.name} Banner" class="farmer-banner">
                <img src="${farmer.profilePic}" alt="${farmer.name} Profile" class="farmer-profile-pic">
                <h3>${farmer.name}</h3>
                <p class="location">${farmer.location}</p>
                <p>${farmer.description}</p>
                <button class="view-farm-btn">View Farm Products</button>
            `;
            farmerListDiv.appendChild(farmerCard);
        });
    }

    // --- Event Listener for "View Farm Products" button (Placeholder) ---
    farmerListDiv.addEventListener('click', (event) => {
        if (event.target.classList.contains('view-farm-btn')) {
            const farmerId = parseInt(event.target.closest('.farmer-card').dataset.farmerId);
            const farmerName = event.target.closest('.farmer-card').querySelector('h3').textContent;
            alert(`Navigating to ${farmerName}'s product page! (Farmer ID: ${farmerId})`);
            // In a real application, you'd navigate to a specific farmer's product listing:
            // window.location.href = `products.html?farmerId=${farmerId}`;
        }
    });

    // Initial load
    displayFarmers();
});


