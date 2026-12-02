
/* =========================================
   FIVE NIGHTS AT MY PORTFOLIO
   AKZ ARCHIVE
   JAVASCRIPT - AHMAD KHAIRUL AZZAM
========================================= */


/* =========================================
   1. TRANSLATION
========================================= */

const translations = {
    id: {
        navHome: "BERANDA",
        navOffice: "KANTOR",
        navAbout: "TENTANG",
        navSkills: "KEAHLIAN",
        navProjects: "PROYEK",
        navExperience: "PENGALAMAN",
        navEducation: "PENDIDIKAN",
        navContact: "KONTAK",

        systemOnline: "● SISTEM ONLINE",
        nightShift: "● SHIFT MALAM AKTIF",
        hello: "HALO,",
        im: "SAYA",

        homeRole: "Web Developer | Siswa PPLG",
        homeDescription: "Selamat datang di arsip pribadi saya. Saya adalah siswa PPLG yang tertarik pada dunia teknologi, pengembangan website, dan game development. Mari jelajahi perjalanan dan karya saya.",
        exploreProjects: "JELAJAHI PROYEK",
        contactMe: "HUBUNGI SAYA",

        officeLabel: "SHIFT MALAM // RUANG KEAMANAN",
        officeTitle: "KANTOR KEAMANAN",
        officeDescription: "Selamat datang di ruang keamanan. Periksa sistem dan jelajahi informasi portofolio.",

        leftDoor: "VENT KIRI",
        rightDoor: "VENT KANAN",
        closeDoor: "TUTUP VENT",
        openDoor: "BUKA VENT",
        open: "TERBUKA",
        closed: "TERTUTUP",

        leftLight: "LAMPU KIRI",
        rightLight: "LAMPU KANAN",
        leftLightOn: "NYALAKAN LAMPU KIRI",
        leftLightOff: "MATIKAN LAMPU KIRI",
        rightLightOn: "NYALAKAN LAMPU KANAN",
        rightLightOff: "MATIKAN LAMPU KANAN",

        monitorOn: "NYALAKAN MONITOR",
        monitorOff: "MATIKAN MONITOR",
        monitorActive: "MONITOR AKTIF",
        monitorInactive: "MONITOR NONAKTIF",

        flashlightOn: "MATIKAN FLASHLIGHT",
        flashlightOff: "NYALAKAN FLASHLIGHT",
        maskOn: "LEPAS TOPENG",
        maskOff: "PAKAI TOPENG",

        musicBox: "MUSIC BOX",
        musicBoxWind: "PUTAR MUSIC BOX",
        musicBoxReady: "MUSIC BOX SIAP",
        musicBoxWinding: "MUSIC BOX DIPUTAR",
        musicBoxFull: "MUSIC BOX PENUH",

        cameraToggle: "📹 SISTEM CCTV",
        cameraTitle: "● SISTEM KAMERA KEAMANAN",
        cameraSelect: "PILIH KAMERA UNTUK MELIHAT DATA",
        cameraAbout: "KAMERA 01: INFORMASI TENTANG SAYA",
        cameraSkills: "KAMERA 02: DAFTAR KEAHLIAN",
        cameraProjects: "KAMERA 03: DAFTAR PROYEK",
        cameraExperience: "KAMERA 04: PENGALAMAN",
        cameraEducation: "KAMERA 05: PENDIDIKAN",
        cameraContact: "KAMERA 06: INFORMASI KONTAK",

        settingsTitle: "PENGATURAN SISTEM",
        themeSetting: "GANTI TEMA",
        languageSetting: "GANTI BAHASA",

        aboutTitle: "TENTANG SAYA",
        employeeProfile: "PROFIL KARYAWAN",
        aboutParagraph1: "Halo! Saya Ahmad Khairul Azzam. Saya merupakan siswa jurusan Pengembangan Perangkat Lunak dan Gim (PPLG).",
        aboutParagraph2: "Saya memiliki ketertarikan dalam pembuatan website, pemrograman, desain antarmuka, dan pengembangan game. Saya terus belajar untuk mengembangkan kemampuan dan membuat karya digital yang bermanfaat.",
        nameLabel: "NAMA",
        educationLabel: "PENDIDIKAN",
        interestLabel: "MINAT",
        locationLabel: "LOKASI",

        skillsTitle: "KEAHLIAN SAYA",
        skillHtml: "Struktur dan elemen website.",
        skillCss: "Desain dan tampilan website.",
        skillJs: "Interaksi dan logika website.",
        skillPython: "Dasar pemrograman dan algoritma.",
        skillGit: "Version control dan repository.",
        skillTeam: "Kolaborasi dan komunikasi.",

        projectsTitle: "PROYEK SAYA",
        projectGameTitle: "Pengembangan Game",
        projectGameDescription: "Proyek pembuatan game interaktif dengan konsep edukasi dan hiburan.",
        projectPortfolioTitle: "Portofolio Web",
        projectPortfolioDescription: "Website portofolio pribadi dengan desain responsif dan interaktif.",
        projectCalculatorTitle: "Kalkulator Harga Game",
        projectCalculatorDescription: "Website sederhana untuk membantu pengguna menghitung harga paket game.",
        viewProject: "LIHAT PROYEK →",

        experienceTitle: "PENGALAMAN",
        experienceStudentTitle: "Siswa - PPLG",
        experienceStudentDescription: "Mempelajari dasar pengembangan perangkat lunak, pemrograman, algoritma, dan pembuatan website.",
        projectExperience: "PENGALAMAN PROYEK",
        experienceWebTitle: "Pengembangan Website Pribadi",
        experienceWebDescription: "Membangun beberapa proyek website untuk mengembangkan kemampuan pemrograman.",

        educationTitle: "PENDIDIKAN",
        educationDescription: "Program Keahlian Pengembangan Perangkat Lunak dan Gim (PPLG).",
        educationFocus: "Fokus pembelajaran: pemrograman, website, algoritma, basis data, dan pengembangan aplikasi.",

        contactTitle: "HUBUNGI SAYA",
        contactDescription: "Punya pertanyaan, ide proyek, atau ingin berkolaborasi? Silakan hubungi saya melalui kontak berikut.",
        formName: "Nama kamu",
        formEmail: "Email kamu",
        formMessage: "Pesan kamu...",
        sendMessage: "KIRIM PESAN →",

        footerThanks: "TERIMA KASIH TELAH BERTAHAN HINGGA MALAM."
    },

    en: {
        navHome: "HOME",
        navOffice: "OFFICE",
        navAbout: "ABOUT",
        navSkills: "SKILLS",
        navProjects: "PROJECTS",
        navExperience: "EXPERIENCE",
        navEducation: "EDUCATION",
        navContact: "CONTACT",

        systemOnline: "● SYSTEM ONLINE",
        nightShift: "● NIGHT SHIFT ACTIVE",
        hello: "HELLO,",
        im: "I'M",

        homeRole: "Web Developer | PPLG Student",
        homeDescription: "Welcome to my personal archive. I am a PPLG student interested in technology, website development, and game development. Explore my journey and projects.",
        exploreProjects: "EXPLORE PROJECTS",
        contactMe: "CONTACT ME",

        officeLabel: "NIGHT SHIFT // SECURITY ROOM",
        officeTitle: "SECURITY OFFICE",
        officeDescription: "Welcome to your security station. Check the systems and explore my portfolio information.",

        leftDoor: "LEFT VENT",
        rightDoor: "RIGHT VENT",
        closeDoor: "CLOSE VENT",
        openDoor: "OPEN VENT",
        open: "OPEN",
        closed: "CLOSED",

        leftLight: "LEFT LIGHT",
        rightLight: "RIGHT LIGHT",
        leftLightOn: "TURN ON LEFT LIGHT",
        leftLightOff: "TURN OFF LEFT LIGHT",
        rightLightOn: "TURN ON RIGHT LIGHT",
        rightLightOff: "TURN OFF RIGHT LIGHT",

        monitorOn: "TURN ON MONITOR",
        monitorOff: "TURN OFF MONITOR",
        monitorActive: "MONITOR ACTIVE",
        monitorInactive: "MONITOR INACTIVE",

        flashlightOn: "TURN OFF FLASHLIGHT",
        flashlightOff: "TURN ON FLASHLIGHT",
        maskOn: "REMOVE MASK",
        maskOff: "PUT ON MASK",

        musicBox: "MUSIC BOX",
        musicBoxWind: "WIND MUSIC BOX",
        musicBoxReady: "MUSIC BOX READY",
        musicBoxWinding: "MUSIC BOX WINDING",
        musicBoxFull: "MUSIC BOX FULL",

        cameraToggle: "📹 CCTV SYSTEM",
        cameraTitle: "● SECURITY CAMERA SYSTEM",
        cameraSelect: "SELECT CAMERA TO VIEW DATA",
        cameraAbout: "CAMERA 01: ABOUT ME INFORMATION",
        cameraSkills: "CAMERA 02: SKILLS LIST",
        cameraProjects: "CAMERA 03: PROJECT LIST",
        cameraExperience: "CAMERA 04: EXPERIENCE",
        cameraEducation: "CAMERA 05: EDUCATION",
        cameraContact: "CAMERA 06: CONTACT INFORMATION",

        settingsTitle: "SYSTEM SETTINGS",
        themeSetting: "CHANGE THEME",
        languageSetting: "CHANGE LANGUAGE",

        aboutTitle: "ABOUT ME",
        employeeProfile: "EMPLOYEE PROFILE",
        aboutParagraph1: "Hello! I am Ahmad Khairul Azzam. I am a Software and Game Development (PPLG) student.",
        aboutParagraph2: "I am interested in website development, programming, interface design, and game development. I continue learning to improve my skills and create useful digital projects.",
        nameLabel: "NAME",
        educationLabel: "EDUCATION",
        interestLabel: "INTEREST",
        locationLabel: "LOCATION",

        skillsTitle: "MY SKILLS",
        skillHtml: "Website structure and elements.",
        skillCss: "Website design and appearance.",
        skillJs: "Website interaction and logic.",
        skillPython: "Programming and algorithm basics.",
        skillGit: "Version control and repositories.",
        skillTeam: "Collaboration and communication.",

        projectsTitle: "MY PROJECTS",
        projectGameTitle: "Game Development",
        projectGameDescription: "An interactive game project combining education and entertainment.",
        projectPortfolioTitle: "Web Portfolio",
        projectPortfolioDescription: "A personal portfolio website with responsive and interactive design.",
        projectCalculatorTitle: "Game Price Calculator",
        projectCalculatorDescription: "A simple website that helps users calculate game package prices.",
        viewProject: "VIEW PROJECT →",

        experienceTitle: "EXPERIENCE",
        experienceStudentTitle: "Student - PPLG",
        experienceStudentDescription: "Learning software development, programming, algorithms, and website creation.",
        projectExperience: "PROJECT EXPERIENCE",
        experienceWebTitle: "Personal Web Development",
        experienceWebDescription: "Building website projects to improve programming skills.",

        educationTitle: "EDUCATION",
        educationDescription: "Software and Game Development (PPLG) program.",
        educationFocus: "Learning focus: programming, websites, algorithms, databases, and application development.",

        contactTitle: "CONTACT ME",
        contactDescription: "Have a question, project idea, or want to collaborate? Feel free to contact me.",
        formName: "Your Name",
        formEmail: "Your Email",
        formMessage: "Your Message...",
        sendMessage: "SEND MESSAGE →",

        footerThanks: "THANK YOU FOR SURVIVING THE NIGHT."
    }
};


