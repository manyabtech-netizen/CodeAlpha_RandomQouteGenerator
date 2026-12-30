const quotes = [
    {
        text: "Believe in yourself and all that you are.",
        author: "Christian D. Larson"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        text: "Great things take time.",
        author: "Anonymous"
    },
    {
        text: "Stay hungry, stay foolish.",
        author: "Steve Jobs"
    },
    {
        text: "Your only limit is your mind.",
        author: "Anonymous"
    },
    {
        text: "Success is the sum of small efforts.",
        author: "Robert Collier"
    },
    {
        text: "The future depends on what you do today.",
        author: "Mahatma Gandhi"
    },
    {
        text: "It always seems impossible until it's done.",
        author: "Nelson Mandela"
    },
    {
        text: "Do something today that your future self will thank you for.",
        author: "Sean Patrick Flanery"
    },
    {
        text: "Don't stop when you're tired. Stop when you're done.",
        author: "Anonymous"
    }
];

const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const newQuoteButton = document.getElementById("newQuote");

let previousIndex = -1;

function generateQuote() {

    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === previousIndex);

    previousIndex = randomIndex;

    quoteElement.textContent = quotes[randomIndex].text;

    authorElement.textContent = "— " + quotes[randomIndex].author;
}

newQuoteButton.addEventListener("click", generateQuote);

// Show a random quote when the app opens
generateQuote();