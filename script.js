const categories = ["History", "Food", "Traditions", "Parade", "Fun Facts"];
const values = [100, 200, 300, 400, 500];

// SET 1
const qaDataSet1 = {
  "History-100": { q: "In what year was the first Thanksgiving celebrated?", a: "1621" },
  "History-200": { q: "Which Native American tribe celebrated the first Thanksgiving with the Pilgrims?", a: "Wampanoag" },
  "History-300": { q: "Which U.S. President made Thanksgiving a national holiday?", a: "Abraham Lincoln" },
  "History-400": { q: "What ship brought the Pilgrims to America?", a: "The Mayflower" },
  "History-500": { q: "What was the name of the Pilgrims' settlement?", a: "Plymouth" },

  "Food-100": { q: "What is the most common main dish at Thanksgiving dinner?", a: "Turkey" },
  "Food-200": { q: "What red fruit sauce is a traditional side dish?", a: "Cranberry sauce" },
  "Food-300": { q: "What type of pie is most associated with Thanksgiving?", a: "Pumpkin pie" },
  "Food-400": { q: "What bread-based dish is often cooked inside the turkey?", a: "Stuffing" },
  "Food-500": { q: "What nut is used in a classic Southern pie served at Thanksgiving?", a: "Pecan" },

  "Traditions-100": { q: "What sport is commonly watched on Thanksgiving Day?", a: "Football" },
  "Traditions-200": { q: "What large department store sponsors a famous Thanksgiving Day parade?", a: "Macy's" },
  "Traditions-300": { q: "What Friday follows Thanksgiving and is known for shopping deals?", a: "Black Friday" },
  "Traditions-400": { q: "What is the name of the tradition where the President spares a turkey?", a: "Turkey Pardon" },
  "Traditions-500": { q: "What is the name of the cornucopia-shaped decoration symbolizing abundance?", a: "Horn of Plenty" },

  "Parade-100": { q: "In which city is the most famous Thanksgiving parade held?", a: "New York City" },
  "Parade-200": { q: "What is the name of the famous Thanksgiving parade in NYC?", a: "Macy's Thanksgiving Day Parade" },
  "Parade-300": { q: "What type of giant figures float above the streets in the parade?", a: "Balloons" },
  "Parade-400": { q: "What street does the NYC parade traditionally march down?", a: "6th Avenue" },
  "Parade-500": { q: "What is the final float in the parade traditionally themed around?", a: "Santa Claus" },

  "Fun Facts-100": { q: "What bird did Ben Franklin suggest as the national bird?", a: "Turkey" },
  "Fun Facts-200": { q: "How many days did the first Thanksgiving feast last?", a: "Three" },
  "Fun Facts-300": { q: "What U.S. state consumes the most turkey on Thanksgiving?", a: "California" },
  "Fun Facts-400": { q: "What utensil was not used at the first Thanksgiving?", a: "Fork" },
  "Fun Facts-500": { q: "What is the average number of calories consumed on Thanksgiving Day?", a: "4,500" }
};

