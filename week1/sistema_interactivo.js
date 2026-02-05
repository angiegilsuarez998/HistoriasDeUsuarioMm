// ========================================
// Interactive Message System
// File: sistema_interactivo.js
// ========================================

// This variable stores the name entered by the user.
let userName = prompt("Enter your name:");

// This variable stores the age entered by the user as a string.
let userAgeInput = prompt("Enter your age:");

// Convert the age input from string to number.
let userAge = Number(userAgeInput);

// Validate if the age is a valid number.
if (isNaN(userAge)) {

    // Show an error message in the console if the input is not numeric.
    console.error("Error: Por favor, ingresa una edad válida en números.");

} else {

    // Check if the user is under 18.
    if (userAge < 18) {

        // Message for minors.
        alert(
            "Hola " +
            userName +
            ", eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!"
        );

    } else {

        // Message for adults.
        alert(
            "Hola " +
            userName +
            ", eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!"
        );
    }
}
