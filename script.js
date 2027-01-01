const streakCount = document.getElementById("streak-count");
const lessonCount = document.getElementById("lesson-count");
const missedCount = document.getElementById("missed-count");
const completeButton = document.getElementById("complete-lesson");
const motivationMessage = document.getElementById("motivation-message");

const lessonsStorageKey = "kannada-lessons-completed";
const streakStorageKey = "kannada-daily-streak";
const missedDaysStorageKey = "kannada-missed-days";
const dateStorageKey = "kannada-last-completion-date";
const dailyJokes = [
  {
    setup: "Why did the student bring a ladder to school?",
    punchline: "To get to high school!"
  },
  {
    setup: "What do you call a bear with no teeth?",
    punchline: "A gummy bear!"
  },
  {
    setup: "Why did the bicycle fall over?",
    punchline: "It was two-tired!"
  },
  {
    setup: "Why did the teddy bear skip dessert?",
    punchline: "It was already stuffed!"
  },
  {
    setup: "What do you call a sleeping dinosaur?",
    punchline: "A dino-snore!"
  },
  {
    setup: "Why did the music teacher need a ladder?",
    punchline: "To reach the high notes!"
  },
  {
    setup: "Why did the student eat their homework?",
    punchline: "The teacher said it was a piece of cake!"
  },
  {
    setup: "Why was the math book sad?",
    punchline: "It had too many problems!"
  },
  {
    setup: "Why did the computer go to the doctor?",
    punchline: "It caught a virus!"
  },
  {
    setup: "What kind of tree fits in your hand?",
    punchline: "A palm tree!"
  },
  {
    setup: "Why did the cookie go to the nurse?",
    punchline: "It was feeling crummy!"
  },
  {
    setup: "What do you call cheese that isn't yours?",
    punchline: "Nacho cheese!"
  },
  {
    setup: "Why did the banana go to the doctor?",
    punchline: "It wasn't peeling well!"
  },
  {
    setup: "What did one wall say to the other wall?",
    punchline: "I'll meet you at the corner!"
  },
  {
    setup: "Why did the orange stop rolling?",
    punchline: "It ran out of juice!"
  },
  {
    setup: "What do you call a pig that knows karate?",
    punchline: "A pork chop!"
  },
  {
    setup: "Why did the golfer bring two pairs of pants?",
    punchline: "In case they got a hole in one!"
  },
  {
    setup: "What do you call a fish wearing a bow tie?",
    punchline: "Sofishticated!"
  },
  {
    setup: "Why did the scarecrow win an award?",
    punchline: "It was outstanding in its field!"
  },
  {
    setup: "What did the zero say to the eight?",
    punchline: "Nice belt!"
  },
  {
    setup: "Why was the broom late?",
    punchline: "It swept in!"
  },
  {
    setup: "What do you call a funny mountain?",
    punchline: "Hill-arious!"
  },
  {
    setup: "Why did the tomato turn red?",
    punchline: "It saw the salad dressing!"
  },
  {
    setup: "What do you call a dinosaur with a great vocabulary?",
    punchline: "A thesaurus!"
  },
  {
    setup: "Why did the student bring a pencil to bed?",
    punchline: "To draw the curtains!"
  },
  {
    setup: "What do you call a snowman in summer?",
    punchline: "A puddle!"
  },
  {
    setup: "Why did the lemon stop halfway up the hill?",
    punchline: "It ran out of zest!"
  },
  {
    setup: "What do clouds wear under their clothes?",
    punchline: "Thunderwear!"
  },
  {
    setup: "Why did the chicken join a band?",
    punchline: "Because it had the drumsticks!"
  },
  {
    setup: "What do you call a belt made of watches?",
    punchline: "A waist of time!"
  },
  {
    setup: "Why couldn't the pony sing?",
    punchline: "It was a little horse!"
  },
  {
    setup: "What do you call a happy cowboy?",
    punchline: "A jolly rancher!"
  },
  {
    setup: "Why did the calendar feel popular?",
    punchline: "It had lots of dates!"
  }
];

function getLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getDailyJoke(date = new Date()) {
  const todayString = getLocalDateString(date);
  const dayNumber = Math.floor(Date.parse(`${todayString}T00:00:00Z`) / 86400000);
  const jokeIndex = dayNumber % dailyJokes.length;

  return dailyJokes[jokeIndex];
}

function getCalendarDayDifference(laterDate, earlierDate) {
  const laterTime = Date.parse(`${laterDate}T00:00:00Z`);
  const earlierTime = Date.parse(`${earlierDate}T00:00:00Z`);

  if (!Number.isFinite(laterTime) || !Number.isFinite(earlierTime)) {
    return 0;
  }

  return Math.max(0, Math.round((laterTime - earlierTime) / 86400000));
}

