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
    const screenCake = document.getElementById('screen-cake');

    const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
    const toCakeBtn = document.getElementById('toCakeBtn');
    const blowBtn = document.getElementById('blowBtn');
    const flame = document.getElementById('flame');
    const successMsg = document.getElementById('successMsg');
    const sendEmailBtn = document.getElementById('sendEmailBtn');

    // 1. URL-dən parametrləri oxuyuruq (Keçidlə gələn istifadəçi üçün)
    const urlParams = new URLSearchParams(window.location.search);
    const toParam = urlParams.get('to');
    const fromParam = urlParams.get('from');
    const msgParam = urlParams.get('msg');

    if (toParam && fromParam && msgParam) {
        // Əgər keçid parametri varsa, form əvəzinə kartı göstəririk
        builderStep.classList.add('hidden');
        previewStep.classList.remove('hidden');

        document.getElementById('previewTo').innerText = `Kimə: ${decodeURIComponent(toParam)}`;
        document.getElementById('previewText').innerText = decodeURIComponent(msgParam);
        document.getElementById('previewFrom').innerText = `Kimdən: ${decodeURIComponent(fromParam)}`;
    }

    // 2. Link Yaratmaq və Kopyalamaq
    greetingForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Səhifənin yenilənməsinin qarşısını alırıq

        const to = document.getElementById('toName').value;
        const from = document.getElementById('fromName').value;
        const message = document.getElementById('message').value;

        const generatedLink = `${window.location.origin}${window.location.pathname}?to=${encodeURIComponent(to)}&from=${encodeURIComponent(from)}&msg=${encodeURIComponent(message)}`;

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

        const generatedLink = `${window.location.origin}${window.location.pathname}?to=${encodeURIComponent(to)}&from=${encodeURIComponent(from)}&msg=${encodeURIComponent(message)}`;

        const templateParams = {
            to_name: to,
            from_name: from,
            message: message,
            to_email: toEmail,
            card_link: generatedLink
        };

        sendEmailBtn.innerText = "Göndərilir...";

        emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", templateParams)
            .then(() => {
                alert('Təbrik kartı uğurla e-poçta göndərildi! 🎉');
                sendEmailBtn.innerText = "📧 Email ilə Göndər";
            }, (error) => {
                console.error('EmailJS Xətası:', error);
                alert('Email göndərilərkən xəta baş verdi.');
                sendEmailBtn.innerText = "📧 Email ilə Göndər";
            });
    });

    // 4. Kart İnteraksiyaları
    if (openEnvelopeBtn) {
        openEnvelopeBtn.addEventListener('click', () => {
            screenEnvelope.classList.add('hidden');
            screenLetter.classList.remove('hidden');
        });
    }

    if (toCakeBtn) {
        toCakeBtn.addEventListener('click', () => {
            screenLetter.classList.add('hidden');
            screenCake.classList.remove('hidden');
        });
    }

    if (blowBtn) {
        blowBtn.addEventListener('click', () => {
            flame.classList.add('out');
            blowBtn.classList.add('hidden');
            successMsg.classList.remove('hidden');
        });
    }
});