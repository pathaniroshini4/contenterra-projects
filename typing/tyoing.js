/* Mahabharata Speed Typing Test - Game Engine */

// --- MAHABHARATA QUOTES DATABASE ---
const MAHABHARATA_QUOTES = [
    {
        text: "You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions.",
        author: "Lord Krishna (Bhagavad Gita)"
    },
    {
        text: "Perform your duty and abandon all attachment to success or failure. Such evenness of mind is called yoga.",
        author: "Lord Krishna (Bhagavad Gita)"
    },
    {
        text: "Whatever action a great person performs, common people follow. Whatever standards they set, the world pursues.",
        author: "Lord Krishna (Bhagavad Gita)"
    },
    {
        text: "A person is made by their belief. As they believe, so they are.",
        author: "Lord Krishna (Bhagavad Gita)"
    },
    {
        text: "The mind is restless and difficult to control, but it can be conquered through practice and detachment.",
        author: "Lord Krishna (Bhagavad Gita)"
    },
    {
        text: "Whenever righteousness declines and unrighteousness begins to rule, I manifest myself on earth.",
        author: "Lord Krishna (Bhagavad Gita)"
    },
    {
        text: "Delusion arises from anger, and the mind is bewildered by delusion. When the mind is bewildered, reasoning is destroyed.",
        author: "Lord Krishna (Bhagavad Gita)"
    },
    {
        text: "What is the greatest wonder? That, every single day, people die, yet the living think they are immortal.",
        author: "Yudhishthira (Yaksha Prashna)"
    },
    {
        text: "Dharma is the only friend that follows a person even after death; everything else perishes with the body.",
        author: "Yudhishthira (Yaksha Prashna)"
    },
    {
        text: "By anger, one cannot conquer anger; by non-anger, anger is conquered. By good, evil is conquered.",
        author: "Yudhishthira"
    },
    {
        text: "Speak the truth, speak what is pleasant. Do not speak unpleasant truth, and do not speak pleasant lies.",
        author: "Bhishma Pitamah"
    },
    {
        text: "There is no eye equal to that of knowledge, no tapah equal to truth, and no sorrow equal to attachment.",
        author: "Sage Vyasa"
    },
    {
        text: "Success comes to those who are disciplined, patient, and who refuse to give up in the face of adversity.",
        author: "Mahatma Vidura"
    },
    {
        text: "The tongue has no bones, but it can break a heart. Control your speech above all else.",
        author: "Mahatma Vidura"
    },
    {
        text: "An enemy who speaks sweet words is like a pit covered with grass; beware of those who flatter you.",
        author: "Mahatma Vidura"
    },
    {
        text: "Even if you are able to retaliate, do not take hostilities to heart. Remember the little good your enemies did.",
        author: "Lord Krishna"
    },
    {
        text: "A wise person should not grieve for what is past, nor be anxious for the future. The wise deal with the present.",
        author: "Mahatma Vidura"
    },
    {
        text: "Victory belongs to the righteous, for where there is righteousness, there is Krishna, and where there is Krishna, there is victory.",
        author: "Sanjaya"
    },
    {
        text: "The fire of anger consumes the one who harbors it before it harms the opponent.",
        author: "Bhishma Pitamah"
    },
    {
        text: "Knowledge is the greatest treasure, for it cannot be stolen, nor can it be shared by force, nor does it deplete.",
        author: "Mahatma Vidura"
    },
    {
        text: "Forgiveness is the strength of the weak and the ornament of the strong.",
        author: "Yudhishthira"
    },
    {
        text: "Dharma is not just a set of rules, it is the cosmic order that holds the universe together.",
        author: "Lord Krishna"
    },
    {
        text: "The soul is never born, nor does it ever die. It cannot be destroyed by weapons, nor burned by fire.",
        author: "Lord Krishna (Bhagavad Gita)"
    },
    {
        text: "Change is the law of the universe. What you think of as death is indeed the beginning of a new journey.",
        author: "Lord Krishna (Bhagavad Gita)"
    },
    {
        text: "One who sees inaction in action, and action in inaction, is wise among men.",
        author: "Lord Krishna (Bhagavad Gita)"
    },
    {
        text: "He who has control over his senses and mind is peaceful and free from the bondages of karma.",
        author: "Lord Krishna (Bhagavad Gita)"
    },
    {
        text: "A true friend is one who stands by you in times of adversity, when all others have abandoned you.",
        author: "Karna"
    },
    {
        text: "Do not let your pride blind you to the truth, for pride is the root cause of the downfall of empires.",
        author: "Bhishma Pitamah"
    },
    {
        text: "Wealth, family, and life are transient. Only dharma is permanent and stays with the soul forever.",
        author: "Yudhishthira (Yaksha Prashna)"
    },
    {
        text: "He who conquereth himself conquereth the whole world.",
        author: "Sage Vyasa"
    },
    {
        text: "Cruel words are like arrows shot from a bow; they cannot be recalled and they pierce the heart deeply.",
        author: "Draupadi"
    },
    {
        text: "True strength lies not in weapons, but in the resolve of the mind to uphold justice and righteousness.",
        author: "Arjuna"
    },
    {
        text: "Action should be performed for the sake of the action, not for personal gain or self-aggrandizement.",
        author: "Lord Krishna (Bhagavad Gita)"
    },
    {
        text: "A king's duty is to protect his subjects, even at the cost of his own life and happiness.",
        author: "Yudhishthira"
    },
    {
        text: "Peace can only be established when the ego is surrendered and the mind is aligned with the cosmic will.",
        author: "Lord Krishna"
    },
    {
        text: "He who has no attachments can never be hurt. To love without demanding is the ultimate freedom.",
        author: "Bhishma Pitamah"
    },
    {
        text: "This body is but a garment. The soul throws away worn-out garments and puts on new ones.",
        author: "Lord Krishna (Bhagavad Gita)"
    },
    {
        text: "Fear not what is not real, never was and never will be. What is real, always was and cannot be destroyed.",
        author: "Lord Krishna"
    },
    {
        text: "The scriptures are like a lamp to eyes blinded by ignorance, providing sight where there is only darkness.",
        author: "Mahatma Vidura"
    },
    {
        text: "Greed is the gate to hell. It destroys the intellect, wipes out shame, and drags a person into darkness.",
        author: "Yudhishthira"
    }
];

