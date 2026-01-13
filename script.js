// // Global Variables
// let currentTheme = "light";
// let moodData = JSON.parse(localStorage.getItem("moodData")) || [];
// let journalEntries = JSON.parse(localStorage.getItem("journalEntries")) || [];
// let isJournalLocked = localStorage.getItem("journalLocked") === "true";
// let journalPassword = localStorage.getItem("journalPassword") || "";
// let meditationTimer = null;
// let meditationInterval = null;
// let breathingInterval = null;

// // Quotes array
// const inspirationalQuotes = [
//   {
//     text: "Hạnh phúc không phải là điều gì đó có sẵn. Nó đến từ hành động của chính bạn.",
//     author: "Dalai Lama",
//   },
//   {
//     text: "Tâm trí bình yên mang lại sức mạnh thể chất và sức khỏe tinh thần.",
//     author: "Dalai Lama",
//   },
//   {
//     text: "Bạn không thể kiểm soát mọi thứ xảy ra với mình, nhưng bạn có thể kiểm soát cách phản ứng.",
//     author: "Maya Angelou",
//   },
//   {
//     text: "Chăm sóc bản thân không phải là ích kỷ. Bạn không thể phục vụ từ một cái bình rỗng.",
//     author: "Eleanor Brown",
//   },
//   {
//     text: "Mỗi ngày là một cơ hội mới để thay đổi cuộc sống của bạn.",
//     author: "Unknown",
//   },
//   {
//     text: "Sức khỏe tinh thần không phải là điểm đến, mà là một quá trình.",
//     author: "Noam Shpancer",
//   },
//   {
//     text: "Bạn mạnh mẽ hơn những gì bạn nghĩ và dũng cảm hơn những gì bạn cảm thấy.",
//     author: "Unknown",
//   },
//   {
//     text: "Thiền không phải là thoát khỏi cuộc sống, mà là chuẩn bị cho cuộc sống.",
//     author: "Unknown",
//   },
// ];

// // Meditation exercises
// const meditationExercises = [
//   {
//     title: "Thiền thở sâu cơ bản",
//     description:
//       "Bài tập thở sâu giúp thư giãn và giảm căng thẳng trong 5 phút",
//     duration: 5,
//   },
//   {
//     title: "Thiền chánh niệm",
//     description: "Tập trung vào hiện tại và quan sát suy nghĩ không phán xét",
//     duration: 10,
//   },
//   {
//     title: "Thiền quét cơ thể",
//     description: "Thư giãn từng phần cơ thể từ đầu đến chân",
//     duration: 15,
//   },
//   {
//     title: "Thiền tình yêu thương",
//     description: "Gửi tình yêu thương đến bản thân và người khác",
//     duration: 8,
//   },
//   {
//     title: "Thiền đi bộ",
//     description: "Kết hợp chuyển động nhẹ nhàng với chánh niệm",
//     duration: 12,
//   },
// ];

// // Chatbot responses
// const chatbotResponses = {
//   greetings: [
//     "Xin chào! Tôi ở đây để lắng nghe và hỗ trợ bạn. Bạn cảm thấy thế nào hôm nay?",
//     "Chào bạn! Tôi rất vui được trò chuyện với bạn. Có gì tôi có thể giúp không?",
//     "Xin chào! Hôm nay bạn có muốn chia sẻ gì với tôi không?",
//   ],
//   sad: [
//     "Tôi hiểu bạn đang cảm thấy buồn. Điều này hoàn toàn bình thường. Bạn có muốn nói về điều gì đang làm bạn buồn không?",
//     "Cảm xúc buồn là một phần của cuộc sống. Hãy cho phép bản thân cảm nhận điều này. Bạn có muốn thử một bài tập thở sâu không?",
//     "Tôi ở đây để lắng nghe bạn. Đôi khi việc chia sẻ có thể giúp bạn cảm thấy nhẹ nhàng hơn.",
//   ],
//   happy: [
//     "Thật tuyệt vời khi thấy bạn vui vẻ! Điều gì đã mang lại niềm vui cho bạn hôm nay?",
//     "Tôi rất vui khi biết bạn đang có tâm trạng tốt! Hãy ghi nhớ cảm giác này nhé.",
//     "Niềm vui của bạn thật tuyệt vời! Bạn có muốn chia sẻ điều gì đặc biệt đã xảy ra không?",
//   ],
//   stressed: [
//     "Căng thẳng có thể rất khó chịu. Hãy thử thở sâu vài lần. Bạn có muốn tôi hướng dẫn một bài tập thư giãn không?",
//     "Tôi hiểu bạn đang cảm thấy áp lực. Hãy nhớ rằng bạn không cần phải đối mặt với mọi thứ một lúc.",
//     "Căng thẳng là phản ứng tự nhiên của cơ thể. Hãy dành chút thời gian cho bản thân để thư giãn.",
//   ],
//   anxious: [
//     "Lo âu có thể khiến bạn cảm thấy choáng ngợp. Hãy thử tập trung vào hơi thở của bạn.",
//     "Khi lo âu, hãy nhớ rằng những suy nghĩ không phải lúc nào cũng phản ánh thực tế. Bạn có thể vượt qua được.",
//     "Tôi ở đây cùng bạn. Hãy thử kỹ thuật 5-4-3-2-1: 5 thứ bạn thấy, 4 thứ bạn chạm, 3 thứ bạn nghe, 2 thứ bạn ngửi, 1 thứ bạn nếm.",
//   ],
//   default: [
//     "Cảm ơn bạn đã chia sẻ. Tôi ở đây để lắng nghe và hỗ trợ bạn.",
//     "Tôi hiểu. Bạn có muốn nói thêm về điều này không?",
//     "Cảm xúc của bạn rất quan trọng. Tôi ở đây để đồng hành cùng bạn.",
//     "Hãy nhớ rằng bạn không đơn độc. Tôi luôn ở đây khi bạn cần.",
//   ],
// };

// // DOM Content Loaded
// document.addEventListener("DOMContentLoaded", function () {
//   initializeApp();
//   setupEventListeners();
//   loadMoodHistory();
//   drawMoodChart();
//   displayDailyQuote();
//   checkJournalLock();
// });

// // Initialize App
// function initializeApp() {
//   // Set theme
//   const savedTheme = localStorage.getItem("theme") || "light";
//   setTheme(savedTheme);

//   // Initialize mood chart
//   setTimeout(() => {
//     drawMoodChart();
//   }, 100);

//   // Add scroll animations
//   observeElements();
// }

// // Setup Event Listeners
// function setupEventListeners() {
//   // Navigation
//   setupNavigation();

//   // Theme toggle
//   const themeToggle = document.getElementById("theme-toggle");
//   if (themeToggle) {
//     themeToggle.addEventListener("click", toggleTheme);
//   }

//   // Back to top
//   const backToTop = document.getElementById("back-to-top");
//   if (backToTop) {
//     backToTop.addEventListener("click", () => {
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     });
//   }

//   // Newsletter form
//   const newsletterForm = document.getElementById("newsletter-form");
//   if (newsletterForm) {
//     newsletterForm.addEventListener("submit", handleNewsletterSubmit);
//   }

//   // Demo tabs
//   setupDemoTabs();

