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

    let formData = {};

    // 1. Formu təsdiqlə və məlumatları saxla
    greetingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        formData = {
            to: document.getElementById('toName').value,
            from: document.getElementById('fromName').value,
            message: document.getElementById('message').value
        };

        // Text-ləri yenilə
        document.getElementById('previewTo').innerText = `Kimə: ${formData.to}`;
        document.getElementById('previewText').innerText = formData.message;
        document.getElementById('previewFrom').innerText = `Kimdən: ${formData.from}`;

        // Ekranı dəyiş
        builderStep.classList.add('hidden');
        previewStep.classList.remove('hidden');
    });

    // 2. Zərfə kliklədikdə məktubu aç
    openEnvelopeBtn.addEventListener('click', () => {
        screenEnvelope.classList.add('hidden');
        screenLetter.classList.remove('hidden');
    });

    // 3. Tort səhifəsinə keçid
    toCakeBtn.addEventListener('click', () => {
        screenLetter.classList.add('hidden');
        screenCake.classList.remove('hidden');
    });

    // 4. Şamı üfürmək interaksiyası
    blowBtn.addEventListener('click', () => {
        flame.classList.add('out');
        blowBtn.classList.add('hidden');
        successMsg.classList.remove('hidden');
    });

    // 5. Rəng seçimləri
    const colorDots = document.querySelectorAll('.color-dot');
    const mobileFrame = document.querySelector('.mobile-frame');

    colorDots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            const selectedColor = e.target.getAttribute('data-color');
            mobileFrame.style.backgroundColor = selectedColor;
        });
    });
});