/* =========================================
   2. LANGUAGE SYSTEM
========================================= */

let currentLanguage =
    localStorage.getItem("portfolioLanguage") || "id";

function applyLanguage() {
    const languageData =
        translations[currentLanguage] || translations.id;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (languageData[key] !== undefined) {
            element.textContent = languageData[key];
        }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
        const key = element.dataset.i18nPlaceholder;

        if (languageData[key] !== undefined) {
            element.placeholder = languageData[key];
        }
    });

    document.documentElement.lang = currentLanguage;

    renderVentControls();
    renderLightControls();
    renderMonitor();
    renderFlashlight();
    renderMask();
    renderMusicBox();
    updateOfficeStatus();
    renderCameraInfo();

    // Perbarui kamera yang sedang dipilih saat bahasa berubah
    if (selectedCamera) {
        updateCameraDisplay();
    }
}

function toggleLanguage() {
    currentLanguage =
        currentLanguage === "id" ? "en" : "id";

    localStorage.setItem(
        "portfolioLanguage",
        currentLanguage
    );

    applyLanguage();
}


/* =========================================
   3. NAVIGATION MENU
========================================= */

function toggleMenu() {
    const nav = document.getElementById("navigation");
    const menuButton = document.querySelector(".menu-btn");

    if (!nav) return;

    nav.classList.toggle("active");

    menuButton?.setAttribute(
        "aria-expanded",
        String(nav.classList.contains("active"))
    );
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("#navigation a").forEach(link => {
        link.addEventListener("click", () => {
            document.getElementById("navigation")
                ?.classList.remove("active");

            document.querySelector(".menu-btn")
                ?.setAttribute("aria-expanded", "false");
        });
    });
});


