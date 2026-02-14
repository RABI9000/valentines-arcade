const HELLOS = [
    "Hello",
    "Hola",
    "Bonjour",
    "Ciao",
    "Namaste",
    "Hallo",
    "Ola",
    "Hej",
    "Salaam",
    "Konnichiwa",
    "Nǐ hǎo",
    "Anyoung",
    "Marhaba",
    "Shalom",
    "Sawubona",
    "Would You Be My Valentine?"
];

const FLAMES_LABELS = {
    F: "Friends",
    L: "Lovers",
    A: "Affection",
    M: "Marriage",
    E: "Enemies",
    S: "Soulmates"
};

const REVEAL_MESSAGES = [
    "You are pure sunshine.",
    "Your laugh is elite.",
    "Best smile on this planet.",
    "You make ordinary days sparkle.",
    "You are the plot twist I wanted.",
    "You + cozy music = perfect.",
    "You are impossible to forget.",
    "Every room gets better with you.",
    "You radiate calm and chaos equally.",
    "Your vibe is five stars.",
    "You are lovely, always.",
    "Cupid definitely follows you."
];

const VIBE_QUOTES = [
    "Combo idea: FLAMES + Fortune Wheel + snacks.",
    "Neon mode engaged. Keep tapping the chaos.",
    "Best route: Yes Quest first, then Pulse Lock.",
    "Arcade rule: dramatic reactions only.",
    "Try a perfect streak in Pulse Lock next.",
    "Secret Boxes hide the best lines."
];

const FORTUNE_MISSIONS = [
    "Pick one song and dance for 20 seconds.",
    "Share one thing you love about each other.",
    "Mini challenge: make a heart with your hands.",
    "Plan a tiny date for this weekend.",
    "Take one chaotic cute selfie now.",
    "Send a sweet message in another language.",
    "Do a dramatic movie-style compliment.",
    "Pick a dessert and call it destiny."
];

const MEMORY_EMOJIS = ["🍓", "🍒", "🍭", "🎀", "💖", "✨", "🦋", "🦄"];

const MUSIC_PATTERN = [
    293.66, 369.99, 440.0, 554.37,
    493.88, 440.0, 392.0, 329.63
];

const refs = {
    loader: document.getElementById("loader"),
    loaderVideo: document.getElementById("loader-video"),
    helloTrack: document.getElementById("hello-track"),
    loaderProgress: document.getElementById("loader-progress-bar"),
    entryGate: document.getElementById("entry-gate"),
    gateArena: document.getElementById("gate-arena"),
    gateYesBtn: document.getElementById("gate-yes-btn"),
    gateNoBtn: document.getElementById("gate-no-btn"),
    gateStatus: document.getElementById("gate-status"),
    app: document.getElementById("app"),
    gameTiles: Array.from(document.querySelectorAll(".game-tile")),
    panels: Array.from(document.querySelectorAll(".game-panel")),
    cursorDot: document.getElementById("cursor-dot"),
    cursorRing: document.getElementById("cursor-ring"),
    flamesNameA: document.getElementById("flames-name-a"),
    flamesNameB: document.getElementById("flames-name-b"),
    flamesRun: document.getElementById("flames-run"),
    flamesWheel: document.getElementById("flames-wheel"),
    flamesResult: document.getElementById("flames-result"),
    proposalArena: document.getElementById("proposal-arena"),
    yesBtn: document.getElementById("yes-btn"),
    noBtn: document.getElementById("no-btn"),
    proposalStatus: document.getElementById("proposal-status"),
    tapScore: document.getElementById("tap-score"),
    tapTime: document.getElementById("tap-time"),
    tapBest: document.getElementById("tap-best"),
    tapGrid: document.getElementById("tap-grid"),
    tapStart: document.getElementById("tap-start"),
    tapStatus: document.getElementById("tap-status"),
    pulseTrack: document.getElementById("pulse-track"),
    pulseTarget: document.getElementById("pulse-target"),
    pulseMarker: document.getElementById("pulse-marker"),
    pulseRounds: document.getElementById("pulse-rounds"),
    pulseHits: document.getElementById("pulse-hits"),
    pulseBest: document.getElementById("pulse-best"),
    pulseBtn: document.getElementById("pulse-btn"),
    pulseStatus: document.getElementById("pulse-status"),
    meterNameA: document.getElementById("meter-name-a"),
    meterNameB: document.getElementById("meter-name-b"),
    meterRun: document.getElementById("meter-run"),
    meterFill: document.getElementById("meter-fill"),
    meterPercent: document.getElementById("meter-percent"),
    meterResult: document.getElementById("meter-result"),
    meterTrack: document.querySelector(".meter-track"),
    revealGrid: document.getElementById("reveal-grid"),
    revealReset: document.getElementById("reveal-reset"),
    revealStatus: document.getElementById("reveal-status"),
    fortuneWheel: document.getElementById("fortune-wheel"),
    fortuneSpin: document.getElementById("fortune-spin"),
    fortuneResult: document.getElementById("fortune-result"),
    sparkWall: document.getElementById("spark-wall"),
    sparkCount: document.getElementById("spark-count"),
    vibeQuote: document.getElementById("vibe-quote"),
    memoryGrid: document.getElementById("memory-grid"),
    memoryReset: document.getElementById("memory-reset"),
    memoryMoves: document.getElementById("memory-moves"),
    memoryBest: document.getElementById("memory-best"),
    memoryStatus: document.getElementById("memory-status"),
    audioToggle: document.getElementById("audio-toggle"),
    neonBlobs: document.querySelectorAll(".neon-blob"),
    resetAllBtn: document.getElementById("reset-all"),
    backBtns: document.querySelectorAll(".back-btn")
};

const state = {
    mode: "loading",
    activePanel: "proposal",
    loading: {
        index: 0,
        elapsed: 0,
        holdElapsed: 0,
        stepMs: 300,
        holdMs: 980,
        done: false
    },
    audio: {
        sfxOn: true,
        musicOn: true,
        unlocked: false,
        nextBeat: 0,
        patternStep: 0
    },
    entry: {
        unlocked: false,
        dodges: 0,
        noX: 0,
        noY: 0
    },
    flames: {
        nameA: "Rabi",
        nameB: "Valentine",
        winnerLetter: "",
        resultText: "Enter names and run the sequence.",
        animating: false,
        count: 0,
        eliminated: []
    },
    proposal: {
        accepted: false,
        dodges: 0,
        noX: 0,
        noY: 0
    },
    tapRush: {
        running: false,
        score: 0,
        timeLeft: 15,
        activeIndex: -1,
        shiftElapsed: 0,
        shiftMs: 620,
        best: Number(window.localStorage.getItem("valentine_tap_best") || 0)
    },
    pulse: {
        running: false,
        rounds: 0,
        hits: 0,
        streak: 0,
        bestStreak: Number(window.localStorage.getItem("valentine_pulse_best") || 0),
        marker: 50,
        velocity: 0.06,
        targetStart: 36,
        targetWidth: 22
    },
    loveMeter: {
        scanning: false,
        progress: 0,
        target: 0,
        message: "Scanner idle."
    },
    reveal: {
        lines: [],
        revealed: new Set()
    },
    fortune: {
        spinning: false,
        spinAngle: 0,
        result: "Spin to get your mission."
    },
    ambient: {
        spawnElapsed: 0,
        spawnMs: 740
    },
    bonus: {
        sparks: 0,
        quoteIndex: 0,
        quoteElapsed: 0,
        quoteMs: 3800
    },
    cursor: {
        enabled: window.matchMedia("(hover: hover) and (pointer: fine)").matches,
        x: window.innerWidth * 0.5,
        y: window.innerHeight * 0.5,
        ringX: window.innerWidth * 0.5,
        ringY: window.innerHeight * 0.5
    },
    memory: {
        cards: [],
        flipped: [],
        matched: [],
        moves: 0,
        locked: false,
        best: Number(window.localStorage.getItem("valentine_memory_best") || "-")
    }
};

