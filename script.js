/* ============================================================
   OUR LITTLE WORLD — script.js
   ------------------------------------------------------------
   HOW TO EDIT THIS FILE
   Everything personal lives in the "EDITABLE DATA" block below.
   You do NOT need to touch anything under "APP LOGIC" unless you
   want to change how the site behaves.
   ============================================================ */


/* ============================================================
   EDITABLE DATA — replace every placeholder with your own story
   ============================================================ */

// Basic facts used across the site
const anniversaryData = {
  partnerName: "[V]",
  yourName: "[Jennie]",
  anniversaryDate: "10 Juni 2023",
firstMeet: "14 Maret 2023",
firstDate: "10 Juni 2023",
ourSong: "[P.S. I Love You]",
};


// Our Story — timeline chapters. Add/remove objects freely.
const timelineData = [
  {
    chapter: "Chapter 01",
    heading: "The Beginning",
    date: "14 Maret 2023",
    story: "Kalau diingat-ingat lagi, awal kita kenal ternyata sesederhana itu. Waktu itu aku sama sekali nggak kepikiran kalau orang yang awalnya cuma aku kenal biasa, nantinya bakal jadi seseorang yang sepenting ini buat aku. Kita cuma ngobrol, saling kenal, dan mulai sering ketemu. Tapi ternyata dari hal kecil itu, semuanya mulai berjalan."
  },
  {
    chapter: "Chapter 02",
    heading: "Getting Closer",
    date: "April — Mei 2023",
    story: "Entah mulai dari kapan, tapi aku mulai terbiasa ada kamu. Kita jadi sering ngobrol, cerita tentang hari masing-masing, bahas hal random, sampai kadang ngobrolin hal yang sebenarnya nggak penting-penting banget. Tapi aku suka. Aku suka bagaimana semuanya terasa gampang waktu sama kamu. Sampai akhirnya aku sadar kalau aku mulai nungguin chat kamu dan mulai nyariin kamu setiap hari."
  },
  {
    chapter: "Chapter 03",
    heading: "Our First Date",
    date: "10 Juni 2023",
    story: "Aku masih ingat waktu pertama kali kita pergi bareng. Awalnya memang sedikit canggung, mungkin karena biasanya kita cuma ngobrol lewat chat. Tapi lama-lama semuanya terasa biasa lagi. Kita ngobrol, ketawa, makan, dan menghabiskan waktu bareng. Nggak ada sesuatu yang benar-benar luar biasa hari itu, tapi entah kenapa aku pulang dengan perasaan senang. Sejak saat itu, aku jadi tahu kalau aku pengen punya lebih banyak hari seperti itu sama kamu."
  },
  {
    chapter: "Chapter 04",
    heading: "Our Memories",
    date: "2023 — 2026",
    story: "Selama kita bareng, ternyata udah banyak banget hal yang kita lewatin. Ada banyak hari yang bikin aku ketawa, ada cerita-cerita random yang sampai sekarang masih aku ingat, ada foto-foto yang mungkin kelihatannya biasa aja tapi tetap aku suka. Kita juga pernah beda pendapat, pernah saling kesel, dan pernah ada hari yang nggak berjalan sesuai keinginan. Tapi dari semuanya itu, aku tetap senang karena aku melewatinya sama kamu. Kalau sekarang aku lihat lagi semua yang udah kita lewati, rasanya nggak nyangka kita bisa sampai sejauh ini."
  },
  {
    chapter: "Chapter 05",
    heading: "Still Us",
    date: "10 Juni 2026",
    story: "Sekarang kita udah sampai di sini. Tiga tahun sejak awal semuanya dimulai. Banyak hal yang berubah, banyak hal yang kita pelajari, dan tentunya masih banyak hal yang belum kita lakukan bareng. Aku nggak tahu nanti kita bakal punya cerita seperti apa lagi, tapi aku berharap masih ada banyak hari yang bisa aku habiskan sama kamu. Banyak tempat yang bisa kita datangi, banyak foto yang bisa kita ambil, dan banyak cerita baru yang bisa kita buat. Untuk sekarang, aku cuma mau bilang terima kasih karena masih di sini. Terima kasih udah jadi bagian dari hidup aku. Dan semoga, setelah semua yang udah kita lewati, kita masih tetap jadi kita."
  }
];

// Our Memories — gallery.
const memoriesData = [
  {
    img: "assets/images/memory-1.jpg",
    date: "12 Mei 2023",
    place: "Taman",
    caption: "A little moment",
    story: "Aku masih suka foto ini karena waktu itu aku cuma iseng motoin kamu. Kamu juga santai banget, seolah nggak sadar kalau sebenarnya aku senang banget lihat kamu dari balik kamera. Kayaknya dari dulu memang aku suka diam-diam memperhatikan kamu."
  },

  {
    img: "assets/images/memory-2.jpg",
    date: "27 Mei 2023",
    place: "Somewhere with you",
    caption: "Just us",
    story: "Ini salah satu foto yang paling aku suka. Nggak ada alasan khusus sebenarnya, aku cuma suka lihat kita sedekat ini. Waktu itu rasanya nyaman banget, sampai nggak kepikiran mau foto berapa kali. Yang penting ada kamu di sebelah aku."
  },

  {
    img: "assets/images/memory-3.jpg",
    date: "18 Juni 2023",
    place: "Kebun Binatang",
    caption: "A day with you",
    story: "Hari itu kita cuma mau jalan-jalan dan menghabiskan waktu bareng. Kelihatannya sederhana, tapi aku senang banget. Kita keliling, lihat banyak hal, ngobrol sepanjang jalan, dan sesekali berhenti cuma karena ada sesuatu yang menarik. Kalau sama kamu, hal sesederhana jalan-jalan aja rasanya jadi menyenangkan."
  },

  {
    img: "assets/images/memory-4.jpg",
    date: "2 Juli 2023",
    place: "Our little moment",
    caption: "My favorite person",
    story: "Aku nggak tahu kenapa, tapi setiap lihat foto ini aku selalu senyum sendiri. Mungkin karena waktu itu kita cuma lagi dekat-dekatan seperti biasa, tapi rasanya hangat banget. Kadang memang nggak perlu melakukan apa-apa untuk punya momen yang berkesan."
  },

  {
    img: "assets/images/memory-5.jpg",
    date: "20 Agustus 2023",
    place: "At home",
    caption: "Stop being cute",
    story: "Yang ini aku masih ingat banget karena kamu malah bikin semuanya jadi ribut dan nggak jelas. Aku cuma mau foto biasa, tapi akhirnya malah jadi begini. Capek ketawa, tapi seru. Kayaknya memang kita paling sering punya kenangan dari hal-hal random kayak gini."
  },

  {
    img: "assets/images/memory-6.jpg",
    date: "9 September 2023",
    place: "Ice cream date",
    caption: "Sweet little date",
    story: "Hari itu kita beli es krim dan seperti biasa, niatnya cuma mau menikmati waktu bareng. Tapi akhirnya malah sibuk foto-foto dan saling ganggu. Es krimnya mungkin sudah habis dari dulu, tapi momen kecil hari itu masih aku ingat sampai sekarang."
  }
];

