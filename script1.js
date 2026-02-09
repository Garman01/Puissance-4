
class Puissance44 {
    rows;
    cols;
    board;
    players;
    colors;
    currentIndex;
    currentplayer;

    constructor(rows = 6, cols = 7, players = ["toto", "gab"], colors = ["red", "pink"]) {
        this.rows = rows;
        this.cols = cols;
        this.players = players.slice();
        this.colors = colors.slice();
        this.currentIndex = 0;
        this.currentplayer = this.players[this.currentIndex];

        this.board = [];
        this.plateau_initialise();
        this.gameOver = false;
        this.initControls();
        this.updateStatus();
    }

    initControls() {
        this.statusEl = document.getElementById('status');
        this.resetBtn = document.getElementById('resetBtn');
        if (this.resetBtn) {
            this.resetBtn.addEventListener('click', ()=> this.reset());
        }
    }

    updateStatus() {
        if (!this.statusEl) return;
        const which = `Joueur ${this.currentIndex+1}`;
        this.statusEl.innerText = `Au tour de : ${which} (${this.currentplayer})`;
    }

    setStatusWinner(player){
        if (!this.statusEl) return;
        const idx = this.players.indexOf(player);
        const which = (idx >= 0) ? `Joueur ${idx+1}` : player;
        this.statusEl.innerText = `Victoire ! ${which} (${player})`;
        const color = this.colors[idx] || '#fff';
        showWinPopup(player, color);
        triggerConfetti();
    }

    reset(){
        // clear model
        for (let i=0;i<this.rows;i++){
            for (let j=0;j<this.cols;j++){
                this.board[i][j] = '';
            }
        }
        // remove tokens in DOM
        document.querySelectorAll('.token').forEach(t=>t.remove());
        this.currentIndex = 0;
        this.currentplayer = this.players[this.currentIndex];
        this.gameOver = false;
        this.updateStatus();
    }

    plateau_initialise() {
        let init = document.querySelector("#game1");
        let table = document.createElement("table");
        for (let ligne = 0; ligne < this.rows; ligne++) {
            let array = [];
            let tr = document.createElement('tr');
            tr.classList.add('row');
            table.appendChild(tr);
            for (let column = 0; column < this.cols; column++) {
                let array2 = '';
                array.push(array2);
                let td = document.createElement('td');
                td.classList.add('cell');
                td.id = ligne + '-' + column;
                td.addEventListener('click', (evenement) => {
                    //crée une fonction qe j'appel ici qui vérifie si les lignes avant sont vide
                    const id = evenement.currentTarget.id;
                    console.log(id);
                    this.fill(id);
                    console.log(this.board);
                })
                tr.appendChild(td);

            }
            this.board.push(array);
        }

        console.log(this.board);
        init.appendChild(table);
    }