let audioContext = null;
let masterGain = null;
let rafId = 0;
let lastTs = performance.now();

function init() {
    if (refs.loaderVideo) {
        refs.loaderVideo.muted = true;
        refs.loaderVideo.play().catch((e) => { console.log("Video autoplay failed", e); });
    }

    buildHelloTrack();
    setupEntryGate();
    setupTiles();
    setupFlames();
    setupProposal();
    setupTapRush();
    setupPulseLock();
    setupLoveMeter();
    setupRevealBoxes();
    setupFortuneWheel();
    setupBonusZone();
    setupCursor();
    setupMemoryGame();
    setupKeyboardControls();
    setupPolish();

    refs.tapBest.textContent = String(state.tapRush.best);
    refs.pulseBest.textContent = String(state.pulse.bestStreak);
    refs.memoryBest.textContent = state.memory.best === "-" ? "-" : String(state.memory.best);
    refs.vibeQuote.textContent = VIBE_QUOTES[0];
    refs.app.classList.add("locked");

    window.addEventListener("pointerdown", unlockAudio, { passive: true });
    window.addEventListener("keydown", unlockAudio);
    window.addEventListener("resize", clampNoButtonToArena);
    window.addEventListener("resize", clampGateNoButton);
    window.addEventListener("resize", syncHelloTrackHeight);

    refs.vibeQuote.textContent = VIBE_QUOTES[0];
    refs.app.classList.add("locked");

    rafId = requestAnimationFrame(frame);

    window.addEventListener("pointerdown", unlockAudio, { passive: true });
    window.addEventListener("keydown", unlockAudio);
    window.addEventListener("resize", clampNoButtonToArena);
    window.addEventListener("resize", clampGateNoButton);
    window.addEventListener("resize", syncHelloTrackHeight);

    exposeHooks();
}

function frame(ts) {
    // console.log("frame running", ts);
    const dt = Math.min(80, ts - lastTs);
    lastTs = ts;
    advanceSimulation(dt, false);
    rafId = requestAnimationFrame(frame);
}

function advanceSimulation(ms, isManualStep) {
    updateLoader(ms);
    updateTapRush(ms);
    updatePulseLock(ms);
    updateLoveMeter(ms);
    updateMusic();
    updateAmbientEffects(ms);
    updateVibeFeed(ms);
    updateCursor();

    if (isManualStep) {
        updateTapUI();
        updatePulseUI();
        updateMeterUI();
        updateLoaderUI();
    }
}

function buildHelloTrack() {
    refs.helloTrack.innerHTML = HELLOS.map((word) => `<span>${word}</span>`).join("");
    syncHelloTrackHeight();
    updateLoaderUI();
}

function syncHelloTrackHeight() {
    const rowHeight = refs.helloTrack.parentElement ? refs.helloTrack.parentElement.clientHeight : 72;
    refs.helloTrack.dataset.rowHeight = String(rowHeight || 72);
    refs.helloTrack.querySelectorAll("span").forEach((row) => {
        row.style.height = `${rowHeight || 72}px`;
    });
}

function updateLoader(ms) {
    if (state.mode !== "loading" || state.loading.done) {
        return;
    }

    if (state.loading.index < HELLOS.length - 1) {
        state.loading.elapsed += ms;
        while (state.loading.elapsed >= state.loading.stepMs && state.loading.index < HELLOS.length - 1) {
            state.loading.elapsed -= state.loading.stepMs;
            state.loading.index += 1;
        }
    } else {
        state.loading.holdElapsed += ms;
        if (state.loading.holdElapsed >= state.loading.holdMs) {
            finishLoading();
        }
    }

    updateLoaderUI();
}

function updateLoaderUI() {
    const rowHeight = Number.parseFloat(refs.helloTrack.dataset.rowHeight || "72");
    refs.helloTrack.style.transform = `translateY(-${state.loading.index * rowHeight}px)`;
    const progress = ((state.loading.index + 1) / HELLOS.length) * 100;
    refs.loaderProgress.style.width = `${progress.toFixed(2)}%`;
}

function finishLoading() {
    if (state.loading.done) {
        return;
    }

    state.loading.done = true;
    if (refs.loaderVideo) {
        refs.loaderVideo.pause();
    }
    state.mode = "gate";
    refs.loader.classList.add("exit");
    refs.app.classList.remove("hidden");
    refs.entryGate.classList.remove("hidden");
    requestAnimationFrame(() => refs.app.classList.add("ready"));
    placeGateNoButtonRandom();
}

function setupTiles() {
    refs.gameTiles.forEach((tile) => {
        tile.addEventListener("click", () => {
            const panelId = tile.dataset.panel;
            setActivePanel(panelId);
            playSfx("tap");
        });

        tile.addEventListener("pointerdown", () => {
            tile.classList.add("tap-reveal");
            setTimeout(() => tile.classList.remove("tap-reveal"), 220);
        });
    });
}

function setupEntryGate() {
    refs.gateYesBtn.addEventListener("click", unlockEntryGate);

    refs.gateNoBtn.addEventListener("pointerenter", () => dodgeGateNoButton(true));
    refs.gateNoBtn.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        dodgeGateNoButton(true);
    });
    refs.gateNoBtn.addEventListener("click", (event) => {
        if (!state.entry.unlocked) {
            event.preventDefault();
            dodgeGateNoButton(true);
        }
    });

    refs.gateArena.addEventListener("pointermove", (event) => {
        dodgeGateNoButton(false, event.clientX, event.clientY);
    });

    refs.gateArena.addEventListener(
        "touchstart",
        (event) => {
            const touch = event.touches[0];
            if (touch) {
                dodgeGateNoButton(false, touch.clientX, touch.clientY);
            }
        },
        { passive: true }
    );
}

function placeGateNoButtonRandom() {
    const arenaRect = refs.gateArena.getBoundingClientRect();
    const buttonRect = refs.gateNoBtn.getBoundingClientRect();
    if (!arenaRect.width || !arenaRect.height) {
        return;
    }

    const maxX = Math.max(8, arenaRect.width - buttonRect.width - 8);
    const maxY = Math.max(8, arenaRect.height - buttonRect.height - 8);
    const left = Math.random() * maxX;
    const top = Math.random() * maxY;

    refs.gateNoBtn.style.left = `${left}px`;
    refs.gateNoBtn.style.top = `${top}px`;
    state.entry.noX = Math.round(left);
    state.entry.noY = Math.round(top);
}

function dodgeGateNoButton(forceMove, pointerX, pointerY) {
    if (state.entry.unlocked) {
        return;
    }

    if (!forceMove) {
        const rect = refs.gateNoBtn.getBoundingClientRect();
        const nearby =
            pointerX >= rect.left - 78 &&
            pointerX <= rect.right + 78 &&
            pointerY >= rect.top - 78 &&
            pointerY <= rect.bottom + 78;

        if (!nearby) {
            return;
        }
    }

    placeGateNoButtonRandom();
    state.entry.dodges += 1;
    const label = state.entry.dodges === 1 ? "time" : "times";
    refs.gateStatus.textContent = `No escaped ${state.entry.dodges} ${label}. You need Yes to enter.`;
    playSfx("dodge");
}

