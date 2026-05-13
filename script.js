// scripts.js

console.log("Hello from scripts.js!");  // Verify the script is loaded and running

// Example: Change text on button click (same as inline example above, but in a separate file)
document.getElementById("myButton").addEventListener("click", function() {
    document.getElementById("greeting").textContent = "Button Clicked from scripts.js!";
});

// Example:  Add a new paragraph to the container
document.getElementById("container").innerHTML += "<p>This is a dynamically added paragraph.</p>";