function getStoredCount(key) {
  const savedCount = Number(localStorage.getItem(key));

  if (!Number.isFinite(savedCount) || savedCount < 0) {
    return 0;
  }

  return Math.floor(savedCount);
}

function getYesterdayString(today) {
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  return getLocalDateString(yesterday);
}

let totalLessons = getStoredCount(lessonsStorageKey);
let streak = getStoredCount(streakStorageKey);
let totalMissedDays = getStoredCount(missedDaysStorageKey);
let lastCompletionDate = localStorage.getItem(dateStorageKey);

function getPendingMissedDays(todayString) {
  if (!lastCompletionDate) {
    return 0;
  }

  return Math.max(getCalendarDayDifference(todayString, lastCompletionDate) - 1, 0);
}

function updateDashboard() {
  const todayString = getLocalDateString(new Date());
  const yesterdayString = getYesterdayString(new Date());
  const completedToday = lastCompletionDate === todayString;
  const pendingMissedDays = getPendingMissedDays(todayString);
  const displayedStreak =
    completedToday || lastCompletionDate === yesterdayString ? streak : 0;

  streakCount.textContent = displayedStreak;
  lessonCount.textContent = totalLessons;
  missedCount.textContent = totalMissedDays + pendingMissedDays;

  completeButton.disabled = completedToday;
  completeButton.textContent = completedToday
    ? "Today's lesson completed!"
    : "Complete today's lesson";

  if (pendingMissedDays > 0) {
    motivationMessage.textContent =
      "Welcome back! A day away doesn't erase your progress. Start again with one small lesson.";
  } else if (completedToday) {
    motivationMessage.textContent =
      "You showed up for yourself today—wonderful work!";
  } else {
    motivationMessage.textContent =
      "Every journey grows one small step at a time. You can do this!";
  }
}

function celebrateCompletion() {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const buttonBounds = completeButton.getBoundingClientRect();
  const burst = document.createElement("div");
  const joke = getDailyJoke();
  const colors = ["#7450c8", "#ffbd4a", "#ff6b8a", "#42b98b", "#48a9e8"];
  const pieceCount = 72;
  const maxDistance = Math.min(window.innerWidth, window.innerHeight) * 0.48;
  const jokeCard = document.createElement("div");
  const jokeLabel = document.createElement("span");
  const jokeSetup = document.createElement("span");
  const jokePunchline = document.createElement("span");

  burst.className = "confetti-burst";
  burst.style.left = `${buttonBounds.left + buttonBounds.width / 2}px`;
  burst.style.top = `${buttonBounds.top + buttonBounds.height / 2}px`;

  jokeCard.className = "blast-joke";
  jokeCard.setAttribute("role", "status");
  jokeCard.setAttribute("aria-live", "polite");
  jokeLabel.className = "blast-joke__label";
  jokeLabel.textContent = "Today's joke";
  jokeSetup.className = "blast-joke__setup";
  jokeSetup.textContent = joke.setup;
  jokePunchline.className = "blast-joke__punchline";
  jokePunchline.textContent = joke.punchline;
  jokeCard.append(jokeLabel, jokeSetup, jokePunchline);
  burst.append(jokeCard);

  if (!prefersReducedMotion) {
    for (let index = 0; index < pieceCount; index += 1) {
      const angle = (2 * Math.PI * index) / pieceCount;
      const distance = 90 + Math.random() * maxDistance;
      const piece = document.createElement("span");

      piece.className = "confetti-piece";
      piece.setAttribute("aria-hidden", "true");
      piece.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
      piece.style.setProperty("--y", `${Math.sin(angle) * distance}px`);
      piece.style.setProperty("--spin", `${Math.random() * 720 - 360}deg`);
      piece.style.setProperty("--piece-color", colors[index % colors.length]);

      if (index % 2 === 0) {
        piece.classList.add("confetti-piece--round");
      }

      burst.append(piece);
    }
  }

  document.body.append(burst);
  window.setTimeout(function () {
    burst.querySelectorAll(".confetti-piece").forEach(function (piece) {
      piece.remove();
    });
  }, 1500);
  window.setTimeout(function () {
    burst.remove();
  }, 66000);
}

completeButton.addEventListener("click", function () {
  const todayString = getLocalDateString(new Date());

  if (lastCompletionDate === todayString) {
    return;
  }

  const yesterdayString = getYesterdayString(new Date());
  const pendingMissedDays = getPendingMissedDays(todayString);

  streak = lastCompletionDate === yesterdayString ? streak + 1 : 1;
  totalLessons += 1;
  totalMissedDays += pendingMissedDays;
  lastCompletionDate = todayString;

  localStorage.setItem(lessonsStorageKey, totalLessons);
  localStorage.setItem(streakStorageKey, streak);
  localStorage.setItem(missedDaysStorageKey, totalMissedDays);
  localStorage.setItem(dateStorageKey, lastCompletionDate);

  updateDashboard();
  celebrateCompletion();
});

updateDashboard();