// Our Song
const songData = {
  title: "Best Part",
  artist: "Daniel Caesar ft. H.E.R.",
  cover: "assets/images/song-cover-placeholder.jpg",
  audioFile: "assets/audio/our-song.mp3",
  reason: "Karena setiap kali lagu ini diputar, rasanya selalu mengingatkan aku sama kamu. Sederhana, hangat, dan entah kenapa selalu terasa seperti lagu yang pas buat kita. 🤍"
};

const quizQuestions = [
  {
    question: "Siapa yang diam-diam paling sering kangen duluan?",
    options: ["Aku, tapi gengsi", "Kamu, ketahuan banget"],
    answer: "Aku, tapi gengsi"
  },
  {
    question: "Kalau kita lagi berantem, siapa yang biasanya duluan nyariin?",
    options: ["Aku, karena ngga mau lama-lama berantem", "Kamu, karena pasti kangen"],
    answer: "Aku, karena ngga mau lama-lama berantem"
  },
  {
    question: "Siapa yang paling gampang luluh kalau yang satunya bilang 'sayang'?",
    options: ["Aku", "Kamu"],
    answer: "Aku"
  },
  {
    question: "Kalau aku bilang 'terserah', sebenarnya artinya apa?",
    options: ["Beneran terserah", "Kamu harus tahu aku maunya apa"],
    answer: "Kamu harus tahu aku maunya apa"
  },
  {
    question: "Siapa yang paling suka nyari alasan buat ketemu?",
    options: ["Aku, padahal kangen", "Kamu, padahal kangen"],
    answer: "Aku, padahal kangen"
  },
  {
    question: "Kalau disuruh pilih satu, siapa orang yang paling pengen aku ajak sampai tua?",
    options: ["Orang lain", "Kamu, lah siapa lagi?"],
    answer: "Kamu, lah siapa lagi?"
  },
  {
    question: "Setelah semua yang kita lewatin, aku masih mau sama kamu nggak?",
    options: ["Masih, dong 🤍", "Masih banget, malah"],
    answer: "Masih banget, malah"
  }
];

const quizPassScore = 5;

const memoryPairs = [
  { pairId: "date", label: "10 June 2023" },
  { pairId: "date", label: "Our First Date 🤍" },

  { pairId: "song", label: "Best Part" },
  { pairId: "song", label: "Our Song 🎵" },

  { pairId: "place", label: "Our Favorite Place" },
  { pairId: "place", label: "Paris 🗼" },

  { pairId: "love", label: "V ♡ Jennie" },
  { pairId: "love", label: "Still Us ♡" }
];
const memorySecret = {
  img: "assets/images/memory-secret.jpg",
  date: "10 Juni 2026",
  place: "Hari spesial kita",
  story: "Aku pilih foto ini buat jadi memory terakhir karena aku suka banget momen ini. Bukan cuma karena bunganya atau fotonya, tapi karena waktu itu aku benar-benar merasa beruntung punya kamu. Mungkin kelihatannya cuma satu foto sederhana, tapi buat aku ada banyak rasa yang ikut tersimpan di dalamnya. Semoga nanti kita masih bisa punya banyak momen seperti ini, dengan cerita yang lebih banyak lagi. 🤍"
};

const unlockGame = {
  clues: [
    "The day everything started.",
    "Coba ingat lagi hari pertama kita bertemu. 🤍"
  ],
  password: "14032023",
  secretImage: "assets/images/unlock-secret.jpg",
  secretMessage: "Kamu berhasil. 🤍 Tapi dari semua tanggal yang ada, ini mungkin salah satu yang paling aku suka. Karena tanpa hari ini, mungkin nggak akan ada cerita kita yang sekarang. Makasih udah datang, makasih udah bertahan, dan makasih masih jadi kamu yang aku kenal sejak awal. Kalau boleh jujur, aku nggak butuh hadiah apa-apa lagi. Aku cuma mau kita terus punya alasan untuk merayakan tanggal-tanggal berikutnya, sama-sama."
};

// Game 5 — Who Said It. "answer" is "AKU" or "KAMU".
// AKU = Jennie, KAMU = V.
const chatQuotes = [
  {
    line: "Aku nggak ngantuk kok. Cuma mataku aja yang udah merem.",
    answer: "KAMU"
  },
  {
    line: "Aku nggak kangen. Aku cuma kebetulan pengen ketemu kamu setiap hari.",
    answer: "AKU"
  },
  {
    line: "Terserah kamu mau makan apa. Tapi kalau aku nggak suka, kita ganti.",
    answer: "KAMU"
  },
  {
    line: "Aku tidur dulu ya. Tapi kalau kamu masih online, jangan lupa chat aku.",
    answer: "AKU"
  },
  {
    line: "Aku cuma mau lihat-lihat kok. Nggak ada niat beli... kayaknya.",
    answer: "KAMU"
  }
];

