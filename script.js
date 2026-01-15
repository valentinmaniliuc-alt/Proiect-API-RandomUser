const btn = document.getElementById('btn-generate');
const nameText = document.getElementById('user-name');
const emailText = document.getElementById('user-email');
const userImg = document.getElementById('user-img');

async function fetchUser() {
    console.log("Cerere trimisă către API..."); // LOG 1
    
    try {
        const response = await fetch('https://randomuser.me/api/');
        
        if (!response.ok) {
            throw new Error("Serverul nu a răspuns corect!");
        }

        const data = await response.json();
        const user = data.results[0];

        console.log("Date primite cu succes", data); // LOG 2

        // Actualizare DOM
        userImg.src = user.picture.large;
        nameText.innerText = `${user.name.first} ${user.name.last}`;
        emailText.innerText = user.email;

    } catch (error) {
        console.error("Eroare detectată: ", error.message); // LOG 3
        alert("A apărut o problemă la încărcarea datelor: " + error.message);
    }
}

btn.addEventListener('click', fetchUser);