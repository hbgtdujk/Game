
// =====================================
// НАСТРОЙКИ
// =====================================

const YEAR = 2026;

const MONTHS = [
    "Январь", "Февраль", "Март", "Апрель",
    "Май", "Июнь", "Июль", "Август",
    "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
];

const MONTH_COLORS = [
    0xdce9f0,
    0xf3d6d3,
    0xd9e8d1,
    0xc9e5d0,
    0xb9d8a8,
    0x9ed4d2,
    0xe7d59b,
    0xf0c18c,
    0xd9c4a1,
    0xb9c5c7,
    0xb7b5bd,
    0xd8e2eb
];

// =====================================
// ЭЛЕМЕНТЫ СТРАНИЦЫ
// =====================================

const intro = document.getElementById("intro");
const gameHint = document.getElementById("game-hint");

const calendarModal = document.getElementById("calendar-modal");
const memoryModal = document.getElementById("memory-modal");
const endingModal = document.getElementById("ending-modal");

const calendarHeading = document.getElementById("calendar-heading");
const calendarDays = document.getElementById("calendar-days");

let selectedMonth = 0;
let currentMemory = null;
let currentPhotoIndex = 0;

// =====================================
// ПОИСК ВОСПОМИНАНИЯ
// =====================================

function getMemory(month, day) {
    return window.MEMORIES.find(item =>
        item.month === month && item.day === day
    );
}

// =====================================
// PHASER — СОЗДАНИЕ ИГРЫ
// =====================================

class StoryScene extends Phaser.Scene {
    constructor() {
        super("StoryScene");
    }