// Game 6 — Choose Our Date
const dateChoices = [
  {
    emoji: "🍜",
    label: "Dinner",
    story: "Makan bareng kamu selalu jadi ide yang bagus. Nggak harus tempat fancy, yang penting bisa duduk berdua, ngobrol ngalor-ngidul, terus pulang dengan perut kenyang dan hati yang lebih senang."
  },
  {
    emoji: "🎬",
    label: "Movie",
    story: "Kita nonton film, beli popcorn, terus kamu sibuk komentar sepanjang film. Kalau akhirnya aku malah lebih banyak lihat kamu daripada layarnya, jangan salahin aku ya."
  },
  {
    emoji: "🌃",
    label: "Night Drive",
    story: "Musik nyala, jalanan malam, jendela sedikit terbuka, dan kamu di sebelah aku. Nggak perlu tahu mau ke mana, yang penting jangan cepat-cepat sampai."
  },
  {
    emoji: "☕",
    label: "Cafe",
    story: "Cari cafe yang nyaman, pesan minuman favorit, terus ngobrol sampai lupa waktu. Kayaknya kita memang nggak pernah kehabisan bahan cerita kalau sudah berdua."
  },
  {
    emoji: "🌊",
    label: "Beach",
    story: "Aku mau lihat sunset sama kamu, jalan tanpa tujuan di pinggir pantai, terus duduk sambil ngobrol tentang hal-hal random. Kayaknya bakal jadi salah satu hari yang susah dilupain."
  }
];

// Game 7 — Build My Love Letter. "words" in scrambled order, "answer" is the correct sentence.
const buildLetterGame = {
  words: ["still", "I", "you", "choose"],
  answer: "I still choose you."
};

// Love Letter content. Use \n for line breaks.
const loveLetterText =
`Dear V,

Aku sebenarnya nggak terlalu tahu harus mulai dari mana, karena rasanya ada terlalu banyak hal yang pengen aku bilang ke kamu.

Kalau dipikir-pikir, lucu juga ya. Dari awal kita kenal yang mungkin waktu itu terasa biasa aja, ternyata bisa membawa kita sampai sejauh ini. Dari yang awalnya cuma ngobrol, jadi sering cerita, jadi saling cari, sampai akhirnya kamu jadi salah satu orang yang paling aku tunggu setiap harinya.

Selama kita bersama, nggak semuanya selalu sempurna. Kita pernah ketawa bareng sampai lupa waktu, pernah saling ngambek, beda pendapat, dan mungkin pernah bikin satu sama lain kesal. Tapi dari semua itu, aku tetap bersyukur karena aku bisa melewati semuanya sama kamu.

Aku suka hal-hal kecil tentang kita. Obrolan random, ketemu sebentar, saling kirim foto, bercanda nggak jelas, bahkan hal-hal sederhana yang mungkin nggak akan dianggap penting sama orang lain. Buat aku, justru hal-hal kecil itu yang paling aku ingat.

Terima kasih karena sudah datang ke hidup aku.
Terima kasih karena sudah tetap ada sampai sekarang.
Dan terima kasih karena sudah membuat banyak hari biasa terasa sedikit lebih spesial.

Aku nggak tahu nanti kita akan sampai sejauh apa, tapi kalau boleh berharap, aku masih mau punya banyak cerita sama kamu. Masih mau pergi ke tempat-tempat baru, bikin kenangan baru, foto-foto random lagi, ketawa karena hal-hal nggak penting, dan tentunya merayakan lebih banyak anniversary bersama.

Jadi kalau suatu hari nanti kita lihat kembali website kecil ini, semoga kita bisa senyum dan bilang,
"ternyata kita udah sejauh ini ya."

Happy Anniversary, V. ❤️

Aku sayang kamu.
Dan kalau kamu masih mau, aku masih mau jadi orang yang nemenin kamu di cerita-cerita berikutnya.

— Jennie`;
// Final Surprise content
const finalSurprise = {
  photo: "assets/images/final-surprise-placeholder.jpg",
  message:
`Happy Anniversary, Sayang. ❤️
Thank you for being part of my life.
And if I could choose again...
I'd still choose you.`
};


/* ============================================================
   APP LOGIC — progress system, navigation, ambient fx, games
   ============================================================ */

const STORAGE_KEY = "ourLittleWorldProgress";

const defaultProgress = {
  quiz: false,
  memoryMatch: false,
  catchHeart: false,
  unlockHeart: false,
  whoSaidIt: false,
  chooseDate: false,
  buildLetter: false,
  loveLetterOpened: false
};

function loadProgress(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? Object.assign({}, defaultProgress, JSON.parse(raw)) : Object.assign({}, defaultProgress);
  }catch(e){
    return Object.assign({}, defaultProgress);
  }
}
function saveProgress(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}
let progress = loadProgress();

function allGamesDone(){
  return progress.quiz && progress.memoryMatch && progress.catchHeart &&
         progress.unlockHeart && progress.whoSaidIt && progress.chooseDate && progress.buildLetter;
}