function clampGateNoButton() {
    const arenaRect = refs.gateArena.getBoundingClientRect();
    const buttonRect = refs.gateNoBtn.getBoundingClientRect();
    if (!arenaRect.width || !arenaRect.height) {
        return;
    }

    const left = Math.min(Math.max(state.entry.noX, 0), Math.max(0, arenaRect.width - buttonRect.width));
    const top = Math.min(Math.max(state.entry.noY, 0), Math.max(0, arenaRect.height - buttonRect.height));
    refs.gateNoBtn.style.left = `${left}px`;
    refs.gateNoBtn.style.top = `${top}px`;
    state.entry.noX = Math.round(left);
    state.entry.noY = Math.round(top);
}

function unlockEntryGate() {
    if (state.entry.unlocked) {
        return;
    }

    unlockAudio();
    state.entry.unlocked = true;
    state.mode = "ready";
    refs.entryGate.classList.add("hidden");
    refs.app.classList.remove("locked");
    refs.gateStatus.textContent = "Entry unlocked. Welcome to the arcade.";
    setActivePanel("proposal");
    refs.noBtn.style.opacity = "1";
    refs.noBtn.style.pointerEvents = "auto";
    refs.proposalStatus.textContent = "Entry cleared. Chase No and lock Yes.";
    state.proposal.accepted = false;
    playSfx("yes");
    burstHearts(refs.app);
}

function setActivePanel(panelId) {
    state.activePanel = panelId;

    refs.gameTiles.forEach((tile) => {
        tile.classList.toggle("active", tile.dataset.panel === panelId);
    });

    refs.panels.forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.panelId === panelId);
    });

    if (panelId === "proposal") {
        clampNoButtonToArena();
        if (!state.proposal.accepted) {
            placeNoButtonRandom();
        }
    } else if (panelId === "pulse") {
        positionPulseElements();
    }
}

function cyclePanel(direction) {
    const order = refs.gameTiles.map((tile) => tile.dataset.panel);
    const current = order.indexOf(state.activePanel);
    const next = (current + direction + order.length) % order.length;
    setActivePanel(order[next]);
}

function triggerPrimaryAction() {
    if (state.mode !== "ready") {
        return;
    }

    if (state.activePanel === "flames") {
        runFlames();
        return;
    }
    if (state.activePanel === "proposal") {
        acceptProposal();
        return;
    }
    if (state.activePanel === "taprush") {
        if (!state.tapRush.running) {
            startTapRush();
        } else {
            tapCell(state.tapRush.activeIndex);
        }
        return;
    }
    if (state.activePanel === "pulse") {
        triggerPulseAction();
        return;
    }
    if (state.activePanel === "lovemeter") {
        startLoveScan();
        return;
    }
    if (state.activePanel === "reveal") {
        openNextRevealBox();
        return;
    }
    if (state.activePanel === "fortune") {
        spinFortuneWheel();
    }
    if (state.activePanel === "memory") {
        resetMemoryGame();
    }
}

function triggerSecondaryAction() {
    if (state.mode !== "ready") {
        return;
    }

    if (state.activePanel === "proposal") {
        dodgeNoButton(true);
        return;
    }
    if (state.activePanel === "taprush") {
        if (state.tapRush.running) {
            const fallback = (state.tapRush.activeIndex + 1) % 9;
            tapCell(fallback);
        } else {
            startTapRush();
        }
        return;
    }
    if (state.activePanel === "pulse") {
        triggerPulseAction();
        return;
    }
    if (state.activePanel === "reveal") {
        resetRevealBoxes();
        return;
    }
    if (state.activePanel === "fortune") {
        spinFortuneWheel();
    }
    if (state.activePanel === "memory") {
        resetMemoryGame();
    }
}

function setupKeyboardControls() {
    window.addEventListener("keydown", (event) => {
        if (event.repeat) {
            return;
        }

        const target = event.target;
        if (target && target.matches && target.matches("input, textarea")) {
            if (event.key !== "Escape") {
                return;
            }
        }

        if (state.mode === "loading") {
            return;
        }

        if (state.mode === "gate") {
            if (event.code === "Enter") {
                event.preventDefault();
                unlockEntryGate();
                return;
            }

            if (
                event.code === "Space" ||
                event.code === "ArrowUp" ||
                event.code === "ArrowDown" ||
                event.code === "ArrowLeft" ||
                event.code === "ArrowRight" ||
                event.code === "KeyA" ||
                event.code === "KeyB"
            ) {
                event.preventDefault();
                dodgeGateNoButton(true);
            }
            return;
        }

        if (event.code === "ArrowRight") {
            event.preventDefault();
            cyclePanel(1);
            playSfx("tap");
            return;
        }

        if (event.code === "ArrowLeft") {
            event.preventDefault();
            cyclePanel(-1);
            playSfx("tap");
            return;
        }

        if (event.code === "Enter") {
            event.preventDefault();
            triggerPrimaryAction();
            return;
        }

        if (event.code === "Space") {
            event.preventDefault();
            triggerSecondaryAction();
            return;
        }

        if (event.code === "ArrowUp" || event.code === "KeyA") {
            event.preventDefault();
            if (state.activePanel === "taprush" && state.tapRush.running) {
                tapCell(state.tapRush.activeIndex);
            } else if (state.activePanel === "proposal") {
                dodgeNoButton(true);
            } else {
                triggerPrimaryAction();
            }
            return;
        }

        if (event.code === "ArrowDown" || event.code === "KeyB") {
            event.preventDefault();
            if (state.activePanel === "taprush" && state.tapRush.running) {
                tapCell((state.tapRush.activeIndex + 1) % 9);
            } else {
                triggerSecondaryAction();
            }
        }
    });
}

function ensureAudioGraph() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        masterGain = audioContext.createGain();
        masterGain.gain.value = 0.16;
        masterGain.connect(audioContext.destination);
    }
}

function unlockAudio() {
    ensureAudioGraph();
    if (!audioContext) {
        return;
    }
    if (audioContext.state === "suspended") {
        audioContext.resume();
    }
    state.audio.unlocked = true;
}

function scheduleTone(freq, atTime, duration, type, gainValue) {
    if (!audioContext || !masterGain) {
        return;
    }
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, atTime);
    gain.gain.setValueAtTime(0.0001, atTime);
    gain.gain.exponentialRampToValueAtTime(gainValue, atTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, atTime + duration);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(atTime);
    osc.stop(atTime + duration + 0.02);
}

function playSfx(kind) {
    if (!state.audio.sfxOn) {
        return;
    }

    ensureAudioGraph();
    if (!audioContext || audioContext.state !== "running") {
        return;
    }

    const now = audioContext.currentTime;

    if (kind === "tap") {
        scheduleTone(620, now, 0.07, "triangle", 0.12);
        return;
    }

    if (kind === "good") {
        scheduleTone(540, now, 0.09, "sine", 0.11);
        scheduleTone(740, now + 0.06, 0.11, "sine", 0.1);
        return;
    }

    if (kind === "bad") {
        scheduleTone(190, now, 0.15, "sawtooth", 0.09);
        return;
    }

    if (kind === "dodge") {
        scheduleTone(390, now, 0.06, "triangle", 0.1);
        scheduleTone(540, now + 0.05, 0.06, "triangle", 0.09);
        return;
    }

    if (kind === "yes") {
        scheduleTone(523.25, now, 0.12, "sine", 0.12);
        scheduleTone(659.25, now + 0.12, 0.14, "sine", 0.11);
        scheduleTone(783.99, now + 0.24, 0.2, "sine", 0.1);
    }
}

