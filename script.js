
/* =================================
   LUXURY BURGUNDY & GOLD THEME
================================= */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Georgia, serif;
    background:
        radial-gradient(circle at top, #67212f, transparent 65%),
        linear-gradient(135deg, #240810, #4a101e, #1b070e);
    color: #f5dfb0;
    min-height: 100vh;
    overflow-x: hidden;
}

button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    -webkit-tap-highlight-color: transparent;
}

/* GOLD PARTICLES */

.particles {
    position: fixed;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
    z-index: 0;
}

.particle {
    position: absolute;
    bottom: -40px;
    color: #e5bd72;
    animation: floatUp linear forwards;
    pointer-events: none;
}

@keyframes floatUp {
    from {
        transform: translateY(0) rotate(0);
        opacity: 0;
    }

    15% {
        opacity: 0.8;
    }

    to {
        transform: translateY(-110vh) rotate(360deg);
        opacity: 0;
    }
}

/* MUSIC BUTTON */

.music-btn {
    position: fixed;
    top: 15px;
    right: 15px;
    z-index: 100;
    padding: 11px 17px;
    border: 1px solid #c9a45d;
    border-radius: 30px;
    background: #35101b;
    color: #edce8d;
    box-shadow: 0 4px 20px #0005;
    font-size: 12px;
}

/* PAGE */

.page {
    display: none;
    position: relative;
    z-index: 1;
    width: 100%;
    min-height: 100vh;
    padding: 85px 20px 35px;
    align-items: center;
    justify-content: center;
}

.page.active {
    display: flex;
    animation: pageEnter 0.8s ease both;
}