    createSeasonEffect(monthIndex) {
        if (this.snowParticles) {
            this.snowParticles.destroy();
            this.snowParticles = null;
        }

        if (this.glowParticles) {
            this.glowParticles.destroy();
            this.glowParticles = null;
        }

        // Создаём текстуру лепестка
        if (!this.textures.exists("petal")) {
            const petal = this.add.graphics();

            petal.fillStyle(0xf5a8bd, 1);
            petal.fillEllipse(8, 5, 13, 7);

            petal.generateTexture("petal", 16, 10);
            petal.destroy();
        }

        // Создаём текстуру осеннего листика
        if (!this.textures.exists("leaf")) {
            const leaf = this.add.graphics();

            leaf.fillStyle(0xd98b35, 1);
            leaf.fillEllipse(8, 6, 14, 9);

            leaf.lineStyle(1, 0x9b5728, 1);
            leaf.lineBetween(2, 6, 14, 6);

            leaf.generateTexture("leaf", 16, 12);
            leaf.destroy();
        }

        // Создаём текстуру солнечной пылинки
        if (!this.textures.exists("sunlight")) {
            const light = this.add.graphics();

            light.fillStyle(0xffe6a3, 1);
            light.fillCircle(6, 6, 5);

            light.generateTexture("sunlight", 12, 12);
            light.destroy();
        }

        // Создаём текстуру белого цветочка
        if (!this.textures.exists("flower")) {
            const flower = this.add.graphics();

            flower.fillStyle(0xfff8e8, 1);

            flower.fillCircle(8, 3, 3);
            flower.fillCircle(12, 8, 3);
            flower.fillCircle(8, 13, 3);
            flower.fillCircle(4, 8, 3);

            flower.fillStyle(0xf5c85b, 1);
            flower.fillCircle(8, 8, 2);

            flower.generateTexture("flower", 16, 16);
            flower.destroy();
        }

        // Создаём текстуру тёплого огонька
        if (!this.textures.exists("glow")) {
            const glow = this.add.graphics();

            glow.fillStyle(0xffc875, 1);
            glow.fillCircle(8, 8, 7);

            glow.generateTexture("glow", 16, 16);
            glow.destroy();
        }

        // Январь и февраль — снег
        if (monthIndex === 0 || monthIndex === 1) {
            this.snowParticles = this.add.particles(0, 0, "snow", {
                x: { min: 0, max: this.scale.width },
                y: 0,
                lifespan: 9000,
                speedY: { min: 25, max: 65 },
                speedX: { min: -15, max: 15 },
                scale: { start: 0.7, end: 0.2 },
                alpha: { start: 0.7, end: 0 },
                quantity: 2,
                frequency: 100,
                blendMode: "ADD"
            });
        }

        // Март и апрель — лепестки
        if (monthIndex === 2 || monthIndex === 3) {
            this.snowParticles = this.add.particles(0, 0, "petal", {
                x: { min: 0, max: this.scale.width },
                y: -20,
                lifespan: 7000,
                speedY: { min: 20, max: 55 },
                speedX: { min: -25, max: 25 },
                rotate: { min: 0, max: 360 },
                scale: { start: 0.8, end: 0.4 },
                alpha: { start: 0.9, end: 0 },
                quantity: 1,
                frequency: 180
            });
        }

        // Сентябрь и октябрь — падающие листья
        if (monthIndex === 8 || monthIndex === 9) {
            this.snowParticles = this.add.particles(0, 0, "leaf", {
                x: { min: 0, max: this.scale.width },
                y: -20,
                lifespan: 8000,
                speedY: { min: 25, max: 60 },
                speedX: { min: -35, max: 35 },
                rotate: { min: 0, max: 360 },
                scale: { start: 1, end: 0.6 },
                alpha: { start: 0.9, end: 0 },
                quantity: 1,
                frequency: 250
            });
        }

        // Июль и август — солнечные пылинки
        if (monthIndex === 6 || monthIndex === 7) {
            this.snowParticles = this.add.particles(0, 0, "sunlight", {
                x: { min: 0, max: this.scale.width },
                y: { min: 0, max: this.scale.height },
                lifespan: 3500,
                speedY: { min: -8, max: 8 },
                speedX: { min: -5, max: 5 },
                scale: { start: 0.3, end: 1.1 },
                alpha: { start: 0, end: 0.65 },
                quantity: 1,
                frequency: 250,
                blendMode: "ADD"
            });
        }

        // Май и июнь — белые цветочки
        if (monthIndex === 4 || monthIndex === 5) {
            this.snowParticles = this.add.particles(0, 0, "flower", {
                x: { min: 0, max: this.scale.width },
                y: -20,
                lifespan: 7500,
                speedY: { min: 12, max: 30 },
                speedX: { min: -20, max: 20 },
                rotate: { min: 0, max: 360 },
                scale: { start: 0.6, end: 0.9 },
                alpha: { start: 0.8, end: 0 },
                quantity: 1,
                frequency: 400
            });
        }

        // Ноябрь — тёплые вечерние огоньки
        if (monthIndex === 10) {
            this.snowParticles = this.add.particles(0, 0, "glow", {
                x: { min: 0, max: this.scale.width },
                y: { min: 100, max: this.scale.height - 100 },
                lifespan: 4000,
                speedY: { min: -8, max: 8 },
                speedX: { min: -5, max: 5 },
                scale: { start: 0.2, end: 0.7 },
                alpha: { start: 0, end: 0.6 },
                quantity: 1,
                frequency: 350,
                blendMode: "ADD"
            });
        }

        // Декабрь — праздничный снег
        if (monthIndex === 11) {
            this.snowParticles = this.add.particles(0, 0, "snow", {
                x: { min: 0, max: this.scale.width },
                y: -20,
                lifespan: 9000,
                speedY: { min: 20, max: 50 },
                speedX: { min: -12, max: 12 },
                scale: { start: 0.6, end: 0.2 },
                alpha: { start: 0.8, end: 0 },
                quantity: 2,
                frequency: 120,
                blendMode: "ADD"
            });
        }

        // Декабрь — праздничные огоньки
        if (monthIndex === 11) {
            this.glowParticles = this.add.particles(0, 0, "glow", {
                x: { min: 0, max: this.scale.width },
                y: { min: 100, max: this.scale.height - 100 },
                lifespan: 3500,
                speedY: { min: -5, max: 5 },
                speedX: { min: -5, max: 5 },
                scale: { start: 0.2, end: 0.6 },
                alpha: { start: 0, end: 0.7 },
                quantity: 1,
                frequency: 300,
                blendMode: "ADD"
            });
        }

        if (this.snowParticles) {
            this.snowParticles.setScrollFactor(0);
            this.snowParticles.setDepth(10);
        }

        if (this.glowParticles) {
            this.glowParticles.setScrollFactor(0);
            this.glowParticles.setDepth(11);
        }
    }