function updateMusic() {
    if (!state.audio.musicOn) {
        state.audio.nextBeat = 0;
        state.audio.patternStep = 0;
        return;
    }

    ensureAudioGraph();
    if (!audioContext || audioContext.state !== "running") {
        return;
    }

    const now = audioContext.currentTime;
    const lookAhead = 0.12;

    // Viz Pulse
    if (refs.neonBlobs.length) {
        refs.neonBlobs.forEach(blob => {
            blob.style.opacity = (state.audio.patternStep % 2 === 0) ? "0.45" : "0.3";
            blob.style.transform = (state.audio.patternStep % 4 === 0) ? "scale(1.05)" : "scale(1)";
        });
    }

    if (state.audio.nextBeat === 0) {
        state.audio.nextBeat = now + 0.04;
    }

    while (state.audio.nextBeat < now + lookAhead) {
        const freq = MUSIC_PATTERN[state.audio.patternStep % MUSIC_PATTERN.length];
        scheduleTone(freq, state.audio.nextBeat, 0.3, "triangle", 0.08);
        scheduleTone(freq * 1.5, state.audio.nextBeat + 0.06, 0.16, "sine", 0.028);
        scheduleTone(Math.max(70, freq * 0.25), state.audio.nextBeat, 0.2, "sine", 0.038);

        if (state.audio.patternStep % 2 === 0) {
            scheduleTone(120, state.audio.nextBeat, 0.09, "sawtooth", 0.02);
        }

        state.audio.patternStep += 1;
        state.audio.nextBeat += 0.34;
    }
}

function setupCursor() {
    if (!state.cursor.enabled) {
        return;
    }

    const setPointer = (event) => {
        state.cursor.x = event.clientX;
        state.cursor.y = event.clientY;
    };

    window.addEventListener("pointermove", setPointer, { passive: true });
    window.addEventListener("pointerdown", setPointer, { passive: true });

    document.addEventListener("pointerover", (event) => {
        if (event.target.closest("button, input")) {
            refs.cursorRing.classList.add("hovering");
        }
    });

    document.addEventListener("pointerout", (event) => {
        if (event.target.closest("button, input")) {
            refs.cursorRing.classList.remove("hovering");
        }
    });
}

function updateCursor() {
    if (!state.cursor.enabled) {
        return;
    }

    state.cursor.ringX += (state.cursor.x - state.cursor.ringX) * 0.2;
    state.cursor.ringY += (state.cursor.y - state.cursor.ringY) * 0.2;

    refs.cursorDot.style.transform = `translate(${state.cursor.x}px, ${state.cursor.y}px)`;
    refs.cursorRing.style.transform = `translate(${state.cursor.ringX}px, ${state.cursor.ringY}px)`;
}

function setupFlames() {
    refs.flamesRun.addEventListener("click", runFlames);

    [refs.flamesNameA, refs.flamesNameB].forEach((field) => {
        field.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                runFlames();
            }
        });
    });
}

function sanitizeName(value) {
    return value.toLowerCase().replace(/[^a-z]/g, "");
}

function resolveFlames(nameA, nameB) {
    const aChars = sanitizeName(nameA).split("");
    const bChars = sanitizeName(nameB).split("");

    for (let i = aChars.length - 1; i >= 0; i -= 1) {
        const char = aChars[i];
        const matchAt = bChars.indexOf(char);
        if (matchAt !== -1) {
            aChars.splice(i, 1);
            bChars.splice(matchAt, 1);
        }
    }

    let count = aChars.length + bChars.length;
    if (count <= 0) {
        count = 1;
    }

    const letters = ["F", "L", "A", "M", "E", "S"];
    const eliminated = [];
    let index = 0;

    while (letters.length > 1) {
        index = (index + count - 1) % letters.length;
        eliminated.push(letters[index]);
        letters.splice(index, 1);
    }

    const winner = letters[0];
    return {
        letter: winner,
        label: FLAMES_LABELS[winner],
        count,
        eliminated
    };
}

function runFlames() {
    if (state.flames.animating) {
        return;
    }

    const nameA = refs.flamesNameA.value.trim();
    const nameB = refs.flamesNameB.value.trim();

    if (!nameA || !nameB) {
        refs.flamesResult.textContent = "Add both names to start FLAMES.";
        playSfx("bad");
        return;
    }

    const result = resolveFlames(nameA, nameB);
    state.flames.animating = true;
    state.flames.count = result.count;
    state.flames.eliminated = [];
    refs.flamesRun.disabled = true;
    state.flames.nameA = nameA;
    state.flames.nameB = nameB;
    state.flames.winnerLetter = result.letter;
    state.flames.resultText = `Counting letters... ${result.count}`;

    const nodes = Array.from(refs.flamesWheel.querySelectorAll("span"));
    nodes.forEach((node) => {
        node.classList.remove("is-winner", "is-current", "is-eliminated");
    });

    refs.flamesResult.textContent = `Counting letters... ${result.count}`;
    playSfx("tap");

    const sequence = [...result.eliminated];
    const runStep = (step) => {
        if (step >= sequence.length) {
            const winnerNode = refs.flamesWheel.querySelector(`[data-letter=\"${result.letter}\"]`);
            if (winnerNode) {
                winnerNode.classList.add("is-winner");
            }
            refs.flamesResult.textContent = `${nameA} + ${nameB} => ${result.label} (${result.letter})`;
            state.flames.resultText = refs.flamesResult.textContent;
            state.flames.animating = false;
            refs.flamesRun.disabled = false;
            playSfx("yes");
            return;
        }

        const letter = sequence[step];
        const node = refs.flamesWheel.querySelector(`[data-letter=\"${letter}\"]`);
        if (!node) {
            runStep(step + 1);
            return;
        }

        node.classList.add("is-current");
        refs.flamesResult.textContent = `Eliminating ${letter}...`;
        setTimeout(() => {
            node.classList.remove("is-current");
            node.classList.add("is-eliminated");
            state.flames.eliminated.push(letter);
            playSfx(step % 2 === 0 ? "bad" : "tap");
            setTimeout(() => runStep(step + 1), 190);
        }, 320);
    };

    runStep(0);
}

function setupProposal() {
    refs.yesBtn.addEventListener("click", acceptProposal);

    refs.noBtn.addEventListener("pointerenter", () => dodgeNoButton(true));
    refs.noBtn.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        dodgeNoButton(true);
    });
    refs.noBtn.addEventListener("click", (event) => {
        if (!state.proposal.accepted) {
            event.preventDefault();
            dodgeNoButton(true);
        }
    });

    refs.proposalArena.addEventListener("pointermove", (event) => {
        dodgeNoButton(false, event.clientX, event.clientY);
    });

    refs.proposalArena.addEventListener(
        "touchstart",
        (event) => {
            const touch = event.touches[0];
            if (touch) {
                dodgeNoButton(false, touch.clientX, touch.clientY);
            }
        },
        { passive: true }
    );

    placeNoButtonRandom();
}

function placeNoButtonRandom() {
    const arenaRect = refs.proposalArena.getBoundingClientRect();
    const buttonRect = refs.noBtn.getBoundingClientRect();
    if (!arenaRect.width || !arenaRect.height) {
        return;
    }
    const maxX = Math.max(8, arenaRect.width - buttonRect.width - 8);
    const maxY = Math.max(8, arenaRect.height - buttonRect.height - 8);

    const left = Math.random() * maxX;
    const top = Math.random() * maxY;

    refs.noBtn.style.left = `${left}px`;
    refs.noBtn.style.top = `${top}px`;
    state.proposal.noX = Math.round(left);
    state.proposal.noY = Math.round(top);
}