//   // Mood tracking
//   setupMoodTracking();

//   // Checklist
//   setupChecklist();

//   // Chat input
//   const chatInput = document.getElementById("chat-input");
//   if (chatInput) {
//     chatInput.addEventListener("keypress", function (e) {
//       if (e.key === "Enter") {
//         sendMessage();
//       }
//     });
//   }

//   // Scroll events
//   window.addEventListener("scroll", handleScroll);
// }

// // Navigation Setup
// function setupNavigation() {
//   const navLinks = document.querySelectorAll(".nav-link");

//   navLinks.forEach((link) => {
//     link.addEventListener("click", (e) => {
//       e.preventDefault();
//       const targetId = link.getAttribute("href").substring(1);
//       scrollToSection(targetId);

//       // Update active nav link
//       navLinks.forEach((l) => l.classList.remove("active"));
//       link.classList.add("active");
//     });
//   });
// }

// // Demo Tabs Setup
// function setupDemoTabs() {
//   const demoTabs = document.querySelectorAll(".demo-tab");
//   const demoContents = document.querySelectorAll(".demo-content");

//   demoTabs.forEach((tab) => {
//     tab.addEventListener("click", () => {
//       const targetTab = tab.getAttribute("data-tab");

//       // Remove active class from all tabs and contents
//       demoTabs.forEach((t) => t.classList.remove("active"));
//       demoContents.forEach((c) => c.classList.remove("active"));

//       // Add active class to clicked tab and corresponding content
//       tab.classList.add("active");
//       const targetContent = document.getElementById(`${targetTab}-demo`);
//       if (targetContent) {
//         targetContent.classList.add("active");
//       }
//     });
//   });
// }

// // Scroll to Section
// function scrollToSection(sectionId) {
//   const element = document.getElementById(sectionId);
//   if (element) {
//     const headerHeight = document.querySelector(".header").offsetHeight;
//     const elementPosition = element.offsetTop - headerHeight;

//     window.scrollTo({
//       top: elementPosition,
//       behavior: "smooth",
//     });
//   }
// }

// // Handle Scroll
// function handleScroll() {
//   const header = document.getElementById("header");
//   const backToTop = document.getElementById("back-to-top");

//   // Header background
//   if (window.scrollY > 100) {
//     header.style.background = "rgba(255, 255, 255, 0.95)";
//     if (currentTheme === "dark") {
//       header.style.background = "rgba(17, 24, 39, 0.95)";
//     }
//   } else {
//     header.style.background = "rgba(255, 255, 255, 0.95)";
//     if (currentTheme === "dark") {
//       header.style.background = "rgba(17, 24, 39, 0.95)";
//     }
//   }

//   // Back to top button
//   if (window.scrollY > 500) {
//     backToTop.classList.add("show");
//   } else {
//     backToTop.classList.remove("show");
//   }

//   // Update active nav link
//   updateActiveNavLink();
// }

// // Update Active Nav Link
// function updateActiveNavLink() {
//   const sections = [
//     "home",
//     "problem",
//     "features",
//     "app-demo",
//     "testimonials",
//     "contact",
//   ];
//   const navLinks = document.querySelectorAll(".nav-link");

//   let currentSection = "";

//   sections.forEach((sectionId) => {
//     const section = document.getElementById(sectionId);
//     if (section) {
//       const rect = section.getBoundingClientRect();
//       if (rect.top <= 100 && rect.bottom >= 100) {
//         currentSection = sectionId;
//       }
//     }
//   });

//   navLinks.forEach((link) => {
//     link.classList.remove("active");
//     if (link.getAttribute("href") === `#${currentSection}`) {
//       link.classList.add("active");
//     }
//   });
// }

// // Theme Functions
// function toggleTheme() {
//   const newTheme = currentTheme === "light" ? "dark" : "light";
//   setTheme(newTheme);
// }

// function setTheme(theme) {
//   currentTheme = theme;
//   document.documentElement.setAttribute("data-theme", theme);
//   localStorage.setItem("theme", theme);

//   const themeToggle = document.getElementById("theme-toggle");
//   if (themeToggle) {
//     const icon = themeToggle.querySelector("i");
//     if (icon) {
//       icon.className = theme === "light" ? "fas fa-moon" : "fas fa-sun";
//     }
//   }
// }

// // Newsletter Submit
// function handleNewsletterSubmit(e) {
//   e.preventDefault();
//   const email = document.getElementById("newsletter-email").value;

//   if (email) {
//     alert(`Cảm ơn bạn đã đăng ký! Chúng tôi sẽ gửi thông tin đến ${email}`);
//     document.getElementById("newsletter-email").value = "";
//   }
// }

// // Mood Tracking
// function setupMoodTracking() {
//   const moodButtons = document.querySelectorAll(".mood-btn");
//   moodButtons.forEach((btn) => {
//     btn.addEventListener("click", () => {
//       // Remove active class from all buttons
//       moodButtons.forEach((b) => b.classList.remove("active"));
//       // Add active class to clicked button
//       btn.classList.add("active");

//       const mood = btn.getAttribute("data-mood");
//       recordMood(mood);
//     });
//   });
// }

// function recordMood(mood) {
//   const today = new Date().toISOString().split("T")[0];
//   const moodLabels = {
//     "very-happy": "Rất vui",
//     happy: "Vui",
//     neutral: "Bình thường",
//     sad: "Buồn",
//     "very-sad": "Rất buồn",
//   };

//   // Remove existing entry for today
//   moodData = moodData.filter((entry) => entry.date !== today);

//   // Add new entry
//   moodData.push({
//     date: today,
//     mood: mood,
//     label: moodLabels[mood],
//     emoji: getMoodEmoji(mood),
//   });

//   // Save to localStorage
//   localStorage.setItem("moodData", JSON.stringify(moodData));

//   // Update UI
//   const moodResult = document.getElementById("mood-result");
//   if (moodResult) {
//     moodResult.innerHTML = `Bạn đã ghi nhận cảm xúc: ${
//       moodLabels[mood]
//     } ${getMoodEmoji(mood)}`;
//     moodResult.style.display = "block";
//   }

//   // Update chart and history
//   drawMoodChart();
//   loadMoodHistory();
// }

// function getMoodEmoji(mood) {
//   const emojis = {
//     "very-happy": "😄",
//     happy: "😊",
//     neutral: "😐",
//     sad: "😔",
//     "very-sad": "😢",
//   };
//   return emojis[mood] || "😐";
// }

// function getMoodValue(mood) {
//   const values = {
//     "very-sad": 1,
//     sad: 2,
//     neutral: 3,
//     happy: 4,
//     "very-happy": 5,
//   };
//   return values[mood] || 3;
// }

// // Mood Chart
// function drawMoodChart() {
//   const canvas = document.getElementById("moodChart");
//   if (!canvas) return;

//   const ctx = canvas.getContext("2d");
//   const width = canvas.width;
//   const height = canvas.height;

//   // Clear canvas
//   ctx.clearRect(0, 0, width, height);

//   // Get last 7 days of data
//   const last7Days = [];
//   const today = new Date();

//   for (let i = 6; i >= 0; i--) {
//     const date = new Date(today);
//     date.setDate(date.getDate() - i);
//     const dateStr = date.toISOString().split("T")[0];

