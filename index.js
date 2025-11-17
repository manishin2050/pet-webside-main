
        
        function createPetCard(pet, index) {
            const isLost = pet.pageType === 'lost';
            const statusText = isLost ? `Lost on: ${pet.dateLost}` : `Found on: ${pet.dateFound}`;
            const location = isLost ? pet.lostLocation : pet.foundLocation;

            
            const descriptionSnippet = pet.description.length > 80 
                ? pet.description.substring(0, 80) + '...' 
                : pet.description;

            return `
                <div class="pet-card ${isLost ? 'lost' : 'found'}">
                    <div class="pet-image" style="background-image: url('${pet.imageURL || 'placeholder-pet.jpg'}');"></div>
                    <div class="pet-info">
                        <h3>${pet.petName || 'Unknown Pet'}</h3>
                        <p class="status">${statusText}</p>
                        <p><strong>Type:</strong> ${pet.petType} - <strong>Breed:</strong> ${pet.breed}</p>
                        <p><strong>Location:</strong> ${location}</p>
                        <p class="description">${descriptionSnippet}</p>
                        <a href="#" class="view-details-btn">View Details</a>
                    </div>
                </div>
            `;
        }

      
        function loadPets() {
            const lostPetsGrid = document.getElementById('lost-pets-grid');
            const foundPetsGrid = document.getElementById('found-pets-grid');
            
           
            lostPetsGrid.innerHTML = '';
            foundPetsGrid.innerHTML = '';

          
            const lostPets = JSON.parse(localStorage.getItem('lostPets') || '[]');
            const foundPets = JSON.parse(localStorage.getItem('foundPets') || '[]');
            
            
            if (lostPets.length > 0) {
                lostPets.slice(0, 4).forEach((pet, index) => {
                    lostPetsGrid.innerHTML += createPetCard(pet, index);
                });
            } else {
                lostPetsGrid.innerHTML = '<div class="pet-card placeholder">😔 No recently reported lost pets.</div>';
            }

         
            if (foundPets.length > 0) {
                foundPets.slice(0, 4).forEach((pet, index) => {
                    foundPetsGrid.innerHTML += createPetCard(pet, index);
                });
            } else {
                foundPetsGrid.innerHTML = '<div class="pet-card placeholder">🎉 No recently reported found pets.</div>';
            }
        }

        document.addEventListener('DOMContentLoaded', () => {
            loadPets();

            const hamburger = document.querySelector('.hamburger-menu');
            const navLinks = document.querySelector('.nav-links');

            hamburger.addEventListener('click', () => {
                navLinks.classList.toggle('nav-active');
            });
        });

    