    preload() {
        const backgrounds = [
            "january",
            "february",
            "march",
            "april",
            "may",
            "june",
            "july",
            "august",
            "september",
            "october",
            "november",
            "december"
        ];

        backgrounds.forEach(month => {
            this.load.image(
                month,
                `images/backgrounds/${month}.png`
            );
        });

        this.load.image(
            "couple",
            "images/characters/couple.png"
        );

        this.load.image("snow", "images/snow.png");
    }


    create() {

        this.worldWidth = 6500;
        this.monthPositions = [];
        this.isMoving = false;

        this.cameras.main.setBounds(0, 0, this.worldWidth, 700);

        this.drawWorld();
        this.createCharacters();
        this.createMonths();
        this.createSeasonEffect(0);

        // Камера следит за парой
        this.cameras.main.startFollow(
            this.couple,
            false,
            0.06,
            0.06
        );

        this.cameras.main.setFollowOffset(-180, 0);
    }

    // ===================================
    // ФОН И ДОРОГА
    // ===================================

    fitBackground(image) {
        const width = this.scale.width;
        const height = this.scale.height;

        const scale = Math.max(
            width / 1920,
            height / 1080
        );

        image
            .setScrollFactor(0)
            .setPosition(width / 2, height / 2)
            .setDisplaySize(
                1920 * scale,
                1080 * scale
            );
    }

    drawWorld() {
        this.currentBackground = this.add.image(
            this.scale.width / 2,
            this.scale.height / 2,
            "january"
        );

        this.fitBackground(this.currentBackground);
        this.currentBackground.setDepth(-10);

        this.currentBackgroundMonth = 0;

        this.scale.on("resize", () => {
            this.fitBackground(this.currentBackground);

            if (this.nextBackground) {
                this.fitBackground(this.nextBackground);
            }
        });
    }

    changeBackground(monthIndex) {
        const backgrounds = [
            "january", "february", "march", "april",
            "may", "june", "july", "august",
            "september", "october", "november", "december"
        ];

        const nextBackground = this.add.image(
            this.scale.width / 2,
            this.scale.height / 2,
            backgrounds[monthIndex]
        );

        this.nextBackground = nextBackground;
        this.fitBackground(nextBackground);

        nextBackground
            .setDepth(-9)
            .setAlpha(0);

        this.tweens.add({
            targets: this.currentBackground,
            alpha: 0,
            duration: 1000
        });

        this.tweens.add({
            targets: nextBackground,
            alpha: 1,
            duration: 1000,
            onComplete: () => {
                this.currentBackground.destroy();

                this.currentBackground = nextBackground;
                this.currentBackground.setDepth(-10);
                this.currentBackgroundMonth = monthIndex;
                this.nextBackground = null;
            }
        });
    }




    // ===================================
    // ПЕРСОНАЖИ
    // ===================================

    createCharacters() {
        this.couple = this.add.image(
            137,
            615,
            "couple"
        );

        this.couple
            .setOrigin(0.5, 1)
            .setDisplaySize(250, 250)
            .setDepth(5);
    }

    // ===================================
    // МЕСЯЦЫ
    // ===================================


    createMonths() {
        MONTHS.forEach((month, index) => {
            const x = 180 + index * 550;
            const y = 650;

            this.monthPositions.push(x);

            const marker = this.add.container(x, y);

            const circle = this.add.circle(
                0, 0, 25, MONTH_COLORS[index]
            );

            circle.setStrokeStyle(3, 0xa57b60);

            const number = this.add.text(
                0, 0, String(index + 1),
                {
                    fontFamily: "Arial",
                    fontSize: "18px",
                    color: "#70503e"
                }
            ).setOrigin(0.5);


            marker.add([circle, number]);

            // Область наведения и нажатия
            const zone = this.add.zone(x, y, 120, 140)
                .setInteractive({ useHandCursor: true });

            zone.on("pointerover", () => {
                this.tweens.add({
                    targets: marker,
                    scale: 1.15,
                    duration: 200,
                    ease: "Back.easeOut"
                });
            });

            zone.on("pointerout", () => {
                this.tweens.add({
                    targets: marker,
                    scale: 1,
                    duration: 200,
                    ease: "Back.easeOut"
                });
            });

            zone.on("pointerdown", () => {
                this.goToMonth(index);
            });
        });
    }


