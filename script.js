const startScreen = document.getElementById("start-screen");
const startScreenBtn = document.getElementById("start-btn");
const quizScreen = document.getElementById("quiz-screen");
const scoreContent = document.getElementById("score");
const questionNumber = document.getElementById("question-number");
const totalQuestions = document.getElementById("total-questions");
const questionBox = document.getElementById("question-box")
const answerBox = document.getElementById("answer-box")
const progressMeter = document.getElementById("progress-bar")
const  resultScreen = document.getElementById("results-screen")
const finalScore = document.getElementById("final-score")
const resultScreenBtn = document.getElementById("results-btn")

//array of questions and answers
const questions =
 [
    {question:"What is the capital of Ghana?", answers:["Tamale","Accra","Kumasi","Tema"],correct:"Accra"   },
    { question:"What is the unit of force?", answers:["Kg","g","N","J"], correct:"N" },
    { question: "Which planet is known as the Red Planet?", answers: ["Venus", "Mars", "Jupiter", "Saturn"], correct: "Mars" },
    { question: "What is the largest ocean on Earth?", answers: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"], correct: "Pacific Ocean" },
    { question: "Who painted the Mona Lisa?", answers: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"], correct: "Leonardo da Vinci" },
    { question: "What is the chemical symbol for Gold?", answers: ["Gd", "Ag", "Au", "Pb"], correct: "Au" },
    { question: "In which year did the Titanic sink?", answers: ["1912", "1905", "1923", "1898"], correct: "1912" }
];

    //global variables
    totalQuestions.innerHTML = questions.length;
    let score = 0;
    let currentQuestionIndex = 0;
     let answersDisabled = false;
    
resultScreenBtn.addEventListener('click',()=>{
    
    score=0;
    currentQuestionIndex = 0;
    resultScreen.style.display ="none"
   startQuiz()
})

     //start quiz function
    const startQuiz = ()=>{
    startScreen.classList.remove("active");
    quizScreen.classList.add("active") 
    
    answerBox.textContent = ""
    answersDisabled = false;
    const progress = ((currentQuestionIndex + 1) /questions.length) * 100;
    progressMeter.style.width = progress + '%'
    if(currentQuestionIndex < questions.length){

        //displaying questions
        const questionUpdate = questions[currentQuestionIndex].question;
        questionBox.textContent = questionUpdate;
        questionNumber.textContent = currentQuestionIndex + 1;
        
        //displaying answers
        const answers = questions[currentQuestionIndex].answers;
        answers.forEach((answer)=>{
            const btn = document.createElement("button");
           
            btn.textContent = answer;
            btn.className ="answer-btn"
            btn.addEventListener('click',selectedAnswer);
            
            answerBox.appendChild(btn);
        })
    }else{
        quizScreen.classList.remove("active");
        resultScreen.classList.add("active")
       finalScore.textContent = score;
    }
    }

//selected answer function
    const selectedAnswer = (event)=>{
        if(answersDisabled) return;
        answersDisabled=true;
        const selectedBtn = event.target;        
        const isCorrect = selectedBtn.textContent === questions[currentQuestionIndex].correct;
        
       if(isCorrect){
        selectedBtn.classList.add('correct-answer')
        score ++;
        scoreContent.textContent = score;
        setTimeout(()=>{
            currentQuestionIndex++;
            startQuiz()
        },2000)
       }else{
        selectedBtn.classList.add("wrong-answer")
         setTimeout(()=>{
            currentQuestionIndex++;
            startQuiz()
        },2000)
       }
        
    }

//event listeners
startScreenBtn.addEventListener('click',startQuiz)


