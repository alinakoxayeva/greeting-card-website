// EmailJS İnisializasiyası (Açarınızı bura daxil edin)
(function() {
    emailjs.init("aSuoxg5cuuhEBp_tO"); // Məs: "user_xxxxxx"
})();

document.addEventListener('DOMContentLoaded', () => {
    const greetingForm = document.getElementById('greetingForm');
    const builderStep = document.getElementById('builder-step');
    const previewStep = document.getElementById('preview-step');

    const screenEnvelope = document.getElementById('screen-envelope');
    const screenLetter = document.getElementById('screen-letter');
    const screenCakeSelect = document.getElementById('screen-cake-select');
    const screenCakeBlow = document.getElementById('screen-cake-blow');
    const screenSuccess = document.getElementById('screen-success');

    const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
    const toCakeBtn = document.getElementById('toCakeBtn');
    const confirmCakeBtn = document.getElementById('confirmCakeBtn');
    const blowBtn = document.getElementById('blowBtn');
    const flame = document.getElementById('flame');
    const sendEmailBtn = document.getElementById('sendEmailBtn');
    const themeSelect = document.getElementById('themeSelect');
    const colorDots = document.querySelectorAll('.color-dot');

    const THEME_EMOJI = { birthday: '🎂', love: '💜', congrats: '🎉', thanks: '🙏' };

    // Kart üzərində göstərilən "Kimdən" adının ilkin hərfi ilə zərf ekranında toxunuş mətni
    function setEnvelopeHint(fromName) {
        const hint = document.getElementById('envelopeHint');
        if (hint) {
            hint.innerText = fromName ? `${fromName} tərəfindən sənə bir təbrik var 💌` : 'Sənə bir təbrik var 💌';
        }
    }

    // Seçilmiş rəng dövrəni (--accent) bütün önizləmə ekranlarına tətbiq edirik
    function applyAccentColor(hex) {
        if (!hex) return;
        document.documentElement.style.setProperty('--accent', hex);
    }

    // 1. URL-dən parametrləri oxuyuruq (Keçidlə gələn istifadəçi üçün)
    const urlParams = new URLSearchParams(window.location.search);
    const toParam = urlParams.get('to');
    const fromParam = urlParams.get('from');
    const msgParam = urlParams.get('msg');
    const themeParam = urlParams.get('theme');
    const colorParam = urlParams.get('color');

    if (toParam && fromParam && msgParam) {
        // Əgər keçid parametri varsa, form əvəzinə kartı göstəririk
        builderStep.classList.add('hidden');
        previewStep.classList.remove('hidden');

        const fromDecoded = decodeURIComponent(fromParam);
        document.getElementById('previewTo').innerText = `Kimə: ${decodeURIComponent(toParam)}`;
        document.getElementById('previewText').innerText = decodeURIComponent(msgParam);
        document.getElementById('previewFrom').innerText = `Kimdən: ${fromDecoded}`;
        setEnvelopeHint(fromDecoded);

        if (colorParam) applyAccentColor(`#${colorParam}`);
    }

    // 2. Link Yaratmaq və Kopyalamaq
    function buildLink() {
        const to = document.getElementById('toName').value;
        const from = document.getElementById('fromName').value;
        const message = document.getElementById('message').value;
        const theme = themeSelect ? themeSelect.value : 'birthday';

        return `${window.location.origin}${window.location.pathname}?to=${encodeURIComponent(to)}&from=${encodeURIComponent(from)}&msg=${encodeURIComponent(message)}&theme=${encodeURIComponent(theme)}`;
    }

    greetingForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Səhifənin yenilənməsinin qarşısını alırıq

        const generatedLink = buildLink();

        navigator.clipboard.writeText(generatedLink).then(() => {
            alert('Təbrik kartı keçidi kopyalandı! Dostunuza göndərə bilərsiniz ✨');
        }).catch(() => {
            alert('Link kopyalana bilmədi, xahiş olunur yenidən cəhd edin.');
        });
    });

    // 3. EmailJS İlə Email Göndərmə
    sendEmailBtn.addEventListener('click', () => {
        const toEmail = document.getElementById('toEmail').value;
        const to = document.getElementById('toName').value;
        const from = document.getElementById('fromName').value;
        const message = document.getElementById('message').value;

        if (!toEmail) {
            alert('Xahiş olunur alıcının email ünvanını daxil edin.');
            return;
        }

        const generatedLink = buildLink();

        const templateParams = {
            to_name: to,
            from_name: from,
            message: message,
            to_email: toEmail,
            card_link: generatedLink
        };

        sendEmailBtn.innerText = "Göndərilir...";

        emailjs.send("service_sxniffh", "template_g318zgp", templateParams)
            .then(() => {
                alert('Təbrik kartı uğurla e-poçta göndərildi! 🎉');
                sendEmailBtn.innerText = "📧 Email ilə Göndər";
            }, (error) => {
                console.error('EmailJS Xətası:', error);
                alert('Email göndərilərkən xəta baş verdi. (EmailJS Service/Template ID hələ təyin olunmayıb.)');
                sendEmailBtn.innerText = "📧 Email ilə Göndər";
            });
    });

    // 4. Kart İnteraksiyaları (ekranlar arası keçid)
    function showScreen(current, next) {
        current.classList.add('hidden');
        next.classList.remove('hidden');
    }

    if (openEnvelopeBtn) {
        openEnvelopeBtn.addEventListener('click', () => showScreen(screenEnvelope, screenLetter));
    }

    if (toCakeBtn) {
        toCakeBtn.addEventListener('click', () => showScreen(screenLetter, screenCakeSelect));
    }

    // Tema rəngi seçimi
    colorDots.forEach((dot) => {
        dot.addEventListener('click', () => {
            colorDots.forEach((d) => d.classList.remove('selected'));
            dot.classList.add('selected');
            applyAccentColor(dot.dataset.color);
        });
    });
    if (colorDots.length) colorDots[0].click(); // İlkin seçim

    if (confirmCakeBtn) {
        confirmCakeBtn.addEventListener('click', () => showScreen(screenCakeSelect, screenCakeBlow));
    }

    if (blowBtn) {
        blowBtn.addEventListener('click', () => {
            flame.classList.add('out');
            blowBtn.disabled = true;
            setTimeout(() => {
                showScreen(screenCakeBlow, screenSuccess);
                burstConfetti();
            }, 500);
        });
    }

    // 5. Konfetti (uğur ekranında partlayış effekti)
    const confettiCanvas = document.getElementById('confettiCanvas');
    if (confettiCanvas) {
        const ctx = confettiCanvas.getContext('2d');
        const colors = ['#805ad5', '#f3b6d3', '#f2c14e', '#e0463f', '#38a169'];
        let particles = [];

        function resizeCanvas() {
            const frame = confettiCanvas.parentElement;
            confettiCanvas.width = frame.clientWidth;
            confettiCanvas.height = frame.clientHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        function makeParticle() {
            return {
                x: confettiCanvas.width / 2,
                y: confettiCanvas.height / 3,
                size: Math.random() * 7 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                speedX: (Math.random() - 0.5) * 8,
                speedY: Math.random() * -6 - 2,
                gravity: 0.25,
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 10,
                life: 0
            };
        }

        function animateConfetti() {
            ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            particles.forEach((p) => {
                p.speedY += p.gravity;
                p.x += p.speedX;
                p.y += p.speedY;
                p.rotation += p.rotationSpeed;
                p.life += 1;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate((p.rotation * Math.PI) / 180);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                ctx.restore();
            });

            particles = particles.filter((p) => p.life < 140 && p.y < confettiCanvas.height + 40);

            if (particles.length) requestAnimationFrame(animateConfetti);
        }

        window.burstConfetti = function burstConfetti() {
            resizeCanvas();
            particles = Array.from({ length: 120 }, makeParticle);
            animateConfetti();
        };
    } else {
        window.burstConfetti = function () {};
    }
    function burstConfetti() { window.burstConfetti(); }
});