    // ===================================
    // ДВИЖЕНИЕ ГЕРОЕВ
    // ===================================

    goToMonth(index) {
        if (this.isMoving) return;

        this.isMoving = true;
        this.changeBackground(index);
        this.createSeasonEffect(index);

        const targetX = this.monthPositions[index];
        const distance = Math.abs(targetX - this.couple.x);
        const duration = Math.max(500, distance * 3);

        // Анимация движения пары вверх-вниз
        // Анимация шагов во время движения
        this.tweens.add({
            targets: this.couple,
            y: 608,
            duration: 220,
            yoyo: true,
            repeat: -1,
            ease: "Sine.easeInOut"
        });

        // Перемещение пары
        this.tweens.add({
            targets: this.couple,
            x: targetX,
            duration: duration,
            ease: "Sine.easeInOut",
            onComplete: () => {
                this.tweens.killTweensOf(this.couple);

                this.couple.y = 615;
                this.isMoving = false;

                this.showChapterTitle(index);
            }
        });
    }

    // ===================================
    // ОТКРЫТИЕ МЕСЯЦА
    // ===================================

    openMonth(index) {
        selectedMonth = index;
        openCalendar(index);
    }

    // ===================================
    // ВОЗВРАЩЕНИЕ В НАЧАЛО
    // ===================================

    restartJourney() {
        // Возвращаем пару в начало путешествия
        this.couple.setPosition(137, 555);

        // Возвращаем камеру к паре
        this.cameras.main.startFollow(
            this.couple,
            false,
            0.06,
            0.06
        );

        this.cameras.main.setFollowOffset(-180, 0);

        this.isMoving = false;
    }

    showChapterTitle(index) {
        const chapter = this.add.container(
            this.scale.width / 2,
            this.scale.height + 100
        );

        chapter.setScrollFactor(0);
        chapter.setDepth(1000);

        const background = this.add.graphics();

        // Кремовая основа
        background.fillStyle(0xfff4e5, 0.97);
        background.fillRoundedRect(-180, -55, 360, 110, 16);

        // Внешняя золотистая рамка
        background.lineStyle(3, 0xc99b62, 1);
        background.strokeRoundedRect(-180, -55, 360, 110, 16);

        // Внутренняя тонкая рамка
        background.lineStyle(1, 0xe4c49b, 1);
        background.strokeRoundedRect(-172, -47, 344, 94, 12);

        // Минималистичный орнамент
        background.lineStyle(1.5, 0xc99b62, 0.9);

        // Линии слева и справа
        background.lineBetween(-145, 10, -105, 10);
        background.lineBetween(105, 10, 145, 10);


        background.fillPoints([
            { x: 0, y: -2 },
            { x: 3, y: 3 },
            { x: 8, y: 5 },
            { x: 3, y: 7 },
            { x: 0, y: 12 },
            { x: -3, y: 7 },
            { x: -8, y: 5 },
            { x: -3, y: 3 }
        ], true);

        const chapterNumber = this.add.text(
            0, -25,
            `ГЛАВА ${index + 1}`,
            {
                fontFamily: "Lora",
                fontSize: "16px",
                color: "#a77a50"
            }
        ).setOrigin(0.5);

        const monthName = this.add.text(
            0, 12,
            MONTHS[index],
            {
                fontFamily: "Lora",
                fontSize: "30px",
                color: "#654532",
                fontStyle: "bold"
            }
        ).setOrigin(0.5);

        const decorations = [
            "❄", "❄",
            "✿", "✿",
            "✿", "✦",
            "✦", "✦",
            "🍂", "🍂",
            "✦", "❄"
        ];

        const decoration = this.add.text(
            0,
            -48,
            decorations[index],
            {
                fontSize: "22px",
                color: "#f5d6a5"
            }
        ).setOrigin(0.5);

        chapter.add([
            background,
            chapterNumber,
            monthName,
            decoration
        ]);

        this.tweens.add({
            targets: chapter,
            y: this.scale.height - 130,
            alpha: 1,
            duration: 600,
            ease: "Back.easeOut",
            onComplete: () => {
                this.time.delayedCall(2200, () => {
                    this.tweens.add({
                        targets: chapter,
                        y: this.scale.height + 100,
                        alpha: 0,
                        duration: 500,
                        onComplete: () => {
                            chapter.destroy();
                            this.openMonth(index);
                        }
                    });
                });
            }
        });
    }
}

