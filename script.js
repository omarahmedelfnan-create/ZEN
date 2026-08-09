/* ========================================
   ZenHQ JavaScript
   ======================================== */


/* COUNTERS */

const counters = document.querySelectorAll(".counter");

const startCounters = () => {

    counters.forEach(counter => {

        const target = Number(counter.dataset.target);

        let current = 0;

        const speed = Math.max(20, 1500 / target);

        const update = () => {

            current += Math.ceil(target / 60);

            if (current >= target) {

                current = target;

                counter.textContent =
                    target.toLocaleString();

                return;
            }

            counter.textContent =
                current.toLocaleString();

            setTimeout(update, speed);
        };

        update();

    });

};


/* START COUNTERS */

window.addEventListener("load", startCounters);


/* REGISTER MODAL */

const modal =
    document.getElementById("registerModal");

const selectedTournament =
    document.getElementById("selectedTournament");


function openRegister(tournament = "البطولة") {

    selectedTournament.textContent =
        "التسجيل في: " + tournament;

    modal.classList.add("active");

    document.body.style.overflow = "hidden";
}


function closeRegister() {

    modal.classList.remove("active");

    document.body.style.overflow = "";
}


/* CLOSE BY CLICKING OUTSIDE */

modal.addEventListener("click", event => {

    if (event.target === modal) {

        closeRegister();

    }

});


/* ESC KEY */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeRegister();

    }

});


/* REGISTER FORM */

function submitRegister(event) {

    event.preventDefault();

    const playerName =
        document.getElementById("playerName").value;

    alert(
        `🔥 تم إرسال طلب التسجيل!\n\nمرحباً ${playerName} 👋\nسيتم مراجعة طلبك من إدارة ZenHQ.`
    );

    event.target.reset();

    closeRegister();
}


/* LEADERBOARD EFFECT */

function sortPlayers() {

    const button =
        document.querySelector(".filter-btn");

    button.textContent = "✓ مرتب حسب القتلات";

    button.style.borderColor =
        "#00aaff";

    button.style.boxShadow =
        "0 0 20px rgba(0,170,255,.2)";

}


/* SCROLL REVEAL */

const revealElements =
    document.querySelectorAll(
        ".section, .player-card, .tournament-card, .event"
    );


const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});


/* MOUSE GLOW */

document.querySelectorAll(
    ".tournament-card, .player-card, .hero-card"
).forEach(card => {

    card.addEventListener("mousemove", event => {

        const rect =
            card.getBoundingClientRect();

        const x =
            event.clientX - rect.left;

        const y =
            event.clientY - rect.top;

        card.style.setProperty(
            "--mouse-x",
            `${x}px`
        );

        card.style.setProperty(
            "--mouse-y",
            `${y}px`
        );

    });

});


/* BUTTON RIPPLE */

document.querySelectorAll("button, .btn").forEach(button => {

    button.addEventListener("click", function(event) {

        const ripple =
            document.createElement("span");

        ripple.className = "ripple";

        const rect =
            this.getBoundingClientRect();

        ripple.style.left =
            `${event.clientX - rect.left}px`;

        ripple.style.top =
            `${event.clientY - rect.top}px`;

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});