/* =========================================
   4. FNAF 2 VENTS
========================================= */

const doorState = {
    left: false,
    right: false
};

function renderVentControls() {
    const languageData = translations[currentLanguage];

    const leftButton = document.getElementById("leftDoorBtn");
    const rightButton = document.getElementById("rightDoorBtn");

    const leftStatus = document.getElementById("leftDoorStatus");
    const rightStatus = document.getElementById("rightDoorStatus");

    if (leftButton) {
        leftButton.textContent = doorState.left
            ? languageData.openDoor
            : languageData.closeDoor;

        leftButton.setAttribute(
            "aria-pressed",
            String(doorState.left)
        );

        leftButton.closest(".fnaf2-vent")
            ?.classList.toggle("closed", doorState.left);
    }

    if (rightButton) {
        rightButton.textContent = doorState.right
            ? languageData.openDoor
            : languageData.closeDoor;

        rightButton.setAttribute(
            "aria-pressed",
            String(doorState.right)
        );

        rightButton.closest(".fnaf2-vent")
            ?.classList.toggle("closed", doorState.right);
    }

    if (leftStatus) {
        leftStatus.textContent = doorState.left
            ? `● ${languageData.closed}`
            : `○ ${languageData.open}`;
    }

    if (rightStatus) {
        rightStatus.textContent = doorState.right
            ? `● ${languageData.closed}`
            : `○ ${languageData.open}`;
    }
}