    plateau() {
        let jeu = document.querySelector('#game1');
        let table = document.createElement('table');
        for (let i = 0; i < this.rows; i++) {
            let tr = document.createElement('tr');
            for (let j = 0; j < this.cols; j++) {
                let td = document.createElement('td');
                td.classList.add('cell');
                tr.appendChild(td);
            }
            table.appendChild(tr);
        }
        jeu.innerHTML = '';
        jeu.appendChild(table);
    }
    fill(pos) {
        if (this.gameOver) return;
        let token = document.createElement('div');
        token.className = 'token';
        let rows = document.getElementsByClassName('row');

        const largeur = parseInt(pos.split('-')[1], 10);
        const hauteur = parseInt(pos.split('-')[0], 10);
        const placedIndex = this.currentIndex;
        const placed = this.players[placedIndex];

        if (this.board[hauteur][largeur] == '') {
            let T = hauteur;
            while (T < this.rows) {
                if (this.board[T][largeur] != "") {
                    this.board[T - 1][largeur] = placed;
                    // color
                    token.style.backgroundColor = this.colors[placedIndex] || 'red';

                    // append token to cell and animate drop
                    const cell = rows[T - 1].children[largeur];
                    cell.appendChild(token);
                    requestAnimationFrame(() => token.classList.add('drop'));

                    // check win for placed player
                    const won = this.win_condition(placed);
                    if (won) { this.gameOver = true; this.setStatusWinner(placed); return; }
                    // switch player
                    this.currentIndex = (this.currentIndex + 1) % this.players.length;
                    this.currentplayer = this.players[this.currentIndex];
                    this.updateStatus();
                    break;
                } else if (T == this.rows - 1) {
                    this.board[T][largeur] = placed;
                    token.style.backgroundColor = this.colors[placedIndex] || 'red';
                    const cell = rows[T].children[largeur];
                    cell.appendChild(token);
                    requestAnimationFrame(() => token.classList.add('drop'));
                    const won = this.win_condition(placed);
                    if (won) { this.gameOver = true; this.setStatusWinner(placed); return; }
                    this.currentIndex = (this.currentIndex + 1) % this.players.length;
                    this.currentplayer = this.players[this.currentIndex];
                    this.updateStatus();
                    break;
                } else {
                    T++;
                }

            }
        } else {
            let T = hauteur;
            while (T >= 0) {
                if (this.board[T][largeur] == "") {
                    this.board[T][largeur] = placed;
                    token.style.backgroundColor = this.colors[placedIndex] || 'red';
                    const cell = rows[T].children[largeur];
                    cell.appendChild(token);
                    requestAnimationFrame(() => token.classList.add('drop'));
                    const won = this.win_condition(placed);
                    if (won) { this.gameOver = true; this.setStatusWinner(placed); return; }
                    this.currentIndex = (this.currentIndex + 1) % this.players.length;
                    this.currentplayer = this.players[this.currentIndex];
                    this.updateStatus();
                    break;
                } else {
                    T--;
                }
            }

        }
    }
    win_condition(player) {
        // horizontal
        for (let ligne = 0; ligne < this.rows; ligne++) {
            let count = 0;
            for (let colone = 0; colone < this.cols; colone++) {
                if (this.board[ligne][colone] === player) {
                    count++;
                    if (count === 4) {
                        return true;
                    }
                } else {
                    count = 0;
                }
            }
        }
        // vertical
        for (let colone = 0; colone < this.cols; colone++) {
            let count = 0;
            for (let ligne = 0; ligne < this.rows; ligne++) {
                if (this.board[ligne][colone] === player) {
                    count++;
                    if (count === 4) {
                        return true;
                    }
                } else {
                    count = 0;
                }
            }
        }
        // diagonal down-right and down-left
        for (let ligne = 0; ligne < this.rows; ligne++) {
            for (let colone = 0; colone < this.cols; colone++) {
                // down-right
                if (ligne + 3 < this.rows && colone + 3 < this.cols) {
                    let win = true;
                    for (let i = 0; i < 4; i++) {
                        if (this.board[ligne + i][colone + i] !== player) {
                            win = false; break;
                        }
                    }
                    if (win) { return true; }
                }
                // down-left
                if (ligne + 3 < this.rows && colone - 3 >= 0) {
                    let win = true;
                    for (let i = 0; i < 4; i++) {
                        if (this.board[ligne + i][colone - i] !== player) {
                            win = false; break;
                        }
                    }
                    if (win) { return true; }
                }
            }
        }
        return false;
    }
}

let PA = null;

// Confetti effect
function triggerConfetti(){
    const confettiColors = ['#e74c3c','#f1c40f','#2ecc71','#9b59b6','#e67e22','#3498db','#1abc9c','#e91e63'];
    const confettiCount = 50;
    for(let i=0;i<confettiCount;i++){
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        confetti.style.animationDelay = (Math.random() * 0.5) + 's';
        document.body.appendChild(confetti);
        // remove after animation
        setTimeout(()=> confetti.remove(), 3000);
    }
}