/* ---------- ambient floating hearts / stars ---------- */
function spawnFloaty(){
  const layer = document.getElementById("ambient-layer");
  if(!layer) return;
  const el = document.createElement("div");
  const symbols = ["❤","✦","·","♡"];
  el.textContent = symbols[Math.floor(Math.random()*symbols.length)];
  el.className = "floaty";
  const size = 10 + Math.random()*16;
  el.style.fontSize = size + "px";
  el.style.left = Math.random()*100 + "%";
  el.style.color = Math.random() > 0.5 ? "rgba(201,138,158,0.55)" : "rgba(217,185,138,0.55)";
  el.style.setProperty("--drift", (Math.random()*60 - 30) + "px");
  const duration = 9 + Math.random()*8;
  el.style.animationDuration = duration + "s";
  layer.appendChild(el);
  setTimeout(() => el.remove(), duration * 1000 + 200);
}
let ambientInterval = setInterval(spawnFloaty, 1400);

/* ---------- opening screen ---------- */
document.getElementById("enter-btn").addEventListener("click", () => {
  const opening = document.getElementById("opening-screen");
  opening.classList.add("is-leaving");
  setTimeout(() => {
    opening.hidden = true;
    document.getElementById("app").hidden = false;
    renderWorldMap();
    showScreen("world-map");
  }, 850);
});

/* ---------- navigation ---------- */
function showScreen(id){
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const target = document.getElementById(id);
  if(target) target.classList.add("active");
  const backBtn = document.getElementById("back-btn");
  backBtn.hidden = (id === "world-map");
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

document.getElementById("back-btn").addEventListener("click", () => {
  showScreen("world-map");
  renderWorldMap();
});

// central click handler for every navigable node/card
document.addEventListener("click", (e) => {
  const cont = e.target.closest("[data-continue]");
  if(cont){
    const continueTarget = cont.dataset.continue;
    if(continueTarget === "game-memory"){
      document.getElementById("memory-secret").hidden = true;
      navigateTo("arcade-menu");
      return;
    }
    if(continueTarget === "game-unlock"){
      document.getElementById("unlock-secret").hidden = true;
      navigateTo("arcade-menu");
      return;
    }
    navigateTo("arcade-menu");
    return;
  }

  const nav = e.target.closest("[data-target]");
  if(!nav) return;
  const targetId = nav.dataset.target;

  if(nav.classList.contains("star-node")){
    const lock = nav.dataset.lock;
    if(lock === "loveLetter" && !allGamesDone()){
      flashLocked(nav);
      return;
    }
    if(lock === "finalSurprise" && !progress.loveLetterOpened){
      flashLocked(nav);
      return;
    }
  }

  if(nav.classList.contains("arcade-card") && nav.classList.contains("is-locked")){
    flashLocked(nav);
    return;
  }

  navigateTo(targetId);
});

function flashLocked(el){
  el.animate(
    [{ transform: "translate(-50%,-50%) scale(1)" }, { transform: "translate(-50%,-50%) scale(0.92)" }, { transform: "translate(-50%,-50%) scale(1)" }],
    { duration: 260 }
  );
}

function navigateTo(id){
  showScreen(id);
  if(id === "our-story") renderTimeline();
  if(id === "our-memories") renderGallery();
  if(id === "our-song") setupSong();
  if(id === "arcade-menu") renderArcadeMenu();
  if(id === "game-quiz") startQuiz();
  if(id === "game-memory") startMemoryMatch();
  if(id === "game-catch") resetCatchGame();
  if(id === "game-unlock") startUnlockGame();
  if(id === "game-whosaid") startWhoSaidIt();
  if(id === "game-date") startChooseDate();
  if(id === "game-letter") startBuildLetter();
  if(id === "love-letter") setupLoveLetter();
  if(id === "final-surprise") setupFinalSurprise();
}

/* ---------- world map rendering ---------- */
const progressLabels = {
  quiz: "How Well Do You Know Us?",
  memoryMatch: "Memory Match",
  catchHeart: "Catch My Heart",
  unlockHeart: "Unlock My Heart",
  whoSaidIt: "Who Said It?",
  chooseDate: "Choose Our Date",
  buildLetter: "Build My Love Letter",
  loveLetterOpened: "Love Letter Opened"
};

function renderWorldMap(){
  // Love Letter / Final Surprise lock state
  const loveLetterNode = document.querySelector('.star-node[data-target="love-letter"]');
  const finalNode = document.querySelector('.star-node[data-target="final-surprise"]');
  const loveLetterUnlocked = allGamesDone();

  toggleStarLock(loveLetterNode, !loveLetterUnlocked);
  toggleStarLock(finalNode, !progress.loveLetterOpened);

  ["our-story","our-memories","arcade-menu","our-song"].forEach(id => {
    const node = document.querySelector(`.star-node[data-target="${id}"]`);
    if(node) node.querySelector(".star-status").textContent = "";
  });
  if(loveLetterUnlocked){
    loveLetterNode.classList.add("is-complete");
  }

  // progress list
  const list = document.getElementById("progress-list");
  list.innerHTML = "";
  Object.keys(progressLabels).forEach(key => {
    const li = document.createElement("li");
    const done = progress[key];
    li.innerHTML = `<span>${progressLabels[key]}</span><span class="${done ? "done" : "pending"}">${done ? "✓" : "🔒"}</span>`;
    list.appendChild(li);
  });
}

function toggleStarLock(node, isLocked){
  if(!node) return;
  node.classList.toggle("is-locked", isLocked);
  node.querySelector(".star-status").textContent = isLocked ? "🔒" : "";
}

document.getElementById("reset-progress").addEventListener("click", () => {
  if(confirm("Reset your journey and start over?")){
    progress = Object.assign({}, defaultProgress);
    saveProgress();
    renderWorldMap();
  }
});

/* ---------- Our Story ---------- */
function renderTimeline(){
  const el = document.getElementById("timeline");
  if(el.dataset.rendered) return;
  el.innerHTML = timelineData.map((item, i) => `
    <div class="timeline-item" style="animation-delay:${i * 0.08}s">
      <p class="timeline-chapter">${item.chapter}</p>
      <h3 class="timeline-heading">${item.heading}</h3>
      <p class="timeline-date">${item.date}</p>
      <div class="timeline-card"><p class="timeline-story">${item.story}</p></div>
    </div>
  `).join("");
  el.dataset.rendered = "true";
}

/* ---------- Our Memories ---------- */
function renderGallery(){
  const el = document.getElementById("gallery");
  if(el.dataset.rendered) return;
  el.innerHTML = memoriesData.map((m, i) => `
    <button class="polaroid" style="--tilt:${(i % 2 === 0 ? -3 : 3)}deg" data-memory-index="${i}">
      <img src="${m.img}" alt="${m.caption}" onerror="this.style.background='linear-gradient(135deg,#F5D9DF,#D9B98A)'; this.removeAttribute('src');">
      <p class="polaroid-caption">${m.caption}</p>
    </button>
  `).join("");
  el.dataset.rendered = "true";

  el.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-memory-index]");
    if(!btn) return;
    const m = memoriesData[Number(btn.dataset.memoryIndex)];
    document.getElementById("memory-modal-img").src = m.img;
    document.getElementById("memory-modal-date").textContent = m.date;
    document.getElementById("memory-modal-place").textContent = m.place;
    document.getElementById("memory-modal-caption").textContent = m.caption;
    document.getElementById("memory-modal-story").textContent = m.story;
    document.getElementById("memory-modal").hidden = false;
  });
}
document.addEventListener("click", (e) => {
  const closeBtn = e.target.closest("[data-close]");
  if(closeBtn) document.getElementById(closeBtn.dataset.close).hidden = true;
  if(e.target.classList.contains("modal")) e.target.hidden = true;
});

