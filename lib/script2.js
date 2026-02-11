"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
var Puissance44 = /*#__PURE__*/function () {
  function Puissance44() {
    var rows = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 6;
    var cols = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 7;
    _classCallCheck(this, Puissance44);
    this.rows = rows;
    this.cols = cols;
    this.board = [];
    this.plateau_initialise();
  }
  return _createClass(Puissance44, [{
    key: "plateau_initialise",
    value: function plateau_initialise() {
      var _this = this;
      var init = document.querySelector("#game1");
      var table = document.createElement("table");
      for (var ligne = 0; ligne < this.rows; ligne++) {
        var array = [];
        var tr = table.appendChild(document.createElement('tr'));
        for (var column = 0; column < this.cols; column++) {
          var array2 = '';
          array.push(array2);
          var td = table.appendChild(document.createElement('td'));
          td.style.backgroundColor = 'blue';
          td.id = ligne + '-' + column;
          td.addEventListener('click', function (evenement) {
            //crée une fonction qe j'appel ici qui vérifie si les lignes avant sont vide

            console.log(evenement.target.id);
            _this.fill(evenement.target.id);
            console.log(_this.board);
          });
          tr.appendChild(td);
        }
        this.board.push(array);
        table.appendChild(tr);
      }
      console.log(this.board);
      init.appendChild(table);
    }
  }, {
    key: "plateau",
    value: function plateau() {
      var jeu = document.getElementById("#game1");
      var table = document.createElement('table');
      for (var i = 0; i < this.rows; i++) {
        var tr = table.appendChild(document.createElement('tr'));
        for (var j = 0; j < this.cols; j++) {
          var td = tr.appendChild(document.createElement('td'));
          // let colour = this.board[i][j];
          // if (colour)
          //     td.className = 'player' + colour;
          // td.dataset.column = j;
        }
      }
      jeu.innerHTML = '';
      jeu.appendChild(table);
    }
  }, {
    key: "fill",
    value: function fill(pos) {
      var largeur = pos.split('-')[1];
      var hauteur = pos.split('-')[0];
      if (this.board[hauteur][largeur] == '') {
        var T = hauteur;
        while (T < this.rows) {
          if (this.board[T][largeur] == "X") {
            this.board[T - 1][largeur] = 'X';
            break;
          } else if (T == this.rows - 1) {
            this.board[T][largeur] = 'X';
            break;
          } else {
            T++;
          }
        }
      } else {
        var _T = hauteur;
        while (_T >= 0) {
          if (this.board[_T][largeur] == "") {
            this.board[_T][largeur] = 'X';
            break;
          } else {
            _T--;
          }
        }
      }
    }
  }]);
}();
var PA = new Puissance44();

// class name {
//     constructor(parameters) {

//     }
// }