// --- APP STATE VARIABLES ---
let activeQuoteText = "";
let timerInterval = null;
let secondsElapsed = 0;
let isTimerRunning = false;
let errorsMade = 0;
let keysTypedTotal = 0;
let correctCharactersCount = 0;

// --- DOM ELEMENTS ---
const timerEl = document.getElementById("timer");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const quoteDisplay = document.getElementById("quoteDisplay");
const quoteAuthor = document.getElementById("quoteAuthor");
const quoteInput = document.getElementById("quoteInput");
const progressBar = document.getElementById("progressBar");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const resultContainer = document.getElementById("result");
const spinner = document.getElementById("spinner");

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
    // Load default quote
    loadNewQuote();

    // Event listeners
    quoteInput.addEventListener("input", handleTyping);
    submitBtn.addEventListener("click", checkSubmission);
    resetBtn.addEventListener("click", loadNewQuote);
});

// --- CORE FUNCTIONS ---

// Load a new random quote
function loadNewQuote() {
    // Show spinner
    spinner.classList.remove("id-spinner-hidden");
    quoteInput.disabled = true;

    // Reset statistics
    clearInterval(timerInterval);
    timerInterval = null;
    secondsElapsed = 0;
    isTimerRunning = false;
    errorsMade = 0;
    keysTypedTotal = 0;
    correctCharactersCount = 0;

    timerEl.innerHTML = `0 <small>s</small>`;
    wpmEl.innerHTML = `0 <small>WPM</small>`;
    accuracyEl.innerHTML = `100 <small>%</small>`;
    progressBar.style.width = `0%`;
    quoteInput.value = "";
    resultContainer.innerHTML = "";

    // Brief simulation delay for premium loaded feedback
    setTimeout(() => {
        // Fetch random quote
        const randomIndex = Math.floor(Math.random() * MAHABHARATA_QUOTES.length);
        const quoteObj = MAHABHARATA_QUOTES[randomIndex];
        activeQuoteText = quoteObj.text;

        // Render quote character-by-character
        quoteDisplay.innerHTML = "";
        activeQuoteText.split("").forEach((char, index) => {
            const charSpan = document.createElement("span");
            charSpan.classList.add("char-untyped");
            if (index === 0) {
                charSpan.classList.add("char-current"); // Put cursor at first character
            }
            charSpan.textContent = char;
            quoteDisplay.appendChild(charSpan);
        });

        quoteAuthor.textContent = `— ${quoteObj.author}`;
        quoteInput.disabled = false;
        spinner.classList.add("id-spinner-hidden");
        quoteInput.focus();
    }, 350);
}

