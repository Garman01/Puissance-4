
class Puissance44 {
    currentplayer;
    player1;
    player2;
    color1;
    color2;
    rows;
    cols;
    board;

    constructor(rows = 6, cols = 7, player1 = "toto", player2 = "gab", color1 = "red", color2 = "pink") {
        this.currentplayer = player1
        this.player1 = player1
        this.player2 = player2
        this.color1 = color1
        this.color2 = color2
        this.rows = rows;
        this.cols = cols;

        this.board = [];
        this.plateau_initialise();

    }

    plateau_initialise() {
        let init = document.querySelector("#game1");
        let table = document.createElement("table");
        for (let ligne = 0; ligne < this.rows; ligne++) {
            let array = [];
            let tr = table.appendChild(document.createElement('tr'));
            tr.classList.add('row');
            for (let column = 0; column < this.cols; column++) {
                let array2 = '';
                array.push(array2);
                let td = table.appendChild(document.createElement('td'));
                // td.style.backgroundColor = 'blue';
                td.style.background = 'radial-gradient(circle, transparent 60%, lightgray 50%)';
                td.id = ligne + '-' + column;
                td.addEventListener('click', (evenement) => {
                    //crée une fonction qe j'appel ici qui vérifie si les lignes avant sont vide
                    console.log(evenement.target.id);
                    this.fill(evenement.target.id);
                    console.log(this.board);
                })
                tr.appendChild(td);

            }
            this.board.push(array);
            table.appendChild(tr);
        }

        console.log(this.board);
        init.appendChild(table);
    }

    plateau() {

        let jeu = document.getElementById("#game1");
        let table = document.createElement('table');
        for (let i = 0; i < thi, s.rows; i++) {
            let tr = table.appendChild(document.createElement('tr'));
            for (let j = 0; j < this.cols; j++) {
                let td = tr.appendChild(document.createElement('td'));
                //  let colour = this.board[i][j];
                //  if (colour)
                //      td.className = 'player' + colour;
                //  td.dataset.column = j;

            }
        }
        jeu.innerHTML = '';
        jeu.appendChild(table);
    }
    fill(pos) {
        let token = document.createElement("div");
        token.style.height = "50px";
        token.style.zIndex = -1;
        token.style.width = "50px";
        token.style.borderRadius = "50%"
        token.style.position = "relative";
        let rows = document.getElementsByClassName("row");


        const largeur = pos.split('-')[1];
        const hauteur = pos.split('-')[0];
        if (this.board[hauteur][largeur] == '') {
            let T = hauteur;
            while (T < this.rows) {
                if (this.board[T][largeur] != "") {
                    this.board[T - 1][largeur] = this.currentplayer;
                    if (this.currentplayer == this.player1) {
                        token.style.backgroundColor = this.color1;
                        this.currentplayer = this.player2;
                    }
                    else {
                        token.style.backgroundColor = this.color2;
                        this.currentplayer = this.player1;
                    }
                    this.win_condition();

                    rows[T - 1].children[largeur].appendChild(token);
                    break;
                } else if (T == this.rows - 1) {
                    this.board[T][largeur] = this.currentplayer;

                    if (this.currentplayer == this.player1) {
                        token.style.backgroundColor = this.color1;
                        this.currentplayer = this.player2;
                    }
                    else {
                        token.style.backgroundColor = this.color2;
                        this.currentplayer = this.player1;
                    }
                    this.win_condition();

                    rows[T].children[largeur].appendChild(token);
                    break;
                } else {
                    T++;
                }

            }
        } else {
            let T = hauteur;
            while (T >= 0) {
                if (this.board[T][largeur] == "") {
                    this.board[T][largeur] = this.currentplayer;

                    if (this.currentplayer == this.player1) {
                        token.style.backgroundColor = this.color1;
                        this.currentplayer = this.player2;
                    }
                    else {
                        token.style.backgroundColor = this.color2;
                        this.currentplayer = this.player1;
                    }
                    this.win_condition();
                    rows[T].children[largeur].appendChild(token);
                    break;
                } else {
                    T--;
                }
            }

        }
    }
    win_condition() {

        for (let ligne = 0; ligne < this.rows; ligne++) {
            let count = 0;
            for (let colone = 0; colone < this.cols; colone++) {
                if (this.board[ligne][colone] === this.currentplayer) {
                    count++;
                    if (count === 4) {
                        alert(`Le joueur ${this.currentplayer} a gagné !`);
                    }
                } else {
                    count = 0;
                }
            }
        }
        for (let colone = 0; colone < this.cols; colone++) {
            let count = 0;
            for (let ligne = 0; ligne < this.rows; ligne++) {
                if (this.board[ligne][colone] === this.currentplayer) {
                    count++;
                    if (count === 4) {
                        alert(`Le joueur ${this.currentplayer} a gagné !`);
                      
                    }
                } else {
                    count = 0;
                }
            }
        }
        for (let ligne = 0; ligne < this.rows; ligne++) {
            for (let colone = 0; colone < this.cols; colone++) {
                if (ligne + 3 < this.rows && colone + 3 < this.cols) {
                    let count = 0;
                    for (let i = 0; i < 4; i++) {
                        if (this.board[ligne + i][colone + i] === this.currentplayer['name']) {
                            count++;
                            if (count === 4) {
                             (alert(`Le joueur ${this.currentplayer} a gagné !`));
                            }
                        } else {
                            break;
                        }
                    }
                }
                if (ligne + 3 < this.rows && colone - 3 >= 0) {
                    let count = 0;
                    for (let i = 0; i < 4; i++) {
                        if (this.board[ligne + i][colone - i] === this.currentplayer['name']) {
                            count++;
                            if (count === 4) {
                                (alert(`Le joueur ${this.currentplayer} a gagné !`));
                            }
                        } else {
                            break;
                        }
                    }
                }
            }
        }
    }
}

let PA = new Puissance44();

// class name {
//     constructor(parameters) {

//     }
// }