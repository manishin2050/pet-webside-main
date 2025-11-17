document.addEventListener('DOMContentLoaded', () => {
            const form = document.getElementById('lostPetForm');
            const petType = document.getElementById('petType');
            const breedGroup = document.getElementById('breedGroup');
            const breedDropdown = document.getElementById('breed');
            const colorDropdown = document.getElementById('color');
            const customColorGroup = document.getElementById('customColorGroup');
            const customColorInput = document.getElementById('customColor');
            const sizeDropdown = document.getElementById('size');
            const customSizeGroup = document.getElementById('customSizeGroup');
            const customSizeInput = document.getElementById('customSize');
            const contactNumber = document.getElementById('contactNumber');
            const contactError = document.getElementById('contactError');
            const petImageInput = document.getElementById('petImage');
            
           
            const breeds = {
                Dog: ['Labrador', 'Beagle', 'German Shepherd', 'Poodle', 'Golden Retriever', 'Other'],
                Cat: ['Persian', 'Siamese', 'Maine Coon', 'Ragdoll', 'Sphynx', 'Other']
            };

        
            function updateBreedDropdown() {
                const selectedType = petType.value;
                breedDropdown.innerHTML = '<option value="">Select Breed</option>'; // Reset
                
                if (selectedType in breeds) {
                    breeds[selectedType].forEach(breed => {
                        const option = new Option(breed, breed);
                        breedDropdown.add(option);
                    });
                    breedGroup.style.display = 'block';
                    breedDropdown.required = true;
                } else {
                    breedGroup.style.display = 'none';
                    breedDropdown.required = false;
                }
            }
            
            function toggleCustomInput(dropdown, customGroup, customInput) {
                if (dropdown.value === 'Other') {
                    customGroup.style.display = 'block';
                    customInput.required = true;
                } else {
                    customGroup.style.display = 'none';
                    customInput.required = false;
                    customInput.value = ''; 
                }
            }

            petType.addEventListener('change', updateBreedDropdown);
            colorDropdown.addEventListener('change', () => toggleCustomInput(colorDropdown, customColorGroup, customColorInput));
            sizeDropdown.addEventListener('change', () => toggleCustomInput(sizeDropdown, customSizeGroup, customSizeInput));

            document.getElementById('dateLost').max = new Date().toISOString().split("T")[0];

            
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                let isValid = true;

                
                form.querySelectorAll('input[required], select[required], textarea[required]').forEach(field => {
                    
                    if (field.closest('.conditional-input') && field.required && field.closest('.conditional-input').style.display === 'none') {
                        return; 
                    }
                    if (!field.value) {
                        isValid = false;
                        field.style.borderColor = 'red';
                    } else {
                        field.style.borderColor = '';
                    }
                });

            
                const contactValue = contactNumber.value.trim();
                const phoneRegex = /^\d{10}$/;
                contactError.textContent = '';
                if (!phoneRegex.test(contactValue)) {
                    isValid = false;
                    contactNumber.style.borderColor = 'red';
                    contactError.textContent = 'Contact number must be exactly 10 digits.';
                } else {
                    contactNumber.style.borderColor = '';
                }

                
                if (petImageInput.files.length === 0) {
                    isValid = false;
                    petImageInput.style.borderColor = 'red';
                }

                if (!isValid) {
                    alert('Please complete all mandatory fields (marked with *) and correct any errors before submitting.');
                    return;
                }

               
                const reader = new FileReader();
                reader.onload = function(event) {
                    const petData = {
                        
                        pageType: 'lost', 
                        id: Date.now(),

                        
                        petName: form.petName.value.trim(),
                        petType: form.petType.value,
                        
                        breed: (form.breed.value === 'Other' && form.customBreed) ? form.customBreed.value : form.breed.value,
                        color: form.color.value === 'Other' ? customColorInput.value.trim() : form.color.value,
                        size: form.size.value === 'Other' ? customSizeInput.value.trim() : form.size.value,
                        gender: form.gender.value,
                        dateLost: form.dateLost.value,
                        lostLocation: form.lostLocation.value.trim(),
                        description: form.description.value.trim(),
                        microchipID: form.microchipID.value.trim(),
                        contactNumber: contactValue,
                        imageURL: event.target.result 
                    };
                    const lostPets = JSON.parse(localStorage.getItem('lostPets') || '[]');
                    lostPets.unshift(petData); 
                    localStorage.setItem('lostPets', JSON.stringify(lostPets));

                
                    alert('✅ Lost Pet Report Submitted Successfully! Redirecting to Home.');
                    window.location.href = 'index.html';
                };

                
                reader.readAsDataURL(petImageInput.files[0]);
            });
            
            
            updateBreedDropdown();
        });