// Timer management
function startTimer() {
    if (isTimerRunning) return;
    isTimerRunning = true;
    timerInterval = setInterval(() => {
        secondsElapsed++;
        timerEl.innerHTML = `${secondsElapsed} <small>s</small>`;
        
        // Live WPM calculation (based on typed correct letters)
        if (secondsElapsed > 0 && correctCharactersCount > 0) {
            const liveWpm = Math.round((correctCharactersCount / 5) / (secondsElapsed / 60));
            wpmEl.innerHTML = `${liveWpm} <small>WPM</small>`;
        }
    }, 1000);
}

// Live typing monitor
function handleTyping() {
    startTimer();
    
    const typedText = quoteInput.value;
    const charSpans = quoteDisplay.querySelectorAll("span");
    
    correctCharactersCount = 0;
    let errorsInCurrentInput = 0;

    // Track total keystrokes (only increments if typedText grows)
    if (typedText.length > keysTypedTotal) {
        keysTypedTotal = typedText.length;
    }

    charSpans.forEach((span, i) => {
        const expectedChar = activeQuoteText[i];
        const typedChar = typedText[i];

        // Reset class states
        span.classList.remove("char-correct", "char-incorrect", "char-untyped", "char-current");

        if (typedChar == null) {
            // Not typed yet
            span.classList.add("char-untyped");
            // Highlight upcoming cursor position
            if (i === typedText.length) {
                span.classList.add("char-current");
            }
        } else if (typedChar === expectedChar) {
            // Correct char matching (Case-sensitive check!)
            span.classList.add("char-correct");
            correctCharactersCount++;
        } else {
            // Incorrect char matching
            span.classList.add("char-incorrect");
            errorsInCurrentInput++;
        }
    });

    // Update Progress Bar
    const progressPercent = Math.min((typedText.length / activeQuoteText.length) * 100, 100);
    progressBar.style.width = `${progressPercent}%`;

    // Live Accuracy calculation (Correct typed chars / total typed length)
    if (typedText.length > 0) {
        const liveAccuracy = Math.round((correctCharactersCount / typedText.length) * 100);
        accuracyEl.innerHTML = `${liveAccuracy} <small>%</small>`;
    } else {
        accuracyEl.innerHTML = `100 <small>%</small>`;
    }
}

// Verify spelling matching on Submit click
function checkSubmission() {
    const typedText = quoteInput.value;
    
    // Stop the timer to hold results
    clearInterval(timerInterval);
    isTimerRunning = false;

    // Exact string comparison (case-sensitive)
    if (typedText === activeQuoteText) {
        // SUCCESS CASE
        quoteInput.disabled = true;
        
        // Final metric calculations
        const finalTime = Math.max(secondsElapsed, 1);
        const finalWpm = Math.round((activeQuoteText.length / 5) / (finalTime / 60));
        
        // Generate success message HTML with decorations
        resultContainer.innerHTML = `
            <div class="alert-box success">
                <div class="alert-icon-wrapper">👑</div>
                <div class="alert-content">
                    <span class="alert-title">Victory! You typed it correctly!</span>
                    <span class="alert-desc">
                        Your devotion and precision have earned you success. You completed the test in <strong>${finalTime} seconds</strong>.
                    </span>
                    <div class="results-metrics-grid">
                        <div class="metric-pill">
                            <span class="metric-pill-label">Speed</span>
                            <span class="metric-pill-val">${finalWpm} WPM</span>
                        </div>
                        <div class="metric-pill">
                            <span class="metric-pill-label">Time Taken</span>
                            <span class="metric-pill-val">${finalTime}s</span>
                        </div>
                        <div class="metric-pill">
                            <span class="metric-pill-label">Accuracy</span>
                            <span class="metric-pill-val">100%</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Scroll feedback panel into view
        resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
        // ERROR CASE - Continue test timer
        // Re-start timer if we aren't completely done yet
        if (typedText.length > 0) {
            isTimerRunning = false; // reset flag
            startTimer();
        }
        
        resultContainer.innerHTML = `
            <div class="alert-box error">
                <div class="alert-icon-wrapper">🛡️</div>
                <div class="alert-content">
                    <span class="alert-title">Spelling or Capitalization Mismatch</span>
                    <span class="alert-desc">
                        The typed characters do not match the quotation. Remember: <strong>capitalization matters</strong> (small letters must match small letters exactly). Keep adjusting your text below!
                    </span>
                </div>
            </div>
        `;
        
        // Scroll feedback panel into view
        resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}
