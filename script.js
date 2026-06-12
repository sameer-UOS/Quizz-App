let questions = [
{
    question : "What is the capital of pakistan",
    option : ["Lahore ","Islamabad","khyber pukhtunkhwa","Punjab"],
    correct : 1
},
{
    question : "Who is the Founder Of pakistan",
    option : ["Alama Iqbal","Quaid E Azama","Liaqat Ali Khan","Abdul Qadir"],
    correct : 1
},
{
    question : "What is the national game of pakistan",
    option : ["Cricket","Footbal","Hokey","Table Tannes"],
    correct : 2
}
]

let currentIndex = 0;
let score = 0;

function showQuestion(){

    let {question,option}= questions[currentIndex];
     document.getElementById("Question").innerText = question;
    let opt1 = document.getElementById("opt1").innerText = option[0]
    let opt2 = document.getElementById("opt2").innerText = option[1]
    let opt3 = document.getElementById("opt3").innerText = option[2]
    let opt4 = document.getElementById("opt4").innerText = option[3]
}

showQuestion();

let btn1 = document.getElementById("opt1");
let btn2 = document.getElementById("opt2");
let btn3 = document.getElementById("opt3");
let btn4 = document.getElementById("opt4");
let buttons = [btn1,btn2,btn3,btn4]
function checkAnswer(selectedIndex){

    if(selectedIndex ===questions[currentIndex].correct){
        alert("Correct")
        score++;
        buttons[questions[currentIndex].correct].style.backgroundColor = "green"
    }

    else{
        alert("Wrong Answer");
        buttons[selectedIndex].style.backgroundColor = "red"
        buttons[questions[currentIndex].correct].style.backgroundColor = "green";
    }

    document.getElementById("score").innerText = `Score : ${score}`
    buttons.forEach(btn => btn.disabled = true)
}

document.getElementById("opt1").addEventListener("click",()=>{
    checkAnswer(0);
})

document.getElementById("opt2").addEventListener("click",()=>{
    checkAnswer(1);
})

document.getElementById("opt3").addEventListener("click",()=>{
    checkAnswer(2);
})

document.getElementById("opt4").addEventListener("click",()=>{
    checkAnswer(3);
})

document.getElementById("next").addEventListener("click",()=>{
    currentIndex++;
    buttons.forEach(btn=>{
        btn.style.backgroundColor = ""
    })

    buttons.forEach(btn => btn.disabled = false)

    if(currentIndex>=questions.length){
        document.getElementById("Question").innerText = "Quizz End";
        document.getElementById("score").innerText =  `Total Score : ${score}`
        return ;
    }
    showQuestion()
})

document.getElementById("restart").addEventListener("click",()=>{
    currentIndex = 0;
    score = 0;
      document.getElementById("score").innerText = "Score : 0";

    buttons.forEach(btn=>{
        btn.style.backgroundColor = "";
        btn.disabled = false;
    });
    
    showQuestion()
})
