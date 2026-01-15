const btnRefresh = document.getElementById('btn-refresh');
const userAvatar = document.getElementById('user-avatar');

// Elemente din tabel
const cellGender = document.getElementById('cell-gender');
const cellLocation = document.getElementById('cell-location');
const cellPhone = document.getElementById('cell-phone');
const cellNat = document.getElementById('cell-nat');

async function getDetailedUser() {
    console.log("Inițiere fetch..."); // LOG 1
    
    try {
        const response = await fetch('https://randomuser.me/api/');
        
        if (!response.ok) {
            throw new Error("Eroare la comunicarea cu serverul");
        }

        const data = await response.json();
        const user = data.results[0];

        // 1. Actualizăm imaginea prima (cerință specifică)
        userAvatar.src = user.picture.large;
        
        // 2. Populăm celulele din tabel
        cellGender.innerText = user.gender === 'male' ? 'Masculin' : 'Feminin';
        cellLocation.innerText = `${user.location.city}, ${user.location.country}`;
        cellPhone.innerText = user.phone;
        cellNat.innerText = user.nat;

        console.log("Date procesate pentru tabel", user); // LOG 2

    } catch (error) {
        console.error("Eroare la preluare:", error.message); // LOG 3
        alert("Nu am putut încărca datele. Te rugăm să verifici conexiunea la internet.");
    }
}

// Ascultător pentru buton
btnRefresh.addEventListener('click', getDetailedUser);

// Opțional: Încărcăm un utilizator automat la prima deschidere a paginii
window.addEventListener('DOMContentLoaded', getDetailedUser);