function dodgeNoButton(forceMove, pointerX, pointerY) {
    if (state.proposal.accepted) {
        return;
    }

    if (!forceMove) {
        const rect = refs.noBtn.getBoundingClientRect();
        const nearby =
            pointerX >= rect.left - 72 &&
            pointerX <= rect.right + 72 &&
            pointerY >= rect.top - 72 &&
            pointerY <= rect.bottom + 72;

        if (!nearby) {
            return;
        }
    }

    placeNoButtonRandom();
    state.proposal.dodges += 1;
    const label = state.proposal.dodges === 1 ? "time" : "times";
    refs.proposalStatus.textContent = `No escaped ${state.proposal.dodges} ${label}.`;
    playSfx("dodge");
}

function acceptProposal() {
    if (state.proposal.accepted) {
        return;
    }

    state.proposal.accepted = true;
    refs.noBtn.style.opacity = "0.45";
    refs.noBtn.style.pointerEvents = "none";
    refs.proposalStatus.textContent = "Yesss! You are officially rabi's valentine. 💖";
    refs.proposalArena.classList.add("proposal-win");
    setTimeout(() => refs.proposalArena.classList.remove("proposal-win"), 520);
    burstHearts(refs.proposalArena);
    playSfx("yes");
}

function clampNoButtonToArena() {
    const arenaRect = refs.proposalArena.getBoundingClientRect();
    const buttonRect = refs.noBtn.getBoundingClientRect();
    if (!arenaRect.width || !arenaRect.height) {
        return;
    }

    const left = Math.min(Math.max(state.proposal.noX, 0), Math.max(0, arenaRect.width - buttonRect.width));
    const top = Math.min(Math.max(state.proposal.noY, 0), Math.max(0, arenaRect.height - buttonRect.height));

    refs.noBtn.style.left = `${left}px`;
    refs.noBtn.style.top = `${top}px`;
    state.proposal.noX = Math.round(left);
    state.proposal.noY = Math.round(top);
}

function setupTapRush() {
    refs.tapGrid.innerHTML = "";

    for (let i = 0; i < 9; i += 1) {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "tap-cell";
        cell.dataset.index = String(i);
        cell.textContent = "🤍";
        cell.addEventListener("click", () => tapCell(i));
        refs.tapGrid.appendChild(cell);
    }

    refs.tapStart.addEventListener("click", startTapRush);
    updateTapUI();
}

function getTapCells() {
    return Array.from(refs.tapGrid.querySelectorAll(".tap-cell"));
}

function setTapActiveCell() {
    const cells = getTapCells();
    if (!cells.length) {
        return;
    }

    let next = Math.floor(Math.random() * cells.length);
    if (cells.length > 1) {
        while (next === state.tapRush.activeIndex) {
            next = Math.floor(Math.random() * cells.length);
        }
    }

    state.tapRush.activeIndex = next;

    cells.forEach((cell, idx) => {
        cell.classList.toggle("active", idx === next);
        cell.textContent = idx === next ? "💖" : "🤍";
    });
}

function startTapRush() {
    state.tapRush.running = true;
    state.tapRush.score = 0;
    state.tapRush.timeLeft = 15;
    state.tapRush.shiftElapsed = 0;
    refs.tapStatus.textContent = "Go go go!";
    refs.tapStart.textContent = "Restart Rush";
    setTapActiveCell();
    updateTapUI();
    playSfx("tap");
}

function tapCell(index) {
    if (!state.tapRush.running) {
        return;
    }

    const cells = getTapCells();
    const cell = cells[index];
    const hit = index === state.tapRush.activeIndex;

    cell.classList.remove("hit", "miss");
    void cell.offsetWidth;

    if (hit) {
        state.tapRush.score += 1;
        state.tapRush.shiftElapsed = 0;
        cell.classList.add("hit");
        playSfx("good");
        setTapActiveCell();
    } else {
        state.tapRush.score = Math.max(0, state.tapRush.score - 1);
        cell.classList.add("miss");
        playSfx("bad");
    }

    updateTapUI();
}

function updateTapRush(ms) {
    if (!state.tapRush.running) {
        return;
    }

    state.tapRush.timeLeft = Math.max(0, state.tapRush.timeLeft - ms / 1000);
    state.tapRush.shiftElapsed += ms;

    if (state.tapRush.shiftElapsed >= state.tapRush.shiftMs) {
        state.tapRush.shiftElapsed %= state.tapRush.shiftMs;
        setTapActiveCell();
    }

    if (state.tapRush.timeLeft <= 0) {
        finishTapRush();
    }

    updateTapUI();
}

function finishTapRush() {
    state.tapRush.running = false;
    getTapCells().forEach((cell) => {
        cell.classList.remove("active");
        cell.textContent = "🤍";
    });

    if (state.tapRush.score > state.tapRush.best) {
        state.tapRush.best = state.tapRush.score;
        window.localStorage.setItem("valentine_tap_best", String(state.tapRush.best));
    }

    refs.tapStatus.textContent = `Round over. Final score: ${state.tapRush.score}.`;
    refs.tapStart.textContent = "Play Again";
    playSfx("yes");
    updateTapUI();
}

function updateTapUI() {
    refs.tapScore.textContent = String(state.tapRush.score);
    refs.tapTime.textContent = state.tapRush.timeLeft.toFixed(1);
    refs.tapBest.textContent = String(state.tapRush.best);
}

function setupPulseLock() {
    refs.pulseBtn.addEventListener("click", triggerPulseAction);
    updatePulseUI();
    positionPulseElements();
}

function triggerPulseAction() {
    if (!state.pulse.running) {
        startPulseRound();
    } else {
        finishPulseRound();
    }
}

function startPulseRound() {
    state.pulse.running = true;
    state.pulse.marker = 50;
    state.pulse.velocity = (Math.random() > 0.5 ? 1 : -1) * (0.048 + Math.random() * 0.028);
    state.pulse.targetWidth = 14 + Math.random() * 18;
    state.pulse.targetStart = 8 + Math.random() * (92 - state.pulse.targetWidth - 8);
    refs.pulseBtn.textContent = "Stop Pulse";
    refs.pulseStatus.textContent = "Now! Stop it inside the blue zone.";
    positionPulseElements();
    playSfx("tap");
}

function finishPulseRound() {
    if (!state.pulse.running) {
        return;
    }

    state.pulse.running = false;
    state.pulse.rounds += 1;
    const marker = state.pulse.marker;
    const hit = marker >= state.pulse.targetStart && marker <= state.pulse.targetStart + state.pulse.targetWidth;

    if (hit) {
        state.pulse.hits += 1;
        state.pulse.streak += 1;
        state.pulse.bestStreak = Math.max(state.pulse.bestStreak, state.pulse.streak);
        refs.pulseStatus.textContent = `Perfect hit at ${marker.toFixed(1)}%. Streak ${state.pulse.streak}!`;
        playSfx("good");
        burstHearts(refs.pulseTrack);
    } else {
        state.pulse.streak = 0;
        refs.pulseStatus.textContent = `Missed at ${marker.toFixed(1)}%. Try another round.`;
        playSfx("bad");
    }

    window.localStorage.setItem("valentine_pulse_best", String(state.pulse.bestStreak));
    refs.pulseBtn.textContent = "Next Round";
    updatePulseUI();
}