// =====================================
// ЗАПУСК PHASER
// =====================================

const config = {
    type: Phaser.AUTO,
    parent: "game",
    width: 1000,
    height: 700,
    backgroundColor: "#000000",
    pixelArt: true,
    antialias: false,

    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },

    scene: [StoryScene]
};

const game = new Phaser.Game(config);

// =====================================
// КАЛЕНДАРЬ
// =====================================

function openCalendar(month) {
    selectedMonth = month;

    calendarHeading.textContent =
        `${MONTHS[month]} ${YEAR}`;

    renderCalendar();

    calendarModal.classList.remove("hidden");
    gameHint.classList.add("hidden");

    // Кнопка продолжения появляется в декабре
    document.getElementById("continue-button")
        .classList.toggle("hidden", month !== 11);
}

function renderCalendar() {
    calendarDays.innerHTML = "";

    const firstDay = new Date(
        YEAR, selectedMonth, 1
    ).getDay();

    const daysInMonth = new Date(
        YEAR, selectedMonth + 1, 0
    ).getDate();

    // Переводим начало недели на понедельник
    const offset = (firstDay + 6) % 7;

    // Пустые ячейки перед первым числом
    for (let i = 0; i < offset; i++) {
        const empty = document.createElement("span");
        empty.className = "empty-day";
        calendarDays.appendChild(empty);
    }

    // Дни месяца
    for (let day = 1; day <= daysInMonth; day++) {
        const button = document.createElement("button");
        button.textContent = day;

        const memory = getMemory(selectedMonth, day);

        if (memory) {
            button.classList.add("has-memory");

            button.addEventListener("click", () => {
                openMemory(memory);
            });
        }

        calendarDays.appendChild(button);
    }
}

// =====================================
// КАРТОЧКА POLAROID
// =====================================

function openMemory(memory) {
    currentMemory = memory;
    currentPhotoIndex = 0;

    calendarModal.classList.add("hidden");
    memoryModal.classList.remove("hidden");

    showCurrentPhoto();

    // Прокручиваем анимацию появления заново
    const panel = memoryModal.querySelector(".memory-panel");
    panel.style.animation = "none";
    panel.offsetHeight;
    panel.style.animation = "";
}

function showCurrentPhoto() {
    const photo = currentMemory.photos[currentPhotoIndex];

    const image = document.getElementById("memory-photo-view");

    image.src = photo.photo;
    image.alt = photo.title;

    image.onerror = () => {
        image.removeAttribute("src");
        image.alt = "Фотография не найдена";
    };

    document.getElementById("memory-date").textContent =
        `${currentMemory.day} ${MONTHS[currentMemory.month]} ${YEAR}`;

    document.getElementById("memory-title-view").textContent = "";

    document.getElementById("memory-text-view").textContent =
        photo.text;

    document.getElementById("polaroid-caption").textContent =
        photo.title;

    updatePhotoButtons();
}

function updatePhotoButtons() {
    const prevButton = document.getElementById("prev-photo");
    const nextButton = document.getElementById("next-photo");

    const hasMultiplePhotos = currentMemory.photos.length > 1;

    prevButton.style.display = hasMultiplePhotos ? "block" : "none";
    nextButton.style.display = hasMultiplePhotos ? "block" : "none";
}