// SET 2
const qaDataSet2 = {
  "History-100": { q: "Which U.S. President moved Thanksgiving up a week in 1939?", a: "Franklin D. Roosevelt" },
  "History-200": { q: "What Native American leader helped the Pilgrims survive their first winter?", a: "Squanto" },
  "History-300": { q: "Which U.S. President was the first to officially pardon a turkey?", a: "George H. W. Bush" },
  "History-400": { q: "What colony celebrated the first Thanksgiving?", a: "Plymouth Colony" },
  "History-500": { q: "What English document influenced the Pilgrims' self-governance?", a: "The Mayflower Compact" },

  "Food-100": { q: "What sauce is made from turkey drippings?", a: "Gravy" },
  "Food-200": { q: "Which orange vegetable is often topped with marshmallows at Thanksgiving?", a: "Sweet potatoes" },
  "Food-300": { q: "What is the name of the dessert made with pecans and corn syrup?", a: "Pecan pie" },
  "Food-400": { q: "Which fruit is often used in Thanksgiving relishes and sauces?", a: "Cranberries" },
  "Food-500": { q: "What is the name of the dish made with green beans, cream of mushroom soup, and fried onions?", a: "Green bean casserole" },

  "Traditions-100": { q: "What do many families do before eating Thanksgiving dinner?", a: "Say what they're thankful for" },
  "Traditions-200": { q: "What do people break to make a wish after dinner?", a: "Wishbone" },
  "Traditions-300": { q: "What shopping day follows Thanksgiving?", a: "Black Friday" },
  "Traditions-400": { q: "What is the name of the Monday after Thanksgiving known for online deals?", a: "Cyber Monday" },
  "Traditions-500": { q: "What is the name of the day when people volunteer to serve meals to the needy?", a: "Thanksgiving Day of Service" },

  "Parade-100": { q: "What famous cartoon dog has appeared in the Macy's parade since 1968?", a: "Snoopy" },
  "Parade-200": { q: "What is the name of the large balloon characters in the parade?", a: "Floats" },
  "Parade-300": { q: "What network broadcasts the Macy’s Thanksgiving Day Parade?", a: "NBC" },
  "Parade-400": { q: "What time does the Macy’s parade typically start?", a: "9:00 AM" },
  "Parade-500": { q: "What was the first balloon character in the Macy’s parade?", a: "Felix the Cat" },

  "Fun Facts-100": { q: "What sound does a male turkey make?", a: "Gobble" },
  "Fun Facts-200": { q: "What is a baby turkey called?", a: "Poults" },
  "Fun Facts-300": { q: "Which U.S. state raises the most turkeys?", a: "Minnesota" },
  "Fun Facts-400": { q: "What is the fleshy red part on a turkey’s beak called?", a: "Snood" },
  "Fun Facts-500": { q: "How many turkeys are eaten each Thanksgiving in the U.S.?", a: "About 46 million" }
};

// SET 3
const qaDataSet3 = {
  "History-100": { q: "What year did Thanksgiving become a federal holiday?", a: "1863" },
  "History-200": { q: "Who was the governor of Plymouth during the first Thanksgiving?", a: "William Bradford" },
  "History-300": { q: "Which woman campaigned to make Thanksgiving a national holiday?", a: "Sarah Josepha Hale" },
  "History-400": { q: "What was the name of the Native American who acted as interpreter for the Pilgrims?", a: "Tisquantum (Squanto)" },
  "History-500": { q: "What was the name of the feast celebrated by Spanish explorers in 1565, predating the Pilgrims?", a: "The St. Augustine Thanksgiving" },

  "Food-100": { q: "What is the name of the bread-based side dish often made with celery and onions?", a: "Stuffing" },
  "Food-200": { q: "Which pie is made from a nut that grows on trees in the South?", a: "Pecan pie" },
  "Food-300": { q: "What is the name of the dish made with mashed sweet potatoes and brown sugar?", a: "Candied yams" },
  "Food-400": { q: "What is the name of the sauce made from cooked berries and sugar?", a: "Cranberry sauce" },
  "Food-500": { q: "What is the name of the dessert made with apples and a crumb topping?", a: "Apple crisp" },

  "Traditions-100": { q: "What do many people do after Thanksgiving dinner?", a: "Take a nap" },
  "Traditions-200": { q: "What is the name of the turkey that is spared each year?", a: "The National Thanksgiving Turkey" },
  "Traditions-300": { q: "What is the name of the event where people run before eating Thanksgiving dinner?", a: "Turkey Trot" },
  "Traditions-400": { q: "What do many people do the day after Thanksgiving?", a: "Go shopping" },
  "Traditions-500": { q: "What is the name of the tradition where people share what they’re thankful for?", a: "Giving thanks" },

  "Parade-100": { q: "What is the name of the marching bands in the Macy’s parade?", a: "High school and college bands" },
  "Parade-200": { q: "What is the name of the street where the Macy’s parade ends?", a: "34th Street" },
  "Parade-300": { q: "What is the name of the famous turkey balloon in the parade?", a: "Tom Turkey" },
  "Parade-400": { q: "What is the name of the float that ends the parade?", a: "Santa’s Sleigh" },
  "Parade-500": { q: "What year did the Macy’s parade first begin?", a: "1924" },

  "Fun Facts-100": { q: "What month does Canada celebrate Thanksgiving?", a: "October" },
  "Fun Facts-200": { q: "What is the name of the loose skin under a turkey’s neck?", a: "Wattle" },
  "Fun Facts-300": { q: "What is the average weight of a Thanksgiving turkey?", a: "15 pounds" },
  "Fun Facts-400": { q: "What is the most popular Thanksgiving side dish in the U.S.?", a: "Mashed potatoes" },
  "Fun Facts-500": { q: "What animated special features a Thanksgiving dinner of toast and popcorn?", a: "A Charlie Brown Thanksgiving" }
};