//     const entry = moodData.find((d) => d.date === dateStr);
//     last7Days.push({
//       date: dateStr,
//       day: date.toLocaleDateString("vi-VN", { weekday: "short" }),
//       value: entry ? getMoodValue(entry.mood) : null,
//     });
//   }

//   // Chart settings
//   const padding = 60;
//   const chartWidth = width - 2 * padding;
//   const chartHeight = height - 2 * padding;
//   const stepX = chartWidth / 6;
//   const stepY = chartHeight / 4;

//   // Draw grid
//   ctx.strokeStyle = currentTheme === "dark" ? "#374151" : "#e2e8f0";
//   ctx.lineWidth = 1;

//   // Horizontal lines
//   for (let i = 0; i <= 4; i++) {
//     const y = padding + i * stepY;
//     ctx.beginPath();
//     ctx.moveTo(padding, y);
//     ctx.lineTo(width - padding, y);
//     ctx.stroke();
//   }

//   // Vertical lines
//   for (let i = 0; i <= 6; i++) {
//     const x = padding + i * stepX;
//     ctx.beginPath();
//     ctx.moveTo(x, padding);
//     ctx.lineTo(x, height - padding);
//     ctx.stroke();
//   }

//   // Draw labels
//   ctx.fillStyle = currentTheme === "dark" ? "#d1d5db" : "#64748b";
//   ctx.font = "bold 14px Inter";
//   ctx.textAlign = "center";

//   // Y-axis labels (improved visibility)
//   const yLabels = ["Rất buồn", "Buồn", "Bình thường", "Vui", "Rất vui"];
//   ctx.textAlign = "right";
//   ctx.font = "bold 12px Inter";
//   for (let i = 0; i < 5; i++) {
//     const y = height - padding - i * stepY;
//     ctx.fillStyle = currentTheme === "dark" ? "#f9fafb" : "#1f2937";
//     ctx.fillText(yLabels[i], padding - 10, y + 4);
//   }

//   // X-axis labels
//   ctx.textAlign = "center";
//   ctx.font = "bold 12px Inter";
//   for (let i = 0; i < 7; i++) {
//     const x = padding + i * stepX;
//     ctx.fillStyle = currentTheme === "dark" ? "#f9fafb" : "#1f2937";
//     ctx.fillText(last7Days[i].day, x, height - padding + 20);
//   }

//   // Draw line chart
//   ctx.strokeStyle = "#6366f1";
//   ctx.lineWidth = 4;
//   ctx.beginPath();

//   let firstPoint = true;
//   for (let i = 0; i < 7; i++) {
//     const x = padding + i * stepX;
//     const value = last7Days[i].value;

//     if (value !== null) {
//       const y = height - padding - (value - 1) * stepY;

//       if (firstPoint) {
//         ctx.moveTo(x, y);
//         firstPoint = false;
//       } else {
//         ctx.lineTo(x, y);
//       }
//     }
//   }
//   ctx.stroke();

//   // Draw points
//   ctx.fillStyle = "#6366f1";
//   for (let i = 0; i < 7; i++) {
//     const x = padding + i * stepX;
//     const value = last7Days[i].value;

//     if (value !== null) {
//       const y = height - padding - (value - 1) * stepY;
//       ctx.beginPath();
//       ctx.arc(x, y, 6, 0, 2 * Math.PI);
//       ctx.fill();

//       // Add white border to points
//       ctx.strokeStyle = currentTheme === "dark" ? "#111827" : "#ffffff";
//       ctx.lineWidth = 2;
//       ctx.stroke();
//     }
//   }
// }

// // Load Mood History
// function loadMoodHistory() {
//   const historyContainer = document.getElementById("mood-history");
//   if (!historyContainer) return;

//   historyContainer.innerHTML = "";

//   if (moodData.length === 0) {
//     historyContainer.innerHTML =
//       '<p style="text-align: center; color: var(--text-secondary);">Chưa có dữ liệu cảm xúc nào được ghi nhận.</p>';
//     return;
//   }

//   // Sort by date (newest first)
//   const sortedData = [...moodData].sort(
//     (a, b) => new Date(b.date) - new Date(a.date)
//   );

//   sortedData.slice(0, 10).forEach((entry) => {
//     const entryDiv = document.createElement("div");
//     entryDiv.className = "mood-entry";

//     const date = new Date(entry.date);
//     const formattedDate = date.toLocaleDateString("vi-VN");

//     entryDiv.innerHTML = `
//             <div class="mood-entry-date">${formattedDate}</div>
//             <div class="mood-entry-emoji">${entry.emoji}</div>
//             <div class="mood-entry-label">${entry.label}</div>
//         `;

//     historyContainer.appendChild(entryDiv);
//   });
// }

// // Journal Functions
// function saveJournal() {
//   const journalText = document.getElementById("journal-text");
//   if (!journalText) return;

//   const text = journalText.value.trim();
//   if (!text) {
//     alert("Vui lòng nhập nội dung nhật ký!");
//     return;
//   }

//   if (isJournalLocked && !checkJournalPassword()) {
//     alert("Nhật ký đã được khóa. Vui lòng mở khóa trước khi lưu.");
//     return;
//   }

//   const today = new Date().toISOString().split("T")[0];
//   const entry = {
//     date: today,
//     text: text,
//     timestamp: new Date().toISOString(),
//   };

//   // Remove existing entry for today
//   journalEntries = journalEntries.filter((e) => e.date !== today);
//   journalEntries.push(entry);

//   localStorage.setItem("journalEntries", JSON.stringify(journalEntries));

//   alert("Nhật ký đã được lưu!");
//   journalText.value = "";
// }

// // Checklist Functions
// function setupChecklist() {
//   const checkboxes = document.querySelectorAll(".checklist-checkbox");
//   const savedChecklist =
//     JSON.parse(localStorage.getItem("dailyChecklist")) || {};
//   const today = new Date().toISOString().split("T")[0];

//   checkboxes.forEach((checkbox, index) => {
//     // Load saved state
//     if (savedChecklist[today] && savedChecklist[today][index]) {
//       checkbox.checked = true;
//     }

//     checkbox.addEventListener("change", () => {
//       if (!savedChecklist[today]) {
//         savedChecklist[today] = {};
//       }
//       savedChecklist[today][index] = checkbox.checked;
//       localStorage.setItem("dailyChecklist", JSON.stringify(savedChecklist));
//     });
//   });
// }

// // Quote Functions
// function displayDailyQuote() {
//   const quoteElement = document.getElementById("daily-quote");
//   if (!quoteElement) return;

//   const today = new Date().toDateString();
//   const savedQuote = localStorage.getItem("dailyQuote");
//   const savedDate = localStorage.getItem("dailyQuoteDate");

//   let quote;
//   if (savedDate === today && savedQuote) {
//     quote = JSON.parse(savedQuote);
//   } else {
//     quote =
//       inspirationalQuotes[
//         Math.floor(Math.random() * inspirationalQuotes.length)
//       ];
//     localStorage.setItem("dailyQuote", JSON.stringify(quote));
//     localStorage.setItem("dailyQuoteDate", today);
//   }

//   quoteElement.innerHTML = `
//         <p>"${quote.text}"</p>
//         <span class="quote-author">- ${quote.author}</span>
//     `;
// }

