
/* =====================================================
   SCR - THE POWER SWITCH
   Interactive Electronics Laboratory
   JavaScript presentation controller
   ===================================================== */


/* =====================================================
   1. SLIDE NAVIGATION
   ===================================================== */

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

const slideNames = [
    "INTRODUCTION",
    "WHAT IS AN SCR?",
    "PHYSICAL CONSTRUCTION",
    "THREE PN JUNCTIONS",
    "OPERATING MODES",
    "GATE TRIGGERING",
    "TWO-TRANSISTOR ANALOGY",
    "MATHEMATICAL DERIVATION",
    "REGENERATIVE ACTION",
    "V-I CHARACTERISTICS",
    "IMPORTANT PARAMETERS",
    "REAL-WORLD APPLICATIONS",
    "QUICK REVISION",
    "CONCLUSION"
];


function updateSlide() {

    slides.forEach((slide, index) => {
        slide.classList.toggle("active", index === currentSlide);
    });

    const counter = document.getElementById("counter");
    const progressBar = document.getElementById("progressBar");
    const slideName = document.getElementById("slideName");

    const formattedNumber = String(currentSlide + 1).padStart(2, "0");
    const totalNumber = String(slides.length).padStart(2, "0");

    if (counter) {
        counter.textContent = `${formattedNumber} / ${totalNumber}`;
    }

    if (progressBar) {
        const progress = ((currentSlide + 1) / slides.length) * 100;
        progressBar.style.width = `${progress}%`;
    }

    if (slideName) {
        slideName.textContent =
            slideNames[currentSlide] || "SCR PRESENTATION";
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


function nextSlide() {

    if (currentSlide < slides.length - 1) {
        currentSlide++;
        updateSlide();
    }

}


function prevSlide() {

    if (currentSlide > 0) {
        currentSlide--;
        updateSlide();
    }

}


function goToSlide(index) {

    if (index >= 0 && index < slides.length) {
        currentSlide = index;
        updateSlide();
    }

}


/* Keyboard navigation */

document.addEventListener("keydown", function (event) {

    if (event.key === "ArrowRight") {
        nextSlide();
    }

    if (event.key === "ArrowLeft") {
        prevSlide();
    }

    if (event.key === "Home") {
        goToSlide(0);
    }

    if (event.key === "End") {
        goToSlide(slides.length - 1);
    }

});


/* =====================================================
   2. FULLSCREEN PRESENTATION
   ===================================================== */

function toggleFullscreen() {

    if (!document.fullscreenElement) {

        document.documentElement.requestFullscreen().catch(() => {
            alert("Fullscreen is not available in this browser.");
        });

    } else {

        document.exitFullscreen();

    }

}


/* =====================================================
   3. SCR OPERATING MODES
   ===================================================== */

const modes = {

    reverse: {
        title: "Reverse Blocking Mode",

        description:
            "The anode is negative and the cathode is positive. J1 and J3 are reverse biased, while J2 is forward biased. Only a very small reverse leakage current flows.",

        state: "SCR OFF",

        color: "#ff9b67",

        current: false
    },

    forward: {
        title: "Forward Blocking Mode",

        description:
            "The anode is positive and the cathode is negative, but the gate is open. J1 and J3 are forward biased, while J2 is reverse biased. Only a tiny leakage current flows.",

        state: "SCR OFF",

        color: "#ffbd59",

        current: false
    },

    on: {
        title: "Forward Conduction Mode",

        description:
            "A positive gate pulse triggers the SCR. Carrier injection helps initiate regenerative conduction. All three junctions conduct, and conventional current flows from anode to cathode. The typical ON-state voltage drop is approximately 1–1.5 V.",

        state: "SCR ON",

        color: "#42e5dc",

        current: true
    }

};


function setMode(mode) {

    const selectedMode = modes[mode];

    if (!selectedMode) return;

    const title = document.getElementById("modeTitle");
    const description = document.getElementById("modeDescription");
    const state = document.getElementById("modeState");
    const particles = document.getElementById("particles");

    if (title) {
        title.textContent = selectedMode.title;
    }

    if (description) {
        description.textContent = selectedMode.description;
    }

    if (state) {
        state.textContent = selectedMode.state;
        state.style.color = selectedMode.color;
    }

    /* Highlight the selected mode button */

    const modeButtons = document.querySelectorAll(".mode-buttons button");

    modeButtons.forEach(button => {
        button.classList.remove("selected");
    });

    const buttonIndex = {
        reverse: 0,
        forward: 1,
        on: 2
    };

    if (modeButtons[buttonIndex[mode]]) {
        modeButtons[buttonIndex[mode]].classList.add("selected");
    }

    /* Animate current flow only in conduction mode */

    if (particles) {

        particles.innerHTML = "";

        if (selectedMode.current) {

            for (let i = 0; i < 12; i++) {

                const particle = document.createElement("span");

                particle.className = "electron";

                particle.style.position = "absolute";
                particle.style.left = `${5 + i * 7}%`;
                particle.style.top = `${25 + (i % 3) * 20}%`;
                particle.style.animationDelay = `${i * 0.15}s`;
                particle.style.animationDuration = "1.5s";

                particles.appendChild(particle);

            }

        }

    }

}


/* =====================================================
   4. GATE TRIGGERING SIMULATION
   ===================================================== */

let scrIsOn = false;


function triggerSCR() {

    const title = document.getElementById("triggerTitle");
    const text = document.getElementById("triggerText");

    scrIsOn = true;

    if (title) {

        title.textContent = "⚡ SCR TURNED ON!";
        title.style.color = "#42e5dc";

    }

    if (text) {

        text.innerHTML =
            "STEP 1: A positive gate pulse is applied to the gate terminal. <br>" +
            "STEP 2: Charge carriers enter the P2 region. <br>" +
            "STEP 3: Regenerative action begins between the two equivalent transistors. <br>" +
            "STEP 4: The SCR conducts from anode to cathode. Its typical ON-state voltage drop is around 1–1.5 V.<br>";

    }

}


function resetSCR() {

    const title = document.getElementById("triggerTitle");
    const text = document.getElementById("triggerText");

    scrIsOn = false;

    if (title) {

        title.textContent = "SCR is OFF";
        title.style.color = "";

    }

    if (text) {

        text.textContent =
            "The SCR is in its OFF state in this demonstration. Apply a positive gate pulse while forward biased to initiate conduction.";

    }

}


/* =====================================================
   5. TWO-TRANSISTOR ANALOGY
   ===================================================== */

function animateTransistors() {

    const q1 = document.querySelector(".transistor.q1");
    const q2 = document.querySelector(".transistor.q2");

    if (!q1 || !q2) return;

    q1.classList.add("active-transistor");

    setTimeout(() => {
        q2.classList.add("active-transistor");
    }, 600);

    setTimeout(() => {
        q1.classList.remove("active-transistor");
        q2.classList.remove("active-transistor");
    }, 2500);

}


/* =====================================================
   6. REGENERATIVE LATCHING ANIMATION
   ===================================================== */


    

let latchStepIndex = 0;

function latch() {

    const latchText = document.getElementById("latchText");

    const q1 = document.querySelector(
        ".feedback-animation .q1"
    );

    const q2 = document.querySelector(
        ".feedback-animation .q2"
    );

    const button = document.querySelector(
        ".feedback-animation"
    )?.parentElement.querySelector("button");

    const steps = [
        "STEP 1: A positive gate pulse is applied to the SCR.",

        "STEP 2: The NPN transistor Q₂ starts conducting.",

        "STEP 3: Q₂ activates the PNP transistor Q₁.",

        "STEP 4: Q₁ sends collector current back to Q₂. Regenerative feedback increases.",

        "STEP 5: Both transistors sustain each other's conduction. The SCR remains ON even after the gate pulse is removed, provided anode current stays above the holding current."
    ];

    if (!latchText) return;

    // Restart after all five steps
    if (latchStepIndex >= steps.length) {

        latchStepIndex = 0;

        if (q1) q1.classList.remove("active-transistor");
        if (q2) q2.classList.remove("active-transistor");

        latchText.textContent = "Ready! Click to begin the latching process.";

        if (button) {
            button.textContent = "Show next step →";
        }

        return;
    }

    // Display only the selected step
    latchText.textContent = steps[latchStepIndex];

    // Reset transistor highlights
    if (q1) q1.classList.remove("active-transistor");
    if (q2) q2.classList.remove("active-transistor");

    // Highlight the transistor involved
    if (latchStepIndex === 1 && q2) {
        q2.classList.add("active-transistor");
    }

    if (latchStepIndex === 2 && q1) {
        q1.classList.add("active-transistor");
        q2?.classList.add("active-transistor");
    }

    if (latchStepIndex >= 3) {
        q1?.classList.add("active-transistor");
        q2?.classList.add("active-transistor");
    }

    latchStepIndex++;

    if (button) {
        button.textContent =
            latchStepIndex === steps.length
                ? "Finish →"
                : "Show next step →";
    }

}


/* =====================================================
   7. CURRENT SLIDER DEMONSTRATION
   ===================================================== */

const currentSlider = document.getElementById("currentSlider");

if (currentSlider) {

    currentSlider.addEventListener("input", function () {

        const value = Number(this.value);

        const output = document.getElementById("currentValue");

        if (!output) return;

        if (value >= 65) {

            output.textContent =
                `${value}% — SCR ON (illustrative current level)`;

            output.style.color = "#42e5dc";

        } else if (value >= 35) {

            output.textContent =
                `${value}% — Current is below the latching level in this illustration`;

            output.style.color = "#ffbd59";

        } else {

            output.textContent =
                `${value}% — Current below the holding level: SCR turns OFF`;

            output.style.color = "#ff806b";

        }

    });

}


/* =====================================================
   8. REAL-LIFE APPLICATIONS
   ===================================================== */

const applications = {

    dimmer: {

        icon: "💡",

        title: "SCR in Light Dimmers",

        description:
            "An SCR-based AC power controller controls the firing angle of the device. Changing the firing angle changes the power delivered to the lamp. Practical AC dimmers may use two SCRs connected in antiparallel."
    },

    motor: {

        icon: "⚙️",

        title: "SCR in DC Motor Speed Control",

        description:
            "Controlled rectifiers using SCRs convert AC into controlled DC. By changing the firing angle, the average DC voltage supplied to a motor can be varied, controlling its speed."
    },

    crowbar: {

        icon: "🛡️",

        title: "SCR in Crowbar Protection",

        description:
            "If the supply voltage rises above a safe limit, a protection circuit triggers an SCR across the supply output. The resulting high current causes a fuse or protection device to disconnect the supply."
    },

    charger: {

        icon: "🔋",

        title: "SCR in Battery Chargers",

        description:
            "An SCR-controlled rectifier can regulate the charging voltage or current by adjusting the firing angle. This helps control the power delivered to a battery."
    },

    inverter: {

        icon: "🔌",

        title: "SCR in Inverters and Choppers",

        description:
            "SCRs are used in certain inverter and chopper circuits to switch and control electrical power. The circuit design determines how the SCR is turned off."
    },

    heater: {

        icon: "♨️",

        title: "SCR in Heater Control",

        description:
            "SCR power controllers regulate the electrical power supplied to industrial heating elements. This helps maintain the required temperature."
    }

};


function showApp(appName) {

    const app = applications[appName];

    if (!app) return;

    const visual = document.getElementById("appVisual");
    const title = document.getElementById("appTitle");
    const description = document.getElementById("appDescription");

    if (visual) {

        visual.textContent = app.icon;

        visual.style.transform = "scale(1.15)";

        setTimeout(() => {
            visual.style.transform = "scale(1)";
        }, 250);

    }

    if (title) {
        title.textContent = app.title;
    }

    if (description) {
        description.textContent = app.description;
    }

    /* Highlight the selected application button */

    document.querySelectorAll(".application-grid button").forEach(button => {

        button.classList.remove("selected");

        const buttonText = button.textContent.toLowerCase();

        if (
            (appName === "dimmer" && buttonText.includes("dimmer")) ||
            (appName === "motor" && buttonText.includes("motor")) ||
            (appName === "crowbar" && buttonText.includes("crowbar")) ||
            (appName === "charger" && buttonText.includes("charger")) ||
            (appName === "inverter" && buttonText.includes("inverter")) ||
            (appName === "heater" && buttonText.includes("heater"))
        ) {
            button.classList.add("selected");
        }

    });

}


/* =====================================================
   9. SMALL ANIMATION FOR TRANSISTORS
   ===================================================== */

const animationStyle = document.createElement("style");

animationStyle.textContent = `

    .active-transistor {
        border-color: #42e5dc !important;
        box-shadow:
            0 0 15px rgba(66, 229, 220, 0.8),
            0 0 35px rgba(66, 229, 220, 0.3) !important;

        transform: scale(1.08);
        transition: all 0.4s ease;
    }

    .mode-buttons button.selected,
    .application-grid button.selected {
        border-color: #42e5dc;
        color: #42e5dc;
        box-shadow: 0 0 15px rgba(66, 229, 220, 0.25);
    }

    #particles .electron {
        animation: scrElectronFlow 1.5s linear infinite;
    }

    @keyframes scrElectronFlow {
        0% {
            transform: translateX(-20px);
            opacity: 0;
        }

        30% {
            opacity: 1;
        }

        100% {
            transform: translateX(180px);
            opacity: 0;
        }
    }

`;

document.head.appendChild(animationStyle);


/* =====================================================
   10. INITIALIZE PRESENTATION
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    updateSlide();

    setMode("reverse");

    showApp("dimmer");

    console.log("SCR Interactive Presentation Loaded Successfully!");

});
