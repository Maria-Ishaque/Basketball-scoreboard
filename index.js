let homeTally = document.getElementById("home-tally")
let guestTally = document.getElementById("guest-tally")

let homeScore = 0
let guestScore = 0



function onePointHome() {
    homeTally.innerHTML= homeScore += 1
}

function twoPointsHome() {
    homeTally.innerHTML= homeScore += 2
}

function threePointsHome() {
    homeTally.innerHTML= homeScore += 3
}

function onePointGuest() {
    guestTally.innerHTML= guestScore += 1
}
function twoPointsGuest() {
    guestTally.innerHTML= guestScore += 2
}
function threePointsGuest() {
    guestTally.innerHTML= guestScore += 3
}

function resetScore(){
    homeScore = 0
    guestScore = 0
    homeTally.innerHTML = "0"
    guestTally.innerHTML = "0"
}