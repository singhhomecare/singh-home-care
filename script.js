alert("Script Loaded");
// ===============================
// Singh Home Care V2
// ===============================

const bookingForm = document.querySelector(".booking-form");

bookingForm.addEventListener("submit", function(e){

    e.preventDefault();

    const bookingId = "SHC" + Date.now();

    const name = document.getElementById("name").value;
    const mobile = document.getElementById("mobile").value;
    const state = document.getElementById("state").value;
    const city = document.getElementById("city").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const service = document.getElementById("service").value;
    const address = document.getElementById("address").value;
    const problem = document.getElementById("problem").value;

    let message =
`Hello Singh Home Care,

New Booking Request

Booking ID: ${bookingId}

Name: ${name}
Mobile: ${mobile}
State: ${state}
City: ${city}
Date: ${date}
Time: ${time}
Service: ${service}

Address:
${address}

Problem:
${problem}`;

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(function(position){

            message += `

Location:
https://maps.google.com/?q=${position.coords.latitude},${position.coords.longitude}`;

            window.open(
                "https://wa.me/919525727171?text=" +
                encodeURIComponent(message),
                "_blank"
            );

        }, function(){

            window.open(
                "https://wa.me/919525727171?text=" +
                encodeURIComponent(message),
                "_blank"
            );

        });

    } else {

        window.open(
            "https://wa.me/919525727171?text=" +
            encodeURIComponent(message),
            "_blank"
        );

    }

});

// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(link=>{

    link.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});