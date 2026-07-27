// EmailJS Initialization (Səlahiyyət açarını buraya əlavə edəcəksən)
emailjs.init("service_n4s2bmc");

document.addEventListener("DOMContentLoaded", () => {
  const urlParams = new URLSearchParams(window.location.search);
  
  const from = urlParams.get("from");
  const to = urlParams.get("to");
  const msg = urlParams.get("msg");

  // Əgər URL-də parametrlər varsa -> Qəbul Edən Rejimi
  if (from && to && msg) {
    setupReceiverView(from, to, msg);
  } else {
    // Yoxdursa -> Yaradıcı Rejimi
    showScreen("screen-create");
  }

  setupEventListeners();
});

function showScreen(screenId) {
  const screens = ["screen-envelope", "screen-card", "screen-cake", "screen-create"];
  screens.forEach(id => {
    document.getElementById(id).classList.add("hidden");
  });
  document.getElementById(screenId).classList.remove("hidden");
}

function setupReceiverView(from, to, msg) {
  document.getElementById("sender-notice").innerText = `${from} sənə bir təbrik göndərdi!`;
  document.getElementById("card-to").innerText = to;
  document.getElementById("card-from").innerText = from;
  document.getElementById("card-message").innerText = msg;

  showScreen("screen-envelope");
}

function setupEventListeners() {
  document.getElementById("open-envelope-btn").addEventListener("click", () => {
    showScreen("screen-card");
  });

  // Kartdan torta keçid
  document.getElementById("next-to-cake-btn").addEventListener("click", () => {
    showScreen("screen-cake");
  });
  const blowBtn = document.getElementById("blow-btn");
  let holdTimer;

  blowBtn.addEventListener("mousedown", startBlowing);
  blowBtn.addEventListener("mouseup", stopBlowing);
  blowBtn.addEventListener("touchstart", startBlowing);
  blowBtn.addEventListener("touchend", stopBlowing);

  function startBlowing() {
    holdTimer = setTimeout(() => {
      document.getElementById("candle-flame").classList.add("hidden");
      alert("Təbrik edirik! Şamı söndürdünüz! 🎉");
    }, 1500); // 1.5 saniyə basıb saxladıqda şam sönür
  }

  function stopBlowing() {
    clearTimeout(holdTimer);
  }

  // Link Yaratmaq Düyməsi
  document.getElementById("generate-link-btn").addEventListener("click", () => {
    const fromVal = encodeURIComponent(document.getElementById("input-from").value);
    const toVal = encodeURIComponent(document.getElementById("input-to").value);
    const msgVal = encodeURIComponent(document.getElementById("input-msg").value);

    if (!fromVal || !toVal || !msgVal) {
      alert("Lütfən bütün xanaları doldurun!");
      return;
    }

    const generatedURL = `${window.location.origin}${window.location.pathname}?from=${fromVal}&to=${toVal}&msg=${msgVal}`;
    
    navigator.clipboard.writeText(generatedURL);
    alert("Xüsusi təbrik linkiniz kopyalandı! Dostunuza göndərə bilərsiniz:\n\n" + generatedURL);
  });
}