// function getNewQuote() {
//   const quote =
//     inspirationalQuotes[Math.floor(Math.random() * inspirationalQuotes.length)];
//   const quoteElement = document.getElementById("daily-quote");

//   if (quoteElement) {
//     quoteElement.innerHTML = `
//             <p>"${quote.text}"</p>
//             <span class="quote-author">- ${quote.author}</span>
//         `;
//   }
// }

// // Meditation Functions
// function getRandomMeditation() {
//   const meditation =
//     meditationExercises[Math.floor(Math.random() * meditationExercises.length)];
//   const meditationCard = document.getElementById("meditation-card");

//   if (meditationCard) {
//     meditationCard.innerHTML = `
//             <h4>${meditation.title}</h4>
//             <p>${meditation.description}</p>
//             <div class="meditation-controls">
//                 <button class="btn btn-primary" onclick="startMeditation(${meditation.duration})">Bắt đầu thiền</button>
//                 <button class="btn btn-secondary" onclick="getRandomMeditation()">Bài thiền khác</button>
//             </div>
//         `;
//   }
// }

// function startMeditation(duration = 5) {
//   const meditationCard = document.getElementById("meditation-card");
//   const meditationTimer = document.getElementById("meditation-timer");

//   if (meditationCard && meditationTimer) {
//     meditationCard.style.display = "none";
//     meditationTimer.style.display = "block";

//     let timeLeft = duration * 60; // Convert to seconds
//     let isInhaling = true;

//     const timerMinutes = document.getElementById("timer-minutes");
//     const timerSeconds = document.getElementById("timer-seconds");
//     const breathingCircle = document.getElementById("breathing-circle");
//     const breathingText = document.getElementById("breathing-text");

//     // Update timer display
//     function updateTimer() {
//       const minutes = Math.floor(timeLeft / 60);
//       const seconds = timeLeft % 60;

//       if (timerMinutes)
//         timerMinutes.textContent = minutes.toString().padStart(2, "0");
//       if (timerSeconds)
//         timerSeconds.textContent = seconds.toString().padStart(2, "0");

//       if (timeLeft <= 0) {
//         stopMeditation();
//         alert("Chúc mừng! Bạn đã hoàn thành bài thiền.");
//         return;
//       }

//       timeLeft--;
//     }

//     // Breathing animation
//     function updateBreathing() {
//       if (breathingCircle && breathingText) {
//         if (isInhaling) {
//           breathingCircle.classList.add("inhale");
//           breathingCircle.classList.remove("exhale");
//           breathingText.textContent = "Hít vào...";
//         } else {
//           breathingCircle.classList.add("exhale");
//           breathingCircle.classList.remove("inhale");
//           breathingText.textContent = "Thở ra...";
//         }
//         isInhaling = !isInhaling;
//       }
//     }

//     // Start intervals
//     meditationInterval = setInterval(updateTimer, 1000);
//     breathingInterval = setInterval(updateBreathing, 4000);

//     // Initial calls
//     updateTimer();
//     updateBreathing();
//   }
// }

// function stopMeditation() {
//   const meditationCard = document.getElementById("meditation-card");
//   const meditationTimer = document.getElementById("meditation-timer");

//   if (meditationCard && meditationTimer) {
//     meditationCard.style.display = "block";
//     meditationTimer.style.display = "none";
//   }

//   if (meditationInterval) {
//     clearInterval(meditationInterval);
//     meditationInterval = null;
//   }

//   if (breathingInterval) {
//     clearInterval(breathingInterval);
//     breathingInterval = null;
//   }
// }

// // Export Data
// function exportData() {
//   const data = {
//     moodData: moodData,
//     journalEntries: journalEntries,
//     exportDate: new Date().toISOString(),
//   };

//   let content = `MINDCARE - DỮ LIỆU CÁ NHÂN\n`;
//   content += `Xuất ngày: ${new Date().toLocaleDateString("vi-VN")}\n\n`;

//   content += `=== DỮ LIỆU CẢM XÚC ===\n`;
//   if (moodData.length > 0) {
//     moodData.forEach((entry) => {
//       const date = new Date(entry.date).toLocaleDateString("vi-VN");
//       content += `${date}: ${entry.label} ${entry.emoji}\n`;
//     });
//   } else {
//     content += `Chưa có dữ liệu cảm xúc.\n`;
//   }

//   content += `\n=== NHẬT KÝ ===\n`;
//   if (journalEntries.length > 0) {
//     journalEntries.forEach((entry) => {
//       const date = new Date(entry.date).toLocaleDateString("vi-VN");
//       content += `\n--- ${date} ---\n`;
//       content += `${entry.text}\n`;
//     });
//   } else {
//     content += `Chưa có nhật ký nào.\n`;
//   }

//   // Create and download file
//   const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
//   const url = URL.createObjectURL(blob);
//   const a = document.createElement("a");
//   a.href = url;
//   a.download = `mindcare-data-${new Date().toISOString().split("T")[0]}.txt`;
//   document.body.appendChild(a);
//   a.click();
//   document.body.removeChild(a);
//   URL.revokeObjectURL(url);
// }

// // Password Protection
// function setPassword() {
//   const passwordInput = document.getElementById("journal-password");
//   if (!passwordInput) return;

//   const password = passwordInput.value.trim();
//   if (!password) {
//     alert("Vui lòng nhập mật khẩu!");
//     return;
//   }

//   journalPassword = password;
//   isJournalLocked = true;

//   localStorage.setItem("journalPassword", password);
//   localStorage.setItem("journalLocked", "true");

//   alert("Mật khẩu đã được đặt! Nhật ký của bạn đã được bảo vệ.");
//   passwordInput.value = "";
// }

// function unlockJournal() {
//   const passwordInput = document.getElementById("journal-password");
//   if (!passwordInput) return;

//   const password = passwordInput.value.trim();
//   if (password === journalPassword) {
//     isJournalLocked = false;
//     alert("Nhật ký đã được mở khóa!");
//     passwordInput.value = "";
//   } else {
//     alert("Mật khẩu không đúng!");
//   }
// }

// function checkJournalPassword() {
//   if (!isJournalLocked) return true;

//   const password = prompt("Nhập mật khẩu để truy cập nhật ký:");
//   return password === journalPassword;
// }

// function checkJournalLock() {
//   const journalText = document.getElementById("journal-text");
//   if (journalText && isJournalLocked) {
//     journalText.placeholder =
//       "Nhật ký đã được khóa. Vui lòng mở khóa để sử dụng.";
//     journalText.disabled = true;
//   }
// }

// // Chatbot Functions
// function sendMessage() {
//   const chatInput = document.getElementById("chat-input");
//   const chatMessages = document.getElementById("chat-messages");

//   if (!chatInput || !chatMessages) return;

//   const message = chatInput.value.trim();
//   if (!message) return;

//   // Add user message
//   const userMessage = document.createElement("div");
//   userMessage.className = "user-message";
//   userMessage.innerHTML = `<p>${message}</p>`;
//   chatMessages.appendChild(userMessage);

//   // Generate bot response
//   const botResponse = generateBotResponse(message);