function renderDoorControls() {
    renderVentControls();
}

function toggleDoor(side) {
    if (!(side in doorState)) return;

    doorState[side] = !doorState[side];

    renderVentControls();
    updateOfficeStatus();
}


/* =========================================
   5. OFFICE LIGHTS
========================================= */

const lightState = {
    left: false,
    right: false
};

function renderLightControls() {
    const languageData = translations[currentLanguage];

    const leftButton = document.getElementById("leftLightBtn");
    const rightButton = document.getElementById("rightLightBtn");

    if (leftButton) {
        leftButton.textContent = lightState.left
            ? languageData.leftLightOff
            : languageData.leftLightOn;

        leftButton.setAttribute(
            "aria-pressed",
            String(lightState.left)
        );
    }

    if (rightButton) {
        rightButton.textContent = lightState.right
            ? languageData.rightLightOff
            : languageData.rightLightOn;

        rightButton.setAttribute(
            "aria-pressed",
            String(lightState.right)
        );
    }

    document.getElementById("leftLight")
        ?.classList.toggle("active", lightState.left);

    document.getElementById("rightLight")
        ?.classList.toggle("active", lightState.right);
}

function toggleOfficeLight(side) {
    if (!(side in lightState)) return;

    lightState[side] = !lightState[side];

    renderLightControls();
    updateOfficeStatus();
}


/* =========================================
   6. SECURITY MONITOR
========================================= */

let monitorActive = false;

function renderMonitor() {
    const languageData = translations[currentLanguage];

    const monitorButton = document.getElementById("monitorBtn");
    const monitorTitle = document.getElementById("monitorTitle");
    const monitorMessage = document.getElementById("monitorMessage");

    if (monitorButton) {
        monitorButton.textContent = monitorActive
            ? languageData.monitorOff
            : languageData.monitorOn;

        monitorButton.setAttribute(
            "aria-pressed",
            String(monitorActive)
        );
    }

    if (monitorTitle) {
        monitorTitle.textContent = monitorActive
            ? languageData.monitorActive
            : languageData.monitorInactive;
    }

    if (monitorMessage) {
        monitorMessage.textContent = monitorActive
            ? (
                currentLanguage === "id"
                    ? "SISTEM ONLINE // SEMUA SISTEM NORMAL"
                    : "SYSTEM ONLINE // ALL SYSTEMS NORMAL"
            )
            : (
                currentLanguage === "id"
                    ? "SISTEM OFFLINE // TEKAN TOMBOL UNTUK MEMULAI"
                    : "SYSTEM OFFLINE // PRESS BUTTON TO START"
            );
    }
}

function toggleMonitor() {
    monitorActive = !monitorActive;

    renderMonitor();
    updateOfficeStatus();
}


/* =========================================
   7. FLASHLIGHT
========================================= */

let flashlightActive = false;

function renderFlashlight() {
    const button = document.getElementById("flashlightBtn");
    const room = document.querySelector(".fnaf2-room");

    if (button) {
        button.textContent = flashlightActive
            ? translations[currentLanguage].flashlightOn
            : translations[currentLanguage].flashlightOff;

        button.setAttribute(
            "aria-pressed",
            String(flashlightActive)
        );
    }

    room?.classList.toggle(
        "flashlight-on",
        flashlightActive
    );
}

