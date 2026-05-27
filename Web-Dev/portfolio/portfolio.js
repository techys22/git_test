// ============================================================
// SMOOTH SCROLLING FOR NAVIGATION LINKS
// ============================================================

// Select all links whose href starts with "#"
// Example:
// <a href="#about">
// <a href="#skills">

const allNavigationLinks = document.querySelectorAll('a[href^="#"]');


// Loop through every navigation link one by one
allNavigationLinks.forEach(singleNavigationLink => {

    // Add click event to current link
    singleNavigationLink.addEventListener('click', function(clickEvent) {

        // Stop default instant jump
        clickEvent.preventDefault();


        // Get href value from clicked link
        // Example:
        // "#about"

        const targetSectionId = this.getAttribute('href');


        // Find section having that id
        // Example:
        // <section id="about">

        const targetSection = document.querySelector(targetSectionId);


        // If section exists
        if(targetSection)
        {
            // Smoothly scroll to section
            targetSection.scrollIntoView({

                // Smooth animation
                behavior: 'smooth',

                // Align section at top
                block: 'start'

            });
        }

    });

});



// ============================================================
// BACK TO TOP BUTTON
// ============================================================


// Create button dynamically using JavaScript
const backToTopButton = document.createElement('button');


// Add arrow inside button
backToTopButton.innerHTML = '↑';


// Add CSS styling using JavaScript
backToTopButton.style.cssText = `

    position: fixed;
    bottom: 30px;
    right: 30px;

    background: var(--primary-color, #3498db);

    color: white;

    border: none;
    border-radius: 50%;

    width: 50px;
    height: 50px;

    font-size: 24px;

    cursor: pointer;

    display: none;

    box-shadow: 0 4px 10px rgba(0,0,0,0.3);

    transition: all 0.3s;

    z-index: 1000;

`;


// Add button to webpage body
document.body.appendChild(backToTopButton);



// ============================================================
// SHOW OR HIDE BUTTON ON SCROLL
// ============================================================


// Listen for page scroll
window.addEventListener('scroll', () => {

    // pageYOffset = how much page has scrolled vertically

    if(window.pageYOffset > 300)
    {
        // Show button after scrolling 300px
        backToTopButton.style.display = 'block';
    }
    else
    {
        // Hide button near top
        backToTopButton.style.display = 'none';
    }

});



// ============================================================
// SCROLL TO TOP WHEN BUTTON IS CLICKED
// ============================================================

backToTopButton.addEventListener('click', () => {

    window.scrollTo({

        // Scroll to top of page
        top: 0,

        // Smooth animation
        behavior: 'smooth'

    });

});



// ============================================================
// BUTTON HOVER EFFECT
// ============================================================


// Mouse enters button
backToTopButton.addEventListener('mouseenter', () => {

    // Make button slightly bigger
    backToTopButton.style.transform = 'scale(1.1)';

});


// Mouse leaves button
backToTopButton.addEventListener('mouseleave', () => {

    // Return normal size
    backToTopButton.style.transform = 'scale(1)';

});



// ============================================================
// CONSOLE WELCOME MESSAGES
// ============================================================


// %c allows CSS styling inside console log

console.log(
    '%c👋 Welcome to my Portfolio!',
    'font-size: 20px; color: #3498db; font-weight: bold;'
);

console.log(
    '%cDay 3 of my 70-day coding journey!',
    'font-size: 14px; color: #2ecc71;'
);

console.log(
    '%cFeel free to explore the code 🚀',
    'font-size: 12px; color: #95a5a6;'
);



// ============================================================
// TYPING ANIMATION
// ============================================================


// Select subtitle element
const subtitleElement = document.querySelector('.subtitle');


// If subtitle exists
if(subtitleElement)
{
    // Store original text
    const originalSubtitleText = subtitleElement.textContent;


    // Remove text initially
    subtitleElement.textContent = '';


    // Typing position counter
    let currentCharacterIndex = 0;


    // Function to type characters one by one
    function typeWriterEffect()
    {

        // If characters still remain
        if(currentCharacterIndex < originalSubtitleText.length)
        {
            // Add one character
            subtitleElement.textContent += originalSubtitleText.charAt(currentCharacterIndex);

            // Move to next character
            currentCharacterIndex++;


            // Call function again after 50ms
            setTimeout(typeWriterEffect, 50);
        }

    }


    // Start typing after 500ms
    setTimeout(typeWriterEffect, 500);

}