//   setTimeout(() => {
//     const botMessage = document.createElement("div");
//     botMessage.className = "bot-message";
//     botMessage.innerHTML = `<p>${botResponse}</p>`;
//     chatMessages.appendChild(botMessage);

//     // Scroll to bottom
//     chatMessages.scrollTop = chatMessages.scrollHeight;
//   }, 1000);

//   chatInput.value = "";
//   chatMessages.scrollTop = chatMessages.scrollHeight;
// }

// function generateBotResponse(message) {
//   const lowerMessage = message.toLowerCase();

//   // Check for keywords
//   if (
//     lowerMessage.includes("buồn") ||
//     lowerMessage.includes("sad") ||
//     lowerMessage.includes("khóc")
//   ) {
//     return getRandomResponse(chatbotResponses.sad);
//   } else if (
//     lowerMessage.includes("vui") ||
//     lowerMessage.includes("happy") ||
//     lowerMessage.includes("hạnh phúc")
//   ) {
//     return getRandomResponse(chatbotResponses.happy);
//   } else if (
//     lowerMessage.includes("căng thẳng") ||
//     lowerMessage.includes("stress") ||
//     lowerMessage.includes("áp lực")
//   ) {
//     return getRandomResponse(chatbotResponses.stressed);
//   } else if (
//     lowerMessage.includes("lo âu") ||
//     lowerMessage.includes("anxiety") ||
//     lowerMessage.includes("lo lắng")
//   ) {
//     return getRandomResponse(chatbotResponses.anxious);
//   } else if (
//     lowerMessage.includes("xin chào") ||
//     lowerMessage.includes("hello") ||
//     lowerMessage.includes("hi")
//   ) {
//     return getRandomResponse(chatbotResponses.greetings);
//   } else {
//     return getRandomResponse(chatbotResponses.default);
//   }
// }

// function getRandomResponse(responses) {
//   return responses[Math.floor(Math.random() * responses.length)];
// }

// // Scroll Animations
// function observeElements() {
//   const observer = new IntersectionObserver(
//     (entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           entry.target.classList.add("fade-in-up");
//         }
//       });
//     },
//     {
//       threshold: 0.1,
//       rootMargin: "0px 0px -50px 0px",
//     }
//   );

//   // Observe elements
//   const elementsToObserve = document.querySelectorAll(
//     ".problem-card, .feature-card, .testimonial-card, .demo-section"
//   );
//   elementsToObserve.forEach((el) => {
//     observer.observe(el);
//   });
// }

// Global Variables
let currentTheme = "light";
let moodData = JSON.parse(localStorage.getItem("moodData")) || [];
let journalEntries = JSON.parse(localStorage.getItem("journalEntries")) || [];
let isJournalLocked = localStorage.getItem("journalLocked") === "true";
let journalPassword = localStorage.getItem("journalPassword") || "";
let meditationTimer = null;
let meditationInterval = null;
let breathingInterval = null;

// Quotes array
const inspirationalQuotes = [
  {
    text: "Hạnh phúc không phải là điều gì đó có sẵn. Nó đến từ hành động của chính bạn.",
    author: "Dalai Lama",
  },
  {
    text: "Tâm trí bình yên mang lại sức mạnh thể chất và sức khỏe tinh thần.",
    author: "Dalai Lama",
  },
  {
    text: "Bạn không thể kiểm soát mọi thứ xảy ra với mình, nhưng bạn có thể kiểm soát cách phản ứng.",
    author: "Maya Angelou",
  },
  {
    text: "Chăm sóc bản thân không phải là ích kỷ. Bạn không thể phục vụ từ một cái bình rỗng.",
    author: "Eleanor Brown",
  },
  {
    text: "Mỗi ngày là một cơ hội mới để thay đổi cuộc sống của bạn.",
    author: "Unknown",
  },
  {
    text: "Sức khỏe tinh thần không phải là điểm đến, mà là một quá trình.",
    author: "Noam Shpancer",
  },
  {
    text: "Bạn mạnh mẽ hơn những gì bạn nghĩ và dũng cảm hơn những gì bạn cảm thấy.",
    author: "Unknown",
  },
  {
    text: "Thiền không phải là thoát khỏi cuộc sống, mà là chuẩn bị cho cuộc sống.",
    author: "Unknown",
  },
];

// Meditation exercises
const meditationExercises = [
  {
    title: "Thiền thở sâu cơ bản",
    description:
      "Bài tập thở sâu giúp thư giãn và giảm căng thẳng trong 5 phút",
    duration: 5,
  },
  {
    title: "Thiền chánh niệm",
    description: "Tập trung vào hiện tại và quan sát suy nghĩ không phán xét",
    duration: 10,
  },
  {
    title: "Thiền quét cơ thể",
    description: "Thư giãn từng phần cơ thể từ đầu đến chân",
    duration: 15,
  },
  {
    title: "Thiền tình yêu thương",
    description: "Gửi tình yêu thương đến bản thân và người khác",
    duration: 8,
  },
  {
    title: "Thiền đi bộ",
    description: "Kết hợp chuyển động nhẹ nhàng với chánh niệm",
    duration: 12,
  },
];

// Chatbot responses
const chatbotResponses = {
  greetings: [
    "Xin chào! Tôi ở đây để lắng nghe và hỗ trợ bạn. Bạn cảm thấy thế nào hôm nay?",
    "Chào bạn! Tôi rất vui được trò chuyện với bạn. Có gì tôi có thể giúp không?",
    "Xin chào! Hôm nay bạn có muốn chia sẻ gì với tôi không?",
  ],
  sad: [
    "Tôi hiểu bạn đang cảm thấy buồn. Điều này hoàn toàn bình thường. Bạn có muốn nói về điều gì đang làm bạn buồn không?",
    "Cảm xúc buồn là một phần của cuộc sống. Hãy cho phép bản thân cảm nhận điều này. Bạn có muốn thử một bài tập thở sâu không?",
    "Tôi ở đây để lắng nghe bạn. Đôi khi việc chia sẻ có thể giúp bạn cảm thấy nhẹ nhàng hơn.",
  ],
  happy: [
    "Thật tuyệt vời khi thấy bạn vui vẻ! Điều gì đã mang lại niềm vui cho bạn hôm nay?",
    "Tôi rất vui khi biết bạn đang có tâm trạng tốt! Hãy ghi nhớ cảm giác này nhé.",
    "Niềm vui của bạn thật tuyệt vời! Bạn có muốn chia sẻ điều gì đặc biệt đã xảy ra không?",
  ],
  stressed: [
    "Căng thẳng có thể rất khó chịu. Hãy thử thở sâu vài lần. Bạn có muốn tôi hướng dẫn một bài tập thư giãn không?",
    "Tôi hiểu bạn đang cảm thấy áp lực. Hãy nhớ rằng bạn không cần phải đối mặt với mọi thứ một lúc.",
    "Căng thẳng là phản ứng tự nhiên của cơ thể. Hãy dành chút thời gian cho bản thân để thư giãn.",
  ],
  anxious: [
    "Lo âu có thể khiến bạn cảm thấy choáng ngợp. Hãy thử tập trung vào hơi thở của bạn.",
    "Khi lo âu, hãy nhớ rằng những suy nghĩ không phải lúc nào cũng phản ánh thực tế. Bạn có thể vượt qua được.",
    "Tôi ở đây cùng bạn. Hãy thử kỹ thuật 5-4-3-2-1: 5 thứ bạn thấy, 4 thứ bạn chạm, 3 thứ bạn nghe, 2 thứ bạn ngửi, 1 thứ bạn nếm.",
  ],
  default: [
    "Cảm ơn bạn đã chia sẻ. Tôi ở đây để lắng nghe và hỗ trợ bạn.",
    "Tôi hiểu. Bạn có muốn nói thêm về điều này không?",
    "Cảm xúc của bạn rất quan trọng. Tôi ở đây để đồng hành cùng bạn.",
    "Hãy nhớ rằng bạn không đơn độc. Tôi luôn ở đây khi bạn cần.",
  ],
};

