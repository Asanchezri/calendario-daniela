const contents = {
    1: {
        image: "images/dia1.jpg",
        quote: "Eres mi mejor regalo de Navidad.",
        nickname: "Tu Gordiu",
        type: "quote"
    },
    2: {
        image: "images/dia2.jpg",
        quote: "Cada día contigo es una aventura maravillosa.",
        nickname: "Tu Amor",
        type: "quote"
    },
    3: {
        image: "images/dia3.jpg",
        quote: "Tu sonrisa ilumina mis días más oscuros.",
        nickname: "Bebé",
        type: "quote"
    },
    4: {
        image: "images/dia4.jpg",
        quote: "No necesito nada más que tu abrazo.",
        nickname: "Cariño",
        type: "quote"
    },
    5: {
        image: "images/dia5.jpg",
        quote: "Contigo, la Navidad es todo el año.",
        nickname: "Tu Vida",
        type: "quote"
    },
    6: {
        image: "images/dia6.jpg",
        quote: "Eres la razón de mi felicidad.",
        nickname: "Gordiu",
        type: "quote"
    },
    7: {
        image: "images/dia7.jpg",
        quote: "Te quiero más que ayer, pero menos que mañana.",
        nickname: "Amor Mío",
        type: "quote",
        riddle: "Nombre de la peli que vamos a ver:",
        password: "zootropolis"
    },
    8: {
        image: "images/dia8.jpg",
        quote: "Eres mi persona favorita en el mundo.",
        nickname: "Tu Cielo",
        type: "quote"
    },
    9: {
        image: "images/dia9.jpg",
        quote: "Gracias por ser tú.",
        nickname: "Tu cosa",
        type: "quote"
    },
    10: {
        image: "images/dia10.jpg",
        quote: "Juntos es mi sitio seguro.",
        nickname: "Tu bby",
        type: "quote"
    },
    11: {
        image: "images/dia11.jpg",
        quote: "Me haces sentir completo.",
        nickname: "Tu cosucha",
        type: "quote"
    },
    12: {
        image: "images/dia12.jpg",
        quote: "Eres magia.",
        nickname: "Tu gordo",
        type: "quote"
    },
    13: {
        image: "images/dia13.jpg",
        quote: "Love you more than cheese.",
        nickname: "Tu comilón",
        type: "quote"
    },
    14: {
        image: "images/dia14.jpg",
        quote: "Eres lo mejor.",
        nickname: "Tu pesado",
        type: "quote"
    },
    15: {
        image: "images/dia15.jpg",
        quote: "Te amo con locura.",
        nickname: "Tu loco",
        type: "quote"
    },
    16: {
        image: "images/dia16.jpg",
        quote: "Eres hogar.",
        nickname: "Tu gordinflonchi",
        type: "quote",
        riddle: "¿Cuánto queda para nuestro aniversario?",
        password: "2 meses"
    },
    17: {
        image: "images/dia17.jpg",
        quote: "Tú eres mi regalo.",
        nickname: "Tu regalo",
        type: "quote"
    },
    18: {
        image: "images/dia18.jpg",
        quote: "Eres mi cosita bonita",
        nickname: "Tu niño",
        type: "quote"
    },
    19: {
        image: "images/dia19.jpg",
        quote: "La mejor enfermera!!.",
        nickname: "Tu ídolo",
        type: "quote"
    },
    20: {
        image: "images/dia20.jpg",
        quote: "Gracias por cuidarme tanto.",
        nickname: "Tu admirador secreto",
        type: "quote",
        riddle: "Mote cariñoso derivado gordi____chi:",
        password: "gordinflonchi"
    },
    21: {
        image: "images/dia21.jpg",
        quote: "Eres perfecta.",
        nickname: "Tu mejor amigo",
        type: "quote"
    },
    22: {
        image: "images/dia22.jpg",
        quote: "Te echo de menos.",
        nickname: "Tu cosutonga",
        type: "quote"
    },
    23: {
        image: "images/dia23.jpg",
        quote: "Eres mi cosa.",
        nickname: "Tu cosita",
        type: "quote"
    },
    24: {
        image: "images/dia24.jpg",
        quote: "¡Feliz Navidad, mi amor! Love youuuuuu.",
        nickname: "Tu Gordiu",
        type: "quote"
    },
    25: {
        image: "images/dia25.jpg",
        quote: "¡Feliz Navidad! Eres el mejor regalo que la vida me ha dado.",
        nickname: "Tu Regalo",
        type: "quote"
    }
};