document.getElementById("prev-photo").addEventListener("click", () => {
    if (!currentMemory || currentMemory.photos.length < 2) return;

    currentPhotoIndex--;

    if (currentPhotoIndex < 0) {
        currentPhotoIndex = currentMemory.photos.length - 1;
    }

    showCurrentPhoto();
});

document.getElementById("next-photo").addEventListener("click", () => {
    if (!currentMemory || currentMemory.photos.length < 2) return;

    currentPhotoIndex++;

    if (currentPhotoIndex >= currentMemory.photos.length) {
        currentPhotoIndex = 0;
    }

    showCurrentPhoto();
});

// =====================================
// ЗАКРЫТИЕ ОКОН
// =====================================

document.getElementById("start-button")
    .addEventListener("click", () => {
        intro.classList.add("hidden");
        gameHint.classList.remove("hidden");
    });

document.getElementById("close-calendar")
    .addEventListener("click", () => {
        calendarModal.classList.add("hidden");
        gameHint.classList.remove("hidden");
    });

document.getElementById("close-memory")
    .addEventListener("click", () => {
        memoryModal.classList.add("hidden");
        calendarModal.classList.remove("hidden");
    });

// =====================================
// ФИНАЛ
// =====================================

function startFireworks() {
    const canvas = document.getElementById("fireworks-canvas");
    const ctx = canvas.getContext("2d");
    const modal = document.getElementById("ending-modal");

    if (canvas.animationId) {
        cancelAnimationFrame(canvas.animationId);
    }

    let particles = [];
    let lastBurst = 0;
    let burstCount = 0;

    const colors = [
        "#ff4f81",
        "#ffcc33",
        "#55dfff",
        "#b78aff",
        "#7dff9b",
        "#ff8c42",
        "#ffffff"
    ];

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = canvas.clientWidth * dpr;
        canvas.height = canvas.clientHeight * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();

    function createBurst() {
        const x = canvas.clientWidth * (0.18 + Math.random() * 0.64);
        const y = canvas.clientHeight * (0.12 + Math.random() * 0.32);

        const color = colors[Math.floor(Math.random() * colors.length)];
        const count = 65;

        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count;
            const speed = 0.7 + Math.random() * 1.8;

            particles.push({
                x,
                y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 1,
                color,
                size: 1 + Math.random() * 1.2
            });
        }
    }

    function animate(time) {
        if (modal.classList.contains("hidden")) {
            ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
            canvas.animationId = null;
            return;
        }

        ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

        if (time - lastBurst > 850) {
            createBurst();
            burstCount++;
            lastBurst = time;
        }

        particles = particles.filter(p => p.life > 0);

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            p.vx *= 0.985;
            p.vy *= 0.985;
            p.vy += 0.018;

            p.life -= 0.009;

            // Рисуем только круглую искру, без следа
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

            ctx.fillStyle = p.color;
            ctx.globalAlpha = Math.max(0, p.life);

            ctx.shadowBlur = 8;
            ctx.shadowColor = p.color;

            ctx.fill();

            ctx.shadowBlur = 0;
        });

        ctx.globalAlpha = 1;

        canvas.animationId = requestAnimationFrame(animate);
    }

    canvas.animationId = requestAnimationFrame(animate);
}

document.getElementById("continue-button")
    .addEventListener("click", () => {
        calendarModal.classList.add("hidden");
        endingModal.classList.remove("hidden");

        startFireworks();

        const endingPanel = endingModal.querySelector(".ending-panel");

        // Сбрасываем анимацию
        endingPanel.classList.remove("show-letter");

        // Через 3 секунды показываем письмо
        setTimeout(() => {
            endingPanel.classList.add("show-letter");
        }, 3000);
    });

// =====================================
// НАЧАТЬ ПУТЕШЕСТВИЕ СНАЧАЛА
// =====================================

document.getElementById("restart-button")
    .addEventListener("click", () => {
        endingModal.classList.add("hidden");
        calendarModal.classList.add("hidden");
        memoryModal.classList.add("hidden");

        intro.classList.remove("hidden");

        game.scene.stop("StoryScene");
        game.scene.start("StoryScene");
    });