// DOM Content Loaded
document.addEventListener("DOMContentLoaded", function () {
  initializeApp();
  setupEventListeners();
  loadMoodHistory();
  drawMoodChart();
  displayDailyQuote();
  checkJournalLock();
});

// Initialize App
function initializeApp() {
  // Set theme
  const savedTheme = localStorage.getItem("theme") || "light";
  setTheme(savedTheme);

  // Initialize mood chart
  setTimeout(() => {
    drawMoodChart();
  }, 100);

  // Add scroll animations
  observeElements();
}

// Setup Event Listeners
function setupEventListeners() {
  // Navigation
  setupNavigation();

  // Theme toggle
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }

  // Back to top
  const backToTop = document.getElementById("back-to-top");
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Newsletter form
  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", handleNewsletterSubmit);
  }

  // Demo tabs
  setupDemoTabs();

  // Mood tracking
  setupMoodTracking();

  // Checklist
  setupChecklist();

  // Chat input
  const chatInput = document.getElementById("chat-input");
  if (chatInput) {
    chatInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        sendMessage();
      }
    });
  }

  // Scroll events
  window.addEventListener("scroll", handleScroll);
}

// Navigation Setup
function setupNavigation() {
  const navLinks = document.querySelectorAll(".nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      scrollToSection(targetId);

      // Update active nav link
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
}

// Demo Tabs Setup
function setupDemoTabs() {
  const demoTabs = document.querySelectorAll(".demo-tab");
  const demoContents = document.querySelectorAll(".demo-content");

  demoTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetTab = tab.getAttribute("data-tab");

      // Remove active class from all tabs and contents
      demoTabs.forEach((t) => t.classList.remove("active"));
      demoContents.forEach((c) => c.classList.remove("active"));

      // Add active class to clicked tab and corresponding content
      tab.classList.add("active");
      const targetContent = document.getElementById(`${targetTab}-demo`);
      if (targetContent) {
        targetContent.classList.add("active");
      }
    });
  });
}

// Scroll to Section
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    const headerHeight = document.querySelector(".header").offsetHeight;
    const elementPosition = element.offsetTop - headerHeight;

    window.scrollTo({
      top: elementPosition,
      behavior: "smooth",
    });
  }
}

// Handle Scroll
function handleScroll() {
  const header = document.getElementById("header");
  const backToTop = document.getElementById("back-to-top");

  // Header background
  if (window.scrollY > 100) {
    header.style.background = "rgba(255, 255, 255, 0.95)";
    if (currentTheme === "dark") {
      header.style.background = "rgba(17, 24, 39, 0.95)";
    }
  } else {
    header.style.background = "rgba(255, 255, 255, 0.95)";
    if (currentTheme === "dark") {
      header.style.background = "rgba(17, 24, 39, 0.95)";
    }
  }

  // Back to top button
  if (window.scrollY > 500) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }

  // Update active nav link
  updateActiveNavLink();
}

// Update Active Nav Link
function updateActiveNavLink() {
  const sections = [
    "home",
    "problem",
    "features",
    "app-demo",
    "testimonials",
    "contact",
  ];
  const navLinks = document.querySelectorAll(".nav-link");

  let currentSection = "";

  sections.forEach((sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 100 && rect.bottom >= 100) {
        currentSection = sectionId;
      }
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
}

// Theme Functions
function toggleTheme() {
  const newTheme = currentTheme === "light" ? "dark" : "light";
  setTheme(newTheme);
}

function setTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    const icon = themeToggle.querySelector("i");
    if (icon) {
      icon.className = theme === "light" ? "fas fa-moon" : "fas fa-sun";
    }
  }
}

// Newsletter Submit
function handleNewsletterSubmit(e) {
  e.preventDefault();
  const email = document.getElementById("newsletter-email").value;

  if (email) {
    alert(`Cảm ơn bạn đã đăng ký! Chúng tôi sẽ gửi thông tin đến ${email}`);
    document.getElementById("newsletter-email").value = "";
  }
}

// Mood Tracking
function setupMoodTracking() {
  const moodButtons = document.querySelectorAll(".mood-btn");
  moodButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remove active class from all buttons
      moodButtons.forEach((b) => b.classList.remove("active"));
      // Add active class to clicked button
      btn.classList.add("active");

      const mood = btn.getAttribute("data-mood");
      recordMood(mood);
    });
  });
}

function recordMood(mood) {
  const today = new Date().toISOString().split("T")[0];
  const moodLabels = {
    "very-happy": "Rất vui",
    happy: "Vui",
    neutral: "Bình thường",
    sad: "Buồn",
    "very-sad": "Rất buồn",
  };

  // Remove existing entry for today
  moodData = moodData.filter((entry) => entry.date !== today);

  // Add new entry
  moodData.push({
    date: today,
    mood: mood,
    label: moodLabels[mood],
    emoji: getMoodEmoji(mood),
  });

  // Save to localStorage
  localStorage.setItem("moodData", JSON.stringify(moodData));

  // Update UI
  const moodResult = document.getElementById("mood-result");
  if (moodResult) {
    moodResult.innerHTML = `Bạn đã ghi nhận cảm xúc: ${
      moodLabels[mood]
    } ${getMoodEmoji(mood)}`;
    moodResult.style.display = "block";
  }

  // Update chart and history
  drawMoodChart();
  loadMoodHistory();
}

function getMoodEmoji(mood) {
  const emojis = {
    "very-happy": "😄",
    happy: "😊",
    neutral: "😐",
    sad: "😔",
    "very-sad": "😢",
  };
  return emojis[mood] || "😐";
}

function getMoodValue(mood) {
  const values = {
    "very-sad": 1,
    sad: 2,
    neutral: 3,
    happy: 4,
    "very-happy": 5,
  };
  return values[mood] || 3;
}