function positionPulseElements() {
    refs.pulseTarget.style.left = `${state.pulse.targetStart}%`;
    refs.pulseTarget.style.width = `${state.pulse.targetWidth}%`;
    refs.pulseMarker.style.left = `calc(${state.pulse.marker}% - 9px)`;
}

function updatePulseLock(ms) {
    if (!state.pulse.running) {
        return;
    }

    state.pulse.marker += state.pulse.velocity * ms;
    if (state.pulse.marker >= 100) {
        state.pulse.marker = 100;
        state.pulse.velocity *= -1;
        playSfx("tap");
    } else if (state.pulse.marker <= 0) {
        state.pulse.marker = 0;
        state.pulse.velocity *= -1;
        playSfx("tap");
    }

    positionPulseElements();
}

function updatePulseUI() {
    refs.pulseRounds.textContent = String(state.pulse.rounds);
    refs.pulseHits.textContent = String(state.pulse.hits);
    refs.pulseBest.textContent = String(state.pulse.bestStreak);
}

function setupLoveMeter() {
    refs.meterRun.addEventListener("click", startLoveScan);
    updateMeterUI();
}

function hashPair(seed) {
    let hash = 7;
    for (let i = 0; i < seed.length; i += 1) {
        hash = (hash * 31 + seed.charCodeAt(i)) % 1000003;
    }
    return hash;
}

function computeLoveScore(nameA, nameB) {
    const first = nameA.toLowerCase().trim();
    const second = nameB.toLowerCase().trim();
    const hash = hashPair(`${first}|${second}`);
    let score = 45 + (hash % 56);

    if (first === second) {
        score = 99;
    }

    if (first.includes("rabi") || second.includes("rabi")) {
        score = Math.min(100, score + 6);
    }

    return score;
}

function loveMessage(score) {
    if (score >= 90) {
        return "Cosmic match. Cupid approved.";
    }
    if (score >= 75) {
        return "Very strong energy. Date-night level unlocked.";
    }
    if (score >= 60) {
        return "Solid sparkle. Keep flirting.";
    }
    return "Cute potential. Add snacks and try again.";
}

function startLoveScan() {
    const nameA = refs.meterNameA.value.trim();
    const nameB = refs.meterNameB.value.trim();

    if (!nameA || !nameB) {
        refs.meterResult.textContent = "Enter both names to scan.";
        playSfx("bad");
        return;
    }

    state.loveMeter.target = computeLoveScore(nameA, nameB);
    state.loveMeter.progress = 0;
    state.loveMeter.scanning = true;
    state.loveMeter.message = "Scanning...";
    refs.meterResult.textContent = `Scanning ${nameA} + ${nameB}...`;
    updateMeterUI();
    playSfx("tap");
}

function updateLoveMeter(ms) {
    if (!state.loveMeter.scanning) {
        return;
    }

    state.loveMeter.progress = Math.min(state.loveMeter.target, state.loveMeter.progress + ms * 0.09);

    if (state.loveMeter.progress >= state.loveMeter.target) {
        state.loveMeter.scanning = false;
        state.loveMeter.message = loveMessage(state.loveMeter.target);
        refs.meterResult.textContent = state.loveMeter.message;
        playSfx("yes");
    }

    updateMeterUI();
}

function updateMeterUI() {
    const value = Math.round(state.loveMeter.progress);
    refs.meterFill.style.width = `${value}%`;
    refs.meterPercent.textContent = `${value}%`;
    refs.meterTrack.setAttribute("aria-valuenow", String(value));
}

function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function setupRevealBoxes() {
    refs.revealReset.addEventListener("click", resetRevealBoxes);
    resetRevealBoxes();
}

function resetRevealBoxes() {
    state.reveal.lines = shuffle(REVEAL_MESSAGES).slice(0, 9);
    state.reveal.revealed = new Set();

    refs.revealGrid.innerHTML = "";
    state.reveal.lines.forEach((line, idx) => {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "reveal-box";
        cell.textContent = `Tap ${idx + 1}`;
        cell.dataset.index = String(idx);
        cell.addEventListener("click", () => revealBox(idx, cell, line));
        refs.revealGrid.appendChild(cell);
    });

    refs.revealStatus.textContent = "0 / 9 opened";
}

function openNextRevealBox() {
    const nextIndex = state.reveal.lines.findIndex((_, idx) => !state.reveal.revealed.has(idx));
    if (nextIndex === -1) {
        resetRevealBoxes();
        return;
    }

    const cell = refs.revealGrid.querySelector(`[data-index="${nextIndex}"]`);
    if (!cell) {
        return;
    }

    revealBox(nextIndex, cell, state.reveal.lines[nextIndex]);
}

function revealBox(index, cell, message) {
    if (state.reveal.revealed.has(index)) {
        return;
    }

    state.reveal.revealed.add(index);
    cell.classList.add("revealed");
    cell.textContent = message;
    playSfx("good");

    const opened = state.reveal.revealed.size;
    refs.revealStatus.textContent = `${opened} / ${state.reveal.lines.length} opened`;

    if (opened === state.reveal.lines.length) {
        refs.revealStatus.textContent = "All secrets unlocked. You win extra affection. 💞";
        burstHearts(refs.revealGrid);
        playSfx("yes");
    }
}

function setupFortuneWheel() {
    refs.fortuneSpin.addEventListener("click", spinFortuneWheel);
    refs.fortuneResult.textContent = state.fortune.result;
}

function spinFortuneWheel() {
    if (state.fortune.spinning) {
        return;
    }

    state.fortune.spinning = true;
    const index = Math.floor(Math.random() * FORTUNE_MISSIONS.length);
    const spinTurns = 3 + Math.floor(Math.random() * 3);
    const slice = 360 / FORTUNE_MISSIONS.length;
    const angle = spinTurns * 360 + index * slice + slice * 0.5;
    state.fortune.spinAngle += angle;
    refs.fortuneWheel.style.transform = `rotate(${state.fortune.spinAngle}deg)`;
    refs.fortuneResult.textContent = "Spinning...";
    playSfx("tap");

    setTimeout(() => {
        state.fortune.spinning = false;
        state.fortune.result = FORTUNE_MISSIONS[index];
        refs.fortuneResult.textContent = state.fortune.result;
        playSfx("yes");
        burstHearts(refs.fortuneWheel);
    }, 1860);
}

function setupBonusZone() {
    refs.sparkWall.addEventListener("pointerdown", spawnSparkFromPointer);
    refs.sparkWall.addEventListener(
        "touchstart",
        (event) => {
            const touch = event.touches[0];
            if (!touch) {
                return;
            }
            spawnSparkAt(touch.clientX, touch.clientY);
        },
        { passive: true }
    );
}

function spawnSparkFromPointer(event) {
    spawnSparkAt(event.clientX, event.clientY);
}

