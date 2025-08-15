// Fade-in effect
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// Offline Alert
const offlineAlert = document.getElementById("offlineAlert");
function updateOnlineStatus() {
  if (!offlineAlert) return;
  if (navigator.onLine) {
    offlineAlert.style.display = "none";
  } else {
    offlineAlert.style.display = "block";
  }
}
updateOnlineStatus();
window.addEventListener('online', updateOnlineStatus);
window.addEventListener('offline', updateOnlineStatus);

// Function to get tip of the day based on current date
function getTipOfTheDay(tipsArray) {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24
  );
  return tipsArray[dayOfYear % tipsArray.length];
}

// Daily Baby Tips
const tips = [
  "Try to maintain a consistent feeding schedule.",
  "Always burp your baby after feeding.",
  "Use soft lighting during night-time feeds to help your baby sleep.",
  "Track wet and dirty diapers to monitor hydration.",
  "Take a moment to relax — a calm parent = a calm baby.",
  "Document sleep patterns to identify your baby's natural rhythm."
];
const tipText = document.getElementById("tipText");
if (tipText) tipText.textContent = getTipOfTheDay(tips);

// Mum Care Tips
const mumCareTips = [
  "Take at least 10 minutes to yourself today — breathe and relax.",
  "Stay hydrated; drinking water regularly helps recovery.",
  "Gentle stretching can help relieve tension in your shoulders and back.",
  "Ask for help when you need it — it’s okay to take a break.",
  "Remember, resting when the baby sleeps is more important than chores.",
  "Eat balanced meals, even small ones, to keep your energy up."
];
const mumCareText = document.getElementById("mumCareText");
if (mumCareText) mumCareText.textContent = getTipOfTheDay(mumCareTips);

// Last Entries on Dashboard
const lastFeed = document.getElementById("lastFeed");
const lastDiaper = document.getElementById("lastDiaper");
const lastSleep = document.getElementById("lastSleep");

if (lastFeed){
  const feeds = JSON.parse(localStorage.getItem("feeds")) || [];
  lastFeed.textContent = feeds.length
    ? `Feed: ${feeds[feeds.length - 1].time} — ${feeds[feeds.length - 1].amount} ml`
    : "No feeds logged yet.";
}
if (lastDiaper){
  const diapers = JSON.parse(localStorage.getItem("diapers")) || [];
  lastDiaper.textContent = diapers.length
    ? `Diaper: ${diapers[diapers.length - 1].time} — ${diapers[diapers.length - 1].type} — ${diapers[diapers.length - 1].stool}`
    : "No diapers logged yet.";
}
if (lastSleep){
  const sleeps = JSON.parse(localStorage.getItem("sleeps")) || [];
  if (sleeps.length){
    const s = sleeps[sleeps.length - 1];
    lastSleep.textContent = `Sleep: ${s.start} to ${s.end}${s.notes ? " — " + s.notes : ""}`;
  } else {
    lastSleep.textContent = "No sleep logged yet.";
  }
}

// Service Worker Registration for PWA (only works when served via http/https, not file://)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js')
      .then(reg => console.log('Service Worker registered.', reg))
      .catch(err => console.log('Service Worker registration failed:', err));
  });
}

// ---- Logging Pages ----

// Diaper Logging
const diaperForm = document.getElementById("diaperForm");
if (diaperForm) {
  diaperForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const time = document.getElementById("time").value;
    const type = document.getElementById("type").value;
    const stool = document.getElementById("stool").value;
    if (!time || !type || !stool) return;
    const diapers = JSON.parse(localStorage.getItem("diapers")) || [];
    diapers.push({ time, type, stool });
    localStorage.setItem("diapers", JSON.stringify(diapers));
    diaperForm.reset();
    alert("Diaper saved!");
  });
}

// Feed Logging
const feedForm = document.getElementById("feedForm");
if(feedForm){
  feedForm.addEventListener("submit", e=>{
    e.preventDefault();
    const time = document.getElementById("feedTime").value;
    const amount = document.getElementById("amount").value;
    if(!time || !amount) return;
    const feeds = JSON.parse(localStorage.getItem("feeds")) || [];
    feeds.push({time, amount});
    localStorage.setItem("feeds", JSON.stringify(feeds));
    feedForm.reset();
    alert("Feed saved!");
  });
}

// Sleep Logging
const sleepForm = document.getElementById("sleepForm");
if (sleepForm) {
  sleepForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const start = document.getElementById("start").value;
    const end = document.getElementById("end").value;
    const notes = document.getElementById("notes").value;
    if (!start || !end) return;
    const sleeps = JSON.parse(localStorage.getItem("sleeps")) || [];
    sleeps.push({ start, end, notes });
    localStorage.setItem("sleeps", JSON.stringify(sleeps));
    sleepForm.reset();
    alert("Sleep saved!");
  });
}

// ---- Summary Page Lists ----
const feedList = document.getElementById("feedList");
if (feedList){
  const feeds = JSON.parse(localStorage.getItem("feeds")) || [];
  feeds.forEach(feed => {
    const li = document.createElement("li");
    li.textContent = `${feed.time} — ${feed.amount} ml`;
    feedList.appendChild(li);
  });
}

const diaperList = document.getElementById("diaperList");
if (diaperList){
  const diapers = JSON.parse(localStorage.getItem("diapers")) || [];
  diapers.forEach(diaper => {
    const li = document.createElement("li");
    li.textContent = `${diaper.time} — ${diaper.type} — ${diaper.stool}`;
    diaperList.appendChild(li);
  });
}

const sleepList = document.getElementById("sleepList");
if (sleepList){
  const sleeps = JSON.parse(localStorage.getItem("sleeps")) || [];
  sleeps.forEach(sleep => {
    const li = document.createElement("li");
    li.textContent = `${sleep.start} to ${sleep.end}${sleep.notes ? " — " + sleep.notes : ""}`;
    sleepList.appendChild(li);
  });
}