/* ---------- Our Song ---------- */
function setupSong(){
  document.getElementById("song-title").textContent = songData.title;
  document.getElementById("song-artist").textContent = songData.artist;
  document.getElementById("song-reason").textContent = songData.reason;
  const cover = document.getElementById("song-cover");
  cover.src = songData.cover;
  cover.onerror = () => { cover.style.background = "linear-gradient(135deg,#F5D9DF,#D9B98A)"; cover.removeAttribute("src"); };

  const audio = document.getElementById("song-audio");
  const playBtn = document.getElementById("song-play");
  const fill = document.getElementById("song-progress-fill");
  if(audio.dataset.bound) return;
  audio.dataset.bound = "true";

  playBtn.addEventListener("click", () => {
    if(audio.paused){
      audio.play().catch(() => { alert("Tambahkan file lagu di assets/audio/our-song.mp3 untuk memutar."); });
      playBtn.textContent = "❚❚";
    }else{
      audio.pause();
      playBtn.textContent = "▶";
    }
  });
  audio.addEventListener("timeupdate", () => {
    if(audio.duration) fill.style.width = (audio.currentTime / audio.duration * 100) + "%";
  });
  audio.addEventListener("ended", () => { playBtn.textContent = "▶"; fill.style.width = "0%"; });
}

/* ---------- Arcade menu lock states ---------- */
const arcadeOrder = ["quiz","memoryMatch","catchHeart","unlockHeart","whoSaidIt","chooseDate","buildLetter"];
function renderArcadeMenu(){
  const cards = document.querySelectorAll(".arcade-card");
  cards.forEach((card, i) => {
    const key = arcadeOrder[i];
    const done = progress[key];
    const unlocked = i === 0 || progress[arcadeOrder[i - 1]];
    card.classList.toggle("is-locked", !unlocked && !done);
    card.classList.toggle("is-complete", done);
    const stateEl = card.querySelector("[data-arcade-state]");
    stateEl.textContent = done ? "Completed ✓" : (unlocked ? "Play" : "🔒");
  });
}

function completeGame(key){
  progress[key] = true;
  saveProgress();
  fireConfetti();
}

/* ============================================================
   GAME 1 — How Well Do You Know Us? (quiz)
   ============================================================ */
let quizIndex = 0;
let quizCorrect = 0;

function startQuiz(){
  quizIndex = 0;
  quizCorrect = 0;
  renderQuizQuestion();
}
function renderQuizQuestion(){
  const area = document.getElementById("quiz-area");
  if(quizIndex >= quizQuestions.length){
    const passed = quizCorrect >= quizPassScore;
    area.innerHTML = `
      <div class="quiz-question-card" style="text-align:center;">
        <p class="quiz-score">You scored ${quizCorrect} / ${quizQuestions.length}</p>
        <p class="quiz-feedback">${passed ? "You really know us! ❤️" : "Close! Try again to unlock the next chapter."}</p>
        <button class="btn btn-primary btn-small" id="quiz-continue" style="margin-top:14px;">${passed ? "Continue" : "Retry"}</button>
      </div>`;
    document.getElementById("quiz-continue").addEventListener("click", () => {
      if(passed){
        completeGame("quiz");
        navigateTo("arcade-menu");
      }else{
        startQuiz();
      }
    });
    return;
  }
  const q = quizQuestions[quizIndex];
  area.innerHTML = `
    <p class="quiz-progress">Question ${quizIndex + 1} / ${quizQuestions.length}</p>
    <div class="quiz-question-card">
      <p class="quiz-question-text">${q.question}</p>
      <div class="quiz-options">
        ${q.options.map(opt => `<button class="quiz-option" data-opt="${opt}">${opt}</button>`).join("")}
      </div>
      <p class="quiz-feedback" id="quiz-feedback"></p>
    </div>`;
  area.querySelectorAll(".quiz-option").forEach(btn => {
    btn.addEventListener("click", () => {
      area.querySelectorAll(".quiz-option").forEach(b => b.disabled = true);
      const correct = btn.dataset.opt === q.answer;
      btn.classList.add(correct ? "is-correct" : "is-wrong");
      document.getElementById("quiz-feedback").textContent = correct ? "You really know us! ❤️" : "Hmm... masa lupa? 😭";
      if(correct) quizCorrect++;
      setTimeout(() => { quizIndex++; renderQuizQuestion(); }, 900);
    });
  });
}

