// ===== Singh Home Care Booking Script =====

const bookingForm = document.querySelector(".booking-form");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value;
        const mobile = document.getElementById("mobile").value;
        const state = document.getElementById("state").value;
        const city = document.getElementById("city").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;
        const service = document.getElementById("service").value;
        const charge = document.getElementById("charge").value;
        const address = document.getElementById("address").value;
        const problem = document.getElementById("problem").value;

        const message = 
`Hello Singh Home Care,

New Service Booking

Name: ${name}
Mobile: ${mobile}
State: ${state}
City: ${city}
Date: ${date}
Time: ${time}
Service: ${service}
Inspection Charge: ${charge}
Address: ${address}

Problem:
${problem}
Location:
https://maps.google.com/?q=${localStorage.getItem("latitude")},${localStorage.getItem("longitude")}`;
        const bookingID = "SHC" + Date.now();

        const whatsapp =
"https://wa.me/919525727171?text=" + encodeURIComponent(message);

        window.open(whatsapp, "_blank");

    });

}

// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});
function getLocation() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(function(position){

            localStorage.setItem("latitude", position.coords.latitude);

            localStorage.setItem("longitude", position.coords.longitude);

        });

    }

}

getLocation();