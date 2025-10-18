document.addEventListener("DOMContentLoaded", () => {
    const quoteText = document.getElementById("quote");
    const authorText = document.getElementById("author");
    const newQuote = document.getElementById("getQuote");
    const copyQuote = document.getElementById("Copy");

    async function start() {
        try {
            const response = await fetch("https://random-quotes-freeapi.vercel.app/api/random");
            const data = await response.json();
            quoteText.innerHTML = `"${data.quote}"`;
            authorText.innerHTML = `- ${data.author}`;
        } catch (error) {
            quoteText.innerHTML = "Oops! Something went wrong 😱";
            authorText.innerHTML = "";
            console.error(error);
        }
    }

    newQuote.addEventListener("click", start);

    copyQuote.addEventListener("click", () => {
        const textCopy = `${quoteText.quote}`;
        navigator.clipboard.writeText(textCopy)
            .then(() => alert("Quote copied to clipboard!"))
            .catch(() => alert("Failed to copy quote"));
    })

    start();
});