function toggleFlashlight() {
    flashlightActive = !flashlightActive;

    renderFlashlight();
    updateOfficeStatus();
}


/* =========================================
   8. FREDDY MASK
========================================= */

let maskActive = false;

function renderMask() {
    const button = document.getElementById("maskBtn");
    const room = document.querySelector(".fnaf2-room");

    if (button) {
        button.textContent = maskActive
            ? translations[currentLanguage].maskOn
            : translations[currentLanguage].maskOff;

        button.setAttribute(
            "aria-pressed",
            String(maskActive)
        );
    }

    room?.classList.toggle(
        "mask-active",
        maskActive
    );
}

function toggleMask() {
    maskActive = !maskActive;

    renderMask();
    updateOfficeStatus();
}


/* =========================================
   9. MUSIC BOX
========================================= */

let musicBoxProgress = 0;

function renderMusicBox() {
    const fill = document.getElementById("musicBoxFill");
    const status = document.getElementById("musicBoxStatus");
    const button = document.getElementById("musicBoxBtn");

    if (fill) {
        fill.style.width = `${musicBoxProgress}%`;
    }

    if (status) {
        if (musicBoxProgress >= 100) {
            status.textContent =
                translations[currentLanguage].musicBoxFull;
        } else if (musicBoxProgress > 0) {
            status.textContent =
                `${translations[currentLanguage].musicBoxWinding} // ${musicBoxProgress}%`;
        } else {
            status.textContent =
                translations[currentLanguage].musicBoxReady;
        }
    }

    if (button) {
        button.textContent =
            translations[currentLanguage].musicBoxWind;

        button.disabled = musicBoxProgress >= 100;
    }
}

function windMusicBox() {
    if (musicBoxProgress >= 100) return;

    musicBoxProgress = Math.min(
        musicBoxProgress + 10,
        100
    );

    renderMusicBox();
    updateOfficeStatus();
}


/* =========================================
   10. OFFICE STATUS
========================================= */

function updateOfficeStatus() {
    const officeStatus =
        document.getElementById("officeStatus");

    if (!officeStatus) return;

    const isIndonesian = currentLanguage === "id";

    if (maskActive) {
        officeStatus.textContent = isIndonesian
            ? "● MODE TOPENG AKTIF"
            : "● MASK MODE ACTIVE";

    } else if (musicBoxProgress >= 100) {
        officeStatus.textContent = isIndonesian
            ? "● MUSIC BOX TERISI PENUH"
            : "● MUSIC BOX FULLY WOUND";

    } else if (
        flashlightActive ||
        lightState.left ||
        lightState.right
    ) {
        officeStatus.textContent = isIndonesian
            ? "● SISTEM PENCAHAYAAN AKTIF"
            : "● LIGHTING SYSTEM ACTIVE";

    } else if (monitorActive) {
        officeStatus.textContent = isIndonesian
            ? "● MONITOR KEAMANAN AKTIF"
            : "● SECURITY MONITOR ACTIVE";

    } else {
        officeStatus.textContent = isIndonesian
            ? "○ SISTEM KEAMANAN: STANDBY"
            : "○ SECURITY SYSTEM: STANDBY";
    }
}


/* =========================================
   11. CCTV SYSTEM
   GLITCH + SCANLINE + NOISE
========================================= */

