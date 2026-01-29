
const connectButton = document.getElementById('connectButton')
connectButton.onclick = connect

function connect() {

    if (typeof window.etherum !== "undefined") {
        console.log("hi")
    } else {
        connectButton.innerHTML = "please install metamask"
    }
}

connectButton.onclick = connect