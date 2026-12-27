
function countdown(dateEnd) {
    const endDate = new Date(dateEnd).getTime();

    if (isNaN(endDate)) {
        console.error("Invalid countdown date");
        return;
    }

    const timer = setInterval(function () {
        const now = Date.now();
        const timeRemaining = endDate - now;

        if (timeRemaining <= 0) {
            clearInterval(timer);

            document.getElementById("days").textContent = "0";
            document.getElementById("hours").textContent = "00";
            document.getElementById("minutes").textContent = "00";
            document.getElementById("seconds").textContent = "00";
            return;
        }

        const days = Math.floor(timeRemaining / 86400000);
        const hours = Math.floor((timeRemaining % 86400000) / 3600000);
        const minutes = Math.floor((timeRemaining % 3600000) / 60000);
        const seconds = Math.floor((timeRemaining % 60000) / 1000);

        document.getElementById("days").textContent = days;
        document.getElementById("hours").textContent = String(hours).padStart(2, "0");
        document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
        document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

    }, 1000);

    // Show countdown immediately
    const updateNow = () => {
        const now = Date.now();
        const remaining = Math.max(0, endDate - now);

        document.getElementById("days").textContent = Math.floor(remaining / 86400000);
        document.getElementById("hours").textContent = String(Math.floor((remaining % 86400000) / 3600000)).padStart(2, "0");
        document.getElementById("minutes").textContent = String(Math.floor((remaining % 3600000) / 60000)).padStart(2, "0");
        document.getElementById("seconds").textContent = String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0");
    };

    updateNow();
}

document.addEventListener("DOMContentLoaded", function () {

    // Website launch date: 15 February 2027, midnight IST
    countdown("2027-02-15T00:00:00+05:30");

    // Hide preloader
    setTimeout(function () {
        const preloader = document.querySelector(".preloader");

        if (preloader) {
            preloader.style.display = "none";
        }
    }, 500);

});