// Mood Chart
function drawMoodChart() {
  const canvas = document.getElementById("moodChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  // Get container size
  const container = canvas.parentElement;
  const containerWidth = container.offsetWidth;
  const containerHeight = 300; // Fixed height

  // Set canvas size
  canvas.width = Math.min(containerWidth, 600);
  canvas.height = containerHeight;

  const width = canvas.width;
  const height = canvas.height;

  // Clear canvas
  ctx.clearRect(0, 0, width, height);

  // Get last 7 days of data
  const last7Days = [];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];

    const entry = moodData.find((d) => d.date === dateStr);
    last7Days.push({
      date: dateStr,
      day: date.toLocaleDateString("vi-VN", { weekday: "short" }),
      value: entry ? getMoodValue(entry.mood) : null,
    });
  }

  // Chart settings with adequate padding for labels
  const paddingLeft = 100;
  const paddingRight = 40;
  const paddingTop = 40;
  const paddingBottom = 60;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;
  const stepX = chartWidth / 6;
  const stepY = chartHeight / 4;

  // Draw grid
  ctx.strokeStyle = currentTheme === "dark" ? "#374151" : "#e2e8f0";
  ctx.lineWidth = 1;

  // Horizontal lines
  for (let i = 0; i <= 4; i++) {
    const y = paddingTop + i * stepY;
    ctx.beginPath();
    ctx.moveTo(paddingLeft, y);
    ctx.lineTo(width - paddingRight, y);
    ctx.stroke();
  }

  // Vertical lines
  for (let i = 0; i <= 6; i++) {
    const x = paddingLeft + i * stepX;
    ctx.beginPath();
    ctx.moveTo(x, paddingTop);
    ctx.lineTo(x, height - paddingBottom);
    ctx.stroke();
  }

  // Draw Y-axis labels (mood levels)
  const yLabels = ["Rất buồn", "Buồn", "Bình thường", "Vui", "Rất vui"];
  ctx.fillStyle = currentTheme === "dark" ? "#f9fafb" : "#1f2937";
  ctx.font = "bold 14px Inter";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";

  for (let i = 0; i < 5; i++) {
    const y = height - paddingBottom - i * stepY;
    ctx.fillText(yLabels[i], paddingLeft - 15, y);
  }

  // Draw X-axis labels (days)
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.font = "bold 13px Inter";

  for (let i = 0; i < 7; i++) {
    const x = paddingLeft + i * stepX;
    ctx.fillText(last7Days[i].day, x, height - paddingBottom + 15);
  }

  // Draw line chart
  ctx.strokeStyle = "#6366f1";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();

  let firstPoint = true;
  for (let i = 0; i < 7; i++) {
    const x = paddingLeft + i * stepX;
    const value = last7Days[i].value;

    if (value !== null) {
      const y = height - paddingBottom - (value - 1) * stepY;

      if (firstPoint) {
        ctx.moveTo(x, y);
        firstPoint = false;
      } else {
        ctx.lineTo(x, y);
      }
    }
  }
  ctx.stroke();

  // Draw points
  for (let i = 0; i < 7; i++) {
    const x = paddingLeft + i * stepX;
    const value = last7Days[i].value;

    if (value !== null) {
      const y = height - paddingBottom - (value - 1) * stepY;

      // White border
      ctx.fillStyle = currentTheme === "dark" ? "#111827" : "#ffffff";
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, 2 * Math.PI);
      ctx.fill();

      // Main point
      ctx.fillStyle = "#6366f1";
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
}

// Load Mood History
function loadMoodHistory() {
  const historyContainer = document.getElementById("mood-history");
  if (!historyContainer) return;

  historyContainer.innerHTML = "";

  if (moodData.length === 0) {
    historyContainer.innerHTML =
      '<p style="text-align: center; color: var(--text-secondary);">Chưa có dữ liệu cảm xúc nào được ghi nhận.</p>';
    return;
  }

  // Sort by date (newest first)
  const sortedData = [...moodData].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  sortedData.slice(0, 10).forEach((entry) => {
    const entryDiv = document.createElement("div");
    entryDiv.className = "mood-entry";

    const date = new Date(entry.date);
    const formattedDate = date.toLocaleDateString("vi-VN");

    entryDiv.innerHTML = `
            <div class="mood-entry-date">${formattedDate}</div>
            <div class="mood-entry-emoji">${entry.emoji}</div>
            <div class="mood-entry-label">${entry.label}</div>
        `;

    historyContainer.appendChild(entryDiv);
  });
}

// Journal Functions
function saveJournal() {
  const journalText = document.getElementById("journal-text");
  if (!journalText) return;

  const text = journalText.value.trim();
  if (!text) {
    alert("Vui lòng nhập nội dung nhật ký!");
    return;
  }

  if (isJournalLocked && !checkJournalPassword()) {
    alert("Nhật ký đã được khóa. Vui lòng mở khóa trước khi lưu.");
    return;
  }

  const today = new Date().toISOString().split("T")[0];
  const entry = {
    date: today,
    text: text,
    timestamp: new Date().toISOString(),
  };

  // Remove existing entry for today
  journalEntries = journalEntries.filter((e) => e.date !== today);
  journalEntries.push(entry);

  localStorage.setItem("journalEntries", JSON.stringify(journalEntries));

  alert("Nhật ký đã được lưu!");
  journalText.value = "";
}

// Checklist Functions
function setupChecklist() {
  const checkboxes = document.querySelectorAll(".checklist-checkbox");
  const savedChecklist =
    JSON.parse(localStorage.getItem("dailyChecklist")) || {};
  const today = new Date().toISOString().split("T")[0];

  checkboxes.forEach((checkbox, index) => {
    // Load saved state
    if (savedChecklist[today] && savedChecklist[today][index]) {
      checkbox.checked = true;
    }

    checkbox.addEventListener("change", () => {
      if (!savedChecklist[today]) {
        savedChecklist[today] = {};
      }
      savedChecklist[today][index] = checkbox.checked;
      localStorage.setItem("dailyChecklist", JSON.stringify(savedChecklist));
    });
  });
}

// Quote Functions
function displayDailyQuote() {
  const quoteElement = document.getElementById("daily-quote");
  if (!quoteElement) return;

  const today = new Date().toDateString();
  const savedQuote = localStorage.getItem("dailyQuote");
  const savedDate = localStorage.getItem("dailyQuoteDate");

  let quote;
  if (savedDate === today && savedQuote) {
    quote = JSON.parse(savedQuote);
  } else {
    quote =
      inspirationalQuotes[
        Math.floor(Math.random() * inspirationalQuotes.length)
      ];
    localStorage.setItem("dailyQuote", JSON.stringify(quote));
    localStorage.setItem("dailyQuoteDate", today);
  }

  quoteElement.innerHTML = `
        <p>"${quote.text}"</p>
        <span class="quote-author">- ${quote.author}</span>
    `;
}

function getNewQuote() {
  const quote =
    inspirationalQuotes[Math.floor(Math.random() * inspirationalQuotes.length)];
  const quoteElement = document.getElementById("daily-quote");

  if (quoteElement) {
    quoteElement.innerHTML = `
            <p>"${quote.text}"</p>
            <span class="quote-author">- ${quote.author}</span>
        `;
  }
}

// Meditation Functions
function getRandomMeditation() {
  const meditation =
    meditationExercises[Math.floor(Math.random() * meditationExercises.length)];
  const meditationCard = document.getElementById("meditation-card");

  if (meditationCard) {
    meditationCard.innerHTML = `
            <h4>${meditation.title}</h4>
            <p>${meditation.description}</p>
            <div class="meditation-controls">
                <button class="btn btn-primary" onclick="startMeditation(${meditation.duration})">Bắt đầu thiền</button>
                <button class="btn btn-secondary" onclick="getRandomMeditation()">Bài thiền khác</button>
            </div>
        `;
  }
}

