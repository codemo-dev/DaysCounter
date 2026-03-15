const targetDate = new Date("2026-04-13T00:00:00");
const startDate = new Date("2026-02-08T00:00:00");

const motivationalQuotes = [
  "💪 كل دقيقة تذاكرها الآن، هي نقطة إضافية في امتحانك!",
  "🌟 النجاح ليس حظاً، بل نتيجة جهد واجتهاد متواصل",
  "📚 المستقبل يُبنى اليوم، والامتحان يُحضّر الآن",
  "🎯 تذكر: الألم المؤقت للدراسة أفضل من ألم الندم الدائم",
  "✨ أنت أقوى مما تظن، وأقدر مما تتخيل!",
  "🚀 كل صفحة تقرأها تقربك خطوة من حلمك",
  "💎 استثمر في نفسك الآن، وستحصد النجاح لاحقاً",
  "🔥 الفرق بين الممتاز والجيد هو ساعات قليلة من المذاكرة",
  "🌈 أنت لم تصل إلى هنا لتستسلم الآن!",
  "⭐ ركز على هدفك، والنتائج ستأتي بإذن الله",
  "📖 كل مراجعة تجعلك أقرب للتفوق",
  "🎓 نجاحك يبدأ من قرارك بعدم التأجيل",
  "💪 الوقت يمضي، لكن جهدك سيبقى في نتائجك",
  "🌟 أنت قادر على تحقيق المستحيل، فقط ابدأ!",
  "🏆 التفوق ليس للأذكى، بل للأكثر اجتهاداً",
];

let currentQuoteIndex = 0;

function getMotivationalQuote(daysLeft) {
  if (daysLeft <= 7) {
    return "🔥 الأسبوع الأخير! هذا وقت المراجعة المكثفة والتركيز الكامل!";
  } else if (daysLeft <= 14) {
    return "⚡ أسبوعان فقط! حل الامتحانات السابقة ومراجعة النقاط المهمة";
  } else if (daysLeft <= 30) {
    return "📚 شهر كامل! وقت مثالي لإنهاء المنهج ومراجعته بتركيز";
  } else {
    const quote = motivationalQuotes[currentQuoteIndex];
    currentQuoteIndex = (currentQuoteIndex + 1) % motivationalQuotes.length;
    return quote;
  }
}

function updateTimer() {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    timeText.innerHTML = `<span class="emoji">🎉</span><div class="days-label">حان وقت الامتحان!<br>بالتوفيق 💪</div>`;
    circle.style.background = "conic-gradient(#22c55e 360deg, #22c55e 360deg)";
    motivation.innerHTML = "🎓 توكل على الله وابدأ امتحانك بثقة! أنت مستعد!";
    progressFill.style.width = "100%";
    progressInfo.innerHTML = "اكتمل الوقت - حان وقت التألق! ✨";
    return;
  }

  const totalSeconds = (targetDate - startDate) / 1000;
  const secondsLeft = diff / 1000;
  const daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));
  const hoursLeft = Math.floor(
    (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );

  const progressPercent = ((totalSeconds - secondsLeft) / totalSeconds) * 100;
  const progressDegrees = (progressPercent / 100) * 360;

  circle.style.background = `conic-gradient(#38bdf8 ${progressDegrees}deg, #1e293b ${progressDegrees}deg)`;

  timeText.innerHTML = `
    <div class="days-label">باقي</div>
    <div class="days-number">${daysLeft}</div>
    <div class="days-label">يوم</div>
  `;

  progressFill.style.width = `${progressPercent}%`;
  progressInfo.innerHTML = `تم إنجاز ${progressPercent.toFixed(1)}% من الوقت`;

  motivation.innerHTML = getMotivationalQuote(daysLeft);
}

// تحديث كل ثانية
setInterval(updateTimer, 5000);
updateTimer();

// تغيير العبارة التحفيزية كل 10 ثواني
setInterval(() => {
  const now = new Date();
  const diff = targetDate - now;
  const daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));

  if (diff > 0 && daysLeft > 30) {
    motivation.style.animation = "none";
    setTimeout(() => {
      motivation.style.animation = "fadeIn 1s ease-in";
      motivation.innerHTML = getMotivationalQuote(daysLeft);
    }, 50);
  }
}, 10000);
