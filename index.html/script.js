function updateDateTime() {
    const now = new Date();

    document.getElementById("date").textContent =
        now.toLocaleDateString("en-MY", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    document.getElementById("time").textContent =
        now.toLocaleTimeString("en-MY");
}

updateDateTime();
setInterval(updateDateTime, 1000);


function showNotification() {

    if ("Notification" in window) {

        if (Notification.permission === "granted") {

            new Notification("Hello! ♡", {
                body: "Thank you for visiting my personal website!"
            });

        } else if (Notification.permission === "default") {

            Notification.requestPermission().then(permission => {

                if (permission === "granted") {
                    new Notification("Hello! ♡", {
                        body: "Thank you for visiting my website!"
                    });
                } else {
                    alert("Thank you for visiting my website! ♡");
                }

            });

        } else {
            alert("Thank you for visiting my website! ♡");
        }

    } else {
        alert("Thank you for visiting my website! ♡");
    }
}