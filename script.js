// =================================
// A LITTLE GIFT - JAVASCRIPT
// =================================


// LETTER ELEMENTS

const modal = document.getElementById("letterModal");

const openLetterTop = document.getElementById("openLetterTop");

const openLetter = document.getElementById("openLetter");

const closeLetter = document.getElementById("closeLetter");


// OPEN LETTER FUNCTION

function showLetter() {

    modal.classList.add("show");

    createHearts(
        window.innerWidth / 2,
        window.innerHeight / 2
    );

}


// CLOSE LETTER FUNCTION

function hideLetter() {

    modal.classList.remove("show");

}


// EVENT LISTENERS

openLetterTop.addEventListener("click", showLetter);

openLetter.addEventListener("click", showLetter);

closeLetter.addEventListener("click", hideLetter);


// CLOSE WHEN CLICKING OUTSIDE

modal.addEventListener("click", function(event) {

    if (event.target === modal) {

        hideLetter();

    }

});


// CLOSE USING ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        hideLetter();

    }

});


// =================================
// INTERACTIVE FLOWERS
// =================================

const flowers = document.querySelectorAll(".flower");

const flowerMessage = document.getElementById("flowerMessage");


flowers.forEach(function(flower) {

    flower.addEventListener("click", function() {

        // GET FLOWER MESSAGE

        const message = flower.dataset.message;

        // DISPLAY MESSAGE

        flowerMessage.textContent = message;


        // CREATE FLOATING HEARTS

        const position = flower.getBoundingClientRect();

        createHearts(
            position.left + position.width / 2,
            position.top
        );


        // BLOOM ANIMATION

        const emoji = flower.querySelector("span");

        emoji.animate(

            [
                {
                    transform: "scale(1)"
                },

                {
                    transform: "scale(1.3) rotate(10deg)"
                },

                {
                    transform: "scale(1)"
                }

            ],

            {
                duration: 600,
                easing: "ease-out"
            }

        );

    });

});


// =================================
// FLOATING HEARTS EFFECT
// =================================

function createHearts(x, y) {

    const symbols = ["♡", "♥", "✿", "✨"];

    for (let i = 0; i < 7; i++) {

        const heart = document.createElement("span");

        heart.classList.add("heart");

        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];


        heart.style.left =
            (x + Math.random() * 100 - 50) + "px";

        heart.style.top =
            (y + Math.random() * 40 - 20) + "px";


        heart.style.color = [
            "#d98da8",
            "#bd91c4",
            "#e6b7c8"
        ][i % 3];


        document.body.appendChild(heart);


        // REMOVE AFTER ANIMATION

        setTimeout(function() {

            heart.remove();

        }, 1600);

    }

}