// Win popup
function showWinPopup(winnerName, winnerColor){
    const overlay = document.createElement('div');
    overlay.className = 'winOverlay';
    
    const popup = document.createElement('div');
    popup.className = 'winPopup';
    
    const title = document.createElement('h2');
    title.innerText = '🎉 Victoire ! 🎉';
    popup.appendChild(title);
    
    const winner = document.createElement('div');
    winner.className = 'winnerDisplay';
    const winnerColor2 = document.createElement('div');
    winnerColor2.className = 'winnerColor';
    winnerColor2.style.background = winnerColor;
    winner.appendChild(winnerColor2);
    const winnerText = document.createElement('p');
    winnerText.innerText = winnerName;
    winner.appendChild(winnerText);
    popup.appendChild(winner);
    
    const msg = document.createElement('p');
    msg.className = 'winMessage';
    msg.innerText = 'a remporté la partie !';
    popup.appendChild(msg);
    
    const btnContainer = document.createElement('div');
    btnContainer.className = 'winBtns';
    
    const btnBack = document.createElement('button');
    btnBack.innerText = 'Retour';
    btnBack.addEventListener('click', ()=>{
        overlay.remove();
        document.getElementById('backBtn').click();
    });
    btnContainer.appendChild(btnBack);
    
    const btnNewGame = document.createElement('button');
    btnNewGame.innerText = 'Nouvelle partie';
    btnNewGame.addEventListener('click', ()=>{
        overlay.remove();
        if(PA) PA.reset();
    });
    btnContainer.appendChild(btnNewGame);
    
    popup.appendChild(btnContainer);
    overlay.appendChild(popup);
    document.body.appendChild(overlay);
}

// Setup UI logic for choosing players and colors
const AVAILABLE_COLORS = ['#e74c3c','#f1c40f','#2ecc71','#9b59b6','#e67e22','#3498db','#1abc9c','#e91e63','#673ab7','#00bcd4','#ff5722'];

function createPlayerRow(index, name = `Player${index+1}`, selectedColor = null){
    const row = document.createElement('div');
    row.className = 'playerRow';
    row.dataset.index = index;

    const top = document.createElement('div');
    top.className = 'playerTop';
    const label = document.createElement('label');
    label.innerText = `Joueur ${index+1}`;
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = `Nom joueur ${index+1}`;
    input.value = name;
    input.className = 'playerName';
    const chosen = document.createElement('div');
    chosen.className = 'chosenColor';
    if(selectedColor){
        chosen.style.background = selectedColor;
        row.dataset.selectedColor = selectedColor;
    }
    top.appendChild(label);
    top.appendChild(input);
    top.appendChild(chosen);

    row.appendChild(top);

    // dropdown select instead of palette buttons
    const selectContainer = document.createElement('div');
    selectContainer.className = 'colorSelectContainer';
    
    const colorPreview = document.createElement('div');
    colorPreview.className = 'colorPreview';
    if(selectedColor) colorPreview.style.background = selectedColor;
    selectContainer.appendChild(colorPreview);
    
    const select = document.createElement('select');
    select.className = 'colorSelect';
    const emptyOpt = document.createElement('option');
    emptyOpt.value = '';
    emptyOpt.text = 'Choisir';
    select.appendChild(emptyOpt);
    AVAILABLE_COLORS.forEach((c)=>{
        const opt = document.createElement('option');
        opt.value = c;
        opt.text = '●'; // bullet point
        opt.style.background = c;
        opt.style.color = c; // make text same color as background so only color visible
        if(selectedColor && selectedColor === c) opt.selected = true;
        select.appendChild(opt);
    });
    select.addEventListener('change', (e)=> {
        if(e.target.value){
            colorPreview.style.background = e.target.value;
            selectColor(index, e.target.value);
        }
    });
    selectContainer.appendChild(select);
    row.appendChild(selectContainer);
    return row;
}

function renderPlayersConfig(count, players = null, colors = null){
    const container = document.getElementById('playersConfig');
    container.innerHTML = '';
    for(let i=0;i<count;i++){
        const name = players && players[i] ? players[i] : `Player${i+1}`;
        const color = colors && colors[i] ? colors[i] : null;
        container.appendChild(createPlayerRow(i, name, color));
    }
    refreshColorAvailability();
}

