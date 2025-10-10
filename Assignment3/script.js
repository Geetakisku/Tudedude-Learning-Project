//  // Select elements
//     const greeting = document.getElementById("greeting");
//     const nameInput = document.getElementById("nameInput");
//     const greetBtn = document.getElementById("greetBtn");

//     // Button click event - change greeting
//      greetBtn.addEventListener("click", () => {
//       const name = nameInput.value.trim();
//       if (name) {
//         greeting.textContent = `Hello, ${name}`;
//       } else {
//         greeting.textContent = "Hello";
//       }
//     });

//     // Change box color on click
//     const boxes = document.querySelectorAll(".box");
//     boxes.forEach((box) => {
//       box.addEventListener("click", () => {
//         box.style.backgroundColor = box.id;
//         box.style.color = "white";
//       });
//     });

document.addEventListener("DOMContentLoaded", () => {
    // Select elements
    const greeting = document.getElementById("greeting");
    const nameInput = document.getElementById("nameInput");
    const greetBtn = document.getElementById("greetBtn");

    // Button click event - change greeting
    greetBtn.addEventListener("click", () => {
        const name = nameInput.value.trim();
        if (name) {
            greeting.textContent = `Hello, ${name}`;
        } else {
            greeting.textContent = "Hello";
        }
    });

    // Change box color on click
    const boxes = document.querySelectorAll(".box");
    boxes.forEach((box) => {
        box.addEventListener("click", () => {
            box.style.backgroundColor = box.id;
            box.style.color = "white";
        });
    });

    // New Feature: Reset Button ka logic (neeche dekhein)
    // ...
});