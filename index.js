let crrScore1 = 0
let crrScore2 = 0

function addPoints1(run){
    // console.log("button clicked")
    crrScore1 = crrScore1 + run
    // console.log(crrScore1)
    document.getElementById("initial-score1").textContent=(crrScore1)
}


function addPoints2(run){
    // console.log("button clicked")
    crrScore2 = crrScore2 + run
    // console.log(crrScore2)
    document.getElementById("initial-score2").textContent=(crrScore2)
}

function reset(run){
    crrScore1= run
    crrScore2= run
    document.getElementById("initial-score1").textContent=(run)
    document.getElementById("initial-score2").textContent=(run)
}