document.addEventListener('DOMContentLoaded', () => {
    createSnowflakes();

    // RESET FOR TESTING (Uncomment if needed, but we'll clear solved riddles to fix user issue)
    // localStorage.clear(); 
    // We specifically clear the solved riddles so the user can see them again
    localStorage.removeItem('gordiuAdventCalendarSolved');

    const grid = document.getElementById('calendar-grid');
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.querySelector('.close-btn');

    // Load opened days from LocalStorage
    let openedDays = JSON.parse(localStorage.getItem('gordiuAdventCalendarOpened')) || [];
    let solvedRiddles = JSON.parse(localStorage.getItem('gordiuAdventCalendarSolved')) || [];

    // Date Check Logic
    const today = new Date();
    // For testing purposes, uncomment the line below to simulate a specific date (e.g., Dec 25th)
    // const today = new Date('2025-12-25'); 
    const currentMonth = today.getMonth(); // 0-11 (11 is December)
    const currentDay = today.getDate();

    // Generate Grid
    const sizeClasses = {
        1: 'normal', 2: 'wide', 3: 'normal', 4: 'tall',
        5: 'normal', 6: 'normal', 7: 'big', 8: 'normal',
        9: 'wide', 10: 'normal', 11: 'normal', 12: 'tall',
        13: 'normal', 14: 'wide', 15: 'normal', 16: 'normal',
        17: 'big', 18: 'normal', 19: 'normal', 20: 'wide',
        21: 'normal', 22: 'tall', 23: 'wide', 24: 'big', 25: 'big'
    };

    for (let i = 1; i <= 25; i++) {
        const dayCard = document.createElement('div');
        dayCard.classList.add('day-card');
        if (sizeClasses[i]) dayCard.classList.add(sizeClasses[i]);
        dayCard.dataset.day = i;

        // Door Structure
        const door = document.createElement('div');
        door.classList.add('door');

        // Content Behind Door (The Reward Note)
        const dayContent = document.createElement('div');
        dayContent.classList.add('day-content');

        if (contents[i]) {
            dayContent.innerHTML = `<p class="reward-preview">❤️</p><span class="click-hint">Ver sorpresa</span>`;
        }

        // Front of Door
        const front = document.createElement('div');
        front.classList.add('door-front');

        const dayNumber = document.createElement('span');
        dayNumber.classList.add('day-number');
        dayNumber.textContent = i;

        const label = document.createElement('span');
        label.classList.add('door-label');
        label.textContent = "Abrir";

        front.appendChild(dayNumber);
        front.appendChild(label);

        // Back of Door
        const back = document.createElement('div');
        back.classList.add('door-back');
        back.innerHTML = "<span>🎁</span>";

        door.appendChild(front);
        door.appendChild(back);

        dayCard.appendChild(dayContent);
        dayCard.appendChild(door);

        // Logic for locked/unlocked
        let isLocked = false;

        // UNCOMMENT THIS BLOCK TO ENABLE DATE LOCKING
        /*
        if (currentMonth === 11) { // December
            if (i > currentDay) {
                isLocked = true;
            }
        } else if (currentMonth < 11) { // Before December
            isLocked = true;
        }
        */
        // Currently unlocked for testing/filling content. 
        // User can uncomment above to enforce rules.

        if (isLocked) {
            dayCard.classList.add('locked');
            label.textContent = "Cerrado";
            const lock = document.createElement('div');
            lock.innerHTML = "🔒";
            lock.style.fontSize = "1.5rem";
            lock.style.marginTop = "0.5rem";
            front.appendChild(lock);
        } else {
            // Click Event
            dayCard.addEventListener('click', () => {
                openDay(i);
            });

            if (openedDays.includes(i)) {
                dayCard.classList.add('opened');
                label.textContent = "Abierto";
            }
        }

        grid.appendChild(dayCard);
    }

    // Open Day Function
    function openDay(day) {
        // Date check again if needed
        /*
        const now = new Date();
        if (now.getMonth() === 11 && day > now.getDate()) {
            alert("¡No hagas trampas! Aún no es el día 😉");
            return;
        }
        */

        const card = document.querySelector(`.day-card[data-day="${day}"]`);
        card.classList.add('opened');

        setTimeout(() => {
            const content = contents[day];
            if (!content) {
                console.error(`No content found for day ${day}`);
                return;
            }

            // Check if day has a riddle and is not solved yet
            if (content.riddle && !solvedRiddles.includes(day)) {
                modalTitle.textContent = "🔒 ¡Acertijo!";
                modalBody.innerHTML = `
                    <p style="margin-bottom: 1rem; font-size: 1.1rem; color: var(--text-main);">${content.riddle}</p>
                    <input type="text" id="riddle-answer" placeholder="Escribe la respuesta..." autocomplete="off">
                    <p id="riddle-error" style="color: red; display: none; font-size: 0.9rem;">Respuesta incorrecta, inténtalo de nuevo.</p>
                    <a href="#" id="check-btn" class="cta-button">Comprobar</a>
                `;

                const checkBtn = document.getElementById('check-btn');

                checkBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const input = document.getElementById('riddle-answer');
                    const answer = input.value.trim().toLowerCase();
                    const correct = content.password.toLowerCase();

                    if (answer === correct) {
                        // Mark as solved
                        solvedRiddles.push(day);
                        localStorage.setItem('gordiuAdventCalendarSolved', JSON.stringify(solvedRiddles));

                        // Show actual content
                        showDayContent(day, content);
                    } else {
                        const errorMsg = document.getElementById('riddle-error');
                        errorMsg.style.display = 'block';
                        input.style.borderColor = 'red';
                        input.classList.add('shake');
                        setTimeout(() => input.classList.remove('shake'), 500);
                    }
                });

                modal.classList.add('show');
                return;
            }

            showDayContent(day, content);

        }, 800); // Wait for door animation
    }

    function showDayContent(day, content) {
        modalTitle.textContent = `Día ${day}: ${content.nickname}`;

        // Image handling
        let imageHtml = '';
        if (content.image) {
            imageHtml = `<img src="${content.image}" alt="Foto Día ${day}" style="max-width:100%; border-radius:10px; margin-bottom:1rem; box-shadow: 0 4px 8px rgba(0,0,0,0.2);" onerror="this.style.display='none'; this.insertAdjacentHTML('afterend', '<p><i>(Aquí iría la foto: ${content.image})</i></p>')">`;
        }

        modalBody.innerHTML = `
            ${imageHtml}
            <p style="font-size: 1.4rem; font-family: 'Quicksand', sans-serif; font-weight: 600; color: var(--text-color); margin-top: 1rem;">"${content.quote}"</p>
        `;

        modal.classList.add('show');

        if (!openedDays.includes(day)) {
            openedDays.push(day);
            localStorage.setItem('gordiuAdventCalendarOpened', JSON.stringify(openedDays));
        }
    }

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });
});

function createSnowflakes() {
    const container = document.getElementById('snow-container');
    const snowflakeCount = 50;

    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');

        const size = Math.random() * 5 + 2 + 'px';
        snowflake.style.width = size;
        snowflake.style.height = size;

        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = Math.random() * 3 + 2 + 's';
        snowflake.style.animationDelay = Math.random() * 5 + 's';

        container.appendChild(snowflake);
    }
}
