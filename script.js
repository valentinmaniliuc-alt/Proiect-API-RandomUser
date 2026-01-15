const btn = document.getElementById('btn-generate');
const nameText = document.getElementById('user-name');
const userImg = document.getElementById('user-img');

btn.addEventListener('click', () => {
    fetch('https://randomuser.me/api/')
        .then(response => response.json())
        .then(data => {
            const user = data.results[0];
            nameText.innerText = `${user.name.first} ${user.name.last}`;
            userImg.src = user.picture.large;
        });
});