const cameras = {
    "CAM 01 - ABOUT ME": {
        number: "CAM 01",
        title: {
            id: "TENTANG SAYA",
            en: "ABOUT ME"
        },
        description: {
            id: "DATABASE PROFIL KARYAWAN",
            en: "EMPLOYEE PROFILE DATABASE"
        },
        location: {
            id: "ARSIP KARYAWAN",
            en: "EMPLOYEE ARCHIVE"
        },
        sectionId: "about",
        infoKey: "cameraAbout"
    },

    "CAM 02 - SKILLS": {
        number: "CAM 02",
        title: {
            id: "KEAHLIAN",
            en: "SKILLS"
        },
        description: {
            id: "DATABASE KEMAMPUAN",
            en: "SKILLS DATABASE"
        },
        location: {
            id: "RUANG DATA KEAHLIAN",
            en: "SKILLS DATABASE ROOM"
        },
        sectionId: "skills",
        infoKey: "cameraSkills"
    },

    "CAM 03 - PROJECTS": {
        number: "CAM 03",
        title: {
            id: "PROYEK",
            en: "PROJECTS"
        },
        description: {
            id: "ARSIP PROYEK DIGITAL",
            en: "DIGITAL PROJECT ARCHIVE"
        },
        location: {
            id: "ARSIP PROYEK",
            en: "PROJECT ARCHIVE"
        },
        sectionId: "projects",
        infoKey: "cameraProjects"
    },

    "CAM 04 - EXPERIENCE": {
        number: "CAM 04",
        title: {
            id: "PENGALAMAN",
            en: "EXPERIENCE"
        },
        description: {
            id: "RIWAYAT PENGALAMAN",
            en: "EXPERIENCE RECORD"
        },
        location: {
            id: "RUANG RIWAYAT",
            en: "EXPERIENCE ROOM"
        },
        sectionId: "experience",
        infoKey: "cameraExperience"
    },

    "CAM 05 - EDUCATION": {
        number: "CAM 05",
        title: {
            id: "PENDIDIKAN",
            en: "EDUCATION"
        },
        description: {
            id: "DATABASE PENDIDIKAN",
            en: "EDUCATION DATABASE"
        },
        location: {
            id: "ARSIP PENDIDIKAN",
            en: "EDUCATION ARCHIVE"
        },
        sectionId: "education",
        infoKey: "cameraEducation"
    },

    "CAM 06 - CONTACT": {
        number: "CAM 06",
        title: {
            id: "KONTAK",
            en: "CONTACT"
        },
        description: {
            id: "TERMINAL KOMUNIKASI",
            en: "COMMUNICATION TERMINAL"
        },
        location: {
            id: "TERMINAL KONTAK",
            en: "CONTACT TERMINAL"
        },
        sectionId: "contact",
        infoKey: "cameraContact"
    }
};

let selectedCamera = null;
let cameraGlitchTimer = null;
let cctvClockInterval = null;


/* INITIALIZE CCTV */

function initializeCCTV() {
    const cameraScreen =
        document.getElementById("cameraScreen");

    if (!cameraScreen) return;

    updateCCTVClock();

    if (!cctvClockInterval) {
        cctvClockInterval = setInterval(
            updateCCTVClock,
            1000
        );
    }
}


/* OPEN / CLOSE CCTV */

function toggleCamera() {
    const cameraScreen =
        document.getElementById("cameraScreen");

    const cameraButton =
        document.querySelector(".camera-toggle");

    if (!cameraScreen) return;

    const isOpen =
        cameraScreen.classList.toggle("active");

    cameraButton?.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    if (isOpen) {
        initializeCCTV();
        renderCameraInfo();
    }
}


/* CHANGE CAMERA */

function changeCamera(cameraName) {
    if (!cameras[cameraName]) return;

    selectedCamera = cameraName;

    const cameraScreen =
        document.getElementById("cameraScreen");

    const cameraButton =
        document.querySelector(".camera-toggle");

    if (cameraScreen) {
        cameraScreen.classList.add("active");
    }

    cameraButton?.setAttribute(
        "aria-expanded",
        "true"
    );

    initializeCCTV();
    updateCameraDisplay();
    renderCameraInfo();

    document.getElementById(cameras[cameraName].sectionId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });

    // Tandai tombol kamera yang dipilih
    document.querySelectorAll(".camera-buttons button")
        .forEach(button => {
            const isSelected =
                button.getAttribute("onclick")
                    ?.includes(cameraName);

            button.classList.toggle(
                "active",
                Boolean(isSelected)
            );
        });

    // Jalankan efek glitch
    const feed =
        document.getElementById("cctvFeed");

    if (feed) {
        feed.classList.remove(
            "glitching",
            "glitch-active"
        );

        void feed.offsetWidth;

        feed.classList.add("glitch-active");

        clearTimeout(cameraGlitchTimer);

        cameraGlitchTimer = setTimeout(() => {
            feed.classList.remove("glitch-active");
        }, 700);
    }

    // Efek flash singkat
    const glitchFlash =
        document.getElementById("cctvGlitchFlash");

    if (glitchFlash) {
        glitchFlash.classList.remove("active");

        void glitchFlash.offsetWidth;

        glitchFlash.classList.add("active");

        setTimeout(() => {
            glitchFlash.classList.remove("active");
        }, 300);
    }
}


/* UPDATE CCTV DISPLAY */

