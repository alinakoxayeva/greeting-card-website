// EmailJS Initialization (Səlahiyyət açarını buraya əlavə edəcəksən)
emailjs.init("aSuoxg5cuuhEBp_tO");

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
  const screens = [
    "screen-envelope",
    "screen-card",
    "screen-cake",
    "screen-create",
  ];
  screens.forEach((id) => {
    document.getElementById(id).classList.add("hidden");
  });
  document.getElementById(screenId).classList.remove("hidden");
}

function setupReceiverView(from, to, msg) {
  document.getElementById("sender-notice").innerText =
    `${from} sənə bir təbrik göndərdi!`;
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

  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  const button = document.getElementById("trigger");

  let particles = [];
  let animationRunning = false;
  const colors = [
    "#007bff",
    "#28a745",
    "#dc3545",
    "#ffc107",
    "#17a2b8",
    "#e83e8c",
  ];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  class Confetto {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = -20; // Pəncərənin üstündən başla
      this.size = Math.random() * 8 + 5;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.speedX = (Math.random() - 0.5) * 1.5; // Orta sürətə sabit sürət
      this.speedY = 2.5; // Daimi orta sürət (aşağı doğru)
      this.rotation = Math.random() * 360;
      this.rotationSpeed = Math.random() * 4 - 2;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.rotation += this.rotationSpeed;

      // Reset particle to top if it leaves bottom
      if (this.y > canvas.height) {
        this.y = -20;
        this.x = Math.random() * canvas.width;
      }
    }

    draw() {
      ctx.save();
      ctx.translate(this.x + this.size / 2, this.y + this.size / 2);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.fillStyle = this.color;
      ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
      ctx.restore();
    }
  }

  // Initialize particles array
  function initConfetti() {
    particles = [];
    for (let i = 0; i < 200; i++) {
      particles.push(new Confetto());
    }
  }

  // Continuous Animation Loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    if (animationRunning) {
      requestAnimationFrame(animate);
    }
  }
  //-----------------------------------------------------------

  function startBlowing() {
    holdTimer = setTimeout(() => {
      document.getElementById("candle-flame").classList.add("hidden");
      animationRunning = true;
      initConfetti();
      animate();
    }, 2000); // 2 saniyə basıb saxladıqda şam sönür
  }

  function stopBlowing() {
    clearTimeout(holdTimer);
  }

  // Link Yaratmaq Düyməsi
  document.getElementById("generate-link-btn").addEventListener("click", () => {
    const fromVal = encodeURIComponent(
      document.getElementById("input-from").value,
    );
    const toVal = encodeURIComponent(document.getElementById("input-to").value);
    const msgVal = encodeURIComponent(
      document.getElementById("input-msg").value,
    );

    if (!fromVal || !toVal || !msgVal) {
      alert("Lütfən bütün xanaları doldurun!");
      return;
    }

    const generatedURL = `${window.location.origin}${window.location.pathname}?from=${fromVal}&to=${toVal}&msg=${msgVal}`;

    navigator.clipboard.writeText(generatedURL);
    alert(
      "Xüsusi təbrik linkiniz kopyalandı! Dostunuza göndərə bilərsiniz:\n\n" +
        generatedURL,
    );
  });
}
