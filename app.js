// DOM elements
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const categorySelect = document.getElementById('category');
const startScreen = document.getElementById('quiz-controls');
const quizWrapper = document.getElementById('quiz-wrapper');
const resultScreen = document.getElementById('result-screen');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const timerEl = document.getElementById('timer');
const scoreEl = document.getElementById('score');


// Question bank
const questions = {
  tech: [
    { q: "What does HTML stand for?", o: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyper Tool Machine Language"], a: 0 },
    { q: "Which language is used for styling web pages?", o: ["HTML", "JQuery", "CSS", "XML"], a: 2 },
    {q: "What type of language is JavaScript?", o: ["Programming Language", "Database Language", "Styling Language", "Markup Language"], a: 0},
    {q: "Which CSS feature is used for responsive design?", o: ["@keyframes", "@import", "@font-face", "@media"], a: 3},
    {q: "What is Git used for?", o: ["Database Creation", "Image Editing", "Version Control", "Web Hosting"], a: 2},
    {q: "What is the difference between 'let' and 'var' in JavaScript?", o: ["'let' is block scoped", "'let' is used only in functions", "'var'is block scoped", "There is no difference"], a: 0},
    {q: "Which technique is useful to make a web page load faster?", o: ["High-Resolution Images", "Minified Files", "Multiple Redirects", "Inline CSS"], a: 1},
    {q: "What is LocalStorage used for?", o: ["To store data on the server-side", "To delete cookies", "To store temporary data", "To store data in the browser"], a: 3},
    {q: "What does DOM mean in JavaScript?", o: ["Data Object Model", "Document Object Model", "Dynamic Output Method", "Display Object Management"], a: 1},
    {q: "What is the use of a CDN in web development?", o: ["Code Debugging Network", "Central Data Node", "Content Delivery Network", "Cloud Data Navigation"], a: 2},
  ],
  sports: [
    { q: "How many players in a football team?", o: ["9", "10", "11", "12"], a: 2 },
    { q: "Which sport uses a bat?", o: ["Football", "Cricket", "Hockey", "Tennis"], a: 1 },
    { q: "Which team won the Cricket World Cup 2023?", o: ["India", "Australia", "England", "South Africa"], a: 1 },
    { q: "What is the full form of FIFA in football?", o: ["Federation of International Football Association", "Football International Federation Association", "Federation Internationale de Football Association", "Football Institute for Fair Athletics"], a: 2 },
    { q: "How many international centuries has Sachin Tendulkar scored?", o: ["49", "100", "75", "88"], a: 1 },
    { q: "How many major tournaments are there in the Tennis Grand Slam?", o: ["2", "3", "4", "5"], a: 2 },
    { q: "When was hockey declared the national game?", o: ["1947", "1952", "1965", "It was never officially declared"], a: 3 },
    { q: "Which sport is Usain Bolt famous for?", o: ["Swimming", "Boxing", "Sprinting", "Cycling"], a: 2 },
    { q: "When was the first season of the IPL held?", o: ["2005", "2008", "2010", "2007"], a: 1 },
    { q: "How many players from a team are on the court in basketball?", o: ["5", "6", "7", "11"], a: 0 },
  ],
  history: [
    { q: "Who was the first President of India?", o: ["Mahatma Gandhi", "Jawaharlal Nehru", "Dr. Rajendra Prasad", "Sardar Patel"], a: 2 },
    { q: "In which year did India gain independence?", o: ["1945", "1947", "1950", "1952"], a: 1 },
    { q: "What was the 1857 revolt associated with?", o: ["French Revolution", "American War of Independence", "First War of Indian Independence", "Russian Revolution"], a: 2 },
    { q: "Ashoka was a ruler of which dynasty?", o: ["Gupta", "Maurya", "Mughal", "Chola"], a: 1 },
    { q: "When did the Jallianwala Bagh massacre occur?", o: ["1919", "1922", "1930", "1942"], a: 0 },
    { q: "In which year was the 'Quit India Movement' launched?", o: ["1930", "1947", "1920", "1942"], a: 3 },
    { q: "Which is the most famous site of the Indus Valley Civilization?", o: ["Delhi", "Harappa", "Varanasi", "Pataliputra"], a: 1 },
    { q: "Who was the first President of independent India?", o: ["Jawaharlal Nehru", "B.R. Ambedkar", "Rajendra Prasad", "Sardar Patel"], a:2},
    { q: "Under whose leadership was the 'Dandi March' conducted?", o: ["Subhash Chandra Bose", "Bhagat Singh", "Jawaharlal Nehru", "Mahatma Gandhi"], a:3 },
     { q: "Who wrote the book 'Discovery of India'?", o: ["Jawaharlal Nehru", "Mahatma Gandhi", "Sardar Patel", "Rabindranath Tagore"], a:0 },
    
  ],
  science: [
    { q: "What planet is known as the Red Planet?", o: ["Earth", "Mars", "Jupiter", "Venus"], a: 1 },
    { q: "Water boils at what temperature?", o: ["90°C", "100°C", "110°C", "120°C"], a: 1 },
    { q: "Which gas do plants absorb?", o: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], a: 2 },
    { q: "What is the largest organ of the human body?", o: ["Liver", "Brain", "Heart", "Skin"], a: 3 },
    { q: "What is the chemical symbol of gold?", o: ["Gd", "Go", "Au", "Ag"], a: 2 },
    { q: "At what speed does light travel in a vacuum?", o: ["3,00,000 km/s", "1,50,000 km/s", "2,00,000 m/s", "1,00,000 km/s"], a: 0 },
    { q: "What is the source of energy in photosynthesis?", o: ["Soil", "Water", "Sunlight", "Air"], a: 2 },
    { q: "What is the atomic number of Hydrogen in the Periodic Table?", o: ["2", "1", "3", "4"], a: 1 },
    { q: "Which concept did Newton define?", o: ["Evolution", "Gravity", "Electricity", "Magnetism"], a: 1 },
    { q: "What is the full form of DNA?", o: ["Deoxyribonucleic Acid", "Dynamic Nucleic Acid", "Dual Nitrogen Acid", "Dense Nucleic Arrangement"], a: 0 },
  ],
  movies: [
    { q: "Who directed 'Inception'?", o: ["Steven Spielberg", "Christopher Nolan", "James Cameron", "Martin Scorsese"], a: 1 },
    { q: "Which movie won Best Picture in 2020?", o: ["1917", "Joker", "Parasite", "Ford v Ferrari"], a: 2 },
    { q: "Jack and Rose are characters from which film?", o: ["Punch-Drunk Love", "Titanic", "The Way We Were", "Lost In Translation"], a: 1 },
    { q: "Who played the role of the head of the Corleone family in 'The Godfather'?", o: ["Al Pacino", "Robert De Niro", "Marlon Brando", "Joe Pesci"], a: 2 },
    { q: "Which actor played the character of Han Solo?", o: ["Harrison Ford", "Mark Hamill", "Chris Pratt", "Tom Cruise"], a: 0 },
    { q: "Who is the director of the movie 'Avatar'?", o: ["Steven Spielberg", "James Cameron", "Christopher Nolan", "Peter Jackson"], a: 1 },
    { q: "In which country is 'Slumdog Millionaire' set?", o: ["Pakistan", "Bangladesh", "India", "Nepal"], a: 2 },
    { q: "The 'Harry Potter' series is based on the books by which author?", o: ["J.R.R. Tolkien", "Rick Riordan", "Suzanne Collins", "J.K. Rowling"], a: 3 },
    { q: "Which director explored the concept of the dream world in 'Inception'?", o: ["Martin Scorsese", "Quentin Tarantino", "Christopher Nolan", "Ridley Scott"], a: 2 },
    { q: "In which part of the 'Bahubali' movie is it revealed why Katappa killed Bahubali?'?", o: ["Bahubali: The Beginning", "Bahubali: The Conclusion", "Bahubali: Rise of the Warrior", "Bahubali: Final War"], a: 1 },
  ],
  geo: [
    { q: "What is the capital of France?", o: ["Berlin", "Madrid", "Paris", "Rome"], a: 2 },
    { q: "Which continent is Egypt in?", o: ["Asia", "Africa", "Europe", "South America"], a: 1 },
    { q: "Which is the largest country in the world by area?", o: ["China", "United States", "Russia", "Canada"], a: 2 },
    { q: "Which is the smallest country in the world?", o: ["Monaco", "Vatican City", "Nauru", "San Marino"], a: 1 },
    { q: "Which is the longest river?", o: ["Amazon", "Yangtze", "Mississippi", "Nile"], a: 3 },
    { q: "Which is the largest ocean?", o: ["Atlantic", "Indian", "Arctic", "Pacific"], a: 3 },
    { q: "Which is the largest desert in Asia?", o: ["Thar", "Gobi", "Karakum", "Kyzylkum"], a: 1 },
    { q: "Mount Everest is on the border of which two countries?", o: ["India-China", "Nepal-China", "Bhutan-India", "Nepal-India"], a: 1 },
    { q: "Which continent has the most countries?", o: ["Asia", "Europe", "Africa", "South America"], a: 2 },
    { q: "Greenland is a part of which country?", o: ["Canada", "Norway", "Denmark", "SIceland"], a: 2 },
  ]
};

