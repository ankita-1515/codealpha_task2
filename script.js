const quotes = [

{
    quote:"The future depends on what you do today.",
    author:"Mahatma Gandhi"
},

{
    quote:"Success is not final, failure is not fatal: It is the courage to continue that counts.",
    author:"Winston Churchill"
},

{
    quote:"Dream big and dare to fail.",
    author:"Norman Vaughan"
},

{
    quote:"Believe you can and you're halfway there.",
    author:"Theodore Roosevelt"
},

{
    quote:"Do something today that your future self will thank you for.",
    author:"Sean Patrick Flanery"
},

{
    quote:"Stay hungry, stay foolish.",
    author:"Steve Jobs"
},

{
    quote:"The best way to predict the future is to create it.",
    author:"Peter Drucker"
},

{
    quote:"Learning never exhausts the mind.",
    author:"Leonardo da Vinci"
}

];

const quote = document.getElementById("quote");
const author = document.getElementById("author");
const button = document.getElementById("newQuote");

function generateQuote(){

    let random = Math.floor(Math.random()*quotes.length);

    quote.innerText = `"${quotes[random].quote}"`;

    author.innerText = "- " + quotes[random].author;

}

generateQuote();

button.addEventListener("click", generateQuote);