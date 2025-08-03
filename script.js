const londing = document.querySelector('.londing');
const cookies = document.querySelector('.cookies');
const ignore = document.querySelector('.ignore');
const accept = document.querySelector('.accept');

// londing page 
setTimeout(() => {
    londing.classList.add('removeLonding');
    setTimeout(() => {
        londing.remove();
    }, 2000);
}, 5000);


// cookies 
setTimeout(() => {
    cookies.classList.add('showCookies');
}, 7000);

// ignore
ignore.addEventListener('click', ()=>{
    setTimeout(() => {
        cookies.classList.add('removeCookies');
    }, 1000);
});
// accept
accept.addEventListener('click', ()=>{
    document.querySelector('.cookiesText').innerText="Accepted ✅️";
        setTimeout(() => {
        cookies.classList.add('removeCookies');
    }, 1000);
});

// quustions
const questions = [
  {
    question: "What does `typeof NaN` return?",
    answers: ["'number'", "'NaN'", "'undefined'", "'object'"],
    correct: 0
  },
  {
    question: "What is the output of `[] + []` in JavaScript?",
    answers: ["'object'", "'0'", "'' (empty string)", "'undefined'"],
    correct: 2
  },
  {
    question: "Which of these is a falsy value?",
    answers: ["true", "'false'", "1", "0"],
    correct: 3
  },
  {
    question: "What is the output of `'2' + 2`?",
    answers: ["'4'", "'22'", "NaN", "2"],
    correct: 1
  },
  {
    question: "What's the result of `true + true`?",
    answers: ["true", "2", "'truetrue'", "NaN"],
    correct: 1
  },
  {
    question: "What does `isNaN('hello')` return?",
    answers: ["true", "false", "NaN", "'hello'"],
    correct: 0
  },
  {
    question: "How do you write an infinite loop in JavaScript?",
    answers: [
      "for(;;)",
      "while(false)",
      "for(let i = 0; i < 10; i++)",
      "do { break; } while(true)"
    ],
    correct: 0
  },
  {
    question: "Which one creates a shallow copy of an array?",
    answers: [
      "array.copy()",
      "array.slice()",
      "array.clone()",
      "array.duplicate()"
    ],
    correct: 1
  },
  {
    question: "What is `null == undefined`?",
    answers: ["true", "false", "NaN", "TypeError"],
    correct: 0
  },
  {
    question: "What happens if you write `let x = x;`?",
    answers: [
      "x will be undefined",
      "ReferenceError",
      "x will be null",
      "x will be 0"
    ],
    correct: 1
  }
];

//  Messages when the answer is correct
const correctMessages = [
  "Awesome! Correct answer! 🔥",
  "Well done! Keep it up! 💪",
  "You're really smart! 🧠",
  "Perfect! 100% right. 🎯",
  "Congrats! You're a pro. 👑",
  "Nice! That was sharp! 🚀",
  "Your brain is working at full power! 📚",
  "👏 That was an amazing answer!"
];

//  Messages when the answer is wrong
const wrongMessages= [
  "Close… but not quite! 😅",
  "Wrong, but that was a strong try! 😎",
  "Nooo… the answer slipped away! 😆",
  "No worries! Even smart people miss sometimes. 🤓",
  "Wrong… but you looked confident! 😂",
  "Tiny mistake… wanna try again? 🔁",
  "Haha the answer got lost in the options! 😜",
  "Let's just forget that happened 😬"
];

const correctSounds = ['sounds/bonus-points-190035.mp3', 'sounds/correct-one.mp3', 'sounds/ohhh-yeahh-.mp3'];
const wrongSounds = ['sounds/wrong-47985.mp3', 'sounds/flatulence-381825.mp3', 'sounds/quack-duck-14494.mp3'];

const quizApp = document.querySelector('.QuiZApp');
const reactionsContainer = document.querySelector('.reactions');
const socail = document.querySelector('.socail');
const quiz = document.querySelector('.quiz');
const score = document.querySelector('.value');
const next = document.querySelector('.next');
const answer = document.querySelectorAll('.answer');
const reaction = document.querySelector('.reaction');
next.classList.add('hidden');
let currentQuiz = 0;
let answers = 0;

function runCorrrectSounds() {
  let randomIndex = Math.floor(Math.random() * correctSounds.length);
  let audio = new Audio(correctSounds[randomIndex]);
  audio.play();
}

function runWrongSounds(){
  let randomIndex = Math.floor(Math.random()* wrongSounds.length);
  let audio = new Audio(wrongSounds[randomIndex]);
  audio.play();
};

// get Questions
function getTheNextQuiz(index) {
  quiz.innerHTML = questions[index].question;

}
//  get Answers
function getTheNextAnswer(index) {
  const currentAnswers = questions[index].answers; 
  answer.forEach((answer, i) => {
    answer.innerHTML = currentAnswers[i];
  });
}

// Show first question wit the first answer !!
getTheNextQuiz(currentQuiz);
getTheNextAnswer(currentQuiz);
checkingAnswer(currentQuiz);

// Show next question when clicking "next"
next.addEventListener('click', () => {
  
  answer.forEach(a => {
    a.style.pointerEvents = "auto";
    a.style.backgroundColor = "";
  });

  currentQuiz++;
  if (currentQuiz < questions.length) {
    getTheNextQuiz(currentQuiz);
    getTheNextAnswer(currentQuiz);
    checkingAnswer(currentQuiz);
    
    
  } else {
    next.classList.add("hidden");
    quizApp.style.opacity="0";
    reactionsContainer.classList.add("hidden");
  }

});

// checking answers
function checkingAnswer(index) {
  answer.forEach((btn, i) => {
    btn.style.backgroundColor = "";

    btn.onclick = () => {
      if (i === questions[index].correct) {
        btn.style.backgroundColor = "rgba(46, 253, 46, 0.685)";
        runCorrrectSounds();
        reaction.innerHTML = `${correctMessages[Math.floor(Math.random() * correctMessages.length)]}`;
        answers+=10;
        score.innerText= answers;
      } else {
        btn.style.backgroundColor = "rgba(255, 0, 0, 0.767)";
        reaction.innerHTML = `${wrongMessages[Math.floor(Math.random() * wrongMessages.length)]}`;
        runWrongSounds();
      answers-=10;
        score.innerText= answers;
      }

      // here let's limit you if have any wrong answer haha
      answer.forEach(a => a.style.pointerEvents = "none");

      // next step man !
      next.classList.remove("hidden");
    };
  });
}


const currentYear = document.querySelector('.currentYear');
currentYear.innerText = new Date().getFullYear();