// Gobble Jr. (Ages 9–12)
const qaDataSetKids1 = {
  "History-100": { q: "What ship brought the Pilgrims to America?", a: "The Mayflower" },
  "History-200": { q: "What Native American helped the Pilgrims grow crops?", a: "Squanto" },
  "History-300": { q: "What was the name of the Pilgrims' colony?", a: "Plymouth" },
  "History-400": { q: "What year was the first Thanksgiving celebrated?", a: "1621" },
  "History-500": { q: "What agreement did the Pilgrims sign before landing?", a: "The Mayflower Compact" },

  "Food-100": { q: "What bird is the traditional main dish at Thanksgiving?", a: "Turkey" },
  "Food-200": { q: "What sweet red sauce is made from berries?", a: "Cranberry sauce" },
  "Food-300": { q: "What pie is made from a large orange squash?", a: "Pumpkin pie" },
  "Food-400": { q: "What do you pour on mashed potatoes?", a: "Gravy" },
  "Food-500": { q: "What dish is made with green beans and crispy onions?", a: "Green bean casserole" },

  "Traditions-100": { q: "What do people often say before eating Thanksgiving dinner?", a: "What they're thankful for" },
  "Traditions-200": { q: "What do two people pull apart to make a wish?", a: "Wishbone" },
  "Traditions-300": { q: "What do many people do after a big Thanksgiving meal?", a: "Take a nap" },
  "Traditions-400": { q: "What is the name of the race held on Thanksgiving morning?", a: "Turkey Trot" },
  "Traditions-500": { q: "What do people often do to help others on Thanksgiving?", a: "Volunteer or donate food" },

  "Parade-100": { q: "What city hosts the famous Macy’s Thanksgiving Day Parade?", a: "New York City" },
  "Parade-200": { q: "What floats high in the sky during the parade?", a: "Giant balloons" },
  "Parade-300": { q: "What cartoon dog is a regular in the parade?", a: "Snoopy" },
  "Parade-400": { q: "Who appears at the end of the parade?", a: "Santa Claus" },
  "Parade-500": { q: "What kind of bands perform in the parade?", a: "Marching bands" },

  "Fun Facts-100": { q: "What sound does a turkey make?", a: "Gobble gobble" },
  "Fun Facts-200": { q: "What do you call a baby turkey?", a: "Poults" },
  "Fun Facts-300": { q: "What’s the average weight of a Thanksgiving turkey?", a: "15 pounds" },
  "Fun Facts-400": { q: "What cartoon features toast and popcorn for Thanksgiving?", a: "A Charlie Brown Thanksgiving" },
  "Fun Facts-500": { q: "What’s the name of the turkey the President pardons?", a: "The National Thanksgiving Turkey" }
};