function updateCameraDisplay() {
    if (!selectedCamera) return;

    const camera = cameras[selectedCamera];

    if (!camera) return;

    const language = currentLanguage;

    const numberElement =
        document.getElementById("cctvCameraNumber");

    const titleElement =
        document.getElementById("cctvCameraTitle");

    const descriptionElement =
        document.getElementById("cctvCameraDescription");

    const locationElement =
        document.getElementById("cctvCameraLocation");

    const signalElement =
        document.getElementById("cctvSignal");

    if (numberElement) {
        numberElement.textContent = camera.number;
    }

    if (titleElement) {
        titleElement.textContent =
            camera.title[language];
    }

    if (descriptionElement) {
        descriptionElement.textContent =
            camera.description[language];
    }

    if (locationElement) {
        locationElement.textContent =
            language === "id"
                ? `LOKASI: ${camera.location.id}`
                : `LOCATION: ${camera.location.en}`;
    }

    if (signalElement) {
        signalElement.textContent = "SIGNAL: 100%";
    }
}


/* CAMERA INFORMATION */

function renderCameraInfo() {
    const cameraInfo =
        document.getElementById("cameraInfo");

    if (!cameraInfo) return;

    if (!selectedCamera) {
        cameraInfo.textContent =
            translations[currentLanguage].cameraSelect;

        return;
    }

    const camera = cameras[selectedCamera];

    if (!camera) return;

    cameraInfo.textContent =
        translations[currentLanguage][camera.infoKey];
}


/* CCTV DIGITAL CLOCK */

function updateCCTVClock() {
    const clock =
        document.getElementById("cctvTime");

    if (!clock) return;

    const now = new Date();

    const hours =
        String(now.getHours()).padStart(2, "0");

    const minutes =
        String(now.getMinutes()).padStart(2, "0");

    const seconds =
        String(now.getSeconds()).padStart(2, "0");

    clock.textContent =
        `${hours}:${minutes}:${seconds}`;
}


/* =========================================
   12. DIGITAL CLOCK
========================================= */

function updateClock() {
    const clock = document.getElementById("clock");

    if (!clock) return;

    const now = new Date();

    const hours =
        String(now.getHours()).padStart(2, "0");

    const minutes =
        String(now.getMinutes()).padStart(2, "0");

    const seconds =
        String(now.getSeconds()).padStart(2, "0");

    clock.textContent =
        `${hours}:${minutes}:${seconds}`;
}


/* =========================================
   13. DARK / LIGHT MODE
========================================= */

function initializeTheme() {
    let savedTheme = "dark";

    try {
        savedTheme =
            localStorage.getItem("portfolioTheme") || "dark";
    } catch (error) {
        savedTheme = "dark";
    }

    applyTheme(savedTheme);
}

function toggleTheme() {
    const currentTheme =
        document.body.classList.contains("light-mode")
            ? "dark"
            : "light";

    applyTheme(currentTheme);

    try {
        localStorage.setItem(
            "portfolioTheme",
            currentTheme
        );
    } catch (error) {
        // Theme still works for the current page session.
    }
}

function applyTheme(theme) {
    const isLight = theme === "light";

    document.body.classList.toggle("light-mode", isLight);
    document.documentElement.setAttribute(
        "data-theme",
        isLight ? "light" : "dark"
    );

    const themeToggle =
        document.getElementById("themeToggle");
    const themeIcon =
        themeToggle?.querySelector("i");

    if (themeToggle) {
        themeToggle.setAttribute(
            "aria-pressed",
            String(isLight)
        );
        themeToggle.setAttribute(
            "aria-label",
            isLight
                ? "Switch to dark theme"
                : "Switch to light theme"
        );
    }

    if (themeIcon) {
        themeIcon.className =
            isLight
                ? "fas fa-sun"
                : "fas fa-moon";
    }

    document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute(
            "content",
            isLight ? "#dedede" : "#090909"
        );
}


/* =========================================
   14. SCROLL REVEAL
========================================= */

function initializeScrollReveal() {
    const elements = document.querySelectorAll(
        "section > .section-label, section > .section-title, " +
        ".office-description, .about-grid, .skill-card, " +
        ".project-card, .timeline-item, .education-card, .contact-grid"
    );

    document
        .querySelectorAll(".skill-card, .project-card, .timeline-item, .education-card")
        .forEach((element, index) => {
            element.style.setProperty(
                "--reveal-delay",
                `${(index % 4) * 90}ms`
            );
        });

    if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !("IntersectionObserver" in window)
    ) {
        elements.forEach(element => {
            element.classList.add("reveal", "active");
        });

        return;
    }

    elements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    });

    elements.forEach(element => {
        observer.observe(element);
    });
}

