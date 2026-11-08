const socket = io();
const targetEl = document.getElementById('target');
const playersListEl = document.getElementById('players-list');

// Kliknutí na tečku odešle požadavek na server
targetEl.addEventListener('click', () => {
    socket.emit('score-point');
});

// Přijetí aktualizovaných dat ze serveru
socket.on('update-game', (data) => {
    // 1. Přesuneme tečku na novou pozici
    targetEl.style.left = data.target.x + 'px';
    targetEl.style.top = data.target.y + 'px';

    // 2. Vykreslíme žebříček všech hráčů
    playersListEl.innerHTML = ''; // Vyčistíme starý seznam
    
    for (let id in data.players) {
        let player = data.players[id];
        let li = document.createElement('li');
        
        // Pokud je to moje ID, zvýrazníme to
        if (id === socket.id) {
            li.innerHTML = `<strong>${player.name} (Ty): ${player.score} bodů</strong>`;
        } else {
            li.innerHTML = `${player.name}: ${player.score} bodů`;
        }
        
        playersListEl.appendChild(li);
    }
});