// Turkey Tykes (Ages 12–15)
const qaDataSetKids2 = {
  "History-100": { q: "What Native American tribe joined the Pilgrims at the first Thanksgiving?", a: "Wampanoag" },
  "History-200": { q: "Who was the governor of Plymouth Colony?", a: "William Bradford" },
  "History-300": { q: "Which U.S. President declared Thanksgiving a national holiday in 1863?", a: "Abraham Lincoln" },
  "History-400": { q: "What was the purpose of the Mayflower Compact?", a: "To establish self-government" },
  "History-500": { q: "Who was the Native American chief who made peace with the Pilgrims?", a: "Massasoit" },

  "Food-100": { q: "What is the name of the bread-based dish often cooked inside the turkey?", a: "Stuffing" },
  "Food-200": { q: "Which pie is made with nuts and corn syrup?", a: "Pecan pie" },
  "Food-300": { q: "What sweet dish is made with sweet potatoes and marshmallows?", a: "Candied yams" },
  "Food-400": { q: "What is the name of the dessert with apples and a crumb topping?", a: "Apple crisp" },
  "Food-500": { q: "What is the name of the sauce made from turkey drippings?", a: "Gravy" },

  "Traditions-100": { q: "What day of the week is Thanksgiving celebrated?", a: "Thursday" },
  "Traditions-200": { q: "What do people often do to help others on Thanksgiving?", a: "Volunteer or donate food" },
  "Traditions-300": { q: "What do people often do after dinner?", a: "Watch football or nap" },
  "Traditions-400": { q: "What is the name of the race people run on Thanksgiving?", a: "Turkey Trot" },
  "Traditions-500": { q: "What do people often do before eating?", a: "Say what they’re thankful for" },

  "Parade-100": { q: "What parade is famous on Thanksgiving?", a: "Macy’s Thanksgiving Day Parade" },
  "Parade-200": { q: "What floats above the streets in the parade?", a: "Giant balloons" },
  "Parade-300": { q: "What street does the NYC parade go down?", a: "6th Avenue" },
  "Parade-400": { q: "What float ends the parade?", a: "Santa’s Sleigh" },
  "Parade-500": { q: "What year did the Macy’s parade begin?", a: "1924" },

  "Fun Facts-100": { q: "What do you call the red thing on a turkey’s neck?", a: "Wattle" },
  "Fun Facts-200": { q: "What’s the average number of calories eaten on Thanksgiving?", a: "About 4,500" },
  "Fun Facts-300": { q: "What state eats the most turkey?", a: "California" },
  "Fun Facts-400": { q: "What month does Canada celebrate Thanksgiving?", a: "October" },
  "Fun Facts-500": { q: "What is the name of the turkey the President saves?", a: "The National Thanksgiving Turkey" }
};

let qaData = qaDataSet1;
let currentTeam = 1;
const scores = { 1: 0, 2: 0 };
let currentCard = null;
let lastAction = null;
let timerId = null;
let countdown = 20;
let isThrow = false;
let throwTargetTeam = null;

const modal = document.getElementById("answer-modal");
const btnYes = document.getElementById("btn-yes");
const btnNo = document.getElementById("btn-no");
const btnThrow = document.getElementById("btn-throw");
const undoBtn = document.getElementById("undo-btn");

function buildBoard() {
  const categoryRow = document.getElementById("category-row");
  const cardGrid = document.getElementById("card-grid");
  categoryRow.innerHTML = "";
  cardGrid.innerHTML = "";

  categories.forEach(category => {
    const header = document.createElement("div");
    header.className = "card header";
    header.textContent = category;
    categoryRow.appendChild(header);
  });

  values.forEach(value => {
    categories.forEach(category => {
      const card = document.createElement("div");
      card.className = "card";
      card.dataset.state = "hidden";
      card.dataset.key = `${category}-${value}`;
      card.textContent = `$${value}`;
      card.addEventListener("click", handleCardClick);
      cardGrid.appendChild(card);
    });
  });
}

function handleCardClick(e) {
  const card = e.currentTarget;
  const key = card.dataset.key;
  const state = card.dataset.state;

  if (!qaData[key] || state === "used") return;

  if (state === "hidden") {
    card.textContent = qaData[key].q;
    card.dataset.state = "question";
    card.classList.add("revealed");
    currentCard = card;
    btnThrow.classList.remove("hidden");
    startTimer(key);
  } else if (state === "question") {
    clearInterval(timerId);
    hideTimer();
    btnThrow.classList.add("hidden");
    card.textContent = qaData[key].a;
    card.dataset.state = "answer";
    confirmAnswer(key);
  }
}

function startTimer(key) {
  clearInterval(timerId);
  countdown = 20;
  document.getElementById("time-left").textContent = countdown;
  document.getElementById("timer-box").classList.remove("hidden");

  timerId = setInterval(() => {
    countdown--;
    document.getElementById("time-left").textContent = countdown;

    if (countdown <= 0) {
      clearInterval(timerId);
      hideTimer();
      btnThrow.classList.add("hidden");
      currentCard.textContent = qaData[key].a;
      currentCard.dataset.state = "answer";
      confirmAnswer(key);
    }
  }, 1000);
}

function hideTimer() {
  document.getElementById("timer-box").classList.add("hidden");
}

