const input = document.getElementById("inputAing")
let count = 0
let katanya = document.querySelector(".katanya")
let clock = document.querySelector('.jam-digital')
let tasbihnya = document.getElementById("tasbihnya")

input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        buttonAing.click();
    }
})

input.addEventListener("keydown", function (event) {
    if (event.key === "Shift") {
        event.preventDefault();
        alert('hello anunya');
    }
})

function updateCount() {
    if (count > 0) {
        tasbihnya.textContent = "Subhanallah"
    }

    if (count > 33 && count <= 66) {
        tasbihnya.textContent = "Alhamdulillah"
    }

    if (count > 33 && count <= 34) {
        alert("tasbih telah mencapai Alhamdulillah")
    }

    if (count > 66 && count <= 99) {
        tasbihnya.textContent = "Allahuakbar"
    }

    if (count > 66 && count <= 67) {
        alert("tasbih telah mencapai Allahuakbar")
    }

    if (count > 99) {
        alert("zikir sudah selesai, tasbih otomatis direset")
        count = 0
        updateCount()
    }

    document.getElementById("count").innerHTML = count
}

function increaseCount() {
    count++
    updateCount()
}

function decreaseCount() {
    count--
    updateCount()
}

function resetCount() {
    count = 0
    updateCount()
}

function darkMode() {
    var element = document.body;
    element.classList.toggle("dark-mode")
}

function updateTime() {
    let hours = new Date().getHours();
    let minutes = new Date().getMinutes();
    let seconds = new Date().getSeconds();

    hours = hours < 10 ? "0" + hours : hours
    minutes = minutes < 10 ? "0" + minutes : minutes
    seconds = seconds < 10 ? "0" + seconds : seconds

    clock.innerHTML = `${hours}:${minutes}:${seconds}`
    setTimeout(updateTime, 1000)
}

updateTime()