@keyframes pageEnter {
    from {
        opacity: 0;
        transform: translateY(25px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* INTRO */

.content {
    width: 100%;
    max-width: 420px;
    text-align: center;
}

.top-label {
    color: #d8b66f;
    font-size: 10px;
    font-weight: bold;
    letter-spacing: 4px;
    margin-bottom: 22px;
}

.content h1 {
    font-family: Georgia, serif;
    color: #e8c47e;
    font-size: 50px;
    margin-bottom: 15px;
    text-shadow: 0 4px 20px #d7a74d44;
}

.intro-text {
    font-size: 14px;
    line-height: 1.9;
    color: #e1c9b2;
    max-width: 320px;
    margin: auto;
}

/* ENVELOPE */

.envelope-wrapper {
    width: 230px;
    height: 175px;
    margin: 45px auto 30px;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    perspective: 800px;
    position: relative;
    z-index: 2;
}

.envelope {
    width: 210px;
    height: 140px;
    position: relative;
    animation: floating 2s ease-in-out infinite;
}

@keyframes floating {
    50% {
        transform: translateY(-10px);
    }
}

.envelope-back {
    position: absolute;
    inset: 0;
    background: #702638;
    border: 1px solid #cba35e;
    border-radius: 7px;
}

.letter-paper {
    position: absolute;
    width: 175px;
    height: 115px;
    left: 17px;
    top: 5px;
    background: #f7edd8;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 12px;
    color: #79283b;
    font-family: Georgia, serif;
    font-size: 20px;
    border-radius: 5px;
    z-index: 2;
    transition: transform 0.8s ease;
}

.envelope-front {
    position: absolute;
    inset: 0;
    background: #8d3045;
    border: 1px solid #d9b36c;
    clip-path: polygon(0 0, 50% 60%, 100% 0, 100% 100%, 0 100%);
    border-radius: 0 0 7px 7px;
    z-index: 4;
}

.envelope-flap {
    position: absolute;
    inset: 0;
    background: #a34455;
    clip-path: polygon(0 0, 100% 0, 50% 65%);
    transform-origin: top;
    transition: transform 0.7s ease;
    z-index: 5;
}

.envelope-seal {
    position: absolute;
    top: 48%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: #f2d99e;
    font-size: 26px;
    z-index: 6;
}

.envelope.open .envelope-flap {
    transform: rotateX(180deg);
}

.envelope.open .letter-paper {
    transform: translateY(-75px);
}

/* BUTTON */

.main-btn {
    padding: 15px 32px;
    border-radius: 40px;
    color: #36101a;
    background: linear-gradient(
        135deg,
        #f4d58d,
        #c69b4d,
        #e8c77e
    );
    border: 1px solid #f7dfa9;
    font-weight: bold;
    font-size: 13px;
    box-shadow: 0 7px 25px #0005;
    transition: 0.3s;
    position: relative;
    z-index: 10;
}

.main-btn:active {
    transform: scale(0.95);
}

.hint {
    font-size: 11px;
    color: #d3b77f;
    margin-top: 20px;
}

/* LETTER CARD */

.letter-card,
.question-card,
.result-card {
    width: 100%;
    max-width: 450px;
    background: linear-gradient(145deg, #fff8e9, #f1e2c5);
    color: #54202c;
    padding: 35px 25px;
    border: 1px solid #d4ae68;
    border-radius: 18px;
    text-align: center;
    box-shadow: 0 15px 45px #0007;
    position: relative;
    z-index: 2;
}

.letter-card .top-label,
.question-card .top-label {
    color: #a47737;
}

.flower {
    font-size: 45px;
    margin-bottom: 15px;
}

.letter-card h2 {
    font-family: Georgia, serif;
    font-size: 34px;
    color: #78283b;
    margin-bottom: 25px;
}

.letter-content {
    text-align: left;
    font-size: 13px;
    line-height: 2;
    color: #694b42;
}

.letter-content p {
    margin-bottom: 17px;
}

.signature {
    text-align: left;
    line-height: 1.9;
    margin: 25px 0;
    color: #805d46;
    font-size: 13px;
}

.signature strong {
    color: #8b3045;
    font-family: Georgia, serif;
    font-size: 19px;
}

.letter-card .main-btn {
    margin-top: 5px;
}

/* QUESTION */

.big-heart {
    font-size: 55px;
    margin-bottom: 18px;
    animation: heartbeat 1.5s infinite;
}

@keyframes heartbeat {
    50% {
        transform: scale(1.15);
    }
}

.question-card h1 {
    font-family: Georgia, serif;
    font-size: 37px;
    color: #812c40;
    margin-bottom: 22px;
}

.question-text,
.question-card h3 {
    font-size: 13px;
    line-height: 1.9;
    font-weight: normal;
    margin-bottom: 20px;
    color: #735044;
}

.question-card h3 {
    color: #813147;
    font-weight: bold;
}

.answers {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 25px;
}

.answer {
    width: 100%;
    padding: 15px;
    border-radius: 35px;
    font-size: 13px;
    font-weight: bold;
    transition: 0.2s;
    position: relative;
    z-index: 10;
}

.answer:active {
    transform: scale(0.96);
}

.yes {
    background: linear-gradient(135deg, #8b3046, #591625);
    color: #ffe4ad;
    border: 1px solid #c9a15c;
}

.think {
    background: #e9d3a8;
    color: #633d25;
    border: 1px solid #c29b58;
}

.no {
    background: #e8ddd0;
    color: #674a45;
    border: 1px solid #d1c0aa;
}

.honest {
    font-size: 11px;
    color: #987653;
    margin-top: 25px;
}

/* RESULT */

.result-icon {
    font-size: 60px;
    margin-bottom: 18px;
    animation: heartbeat 1.5s infinite;
}

.result-card h1 {
    font-family: Georgia, serif;
    font-size: 35px;
    color: #812c40;
    margin-bottom: 18px;
}

.result-card > p {
    font-size: 13px;
    line-height: 1.8;
    color: #735044;
}

.answer-result {
    display: flex;
    flex-direction: column;
    gap: 10px;
    background: #efe0c5;
    border: 1px solid #d5b575;
    padding: 18px;
    border-radius: 12px;
    margin: 25px 0;
}

.answer-result small {
    color: #896b48;
}

.answer-result strong {
    color: #812c40;
    font-size: 15px;
}

.send-info {
    margin-bottom: 20px;
}

.send-btn {
    width: 100%;
    padding: 14px;
    margin-bottom: 12px;
    border-radius: 30px;
    color: white;
    font-weight: bold;
    font-size: 13px;
    position: relative;
    z-index: 10;
}

.whatsapp {
    background: #287c50;
}

.email {
    background: #70415e;
}

.replay-btn {
    background: transparent;
    color: #87364a;
    padding: 12px;
    margin-top: 10px;
    font-size: 13px;
    position: relative;
    z-index: 10;
}

.footer {
    margin-top: 20px;
    font-size: 11px !important;
    color: #987653 !important;
}

/* MOBILE */

@media (max-width: 380px) {
    .content h1 {
        font-size: 40px;
    }

    .question-card h1 {
        font-size: 30px;
    }

    .letter-card,
    .question-card,
    .result-card {
        padding: 27px 19px;
    }
}
