// Get Slider Items | Array.form [ES6 Feature]
let slider = Array.from(document.querySelectorAll('.slider-container .slice'));

// Get Number Of Slides
let slidesCount = slider.length;
console.log(slidesCount)

// Set Current Slide
let currentSlide = 1;

// Slide Number Element
let slideNumberElement = document.getElementById('slide-number');

// Previous and Next Buttons
let nextButton = document.getElementById('next');
let prevButton = document.getElementById('prev');

// Handle Click on Previous and Next Buttons
nextButton.onclick = nextSlide;
prevButton.onclick = prevSlide;

// Trigger The Checker Function
theChecker();

function nextSlide() {
    if (nextButton.classList.contains('disabled')) {
        // Do Nothing
        return false;
    } else {
        currentSlide++;
        theChecker();
    }
}

// Previous Slide Function
function prevSlide() {
    if (prevButton.classList.contains('disabled')) {
        // Do Nothing
        return false;
    } else {
        currentSlide--;
        theChecker();
    }
}

// Create The Checker Function
function theChecker() {
    // Set The Slide Number
    slideNumberElement.textContent = 'Slide #' + (currentSlide) + ' of ' + (slidesCount);

    // Remove All Active Classes
    removeAllActive();

    // Set Active Class On Current Slide
    slider[currentSlide - 1].classList.add('active');

    // Check if Current Slide is The First
    if (currentSlide == 1) {
        // Add Disabled Class on Previous Button
        prevButton.classList.add('disabled');
    } else {
        // Remove Disabled Class From Previous Button
        prevButton.classList.remove('disabled');
    }

    // Check if Current Slide is The Last
    if (currentSlide == slidesCount) {
        // Add Disabled Class on Next Button
        nextButton.classList.add('disabled');
    } else {
        // Remove Disabled Class From Next Button
        nextButton.classList.remove('disabled');
    }
}

// Remove All Active Classes From slider and Pagination Bullets
function removeAllActive() {
    // Loop Through slider
    slider.forEach(function (e) {
        e.classList.remove('active');
    });
}