/* ============================================================
   GAME 2 — Memory Match
   ============================================================ */
let memoryState = { cards: [], firstPick: null, secondPick: null, lock: false, matched: 0, tries: 0, seconds: 0, timerId: null };

function startMemoryMatch(){
  buildMemoryGrid();
  document.getElementById("memory-secret").hidden = true;
}
document.getElementById("memory-restart").addEventListener("click", buildMemoryGrid);

function buildMemoryGrid(){
  clearInterval(memoryState.timerId);
  const shuffled = [...memoryPairs].map((c, i) => ({ ...c, uid: i })).sort(() => Math.random() - 0.5);
  memoryState = { cards: shuffled, firstPick: null, secondPick: null, lock: false, matched: 0, tries: 0, seconds: 0, timerId: null };
  document.getElementById("memory-secret").hidden = true;

  const grid = document.getElementById("memory-grid");
  grid.innerHTML = shuffled.map(c => `
    <button class="memory-card" data-uid="${c.uid}">
      <span class="memory-face memory-face-back">✦</span>
      <span class="memory-face memory-face-front">${c.label}</span>
    </button>
  `).join("");

  grid.querySelectorAll(".memory-card").forEach(card => {
    card.addEventListener("click", () => onMemoryCardClick(card));
  });

  updateMemoryHUD();
  memoryState.timerId = setInterval(() => {
    memoryState.seconds++;
    document.getElementById("memory-timer").textContent = "Time: " + memoryState.seconds + "s";
  }, 1000);
}

function updateMemoryHUD(){
  document.getElementById("memory-tries").textContent = "Tries: " + memoryState.tries;
}

function onMemoryCardClick(card){
  if(memoryState.lock) return;
  if(card.classList.contains("is-flipped") || card.classList.contains("is-matched")) return;

  card.classList.add("is-flipped");
  const uid = Number(card.dataset.uid);
  const data = memoryState.cards.find(c => c.uid === uid);

  if(!memoryState.firstPick){
    memoryState.firstPick = { card, data };
    return;
  }
  memoryState.secondPick = { card, data };
  memoryState.lock = true;
  memoryState.tries++;
  updateMemoryHUD();

  const isMatch = memoryState.firstPick.data.pairId === memoryState.secondPick.data.pairId;
  setTimeout(() => {
    if(isMatch){
      memoryState.firstPick.card.classList.add("is-matched");
      memoryState.secondPick.card.classList.add("is-matched");
      memoryState.matched += 2;
      if(memoryState.matched === memoryState.cards.length){
        clearInterval(memoryState.timerId);
        onMemoryMatchComplete();
      }
    }else{
      memoryState.firstPick.card.classList.remove("is-flipped");
      memoryState.secondPick.card.classList.remove("is-flipped");
    }
    memoryState.firstPick = null;
    memoryState.secondPick = null;
    memoryState.lock = false;
  }, 700);
}

function onMemoryMatchComplete(){
  completeGame("memoryMatch");
  const secret = document.getElementById("memory-secret");
  document.getElementById("memory-secret-img").src = memorySecret.img;
  document.getElementById("memory-secret-img").onerror = function(){ this.style.background = "linear-gradient(135deg,#F5D9DF,#D9B98A)"; this.removeAttribute("src"); };
  document.getElementById("memory-secret-date").textContent = memorySecret.date;
  document.getElementById("memory-secret-place").textContent = memorySecret.place;
  document.getElementById("memory-secret-story").textContent = memorySecret.story;
  secret.hidden = false;
}

/* ============================================================
   GAME 3 — Catch My Heart
   ============================================================ */
let catchState = { running: false, caught: 0, timeLeft: 30, spawnId: null, tickId: null, basketX: 50 };

function resetCatchGame(){
  clearInterval(catchState.spawnId);
  clearInterval(catchState.tickId);
  catchState = { running: false, caught: 0, timeLeft: 30, spawnId: null, tickId: null, basketX: 50 };
  document.getElementById("catch-score").textContent = "Caught: 0 / 15";
  document.getElementById("catch-time").textContent = "Time: 30s";
  document.getElementById("catch-result").hidden = true;
  document.getElementById("catch-start").hidden = false;
  document.getElementById("catch-stage").querySelectorAll(".falling-item").forEach(i => i.remove());
  positionBasket(50);
}

document.getElementById("catch-start").addEventListener("click", startCatchGame);

function startCatchGame(){
  document.getElementById("catch-start").hidden = true;
  catchState.running = true;
  catchState.spawnId = setInterval(spawnFallingHeart, 650);
  catchState.tickId = setInterval(() => {
    catchState.timeLeft--;
    document.getElementById("catch-time").textContent = "Time: " + catchState.timeLeft + "s";
    if(catchState.timeLeft <= 0) endCatchGame();
  }, 1000);
}

function spawnFallingHeart(){
  const stage = document.getElementById("catch-stage");
  const isBroken = Math.random() < 0.28;
  const el = document.createElement("div");
  el.className = "falling-item";
  el.textContent = isBroken ? "💔" : "❤️";
  el.dataset.broken = isBroken ? "true" : "false";
  const leftPct = 6 + Math.random() * 84;
  el.style.left = leftPct + "%";
  const duration = 2.6 + Math.random() * 1.4;
  el.style.animationDuration = duration + "s";
  stage.appendChild(el);
  setTimeout(() => {
    if(el.parentNode) el.remove();
  }, duration * 1000 + 50);

  // touch/click catch detection loop
  const checkInterval = setInterval(() => {
    if(!el.parentNode || !catchState.running){ clearInterval(checkInterval); return; }
    const basket = document.getElementById("catch-basket");
    const bRect = basket.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    const overlap = !(eRect.right < bRect.left || eRect.left > bRect.right || eRect.bottom < bRect.top || eRect.top > bRect.bottom + 20);
    if(overlap){
      clearInterval(checkInterval);
      el.remove();
      if(el.dataset.broken === "true"){
        stage.animate([{ filter: "brightness(1)" }, { filter: "brightness(0.7)" }, { filter: "brightness(1)" }], { duration: 250 });
      }else{
        catchState.caught++;
        document.getElementById("catch-score").textContent = "Caught: " + catchState.caught + " / 15";
        if(catchState.caught >= 15) endCatchGame();
      }
    }
  }, 40);
}

