const API_URL = 'https://dummyjson.com/quotes/random';

const quoteText = document.getElementById('quote');
const authorText = document.getElementById('author');
const newQuoteBtn = document.getElementById('new-quote');
const tweetBtn = document.getElementById('tweet-quote');
const copyBtn = document.getElementById('copy-quote');

let currentQuote = '';
let currentAuthor = '';

async function getQuote() {
    // Show loading state
    quoteText.style.opacity = '1';
    authorText.textContent = '';
    
    try {
        // Fetch quote from API
        const response = await fetch(API_URL);
        const data = await response.json();
        
        // Store quote data
        currentQuote = data.quote;
        currentAuthor = data.author;
        
        // Display quote with animation
        quoteText.textContent = currentQuote;
        authorText.textContent = currentAuthor;
        
        // Add fade-in animation
        document.querySelector('.quote-box').style.animation = 'fadeIn 0.5s';
        
    } catch (error) {
        // Handle errors gracefully
        quoteText.textContent = 'Oops! Could not fetch quote. Try again.';
        authorText.textContent = '';
        console.error('Error fetching quote:', error);
    }
}

function tweetQuote() {
    const twitterUrl = `https://x.com/intent/tweet?text="${currentQuote}" - ${currentAuthor}`;
    window.open(twitterUrl, '_blank');
}

// Copy quote to clipboard
function copyQuote() {

    const textToCopy =
        `"${currentQuote}" - ${currentAuthor}`;

    const temporaryTextArea =
        document.createElement('textarea');

    temporaryTextArea.value = textToCopy;

    document.body.appendChild(temporaryTextArea);

    temporaryTextArea.select();

    document.execCommand('copy');

    document.body.removeChild(temporaryTextArea);

    const originalButtonText =
        copyBtn.textContent;

    copyBtn.textContent = '✅ Copied!';

    setTimeout(() => {

        copyBtn.textContent =
            originalButtonText;

    }, 2000);
}

newQuoteBtn.addEventListener('click', getQuote);
tweetBtn.addEventListener('click', tweetQuote);
copyBtn.addEventListener('click', copyQuote);

// Load a quote when page loads
window.addEventListener('load', getQuote);

// Optional: Get new quote on spacebar press
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        getQuote();
    }
});