function confirmAnswer(key) {
  clearInterval(timerId);
  hideTimer();
  btnThrow.classList.add("hidden");
  modal.classList.remove("hidden");

  btnYes.onclick = () => {
    modal.classList.add("hidden");
    handleAnswer("yes", key);
  };

  btnNo.onclick = () => {
    modal.classList.add("hidden");
    handleAnswer("no", key);
  };
}
function handleAnswer(response, key) {
  const value = parseInt(key.split("-")[1]);
  let scoringTeam = currentTeam;

  if (isThrow) {
    if (response === "yes") {
      scores[scoringTeam] += value;
    }
    lastAction = { key, value, team: scoringTeam, result: response };
    markCardUsed();
    updateScores();
    isThrow = false;
    throwTargetTeam = null;
    document.querySelectorAll(".team").forEach(p => p.classList.remove("active"));
    document.querySelector(`#team${currentTeam}`).classList.add("active");
    document.getElementById("turn-indicator").textContent = `🎯 Team ${currentTeam}'s Turn`;
    return;
  }

  if (response === "yes") {
    scores[currentTeam] += value;
    lastAction = { key, value, team: currentTeam, result: "yes" };
  } else {
    scores[currentTeam] -= value;
    lastAction = { key, value, team: currentTeam, result: "no" };
  }

  updateScores();
  markCardUsed();
  switchTeam();
}

function markCardUsed() {
  currentCard.dataset.state = "used";
  currentCard.classList.add("used");
}

function updateScores() {
  document.querySelector("#team1 .score").textContent = scores[1];
  document.querySelector("#team2 .score").textContent = scores[2];
}

function switchTeam() {
  currentTeam = currentTeam === 1 ? 2 : 1;
  document.querySelectorAll(".team").forEach(p => p.classList.remove("active"));
  document.querySelector(`#team${currentTeam}`).classList.add("active");
  document.getElementById("turn-indicator").textContent = `🎯 Team ${currentTeam}'s Turn`;
}

undoBtn.onclick = () => {
  if (!lastAction) {
    alert("Nothing to undo.");
    return;
  }

  const { key, value, team, result } = lastAction;
  const card = [...document.querySelectorAll(".card")].find(c => c.dataset.key === key);
  if (!card) return;

  if (result === "yes") {
    scores[team] -= value;
  } else {
    scores[team] += value;
  }

  card.textContent = `$${value}`;
  card.dataset.state = "hidden";
  card.classList.remove("used", "revealed");

  currentTeam = team;
  updateScores();
  document.querySelectorAll(".team").forEach(p => p.classList.remove("active"));
  document.querySelector(`#team${currentTeam}`).classList.add("active");
  document.getElementById("turn-indicator").textContent = `🎯 Team ${currentTeam}'s Turn`;

  lastAction = null;
  isThrow = false;
  throwTargetTeam = null;
};

btnThrow.onclick = () => {
  isThrow = true;
  throwTargetTeam = currentTeam === 1 ? 2 : 1;
  currentTeam = throwTargetTeam;
  document.querySelectorAll(".team").forEach(p => p.classList.remove("active"));
  document.querySelector(`#team${currentTeam}`).classList.add("active");
  document.getElementById("turn-indicator").textContent = `🎯 Team ${currentTeam}'s Turn (Thrown Question)`;
  btnThrow.classList.add("hidden");
  startTimer(currentCard.dataset.key);
};

function loadSelectedSet() {
  const selected = document.getElementById("setSelect").value;
  if (selected === "1") qaData = qaDataSet1;
  else if (selected === "2") qaData = qaDataSet2;
  else if (selected === "3") qaData = qaDataSet3;
  else if (selected === "kids1") qaData = qaDataSetKids1;
  else if (selected === "kids2") qaData = qaDataSetKids2;

  scores[1] = 0;
  scores[2] = 0;
  currentTeam = 1;
  lastAction = null;
  isThrow = false;
  throwTargetTeam = null;
  updateScores();
  buildBoard();
  document.querySelectorAll(".team").forEach(p => p.classList.remove("active"));
  document.querySelector(`#team${currentTeam}`).classList.add("active");
  document.getElementById("turn-indicator").textContent = `🎯 Team ${currentTeam}'s Turn`;
}

loadSelectedSet(); // Load default set on page load