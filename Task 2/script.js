function updateGreeting() {
    let now = new Date();
    let hour = now.getHours();
    let greeting;

    if (hour < 12) {
        greeting = "Good Morning 🌅";
    } else if (hour < 17) {
        greeting = "Good Afternoon ☀";
    } else if (hour < 21) {
        greeting = "Good Evening 🌆";
    } else {
        greeting = "Good Night 🌙";
    }

    document.getElementById("greetingMessage").innerText = greeting;
    document.getElementById("currentTime").innerText =
        "Current Time: " + now.toLocaleTimeString();
}

function showAlert() {
    alert(document.getElementById("greetingMessage").innerText);
}

updateGreeting();
setInterval(updateGreeting, 1000);