function startGame() {
    document.getElementById('splash').style.display = 'none';  // hide splash
    document.getElementById('game').style.display = 'flex';    // show game
}

const easyQuestions = [
  { question: "This person sang 'Dress'", answer: "taylor swift", img: "https://www.thelist.com/img/gallery/taylor-swift-explains-why-so-many-of-her-songs-are-about-her-life/intro-1684773343.jpg" },
  { question: "This person sang 'Baby'", answer: "justin bieber", img: "https://media.vanityfair.com/photos/63d16b6b14e07ec307e8d624/master/w_2560%2Cc_limit/GettyImages-1414522654.jpg" },
  { question: "This person sang 'Uptown Funk'", answer: "bruno mars", img: "https://naras.a.bigcontent.io/v1/static/bruno-mars_MI0004141313-MN0001032082" },
  { question: "This person played the voice actor of Elsa", answer: "idina menzel", img: "https://concord.com/wp-content/uploads/2017/12/Idina-Menzel_general-6_credit-Robin-Wong.jpg" },
  { question: "This person sang 'Hello'", answer: "adele", img: "https://people.com/thmb/fGSuU_nkRJvBT5mGE9FUD-U-nf4=/4000x0/filters:no_upscale():max_bytes(150000):strip_icc():focal(959x425:961x427)/Adele-vegas-111922-02-2000-1dd4c7676b084c708839c27f139fc75c.jpg" },
  { question: "This person sang 'Roar'", answer: "katy perry", img: "https://people.com/thmb/jqDCNpwKlacOuz4qL9HWWa_cB_k=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc():focal(952x202:954x204)/katy-perry-american-idol-main-030725-33b807385d7a46299638813cc9b8f4cc.jpg" },
  { question: "This person played as Spider-Man", answer: "tom holland", img: "https://variety.com/wp-content/uploads/2023/10/GettyImages-1495259778-e1696875689554.jpg?w=1024" },
  { question: "This person sang 'Diamonds'", answer: "rihanna", img: "https://i8.amplience.net/i/naras/GettyImages-1436969511" },
  { question: "This person sang 'Drivers License'", answer: "olivia rodrigo", img: "https://images2.minutemediacdn.com/image/upload/c_crop,w_5000,h_2812,x_0,y_102/c_fill,w_720,ar_16:9,f_auto,q_auto,g_auto/images/voltaxMediaLibrary/mmsport/si_lifestyle/01kcm32zvckapzzd8gdp.jpg" }
];

const mediumQuestions = [
  { question: "This celebrity is well known for making emotional pop songs that talk about growing up, heartbreak, and real-life feelings.", answer: "olivia rodrigo", img: "https://images2.minutemediacdn.com/image/upload/c_crop,w_5000,h_2812,x_0,y_102/c_fill,w_720,ar_16:9,f_auto,q_auto,g_auto/images/voltaxMediaLibrary/mmsport/si_lifestyle/01kcm32zvckapzzd8gdp.jpg" },
  { question: "This celebrity is famous for creating unique music, wearing oversized clothes, and promoting body positivity.", answer: "billie eilish", img: "https://www.rollingstone.com/wp-content/uploads/2025/10/Billie-Eilish-birds-of-a-feather-song.jpg?w=1581&h=1054&crop=1" },
  { question: "This celebrity is widely known for acting in teen dramas and major movies while also being a fashion icon.", answer: "zendaya", img: "https://assets.teenvogue.com/photos/570c0a052418403a484407dc/16:9/w_2560%2Cc_limit/Zendaya.jpg" },
  { question: "This celebrity became popular through short dance videos and content on social media platforms.", answer: "charli d'amelio", img: "https://nationaltoday.com/wp-content/uploads/2022/04/54-Charli-DAmelio-1200x834.jpg" },
  { question: "This celebrity is best known for acting in dark, mysterious roles that attract younger audiences.", answer: "jenna ortega", img: "https://media.cnn.com/api/v1/images/stellar/prod/230302192026-jenna-ortega-sag-awards-file-restricted.jpg?c=original" },
  { question: "This celebrity is known worldwide for being part of a K-pop group and for strong singing and dancing skills.", answer: "jungkook", img: "https://www.allkpop.com/upload/2025/07/content/220803/1753185781-jungkook-resized-1200px.png" },
  { question: "This celebrity is famous for creating large-scale online videos that involve challenges, giveaways, and helping others.", answer: "mrbeast", img: "https://fortune.com/img-assets/wp-content/uploads/2026/01/GettyImages-2233639019-e1768320023444.jpg?format=webp&w=1440&q=100" },
  { question: "This celebrity is known for breaking stereotypes through music, fashion, and bold self-expression.", answer: "lil nas x", img: "https://www.rollingstone.com/wp-content/uploads/2025/03/GettyImages-2203015530-2.jpg?w=1581&h=1054&crop=1" },
  { question: "This celebrity is well known for makeup, beauty brands, and strong influence on social media trends.", answer: "kylie jenner", img: "https://robbreport.com/wp-content/uploads/2025/05/kylie-jenner.jpg?w=1024" },
  { question: "This celebrity is known for playing the role of Conrad in 'The Summer I Turned Pretty'", answer: "chris briney", img: "https://www.hollywoodreporter.com/wp-content/uploads/2025/10/GettyImages-2235977596-e1760047597865.jpg?w=2000&h=1126&crop=1" }
];

