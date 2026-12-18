
let tracking = false;
let position = 8;
let timer;

function toggleTracking() {

    const button = document.getElementById("trackBtn");
    const bus = document.getElementById("bus");
    const location = document.getElementById("location");
    const eta = document.getElementById("eta");

    if (!tracking) {

        tracking = true;
        button.innerText = "Stop Tracking";

        timer = setInterval(function() {

            position += 2;

            if (position > 80) {
                position = 8;
            }

            bus.style.left = position + "%";

            if (position < 35) {
                location.innerText =
                    "Bus is currently at Hanamkonda";
                eta.innerText = "15 Minutes";
            }

            else if (position < 65) {
                location.innerText =
                    "Bus is currently near Kazipet";
                eta.innerText = "8 Minutes";
            }

            else {
                location.innerText =
                    "Bus is approaching SR University";
                eta.innerText = "2 Minutes";
            }

        }, 1000);

    } else {

        tracking = false;
        clearInterval(timer);

        button.innerText = "Start Tracking";
        location.innerText = "Tracking stopped";

    }
}