function positionBasket(pct){
  catchState.basketX = Math.max(6, Math.min(94, pct));
  document.getElementById("catch-basket").style.left = catchState.basketX + "%";
}

const catchStageEl = document.getElementById("catch-stage");
catchStageEl.addEventListener("pointermove", (e) => {
  if(!catchState.running) return;
  const rect = catchStageEl.getBoundingClientRect();
  const pct = ((e.clientX - rect.left) / rect.width) * 100;
  positionBasket(pct);
});

function endCatchGame(){
  catchState.running = false;
  clearInterval(catchState.spawnId);
  clearInterval(catchState.tickId);
  const success = catchState.caught >= 15;
  const result = document.getElementById("catch-result");
  const continueBtn = document.getElementById("catch-continue");
  result.hidden = false;
  result.textContent = success ? "You caught my heart... again. ❤️" : "My heart got away... try again. 😭";
  document.getElementById("catch-start").hidden = false;
  document.getElementById("catch-start").textContent = "Play Again";
  continueBtn.hidden = !success;
  if(success){
    completeGame("catchHeart");
    fireConfetti(40);
  }
}

 document.getElementById("catch-continue").addEventListener("click", () => {
   navigateTo("arcade-menu");
 });

/* ============================================================
   GAME 4 — Unlock My Heart
   ============================================================ */
function startUnlockGame(){
  document.getElementById("unlock-clue").textContent = unlockGame.clues.join("  •  ");
  document.getElementById("unlock-input").value = "";
  document.getElementById("unlock-feedback").textContent = "";
  document.getElementById("unlock-secret").hidden = true;
}
document.getElementById("unlock-submit").addEventListener("click", () => {
  const raw = document.getElementById("unlock-input").value.replace(/\D/g, "");
  const target = unlockGame.password.replace(/\D/g, "");
  const feedback = document.getElementById("unlock-feedback");
  if(raw && raw === target){
    feedback.textContent = "🔓 Heart Unlocked";
    completeGame("unlockHeart");
    const secret = document.getElementById("unlock-secret");
    document.getElementById("unlock-secret-img").src = unlockGame.secretImage;
    document.getElementById("unlock-secret-img").onerror = function(){ this.style.background = "linear-gradient(135deg,#F5D9DF,#D9B98A)"; this.removeAttribute("src"); };
    document.getElementById("unlock-secret-message").textContent = unlockGame.secretMessage;
    secret.hidden = false;
  }else{
    feedback.textContent = "Not quite... try again 🔒";
  }
});

/* ============================================================
   GAME 5 — Who Said It?
   ============================================================ */
let whoSaidIndex = 0;
let whoSaidCorrect = 0;

function startWhoSaidIt(){
  whoSaidIndex = 0;
  whoSaidCorrect = 0;
  renderWhoSaid();
}
function renderWhoSaid(){
  const area = document.getElementById("whosaid-area");
  if(whoSaidIndex >= chatQuotes.length){
    area.innerHTML = `
      <div class="quiz-question-card" style="text-align:center;">
        <p class="quiz-score">${whoSaidCorrect} / ${chatQuotes.length} correct</p>
        <p class="quiz-feedback">You know us soo well. ❤️</p>
        <button class="btn btn-primary btn-small" id="whosaid-continue" style="margin-top:14px;">Continue</button>
      </div>`;
    document.getElementById("whosaid-continue").addEventListener("click", () => {
      completeGame("whoSaidIt");
      navigateTo("arcade-menu");
    });
    return;
  }
  const q = chatQuotes[whoSaidIndex];
  area.innerHTML = `
    <p class="quiz-progress">${whoSaidIndex + 1} / ${chatQuotes.length}</p>
    <div class="quiz-question-card">
      <p class="quiz-question-text">"${q.line}"</p>
      <div class="quiz-options">
        <button class="quiz-option" data-opt="AKU">AKU</button>
        <button class="quiz-option" data-opt="KAMU">KAMU</button>
      </div>
      <p class="quiz-feedback" id="whosaid-feedback"></p>
    </div>`;
  area.querySelectorAll(".quiz-option").forEach(btn => {
    btn.addEventListener("click", () => {
      area.querySelectorAll(".quiz-option").forEach(b => b.disabled = true);
      const correct = btn.dataset.opt === q.answer;
      btn.classList.add(correct ? "is-correct" : "is-wrong");
      document.getElementById("whosaid-feedback").textContent = correct ? "You know us soo well. ❤️" : "LIAR 😭";
      if(correct) whoSaidCorrect++;
      setTimeout(() => { whoSaidIndex++; renderWhoSaid(); }, 900);
    });
  });
}

/* ============================================================
   GAME 6 — Choose Our Date
   ============================================================ */
