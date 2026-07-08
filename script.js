// ==========================
// ORDER BUTTON
// ==========================

const orderButton = document.getElementById("orderBtn");


orderButton.addEventListener("click", function(){

    alert("Welcome! Your Gajry order is ready to be placed.");

});




// ==========================
// COLLECTION ORDER BUTTONS
// ==========================

const buttons = document.querySelectorAll(".card button");


buttons.forEach(function(button){


    button.addEventListener("click", function(){


        alert("Thank you! Your Gajra has been added to your order.");


    });


});





// ==========================
// CONTACT FORM
// ==========================


const form = document.querySelector("form");


form.addEventListener("submit", function(event){


    event.preventDefault();


    let name = document.querySelector("input[type='text']").value;


    let email = document.querySelector("input[type='email']").value;


    let message = document.querySelector("textarea").value;



    if(name==="" || email==="" || message===""){


        alert("Please fill all fields!");


    }

    else{


        alert("Thank you "+name+"! We will contact you soon.");


        form.reset();


    }


});




// ==========================
// GALLERY CLICK
// ==========================


const galleryImages = document.querySelectorAll(".gallery-images img");


galleryImages.forEach(function(image){


    image.addEventListener("click",function(){


        alert("Beautiful Gajry Design Selected");


    });


});