function computeColsForPlayers(count){
    // base 7 columns for 2 players, add 1 column per extra player
    return 7 + Math.max(0, count - 2);
}

function renderPreview(count){
    const cols = computeColsForPlayers(count);
    const rows = 6;
    const preview = document.getElementById('boardPreview');
    preview.innerHTML = '';
    const table = document.createElement('table');
    table.className = 'previewTable';
    for(let r=0;r<rows;r++){
        const tr = document.createElement('tr');
        for(let c=0;c<cols;c++){
            const td = document.createElement('td');
            td.className = 'cell';
            tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    preview.appendChild(table);
}

function refreshColorAvailability(){
    // disable chosen colors across other players using data-selectedColor
    const chosen = new Set();
    document.querySelectorAll('.playerRow').forEach(row=>{
        const sel = row.dataset.selectedColor;
        if(sel) chosen.add(sel);
    });
    document.querySelectorAll('.playerRow').forEach(row=>{
        const mySelected = row.dataset.selectedColor || null;
        const select = row.querySelector('.colorSelect');
        if(!select) return;
        Array.from(select.options).forEach(opt=>{
            if(opt.value === '') return; // skip empty option
            if(chosen.has(opt.value) && mySelected !== opt.value){
                opt.disabled = true;
            } else {
                opt.disabled = false;
            }
        });
    });
}

function selectColor(playerIndex, color){
    const row = document.querySelector(`.playerRow[data-index="${playerIndex}"]`);
    if(!row) return;
    const btn = Array.from(row.querySelectorAll('.colorOption')).find(b=>b.dataset.color===color);
    if(!btn || btn.classList.contains('disabled')) return;
    // set dataset selectedColor for this row
    row.dataset.selectedColor = color;
    // update indicator
    const chosen = row.querySelector('.chosenColor');
    if(chosen) chosen.style.background = color;
    refreshColorAvailability();
}

function collectSetup(){
    const count = parseInt(document.getElementById('playerCount').value,10);
    const players = [];
    const colors = [];
    document.querySelectorAll('.playerRow').forEach((row,i)=>{
        if(i>=count) return;
        const name = row.querySelector('.playerName').value || `Player${i+1}`;
        players.push(name);
        const sel = row.dataset.selectedColor || (row.querySelector('.colorOption.selected') ? row.querySelector('.colorOption.selected').dataset.color : null);
        colors.push(sel ? sel : AVAILABLE_COLORS[i]);
    });
    return {players,colors};
}

function initSetup(){
    const playerCount = document.getElementById('playerCount');
    renderPlayersConfig(parseInt(playerCount.value,10));
    playerCount.addEventListener('change', ()=>{
        const v = parseInt(playerCount.value,10);
        renderPlayersConfig(v);
    });
    document.getElementById('startGameBtn').addEventListener('click', ()=>{
        const {players,colors} = collectSetup();
        // hide setup, show game
        document.getElementById('setup').style.display = 'none';
        document.getElementById('gameArea').style.display = '';
        // show back button
        const back = document.getElementById('backBtn'); if(back) back.style.display = '';
        // clear any existing game area
        document.getElementById('game1').innerHTML = '';
        // compute cols based on players count
        const cols = computeColsForPlayers(players.length);
        PA = new Puissance44(6, cols, players, colors);
    });
    // back button handler
    const back = document.getElementById('backBtn');
    if(back){
        back.addEventListener('click', ()=>{
            // show setup and prefill with current players/colors
            document.getElementById('setup').style.display = '';
            document.getElementById('gameArea').style.display = 'none';
            back.style.display = 'none';
            if(PA){
                renderPlayersConfig(Math.max(2, PA.players.length), PA.players, PA.colors);
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', ()=> initSetup());

// class name {
//     constructor(parameters) {

//     }
// }