const hardQuestions = [
  { question: "Known as the King of Pop", answer: "michael jackson", clue: "Moonwalk", img: "https://image.elle.se/image-4515524?imageId=4515524&width=1320&height=689&format=webp&compression=90" },
  { question: "They sang 'Baby Shark'", answer: "pinkfong", clue: "P _ _ k f _ n g", img: "https://s.abcnews.com/images/International/pinkfong-1-ht-jt-180830_hpMain_16x9_1600.jpg" }
];

let questions = [];
let currentMode = "";
let index = 0;

function enableGame() {
  document.getElementById("answerInput").style.display = "inline";
  document.getElementById("submitBtn").style.display = "inline";
  document.getElementById("finishMessage").style.display = "none";
  document.getElementById("restartBtn").style.display = "none";
  document.getElementById("message").innerText = "";
  document.getElementById("celebrityImage").style.display = "none";
  document.getElementById("nextBtn").style.display = "none";
  document.getElementById("tryBtn").style.display = "none";
  document.getElementById("answerInput").focus();
}

function hideGameControls() {
  document.getElementById("answerInput").style.display = "none";
  document.getElementById("submitBtn").style.display = "none";
  document.getElementById("tryBtn").style.display = "none";
  document.getElementById("nextBtn").style.display = "none";
  document.getElementById("celebrityImage").style.display = "none";
}

function showFinishScreen() {
  document.getElementById("question").innerText = "";
  document.getElementById("clue").innerText = "";
  document.getElementById("message").innerText = "You completed the game!";
  document.getElementById("finishMessage").style.display = "block";
  document.getElementById("restartBtn").style.display = "inline";
  document.getElementById("celebrityImage").style.display = "none";
  document.getElementById("nextBtn").style.display = "none";
}

function loadQuestion() {
  if (index >= questions.length) {
    hideGameControls();
    showFinishScreen();
    return;
  }

  const question = questions[index];
  document.getElementById("question").innerText = question.question;
  document.getElementById("answerInput").value = "";
  document.getElementById("message").innerText = "";
  document.getElementById("tryBtn").style.display = "none";
  document.getElementById("celebrityImage").style.display = "none";
  document.getElementById("nextBtn").style.display = "none";

  if (currentMode === "hard") {
    document.getElementById("clue").innerText = "Clue: " + question.clue;
  } else {
    document.getElementById("clue").innerText = "";
  }
}

function startEasy() { currentMode="easy"; questions=easyQuestions; index=0; document.querySelector('.mode-buttons').style.display='none'; enableGame(); loadQuestion();}
function startMedium() { currentMode="medium"; questions=mediumQuestions; index=0; document.querySelector('.mode-buttons').style.display='none'; enableGame(); loadQuestion();}
function startHard() { currentMode="hard"; questions=hardQuestions; index=0; document.querySelector('.mode-buttons').style.display='none'; enableGame(); loadQuestion();}

function checkAnswer() {
  if (questions.length === 0) return;

  const inputBox = document.getElementById("answerInput");
  const userAnswer = inputBox.value.toLowerCase().trim();
  const correctAnswer = questions[index].answer.toLowerCase();

  if (userAnswer === correctAnswer) {
    document.getElementById("message").innerText = "Correct!";

    // Show celebrity image
    const imgEl = document.getElementById("celebrityImage");
    imgEl.src = questions[index].img;
    imgEl.style.display = "block";

    // Hide input and submit, show Next button
    document.getElementById("answerInput").style.display = "none";
    document.getElementById("submitBtn").style.display = "none";
    document.getElementById("nextBtn").style.display = "inline";
    document.getElementById("tryBtn").style.display = "none";
  } else {
    // WRONG answer: only show Try Again
    document.getElementById("message").innerText = "Wrong! Try Again.";
    document.getElementById("tryBtn").style.display = "inline";
    inputBox.value = "";
    inputBox.focus();
    // Hide Submit to prevent double buttons
    document.getElementById("submitBtn").style.display = "none";
  }
}

function nextQuestion() {
  index++;
  enableGame();
  loadQuestion();
}

function tryAgain() {
  document.getElementById("answerInput").value = "";
  document.getElementById("message").innerText = "";
  document.getElementById("tryBtn").style.display = "none";
  document.getElementById("submitBtn").style.display = "inline";
  document.getElementById("answerInput").style.display = "inline";
  document.getElementById("answerInput").focus();
}

function restartGame() {
  index = 0;
  questions = [];
  currentMode = "";
  hideGameControls();
  document.getElementById("question").innerText = "Please choose a mode to start the game, Thank You !";
  document.getElementById("message").innerText = "";
  document.getElementById("finishMessage").style.display = "none";
  document.getElementById("restartBtn").style.display = "none";
  document.querySelector('.mode-buttons').style.display = 'flex';
}