function initializeScrollProgress() {
    const progressBar = document.getElementById("scrollProgress");
    if (!progressBar) return;

    let updateScheduled = false;

    const updateProgress = () => {
        if (updateScheduled) return;

        updateScheduled = true;
        requestAnimationFrame(() => {
            const scrollableHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            const progress =
                scrollableHeight > 0
                    ? window.scrollY / scrollableHeight
                    : 0;

            progressBar.style.transform =
                `scaleX(${Math.min(1, Math.max(0, progress))})`;
            updateScheduled = false;
        });
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
}


/* =========================================
   15. SMOOTH SCROLL
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", function(event) {
            const targetId =
                this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target =
                document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });
});


/* =========================================
   16. SETTINGS MENU
========================================= */

function toggleSettings() {
    const menu =
        document.getElementById("settingsMenu");

    const button =
        document.getElementById("settingsBtn");

    if (!menu || !button) return;

    const isOpen =
        menu.classList.toggle("show");

    button.classList.toggle("active", isOpen);

    button.setAttribute(
        "aria-expanded",
        String(isOpen)
    );
}

document.addEventListener("click", event => {
    const wrapper =
        document.querySelector(".settings-wrapper");

    const menu =
        document.getElementById("settingsMenu");

    const button =
        document.getElementById("settingsBtn");

    if (!wrapper || !menu || !button) return;

    if (!wrapper.contains(event.target)) {
        menu.classList.remove("show");
        button.classList.remove("active");

        button.setAttribute(
            "aria-expanded",
            "false"
        );
    }
});


/* =========================================
   17. INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // LANGUAGE
    applyLanguage();

    // THEME
    initializeTheme();

    // FNAF OFFICE SYSTEMS
    renderVentControls();
    renderLightControls();
    renderMonitor();
    renderFlashlight();
    renderMask();
    renderMusicBox();

    updateOfficeStatus();

    // CCTV
    initializeCCTV();
    renderCameraInfo();

    // CLOCK
    updateClock();
    setInterval(updateClock, 1000);

    // SCROLL
    initializeScrollReveal();
    initializeScrollProgress();

    // PAGE
    document.body.style.overflowX = "hidden";

    console.log(
        "AKZ ARCHIVE // FNAF 2 SYSTEM INITIALIZED"
    );
});


/* =========================================
   FIVE NIGHTS AT MY PORTFOLIO
   AKZ ARCHIVE
   CERTIFICATE SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const certificatePage = document.querySelector(".certificate-page");

    // Stop jika bukan halaman sertifikat
    if (!certificatePage) return;


    /* =========================================
       1. CERTIFICATE CARD ANIMATION
    ========================================= */

    const certificateCards = document.querySelectorAll(".certificate-card");

    certificateCards.forEach((card, index) => {

        card.style.opacity = "0";
        card.style.transform = "translateY(25px)";

        setTimeout(() => {

            card.style.transition =
                "opacity .6s ease, transform .6s ease";

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }, 150 * (index + 1));

    });


    /* =========================================
       2. IMAGE ERROR HANDLING
    ========================================= */

    const certificateImages = document.querySelectorAll(
        ".certificate-image img"
    );

    certificateImages.forEach((image) => {

        image.addEventListener("error", function () {

            if (this.dataset.errorShown) return;

            this.dataset.errorShown = "true";
            this.style.display = "none";

            const errorMessage = document.createElement("div");

            errorMessage.textContent = "CERTIFICATE IMAGE NOT FOUND";

            errorMessage.style.color = "#ff5555";
            errorMessage.style.fontSize = "12px";
            errorMessage.style.textAlign = "center";
            errorMessage.style.padding = "20px";

            this.parentElement.appendChild(errorMessage);

        });

    });


    /* =========================================
       3. CERTIFICATE BUTTON EFFECT
    ========================================= */

    const certificateButtons = document.querySelectorAll(
        ".certificate-button"
    );

    certificateButtons.forEach((button) => {

        button.addEventListener("click", function () {

            this.style.opacity = "0.7";

            setTimeout(() => {
                this.style.opacity = "1";
            }, 250);

        });

    });


    /* =========================================
       4. DATABASE CONSOLE
    ========================================= */

    console.log("--------------------------------");
    console.log("AKZ ARCHIVE");
    console.log("CERTIFICATE DATABASE CONNECTED");
    console.log("TOTAL RECORDS:", certificateCards.length);
    console.log("SYSTEM STATUS: ONLINE");
    console.log("--------------------------------");

});
