document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('foundPetForm');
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
        breedDropdown.innerHTML = '<option value="">Select Breed</option>';

        if (selectedType in breeds) {
            breeds[selectedType].forEach(breed => {
                const opt = new Option(breed, breed);
                breedDropdown.add(opt);
            });
            breedGroup.style.display = 'block';
            breedDropdown.required = true;
        } else {
            breedGroup.style.display = 'none';
            breedDropdown.required = false;
        }
    }

   
    function toggleCustom(dropdown, group, input) {
        if (dropdown.value === 'Other') {
            group.style.display = "block";
            input.required = true;
        } else {
            group.style.display = "none";
            input.required = false;
            input.value = "";
        }
    }

    petType.addEventListener('change', updateBreedDropdown);
    colorDropdown.addEventListener('change', () =>
        toggleCustom(colorDropdown, customColorGroup, customColorInput)
    );
    sizeDropdown.addEventListener('change', () =>
        toggleCustom(sizeDropdown, customSizeGroup, customSizeInput)
    );

   
    document.getElementById('dateFound').max =
        new Date().toISOString().split("T")[0];

  
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

       
        form.querySelectorAll('input[required], select[required], textarea[required]').forEach(field => {
            if (field.closest(".conditional-input") &&
                field.closest(".conditional-input").style.display === "none") {
                return;
            }

            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = "red";
            } else {
                field.style.borderColor = "";
            }
        });

    
        const phoneRegex = /^\d{10}$/;
        const contactValue = contactNumber.value.trim();

        contactError.textContent = "";
        if (!phoneRegex.test(contactValue)) {
            isValid = false;
            contactError.textContent = "Contact number must be 10 digits.";
            contactNumber.style.borderColor = "red";
        } else {
            contactNumber.style.borderColor = "";
        }


        if (!petImageInput.files.length) {
            isValid = false;
            petImageInput.style.borderColor = "red";
        }

        if (!isValid) {
            alert("Please correct errors before submitting.");
            return;
        }

    
        const reader = new FileReader();
        reader.onload = function (event) {
            const petData = {
                pageType: "found",
                id: Date.now(),

                petName: form.petName.value.trim(),
                petType: form.petType.value,
                breed: (form.breed.value === "Other" && form.customBreed) ? form.customBreed.value : form.breed.value,
                color: form.color.value === "Other" ? customColorInput.value.trim() : form.color.value,
                size: form.size.value === "Other" ? customSizeInput.value.trim() : form.size.value,
                gender: form.gender.value,
                dateFound: form.dateFound.value,
                foundLocation: form.foundLocation.value.trim(),
                description: form.description.value.trim(),
                contactNumber: contactValue,
                imageURL: event.target.result
            };

            const foundPets = JSON.parse(localStorage.getItem("foundPets") || "[]");
            foundPets.unshift(petData);
            localStorage.setItem("foundPets", JSON.stringify(foundPets));

            alert("✅ Found Pet Submitted Successfully!");
            window.location.href = "index.html";
        };

        reader.readAsDataURL(petImageInput.files[0]);
    });

    updateBreedDropdown();
});
