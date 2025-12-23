document.addEventListener('DOMContentLoaded', () => {
    const sceneFlower = document.getElementById('scene-flower');
    const sceneProposal = document.getElementById('scene-proposal');
    const sceneResult = document.getElementById('scene-result');

    const flowerWrapper = document.querySelector('.flower-wrapper');
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    const resultText = document.getElementById('result-text');

    let yesClickCount = 0;

    // Transition from Flower to Proposal
    function goToProposal() {
        // Prevent double transition if already triggered
        if (!sceneFlower.classList.contains('active')) return;

        sceneFlower.style.opacity = '0';
        setTimeout(() => {
            sceneFlower.classList.remove('active');
            sceneProposal.classList.add('active');
        }, 800);
    }

    flowerWrapper.addEventListener('click', goToProposal);

    // Auto transition after 5 seconds
    setTimeout(goToProposal, 5000);

    // Yes Button Logic
    btnYes.addEventListener('click', (e) => {
        yesClickCount++;

        if (yesClickCount < 3) {
            moveButton(btnYes);
        } else {
            // Third click: Rejection
            showResult("Gak boleh, kan kita mantan 🤪");
        }
    });

    // Make Yes Button run away on hover too (optional for extra prankiness, but user asked for click interaction. 
    // I will stick to click to be precise to user request "ketika memencet teks boleh...").
    // However, to make it smoother, we'll just implement the move function used by click.

    function moveButton(button) {
        // Calculate random position within viewport
        // Keep some padding from edges
        const padding = 50;
        const maxWidth = window.innerWidth - button.offsetWidth - padding;
        const maxHeight = window.innerHeight - button.offsetHeight - padding;

        const randomX = Math.max(padding, Math.random() * maxWidth);
        const randomY = Math.max(padding, Math.random() * maxHeight);

        button.style.position = 'fixed'; // Ensure it can move freely
        button.style.left = `${randomX}px`;
        button.style.top = `${randomY}px`;

        // Add class to ensure styling is correct if needed, but inline styles override
        button.classList.add('btn-absolute');
    }

    // No Button Logic
    btnNo.addEventListener('click', () => {
        showResult("Ya iyalah kan kita mantan 😌");
    });

    function showResult(text) {
        sceneProposal.style.opacity = '0';
        setTimeout(() => {
            sceneProposal.classList.remove('active');
            resultText.textContent = text;
            sceneResult.classList.add('active');
        }, 500);
    }

    // --- Falling Petals Logic ---
    const bgEffects = document.getElementById('background-effects');

    function createPetal() {
        const petal = document.createElement('div');
        // petal.src = 'petal.png'; // REMOVED
        petal.classList.add('petal');

        // Randomize properties
        const size = Math.random() * 15 + 10; // 10px to 25px
        const left = Math.random() * 100; // 0% to 100% viewport width
        const duration = Math.random() * 5 + 5; // 5s to 10s fall time
        const delay = Math.random() * 2; // 0s to 2s start delay
        const rotation = Math.random() * 360;

        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`; // Square initially for border-radius to work
        petal.style.left = `${left}%`;
        petal.style.animationDuration = `${duration}s`;
        petal.style.animationDelay = `${delay}s`;
        petal.style.transform = `rotate(${rotation}deg)`;

        // Randomize Color slightly
        const colors = ['#ff0a54', '#ff477e', '#ff5c8a', '#ff99ac'];
        petal.style.background = colors[Math.floor(Math.random() * colors.length)];

        bgEffects.appendChild(petal);

        // Remove after animation finishes to prevent DOM overflow
        setTimeout(() => {
            petal.remove();
        }, (duration + delay) * 1000);
    }

    // Spawn petals periodically
    setInterval(createPetal, 200); // Faster spawn for CSS shapes
});
