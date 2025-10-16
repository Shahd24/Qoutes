const quotes = [
  "'The best way to get started is to quit talking and begin doing.'",
  "'Don’t let yesterday take up too much of today.'",
  "'We are what we pretend to be, so we must be careful about what we pretend to be.'",
  "'It’s not whether you get knocked down, it’s whether you get up.'",
  "'If you are working on something exciting, it will keep you motivated.'",
  "'Success usually comes to those who are too busy to be looking for it.'",
  "'Don't be pushed around by the fears in your mind. Be led by the dreams in your heart.'",
  "Opportunities don't happen. You create them.",
  "Try not to become a person of success, but rather try to become a person of value.",
  "Success is not in what you have, but who you are.",
  "The harder you work for something, the greater you’ll feel when you achieve it.",
  "Dream bigger. Do bigger.",
  "Don’t watch the clock; do what it does. Keep going.",
  "Great things never come from comfort zones."
];

let usedQuotes = [];

const quoteDisplay = document.getElementById("quoteDisplay");
const quoteBtn = document.getElementById("quoteBtn");


quoteBtn.addEventListener("click", function() {
  if (usedQuotes.length === quotes.length) {
    alert("All quotes shown! Refresh the page to start again.");
    return;
  }

  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * quotes.length);
  } while (usedQuotes.includes(randomIndex));

  usedQuotes.push(randomIndex);


  quoteDisplay.classList.remove("fade-in");
  quoteDisplay.style.opacity = 0;

  setTimeout(() => {
    quoteDisplay.textContent = quotes[randomIndex];
    quoteDisplay.classList.add("fade-in");
  }, 300);
});
endMessage.addEventListener("click", () => {
  location.reload();
});