function startMeditation(duration = 5) {
  const meditationCard = document.getElementById("meditation-card");
  const meditationTimer = document.getElementById("meditation-timer");

  if (meditationCard && meditationTimer) {
    meditationCard.style.display = "none";
    meditationTimer.style.display = "block";

    let timeLeft = duration * 60; // Convert to seconds
    let isInhaling = true;

    const timerMinutes = document.getElementById("timer-minutes");
    const timerSeconds = document.getElementById("timer-seconds");
    const breathingCircle = document.getElementById("breathing-circle");
    const breathingText = document.getElementById("breathing-text");

    // Update timer display
    function updateTimer() {
      const minutes = Math.floor(timeLeft / 60);
      const seconds = timeLeft % 60;

      if (timerMinutes)
        timerMinutes.textContent = minutes.toString().padStart(2, "0");
      if (timerSeconds)
        timerSeconds.textContent = seconds.toString().padStart(2, "0");

      if (timeLeft <= 0) {
        stopMeditation();
        alert("Chúc mừng! Bạn đã hoàn thành bài thiền.");
        return;
      }

      timeLeft--;
    }

    // Breathing animation
    function updateBreathing() {
      if (breathingCircle && breathingText) {
        if (isInhaling) {
          breathingCircle.classList.add("inhale");
          breathingCircle.classList.remove("exhale");
          breathingText.textContent = "Hít vào...";
        } else {
          breathingCircle.classList.add("exhale");
          breathingCircle.classList.remove("inhale");
          breathingText.textContent = "Thở ra...";
        }
        isInhaling = !isInhaling;
      }
    }

    // Start intervals
    meditationInterval = setInterval(updateTimer, 1000);
    breathingInterval = setInterval(updateBreathing, 4000);

    // Initial calls
    updateTimer();
    updateBreathing();
  }
}

function stopMeditation() {
  const meditationCard = document.getElementById("meditation-card");
  const meditationTimer = document.getElementById("meditation-timer");

  if (meditationCard && meditationTimer) {
    meditationCard.style.display = "block";
    meditationTimer.style.display = "none";
  }

  if (meditationInterval) {
    clearInterval(meditationInterval);
    meditationInterval = null;
  }

  if (breathingInterval) {
    clearInterval(breathingInterval);
    breathingInterval = null;
  }
}

// Export Data
function exportData() {
  const data = {
    moodData: moodData,
    journalEntries: journalEntries,
    exportDate: new Date().toISOString(),
  };

  let content = `MINDCARE - DỮ LIỆU CÁ NHÂN\n`;
  content += `Xuất ngày: ${new Date().toLocaleDateString("vi-VN")}\n\n`;

  content += `=== DỮ LIỆU CẢM XÚC ===\n`;
  if (moodData.length > 0) {
    moodData.forEach((entry) => {
      const date = new Date(entry.date).toLocaleDateString("vi-VN");
      content += `${date}: ${entry.label} ${entry.emoji}\n`;
    });
  } else {
    content += `Chưa có dữ liệu cảm xúc.\n`;
  }

  content += `\n=== NHẬT KÝ ===\n`;
  if (journalEntries.length > 0) {
    journalEntries.forEach((entry) => {
      const date = new Date(entry.date).toLocaleDateString("vi-VN");
      content += `\n--- ${date} ---\n`;
      content += `${entry.text}\n`;
    });
  } else {
    content += `Chưa có nhật ký nào.\n`;
  }

  // Create and download file
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `mindcare-data-${new Date().toISOString().split("T")[0]}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Password Protection
function setPassword() {
  const passwordInput = document.getElementById("journal-password");
  if (!passwordInput) return;

  const password = passwordInput.value.trim();
  if (!password) {
    alert("Vui lòng nhập mật khẩu!");
    return;
  }

  journalPassword = password;
  isJournalLocked = true;

  localStorage.setItem("journalPassword", password);
  localStorage.setItem("journalLocked", "true");

  alert("Mật khẩu đã được đặt! Nhật ký của bạn đã được bảo vệ.");
  passwordInput.value = "";
}

function unlockJournal() {
  const passwordInput = document.getElementById("journal-password");
  if (!passwordInput) return;

  const password = passwordInput.value.trim();
  if (password === journalPassword) {
    isJournalLocked = false;
    alert("Nhật ký đã được mở khóa!");
    passwordInput.value = "";
  } else {
    alert("Mật khẩu không đúng!");
  }
}

function checkJournalPassword() {
  if (!isJournalLocked) return true;

  const password = prompt("Nhập mật khẩu để truy cập nhật ký:");
  return password === journalPassword;
}

function checkJournalLock() {
  const journalText = document.getElementById("journal-text");
  if (journalText && isJournalLocked) {
    journalText.placeholder =
      "Nhật ký đã được khóa. Vui lòng mở khóa để sử dụng.";
    journalText.disabled = true;
  }
}

// Chatbot Functions
function sendMessage() {
  const chatInput = document.getElementById("chat-input");
  const chatMessages = document.getElementById("chat-messages");

  if (!chatInput || !chatMessages) return;

  const message = chatInput.value.trim();
  if (!message) return;

  // Add user message
  const userMessage = document.createElement("div");
  userMessage.className = "user-message";
  userMessage.innerHTML = `<p>${message}</p>`;
  chatMessages.appendChild(userMessage);

  // Generate bot response
  const botResponse = generateBotResponse(message);

  setTimeout(() => {
    const botMessage = document.createElement("div");
    botMessage.className = "bot-message";
    botMessage.innerHTML = `<p>${botResponse}</p>`;
    chatMessages.appendChild(botMessage);

    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 1000);

  chatInput.value = "";
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateBotResponse(message) {
  const lowerMessage = message.toLowerCase();

  // Check for keywords
  if (
    lowerMessage.includes("buồn") ||
    lowerMessage.includes("sad") ||
    lowerMessage.includes("khóc")
  ) {
    return getRandomResponse(chatbotResponses.sad);
  } else if (
    lowerMessage.includes("vui") ||
    lowerMessage.includes("happy") ||
    lowerMessage.includes("hạnh phúc")
  ) {
    return getRandomResponse(chatbotResponses.happy);
  } else if (
    lowerMessage.includes("căng thẳng") ||
    lowerMessage.includes("stress") ||
    lowerMessage.includes("áp lực")
  ) {
    return getRandomResponse(chatbotResponses.stressed);
  } else if (
    lowerMessage.includes("lo âu") ||
    lowerMessage.includes("anxiety") ||
    lowerMessage.includes("lo lắng")
  ) {
    return getRandomResponse(chatbotResponses.anxious);
  } else if (
    lowerMessage.includes("xin chào") ||
    lowerMessage.includes("hello") ||
    lowerMessage.includes("hi")
  ) {
    return getRandomResponse(chatbotResponses.greetings);
  } else {
    return getRandomResponse(chatbotResponses.default);
  }
}

function getRandomResponse(responses) {
  return responses[Math.floor(Math.random() * responses.length)];
}

// Scroll Animations
function observeElements() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in-up");
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  // Observe elements
  const elementsToObserve = document.querySelectorAll(
    ".problem-card, .feature-card, .testimonial-card, .demo-section"
  );
  elementsToObserve.forEach((el) => {
    observer.observe(el);
  });
}
