<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#fff0f5">
    <title>A Letter For You ❤️</title>
    
    <link rel="stylesheet" href="style.css">
    <script src="script.js" defer></script>
</head>

<body>
    
    <div class="particles" id="particles"></div>
    
    <audio id="music" loop>
        <source src="musik.mp3" type="audio/mpeg">
    </audio>
    
    <button id="musicBtn" class="music-btn">
        ♫ Music OFF
    </button>
    
    <!-- HALAMAN 1 -->
    <section class="page active" id="home">
        
        <div class="content">
            
            <div class="top-label">This is a special letter for kak bela</div>
            
            <h1>Hello, kakak Bela</h1>
            
            <p class="intro-text">
                Ini surat yang di buat sendiri khusus sangat khusus buat kak bela 
            </p>
            
            <div class="envelope-wrapper" id="envelope">
                <div class="envelope">
                    <div class="envelope-back"></div>
                    <div class="letter-paper">
                        <span>For You</span>
                        <span>♥</span>
                    </div>
                    <div class="envelope-front"></div>
                    <div class="envelope-flap"></div>
                    <div class="envelope-seal">♥</div>
                </div>
            </div>
            
            <button class="main-btn" id="openBtn">
                Open  ♡
            </button>
            
            <p class="hint">Tap the envelope to open it</p>
            
        </div>
        
    </section>
    
    
    <!-- HALAMAN 2 -->
    <section class="page" id="letterPage">
        
        <div class="letter-card">
            
            <div class="top-label">A LETTER FOR KAK BELA</div>
            
            <div class="flower">🌷</div>
            
            <h2>Dear You,</h2>
            
            <div class="letter-content">
                
                <p>Hai, mungkin ini bakal yah tidak di expect sih</p>
                
                <p>
                    Ini hasil buat sendiri yang bisa di bilang mendadak
                    tapi alhamdulillah berhasil dan ini dibuat khusus
                    buat kak bela doang 
                </p>
                
                <p>
                    Jujur aja pas kita setelah beberapa hari nge chat itu gua udah ada mulai rasa 
                    nah pas jalan pas bulan puasa itu sebetulnya disitu 
                    pengen nembak kak bela tapi jujur aja mulut nya gak bisa bergerak pas itu.
                </p>
                
                <p>
                    Yah gua tau pas itu SALAH BANGET ternyata gua balikan sama mantan gua
                    tapi gua udah gak mau lagi sama dia dan gua pengen punya cerita baru
                </p>
                
                <p>
                    Jujur aja gua suka sama lu itu karna seru, lucu, karna mungil nya itu jadi kaya 
                    lucu banget dan entah kenapa tiap ketemu di sekolah itu cantik terus gitu.
                </p>
                
                <p>
                    Aku nggak ingin membuatmu merasa terbebani.
                    Aku juga nggak meminta jawaban yang harus
                    menyenangkan hatiku.
                </p>
                
                <p>
                    Jadi kali ini serius banget aku bertanya dari kelompok 1
                </p>
                
                </div>
                
            <div class="signature">
                With apa yah,
                <br>
                <strong>Dari pelari kalcer</strong>
            </div>
            
            <button class="main-btn" id="continueBtn">
                Continue ♡
            </button>
            
        </div>
        
    </section>
    
    
    <!-- HALAMAN 3 -->
    <section class="page" id="questionPage">
        
        <div class="question-card">
            
            <div class="big-heart">💗</div>
            
            <div class="top-label">1 PERTANYAAN SERIUS KALI INI</div>
            
            <h1>Mau gak kak bela jadi cewek nya pelari kalcer ini?</h1>
            
            <div class="answers">
                
                <button class="answer yes" data-answer="Iya, ️mau">
                    mau
                </button>
                
                <button class="answer think" data-answer="pikir-pikir dulu deh">
                    Pikir-pikir dulu
                </button>
                
                <button class="answer no" data-answer="gak">
                    tidak
                </button>
                
            </div>
            
            <p class="honest">
                Whatever your answer is, I'll respect it.
            </p>
            
        </div>
        
    </section>
    
    
    <!-- HALAMAN 4 -->
    <section class="page" id="resultPage">
        
        <div class="result-card">
            
            <div class="result-icon">💌</div>
            
            <h1 id="resultTitle">Thank You!</h1>
            
            <p id="resultMessage"></p>
            
            <div class="answer-result">
                <small>Your answer:</small>
                <strong id="chosenAnswer"></strong>
            </div>
            
            <p class="send-info">
                Jawaban nya kirim langsung ke saya ya
            </p>
            
            <button class="send-btn whatsapp" id="whatsappBtn">
                Send via WhatsApp
            </button>
            
            <button class="replay-btn" id="replayBtn">
                Read Again ↺
            </button>
            
            <p class="footer">Made with love, just for you ♡</p>
            
        </div>
        
    </section>
    
</body>

</html>
