let noCount = 0;
let yesSize = 1;

const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const message = document.getElementById('message');
const gif = document.getElementById('gif');

// GIFs for different stages
const gifs = [
    "assets/willyoube.gif",
    "assets/lovee.jpeg",
    "assets/loveyou.jpeg",
    "assets/no.gif",
    "assets/2no.jpeg",
    "assets/2no.jpeg",
    "assets/2no.jpeg",
    "assets/angrymore.jpeg",
    "assets/angrymore.jpeg",
    "assets/angrymore.jpeg",
    "assets/angry.jpeg",
    "assets/angry.jpeg"
];

// Messages for each "No" click
const messages = [
    "You know you want to say yes! 🥰",
    "Are you sure? 🥺",
    "Are you really really sure? 😢",
    "Arey ida na karo please 🙏💕",
    "Oye maleech ladki 😤",
    "Why are you being so cold? 💔",
    "Maybe we can talk about it 🥺",
    "Mai fir toh nahi puchna 😭",
    "Mera dil tut reha hai 💔😢",
    "Now you are acting so rude 😿",
    "Why beboo why ida na karo please 🥺💕",
    "Mai nahi baat karunga HUH 😤💔"
];

// Hearts background animation
function createHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'fixed';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = '100%';
    heart.style.opacity = Math.random() * 0.5 + 0.3;
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '0';
    document.querySelector('.hearts-background').appendChild(heart);

    let pos = 100;
    const interval = setInterval(() => {
        if (pos < -10) {
            clearInterval(interval);
            heart.remove();
        } else {
            pos -= 0.5;
            heart.style.top = pos + '%';
            heart.style.left = (parseFloat(heart.style.left) + (Math.random() - 0.5) * 2) + '%';
        }
    }, 30);
}

setInterval(createHeart, 300);

// No button click handler
noBtn.addEventListener('click', () => {
    noCount++;
    yesSize += 0.3;
    
    // Update Yes button size
    yesBtn.style.transform = `scale(${yesSize})`;
    
    // Update No button size (shrink)
    const noSize = Math.max(0.3, 1 - (noCount * 0.08));
    noBtn.style.transform = `scale(${noSize})`;
    
    // Move No button randomly
    const maxX = window.innerWidth - noBtn.offsetWidth - 40;
    const maxY = window.innerHeight - noBtn.offsetHeight - 40;
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    
    // Change message
    const messageIndex = Math.min(noCount - 1, messages.length - 1);
    message.textContent = messages[messageIndex];
    message.style.animation = 'none';
    setTimeout(() => {
        message.style.animation = 'fadeIn 0.5s ease';
    }, 10);
    
    // Make No button disappear after all messages
    if (noCount >= messages.length) {
        noBtn.style.display = 'none';
    }
    
    // Change GIF
    const gifIndex = Math.min(noCount - 1, gifs.length - 1);
    gif.src = gifs[gifIndex];
    
    // Shake animation for container
    document.querySelector('.container').style.animation = 'shake 0.5s';
    setTimeout(() => {
        document.querySelector('.container').style.animation = 'slideIn 0.8s ease-out';
    }, 500);
});

// Yes button click handler
yesBtn.addEventListener('click', () => {
    let mainMessage = '';
    let subMessage = '';
    let imageUrl = '';
    
    if (noCount === 0) {
        // First time saying yes without clicking No
        mainMessage = "I love you sooo Much!!! ❤️";
        subMessage = "You've stolen my heart completely!!! 🥰💖<br><br>But itni pyaari ladki aur itni jaldi haan?<br>Thoda aur nakhre karke mujhe tarpaao na! 🥰✨";
        imageUrl = "assets/nakhre.jpeg";
    } else {
        // Said yes after clicking No
        mainMessage = "Oyeee gammu you are love literally 💕";
        subMessage = "No please don't say much... I'm falling...<br>Just few inches to touch the ground 🥰<br><br>I love you so much!! ❤️<br>You are my everything, my joy, my forever.<br>Every moment with you is a memory I'll cherish forever,<br>and my heart beats only for you 💖🌹";
        imageUrl = "assets/main.jpg";
    }
    
    document.body.innerHTML = `
        <style>
            @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
            @media (max-width: 600px) {
                .success-container {
                    padding: 20px !important;
                }
                .success-container h1 {
                    font-size: 1.5em !important;
                    margin-bottom: 15px !important;
                }
                .success-container img {
                    max-width: 280px !important;
                }
                .success-container p {
                    font-size: 0.95em !important;
                    margin-top: 15px !important;
                }
            }
        </style>
        <div class="success-container" style="text-align: center; padding: 30px 20px; position: relative; z-index: 1000; max-width: 600px; margin: 0 auto; overflow-y: auto; max-height: 100vh;">
            <h1 style="font-size: 2.5em; color: #ff1493; margin-bottom: 20px; animation: pulse 1s infinite;">
                ${mainMessage}
            </h1>
            <img src="${imageUrl}" alt="Love You"
                 style="max-width: 350px; width: 90%; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.3);">
            <p style="font-size: 1.1em; color: #ff69b4; margin-top: 20px; font-weight: 600; line-height: 1.5;">
                ${subMessage}
            </p>
        </div>
    `;
    
    // Confetti animation
    launchConfetti();
});

// Shake animation
const style = document.createElement('style');
style.innerHTML = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Confetti function
function launchConfetti() {
    const canvas = document.getElementById('confetti');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confetti = [];
    const colors = ['#ff1493', '#ff69b4', '#ffb6c1', '#ff69b4', '#ff1493'];

    for (let i = 0; i < 150; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 10 + 5,
            speedY: Math.random() * 3 + 2,
            speedX: Math.random() * 2 - 1,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        confetti.forEach((c, index) => {
            ctx.fillStyle = c.color;
            ctx.fillRect(c.x, c.y, c.size, c.size);

            c.y += c.speedY;
            c.x += c.speedX;

            if (c.y > canvas.height) {
                confetti.splice(index, 1);
            }
        });

        if (confetti.length > 0) {
            requestAnimationFrame(animate);
        }
    }

    animate();
}
