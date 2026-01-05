const availableList = document.getElementById('available-players');
const selectedList = document.getElementById('selected-players');
const URL = 'https://jsonplaceholder.typicode.com/users';

async function getPlayers() {
    try {
        const response = await fetch(URL);
        if (!response.ok) throw new Error("Fetch failed");
        const players = await response.json();
        players.forEach(player => {
            createPlayerElement(player.name, availableList, "Select");
        });
        } catch (err) {
        console.error(err);
    }

}

function createPlayerElement(name, parentList, buttonText) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${name}</span>
        <button class="action-btn">${buttonText}</button>`;
    parentList.appendChild(li);
    
}

document.querySelector('.column').addEventListener('click', (e) => {
    if (e.target.classList.contains('action-btn')) {
        const li = e.target.parentElement;
        const playerName = li.querySelector('span').textContent;
        
        li.remove();

        if (e.target.textContent === "Select") {
            createPlayerElement(playerName, selectedList, "remove");
        } else {
            createPlayerElement(playerName, availableList, "select");
        }
    }
});

getPlayers();
    