function startChooseDate(){
  const wrap = document.getElementById("date-choices");
  const continueBtn = document.getElementById("date-continue");
  continueBtn.hidden = true;
  wrap.innerHTML = dateChoices.map((d, i) => `
    <button class="date-choice" data-index="${i}">
      <span class="date-emoji">${d.emoji}</span>${d.label}
    </button>
  `).join("");
  document.getElementById("date-story").hidden = true;

  wrap.querySelectorAll(".date-choice").forEach(btn => {
    btn.addEventListener("click", () => {
      wrap.querySelectorAll(".date-choice").forEach(b => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      const choice = dateChoices[Number(btn.dataset.index)];
      const storyEl = document.getElementById("date-story");
      storyEl.textContent = choice.story;
      storyEl.hidden = false;
      continueBtn.hidden = false;
      if(!progress.chooseDate) completeGame("chooseDate");
    });
  });
}

 document.getElementById("date-continue").addEventListener("click", () => {
   navigateTo("arcade-menu");
 });

/* ============================================================
   GAME 7 — Build My Love Letter
   ============================================================ */
let buildState = { answer: [], bank: [] };

function startBuildLetter(){
  buildState.answer = [];
  buildState.bank = [...buildLetterGame.words]
    .map((w, i) => ({ word: w, uid: i }))
    .sort(() => Math.random() - 0.5);
  document.getElementById("build-feedback").textContent = "";
  renderBuildLetter();
}

function renderBuildLetter(){
  const answerEl = document.getElementById("build-answer");
  const bankEl = document.getElementById("build-bank");

  answerEl.innerHTML = buildState.answer.map(w =>
    `<button class="word-chip in-answer" data-uid="${w.uid}" data-zone="answer">${w.word}</button>`
  ).join("");
  bankEl.innerHTML = buildState.bank.map(w =>
    `<button class="word-chip" data-uid="${w.uid}" data-zone="bank">${w.word}</button>`
  ).join("");

  answerEl.querySelectorAll(".word-chip").forEach(chip => {
    chip.addEventListener("click", () => moveWord(Number(chip.dataset.uid), "answer"));
  });
  bankEl.querySelectorAll(".word-chip").forEach(chip => {
    chip.addEventListener("click", () => moveWord(Number(chip.dataset.uid), "bank"));
  });
}

function moveWord(uid, fromZone){
  if(fromZone === "bank"){
    const idx = buildState.bank.findIndex(w => w.uid === uid);
    const [w] = buildState.bank.splice(idx, 1);
    buildState.answer.push(w);
  }else{
    const idx = buildState.answer.findIndex(w => w.uid === uid);
    const [w] = buildState.answer.splice(idx, 1);
    buildState.bank.push(w);
  }
  renderBuildLetter();
  checkBuildLetter();
}

function checkBuildLetter(){
  const feedback = document.getElementById("build-feedback");
  if(buildState.answer.length !== buildLetterGame.words.length){
    feedback.textContent = "";
    return;
  }
  const attempt = buildState.answer.map(w => w.word).join(" ") + ".";
  const normalizedAttempt = attempt.toLowerCase().replace(/\s+/g, " ").trim();
  const normalizedAnswer = buildLetterGame.answer.toLowerCase().replace(/\s+/g, " ").trim();
  if(normalizedAttempt === normalizedAnswer){
    feedback.textContent = "You got it. ❤️";
    completeGame("buildLetter");
    setTimeout(() => navigateTo("arcade-menu"), 1100);
  }else{
    feedback.textContent = "Not quite — try rearranging.";
  }
}

/* ============================================================
   LOVE LETTER
   ============================================================ */
function setupLoveLetter(){
  document.getElementById("letter-text").textContent = loveLetterText;
  const envelope = document.getElementById("envelope");
  envelope.classList.remove("is-open");
  if(envelope.dataset.bound) return;
  envelope.dataset.bound = "true";
  envelope.addEventListener("click", () => {
    envelope.classList.add("is-open");
    if(!progress.loveLetterOpened){
      progress.loveLetterOpened = true;
      saveProgress();
      fireConfetti();
    }
  });
}

/* ============================================================
   FINAL SURPRISE
   ============================================================ */
function setupFinalSurprise(){
  const intro = document.getElementById("final-intro");
  const reveal = document.getElementById("final-reveal");
  intro.hidden = false;
  reveal.hidden = true;
  const openBtn = document.getElementById("open-final");
  if(openBtn.dataset.bound) return;
  openBtn.dataset.bound = "true";
  openBtn.addEventListener("click", () => {
    intro.hidden = true;
    reveal.hidden = false;
    document.getElementById("final-photo").src = finalSurprise.photo;
    document.getElementById("final-photo").onerror = function(){ this.style.background = "linear-gradient(135deg,#F5D9DF,#D9B98A)"; this.removeAttribute("src"); };
    document.getElementById("final-message").textContent = finalSurprise.message;
    fireConfetti(60);
  });
}

/* ============================================================
   CONFETTI
   ============================================================ */
function fireConfetti(count = 32){
  const layer = document.getElementById("confetti-layer");
  const colors = ["#C98A9E", "#D9B98A", "#F5D9DF", "#A96C82"];
  for(let i = 0; i < count; i++){
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    const size = 6 + Math.random() * 6;
    piece.style.width = size + "px";
    piece.style.height = (size * 0.4) + "px";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    const duration = 2.2 + Math.random() * 1.6;
    piece.style.animationDuration = duration + "s";
    piece.style.animationDelay = (Math.random() * 0.3) + "s";
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), duration * 1000 + 400);
  }
}

/* ============================================================
   BACKGROUND MUSIC WIDGET (separate from Our Song player —
   uses the same audio file for a persistent ambient toggle)
   ============================================================ */
const musicToggle = document.getElementById("music-toggle");
const bgAudio = new Audio(songData.audioFile);
bgAudio.loop = true;
let musicPlaying = false;
musicToggle.addEventListener("click", () => {
  if(!musicPlaying){
    bgAudio.play().then(() => {
      musicPlaying = true;
      musicToggle.classList.add("is-playing");
    }).catch(() => {
      alert("Tambahkan file audio di assets/audio/our-song.mp3 agar musik bisa diputar.");
    });
  }else{
    bgAudio.pause();
    musicPlaying = false;
    musicToggle.classList.remove("is-playing");
  }
});

/* ============================================================
   INIT
   ============================================================ */
renderWorldMap();