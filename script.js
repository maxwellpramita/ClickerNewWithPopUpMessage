const btn = document.getElementById("btn");
const score = document.getElementById("score");
const reset = document.getElementById("resetbtn");
const high = document.getElementById("highscr");
const anc = document.getElementById("announc");

var rs = 0;
let hig = 0;
const re = 0;

btn.onclick = () => {
    rs++;
    score.innerHTML = rs;
    if(rs >= 25 && rs <= 74){
        anc.innerHTML = "Ayo ca klik sampe 75 Ca";
    }
    if(rs >= 75 && rs <= 99){
        anc.innerHTML = "Dikit lagi ca sampe 100 ca";
    }
    if(rs >= 100 && rs <= 114){
        anc.innerHTML = "25 LAGI CA DIKIT LAGI LU DAPET HADIAH";
    }
    if(rs >= 125 && rs < 139){
        anc.innerHTML = "CA KALO UDAH SAMPE 140 STOP BENTAR CA, JANGAN SPAM";
    }
    if(rs >= 140 && rs < 141){
        anc.innerHTML = "HRD Ranking 1 PENDAFTARAN REGEN CA, klik 1 kali lagi ca";
    }
    if(rs >= 141){
        anc.innerHTML = "Ranking 1 dari bawah";
    }
};

reset.onclick = () => {
    score.innerHTML = re;
    if(rs > hig){
        high.textContent = rs;
        hig = rs;
    }

    rs = 0;
    anc.innerHTML = "";
}