// ============================================================
// ANIMATE PROGRESS BARS
// ============================================================


// // Select all progress bars
// const allProgressBars = document.querySelectorAll('.progress');



// function animateProgressBars()
// {

//     // Loop through each progress bar
//     allProgressBars.forEach(singleProgressBar => {

//         // Distance from top of viewport
//         const progressBarTopPosition =
//             singleProgressBar.getBoundingClientRect().top;


//         // Screen height
//         const visibleScreenHeight = window.innerHeight;


//         // If progress bar enters screen
//         if(progressBarTopPosition < visibleScreenHeight)
//         {
//             // Store original width
//             const originalProgressWidth =
//                 singleProgressBar.style.width;


//             // Reset width
//             singleProgressBar.style.width = '0%';


//             // Animate after tiny delay
//             setTimeout(() => {

//                 singleProgressBar.style.width =
//                     originalProgressWidth;

//             }, 100);

//         }

//     });

// }



// // Run animation during scroll
// window.addEventListener('scroll', animateProgressBars);


// // Run animation on page load
// window.addEventListener('load', animateProgressBars);




// ============================================================
// UPDATE STATS DYNAMICALLY
// ============================================================


// Select all stat headings
const allStatHeadings =
    document.querySelectorAll('.stat h3');


// If first stat exists
if(allStatHeadings.length > 0)
{
    allStatHeadings[0].textContent = 'Day 3';
}


// If second stat exists
if(allStatHeadings.length > 1)
{
    allStatHeadings[1].textContent = '11/150';
}




// ============================================================
// DARK MODE TOGGLE BUTTON
// ============================================================


// Create dark mode button
const darkModeToggleButton =
    document.createElement('button');


// Add moon emoji
darkModeToggleButton.innerHTML = '🌙';


// Add button styling
darkModeToggleButton.style.cssText = `

    background: none;

    border: 2px solid white;

    color: white;

    border-radius: 50%;

    width: 40px;
    height: 40px;

    cursor: pointer;

    font-size: 20px;

    margin-left: 20px;

`;



// Select navbar container
const navbarContainer =
    document.querySelector('.navbar .container');


// If navbar exists
if(navbarContainer)
{
    // Add button inside navbar
    navbarContainer.appendChild(darkModeToggleButton);
}




// ============================================================
// DARK MODE FUNCTIONALITY
// ============================================================


darkModeToggleButton.addEventListener('click', () => {

    // Toggle dark-mode class
    document.body.classList.toggle('dark-mode');



    // If dark mode active
    if(document.body.classList.contains('dark-mode'))
    {
        // Change icon
        darkModeToggleButton.innerHTML = '☀️';


        // Change CSS variables
        document.documentElement.style.setProperty(
            '--dark-color',
            '#ecf0f1'
        );

        document.documentElement.style.setProperty(
            '--light-bg',
            '#2c3e50'
        );

        document.documentElement.style.setProperty(
            '--text-dark',
            '#ecf0f1'
        );


        // Change body background
        document.body.style.background = '#1a1a2e';

    }
    else
    {
        // Return moon icon
        darkModeToggleButton.innerHTML = '🌙';


        // Restore colors
        document.documentElement.style.setProperty(
            '--dark-color',
            '#2c3e50'
        );

        document.documentElement.style.setProperty(
            '--light-bg',
            '#ecf0f1'
        );

        document.documentElement.style.setProperty(
            '--text-dark',
            '#333'
        );

        document.body.style.background = '#fff';
    }

});




// ============================================================
// SHOW PROGRESS TABLE IN CONSOLE
// ============================================================

console.table({

    'Day': 3,

    'DSA Problems Solved': 11,

    'Total Problems': 150,

    'Progress': '7.3%',

    'HTML': '✅ Complete',

    'CSS': '✅ Complete',

    'JavaScript': '🔄 Learning',

    'Python': '🔄 Learning'

});