// Game state
let currentList = [];
let currentQuestion = 0;
let score = 0;
let timer = null;

// Start quiz
startBtn.addEventListener('click', () => {
  const selected = categorySelect.value;
  currentList = questions[selected];
  currentQuestion = 0;
  score = 0;
  startScreen.classList.add('hidden');
  quizWrapper.classList.remove('hidden');
  resultScreen.classList.add('hidden');
  showQuestion();
});

// Restart quiz
restartBtn.addEventListener('click', () => {
  location.reload();
});

// Show question
function showQuestion() {
  if (currentQuestion >= currentList.length) {
    endQuiz();
    return;
  }

  const q = currentList[currentQuestion];
  questionEl.textContent = q.q;
  optionsEl.innerHTML = "";

  q.o.forEach((opt, i) => {
    const li = document.createElement('li');
    li.textContent = opt;
    li.addEventListener('click', () => handleAnswer(i));
    optionsEl.appendChild(li);
  });

  startTimer();
}

// Handle answer
function handleAnswer(selectedIndex) {
  const correctIndex = currentList[currentQuestion].a;
  if (selectedIndex === correctIndex) score++;
  currentQuestion++;
  clearInterval(timer);
  showQuestion();
}

// Timer logic
function startTimer() {
  let time = 15;
  timerEl.textContent = time;
  clearInterval(timer);
  timer = setInterval(() => {
    time--;
    timerEl.textContent = time;
    if (time === 0) {
      clearInterval(timer);
      currentQuestion++;
      showQuestion();
    }
  }, 1000);
}

// End quiz
function endQuiz() {
  quizWrapper.classList.add('hidden');
  resultScreen.classList.remove('hidden');
  scoreEl.textContent = `${score} / ${currentList.length}`;
}