function spawnSparkAt(clientX, clientY) {
    const rect = refs.sparkWall.getBoundingClientRect();
    if (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
    ) {
        return;
    }

    const spark = document.createElement("span");
    spark.className = "spark-pop";
    spark.textContent = ["💖", "✨", "💘", "🌟", "💕"][Math.floor(Math.random() * 5)];
    spark.style.left = `${clientX - rect.left}px`;
    spark.style.top = `${clientY - rect.top}px`;
    spark.style.fontSize = `${0.9 + Math.random() * 0.7}rem`;
    refs.sparkWall.appendChild(spark);
    state.bonus.sparks += 1;
    refs.sparkCount.textContent = String(state.bonus.sparks);
    playSfx("good");

    const dx = (Math.random() - 0.5) * 80;
    const dy = -36 - Math.random() * 56;
    const anim = spark.animate(
        [
            { transform: "translate(-50%, -50%) scale(0.5)", opacity: 1 },
            { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.2)`, opacity: 0 }
        ],
        {
            duration: 720,
            easing: "cubic-bezier(0.16, 0.82, 0, 1)"
        }
    );
    anim.onfinish = () => spark.remove();
}

function updateVibeFeed(ms) {
    if (state.mode !== "ready") {
        return;
    }

    state.bonus.quoteElapsed += ms;
    if (state.bonus.quoteElapsed < state.bonus.quoteMs) {
        return;
    }

    state.bonus.quoteElapsed = 0;
    state.bonus.quoteIndex = (state.bonus.quoteIndex + 1) % VIBE_QUOTES.length;
    refs.vibeQuote.textContent = VIBE_QUOTES[state.bonus.quoteIndex];
}

function burstHearts(container) {
    for (let i = 0; i < 14; i += 1) {
        const heart = document.createElement("span");
        heart.textContent = Math.random() > 0.5 ? "💖" : "💕";
        heart.style.position = "absolute";
        heart.style.left = "50%";
        heart.style.top = "54%";
        heart.style.fontSize = "1.2rem";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "10";
        container.appendChild(heart);

        const dx = (Math.random() - 0.5) * 180;
        const dy = -40 - Math.random() * 150;
        const rotate = (Math.random() - 0.5) * 80;

        const anim = heart.animate(
            [
                { transform: "translate(-50%, -50%) scale(0.4)", opacity: 1 },
                { transform: `translate(${dx}px, ${dy}px) rotate(${rotate}deg) scale(1.18)`, opacity: 0 }
            ],
            {
                duration: 900,
                easing: "cubic-bezier(0.2, 0.7, 0, 1)"
            }
        );

        anim.onfinish = () => heart.remove();
    }
}

function updateAmbientEffects(ms) {
    if (state.mode === "loading") {
        return;
    }

    state.ambient.spawnElapsed += ms;
    if (state.ambient.spawnElapsed < state.ambient.spawnMs) {
        return;
    }

    state.ambient.spawnElapsed %= state.ambient.spawnMs;
    spawnAmbientPop();
}

function spawnAmbientPop() {
    const existing = document.querySelectorAll(".ambient-pop").length;
    if (existing > 14) {
        return;
    }

    const bubble = document.createElement("span");
    bubble.className = "ambient-pop";
    bubble.textContent = ["💖", "💘", "✨", "💕", "🌹"][Math.floor(Math.random() * 5)];
    bubble.style.left = `${4 + Math.random() * 92}%`;
    bubble.style.bottom = "-22px";
    bubble.style.fontSize = `${0.8 + Math.random() * 0.8}rem`;
    document.body.appendChild(bubble);

    const dx = (Math.random() - 0.5) * 130;
    const dur = 2400 + Math.random() * 1200;
    const anim = bubble.animate(
        [
            { transform: "translate(0, 0)", opacity: 0 },
            { transform: `translate(${dx * 0.35}px, -45vh)`, opacity: 1, offset: 0.2 },
            { transform: `translate(${dx}px, -95vh)`, opacity: 0.06 }
        ],
        {
            duration: dur,
            easing: "cubic-bezier(0.18, 0.72, 0, 1)"
        }
    );

    anim.onfinish = () => bubble.remove();
}

function getNoButtonPosition() {
    return {
        x: Number.parseFloat(refs.noBtn.style.left) || 0,
        y: Number.parseFloat(refs.noBtn.style.top) || 0
    };
}

function renderGameToText() {
    const noPos = getNoButtonPosition();
    const gateNoX = Number.parseFloat(refs.gateNoBtn.style.left) || 0;
    const gateNoY = Number.parseFloat(refs.gateNoBtn.style.top) || 0;

    const payload = {
        mode: state.mode,
        activePanel: state.activePanel,
        loading: {
            index: state.loading.index,
            currentHello: HELLOS[state.loading.index],
            done: state.loading.done
        },
        gate: {
            unlocked: state.entry.unlocked,
            dodges: state.entry.dodges,
            noButton: {
                x: Math.round(gateNoX),
                y: Math.round(gateNoY)
            }
        },
        flames: {
            nameA: refs.flamesNameA.value.trim(),
            nameB: refs.flamesNameB.value.trim(),
            winnerLetter: state.flames.winnerLetter,
            resultText: state.flames.resultText,
            animating: state.flames.animating,
            count: state.flames.count,
            eliminated: [...state.flames.eliminated]
        },
        proposal: {
            accepted: state.proposal.accepted,
            dodges: state.proposal.dodges,
            noButton: {
                x: Math.round(noPos.x),
                y: Math.round(noPos.y)
            }
        },
        tapRush: {
            running: state.tapRush.running,
            score: state.tapRush.score,
            timeLeft: Number(state.tapRush.timeLeft.toFixed(2)),
            activeIndex: state.tapRush.activeIndex,
            best: state.tapRush.best
        },
        pulse: {
            running: state.pulse.running,
            rounds: state.pulse.rounds,
            hits: state.pulse.hits,
            streak: state.pulse.streak,
            bestStreak: state.pulse.bestStreak,
            marker: Number(state.pulse.marker.toFixed(2)),
            targetStart: Number(state.pulse.targetStart.toFixed(2)),
            targetWidth: Number(state.pulse.targetWidth.toFixed(2))
        },
        loveMeter: {
            scanning: state.loveMeter.scanning,
            progress: Math.round(state.loveMeter.progress),
            target: state.loveMeter.target,
            message: refs.meterResult.textContent
        },
        reveal: {
            opened: state.reveal.revealed.size,
            total: state.reveal.lines.length
        },
        fortune: {
            spinning: state.fortune.spinning,
            result: state.fortune.result,
            spinAngle: Number(state.fortune.spinAngle.toFixed(2))
        },
        bonus: {
            sparks: state.bonus.sparks,
            quote: refs.vibeQuote.textContent
        },
        audio: {
            musicOn: state.audio.musicOn,
            sfxOn: state.audio.sfxOn
        },
        coordinates: "CSS pixels. Origin at top-left of viewport. X increases right, Y increases downward."
    };

    return JSON.stringify(payload);
}

function exposeHooks() {
    window.render_game_to_text = renderGameToText;
    window.advanceTime = (ms) => {
        const duration = Math.max(0, Number(ms) || 0);
        let remaining = duration;

        while (remaining > 0) {
            const step = Math.min(16.67, remaining);
            advanceSimulation(step, true);
            remaining -= step;
        }

        return renderGameToText();
    };
}


function setupMemoryGame() {
    refs.memoryReset.addEventListener("click", resetMemoryGame);
    initMemoryGrid();
}

function initMemoryGrid() {
    const emojis = [...MEMORY_EMOJIS, ...MEMORY_EMOJIS];
    // Shuffle
    for (let i = emojis.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [emojis[i], emojis[j]] = [emojis[j], emojis[i]];
    }

    refs.memoryGrid.innerHTML = "";
    state.memory.cards = emojis.map((emoji, index) => {
        const card = document.createElement("div");
        card.className = "memory-card";
        card.dataset.index = index;
        card.dataset.emoji = emoji;
        card.innerHTML = `
            <div class="memory-card-front">${emoji}</div>
            <div class="memory-card-back">?</div>
        `;
        card.addEventListener("click", () => handleCardClick(index));
        refs.memoryGrid.appendChild(card);
        return { element: card, emoji: emoji, index: index };
    });
}

function handleCardClick(index) {
    if (state.memory.locked) return;
    const card = state.memory.cards[index];
    if (state.memory.flipped.includes(index) || state.memory.matched.includes(index)) return;

    playSfx("tap");
    card.element.classList.add("flipped");
    state.memory.flipped.push(index);

    if (state.memory.flipped.length === 2) {
        state.memory.moves++;
        refs.memoryMoves.textContent = state.memory.moves;
        state.memory.locked = true;
        checkMemoryMatch();
    }
}

function checkMemoryMatch() {
    const [index1, index2] = state.memory.flipped;
    const card1 = state.memory.cards[index1];
    const card2 = state.memory.cards[index2];

    if (card1.emoji === card2.emoji) {
        playSfx("good");
        card1.element.classList.add("matched");
        card2.element.classList.add("matched");
        state.memory.matched.push(index1, index2);
        state.memory.flipped = [];
        state.memory.locked = false;

        if (state.memory.matched.length === state.memory.cards.length) {
            handleMemoryWin();
        } else {
            refs.memoryStatus.textContent = "Match found! Keep going.";
        }
    } else {
        playSfx("bad");
        refs.memoryStatus.textContent = "Not a match. Try again.";
        setTimeout(() => {
            card1.element.classList.remove("flipped");
            card2.element.classList.remove("flipped");
            state.memory.flipped = [];
            state.memory.locked = false;
        }, 1000);
    }
}

function handleMemoryWin() {
    playSfx("yes");
    refs.memoryStatus.textContent = `Completed in ${state.memory.moves} moves!`;
    burstHearts(refs.memoryGrid);

    if (state.memory.best === "-" || state.memory.moves < state.memory.best) {
        state.memory.best = state.memory.moves;
        refs.memoryBest.textContent = state.memory.best;
        window.localStorage.setItem("valentine_memory_best", state.memory.best);
        refs.memoryStatus.textContent += " New Record!";
    }
}

function resetMemoryGame() {
    state.memory.flipped = [];
    state.memory.matched = [];
    state.memory.moves = 0;
    state.memory.locked = false;
    refs.memoryMoves.textContent = "0";
    refs.memoryStatus.textContent = "Flip a card to start.";
    initMemoryGrid();
    playSfx("tap");
}
function setupPolish() {
    // Audio Toggle
    refs.audioToggle.addEventListener("click", toggleAudio);
    updateAudioUI();

    // Back Navigation
    refs.backBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            playSfx("tap");
            state.activePanel = null;
            refs.panels.forEach(p => p.classList.remove("active"));
            refs.gameTiles.forEach(t => t.classList.remove("active"));
            if (document.activeElement) document.activeElement.blur();
        });
    });

    // Reset Data
    if (refs.resetAllBtn) {
        refs.resetAllBtn.addEventListener("click", () => {
            if (confirm("Reset all high scores and progress? This cannot be undone.")) {
                localStorage.clear();
                window.location.reload();
            }
        });
    }

    // Input Shake & Typing Sounds
    const inputs = document.querySelectorAll("input[type='text']");
    inputs.forEach(input => {
        input.addEventListener("input", () => {
            playSfx("tap"); // distinct click could be better but tap works
            if (navigator.vibrate) navigator.vibrate(5);
        });

        input.addEventListener("animationend", () => {
            input.classList.remove("shake");
        });
    });

    // Card Tilt - Throttled
    let tiltFrame = 0;
    refs.gameTiles.forEach(tile => {
        tile.addEventListener("mousemove", (e) => {
            if (tiltFrame) return;
            tiltFrame = requestAnimationFrame(() => {
                const rect = tile.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const cx = rect.width / 2;
                const cy = rect.height / 2;
                const dx = (x - cx) / cx;
                const dy = (y - cy) / cy;

                tile.style.transform = `perspective(1000px) rotateY(${dx * 5}deg) rotateX(${-dy * 5}deg) translateY(-4px)`;
                tiltFrame = 0;
            });
        });

        tile.addEventListener("mouseleave", () => {
            tile.style.transform = "";
        });
    });

    // Cursor Trail - Throttled & Reduced
    let trailFrame = 0;
    if (state.cursor.enabled) {
        document.addEventListener("pointermove", (e) => {
            if (trailFrame) return;
            trailFrame = requestAnimationFrame(() => {
                if (Math.random() > 0.5) { // Reduced frequency from 0.8 (20%) to 0.5 (50%) of frames? Wait, random > 0.8 is 20% chance. 
                    // Let's make it deterministic or just less frequent.
                    // Actually, throttle is enough to stop hundreds of events.
                    // Let's keep random but maybe > 0.6 to spawn less often if it's lagging.
                    if (Math.random() > 0.7) {
                        spawnTrail(e.clientX, e.clientY);
                    }
                }
                trailFrame = 0;
            });
        });
    }
}

function toggleAudio() {
    state.audio.sfxOn = !state.audio.sfxOn;
    state.audio.musicOn = !state.audio.musicOn; // Link them for simple toggle

    if (state.audio.musicOn) {
        unlockAudio();
    }

    updateAudioUI();
}

function updateAudioUI() {
    refs.audioToggle.textContent = state.audio.musicOn ? "🔊" : "🔇";
    refs.audioToggle.style.opacity = state.audio.musicOn ? "1" : "0.5";
}

function spawnTrail(x, y) {
    const p = document.createElement("div");
    p.className = "cursor-trail";
    p.textContent = ["✨", "💖", "🔹"][Math.floor(Math.random() * 3)];
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 750);
}

function triggerConfetti() {
    const colors = ["#ff5478", "#5dffbf", "#41d5ff", "#ff9f40", "#ffffff"];
    for (let i = 0; i < 100; i++) {
        const c = document.createElement("div");
        c.className = "confetti";
        c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        c.style.left = "50%";
        c.style.top = "50%";
        document.body.appendChild(c);

        const angle = Math.random() * Math.PI * 2;
        const velocity = 2 + Math.random() * 4;
        const tx = Math.cos(angle) * velocity * 200;
        const ty = Math.sin(angle) * velocity * 200;

        const anim = c.animate([
            { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
            { transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0)`, opacity: 0 }
        ], {
            duration: 1000 + Math.random() * 1000,
            easing: "cubic-bezier(0, .9, .57, 1)"
        });

        anim.onfinish = () => c.remove();
    }
}

// Override burstHearts with Confetti for major wins
// Note: burstHearts might be defined in a closure or just not exported. 
// If it's missing, let's define a dummy one or find where it is.
// Actually, let's just add the confetti trigger to the win handlers directly if possible,
// or safe-guard this override.

if (typeof burstHearts === 'function') {
    const originalBurst = burstHearts;
    burstHearts = (container) => {
        originalBurst(container);
        triggerConfetti();
        if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
    };
} else {
    // If it doesn't exist, define it to just trigger confetti
    window.burstHearts = (container) => {
        triggerConfetti();
        if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
    };
}

// Add shake to error paths
if (typeof playSfx === 'function') {
    const originalPlaySfx = playSfx;
    playSfx = (kind) => {
        originalPlaySfx(kind);
        if (kind === "bad" && navigator.vibrate) {
            navigator.vibrate(200);
            if (document.activeElement && document.activeElement.tagName === "INPUT") {
                document.activeElement.classList.add("shake");
            }
        }
    };
}


document.addEventListener("DOMContentLoaded", () => {
    init();
});
