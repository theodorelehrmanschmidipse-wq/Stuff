// Game State
const gameState = {
    currentLevel: 0,
    currentChallenge: 0,
    score: 0,
    playerLevel: 1,
    completedLevels: []
};

// Level Definitions
const levels = [
    {
        id: 0,
        title: "Password Security 101",
        icon: "🔐",
        description: "Learn the fundamentals of strong password creation and management",
        challenges: [
            {
                type: "multiple-choice",
                question: "Which of the following is the STRONGEST password?",
                description: "A strong password is crucial for protecting your accounts. Let's test your knowledge!",
                options: [
                    "password123",
                    "MyDog2024",
                    "Tr0ub4dor&3",
                    "correct horse battery staple"
                ],
                correct: 3,
                explanation: "The passphrase 'correct horse battery staple' is the strongest because it's long, memorable, and hard to crack. Length matters more than complexity! The XKCD comic famously illustrated this concept. Avoid common words with simple substitutions like 'Tr0ub4dor&3' - they're easier to crack than you think."
            },
            {
                type: "multiple-choice",
                question: "What is the BEST practice for managing multiple passwords?",
                description: "You have accounts on dozens of websites. How should you manage your passwords?",
                options: [
                    "Use the same strong password everywhere",
                    "Write them all down in a notebook",
                    "Use a password manager with a strong master password",
                    "Use variations of the same password (e.g., Facebook123, Twitter123)"
                ],
                correct: 2,
                explanation: "A password manager is the best solution! It generates and stores unique, strong passwords for each site. You only need to remember one strong master password. Reusing passwords is dangerous - if one site is breached, all your accounts are at risk."
            },
            {
                type: "input",
                question: "A website requires: 8+ characters, 1 uppercase, 1 lowercase, 1 number, 1 special character. Which meets ALL requirements?",
                description: "Type the number of the correct answer (1-4):",
                options: [
                    "1. SecurePass",
                    "2. secure123!",
                    "3. SECURE123!",
                    "4. SecurePass123!"
                ],
                correct: "4",
                explanation: "Option 4 'SecurePass123!' meets all requirements: 8+ characters ✓, uppercase (S,P) ✓, lowercase (ecure,ass) ✓, number (123) ✓, special character (!) ✓. Option 1 lacks numbers and special chars. Option 2 lacks uppercase. Option 3 lacks lowercase."
            }
        ]
    },
    {
        id: 1,
        title: "Phishing Detection",
        icon: "🎣",
        description: "Identify and avoid phishing attacks and social engineering",
        challenges: [
            {
                type: "multiple-choice",
                question: "You receive an email from 'security@paypa1.com' saying your account is locked. What should you do?",
                description: "The email looks official and urgent. It asks you to click a link to verify your account.",
                options: [
                    "Click the link immediately to secure your account",
                    "Reply to the email asking for more information",
                    "Delete the email and go directly to PayPal's official website",
                    "Forward it to all your contacts to warn them"
                ],
                correct: 2,
                explanation: "This is a phishing attempt! Notice the domain is 'paypa1.com' (with a number 1 instead of letter l). Never click links in suspicious emails. Always navigate directly to the official website by typing the URL yourself or using a trusted bookmark. Legitimate companies won't ask for sensitive info via email."
            },
            {
                type: "multiple-choice",
                question: "Which of these is a RED FLAG for a phishing email?",
                description: "Learn to spot the warning signs of phishing attempts.",
                options: [
                    "Personalized greeting using your name",
                    "Urgent language demanding immediate action",
                    "Professional logo and formatting",
                    "Sent during business hours"
                ],
                correct: 1,
                explanation: "Urgent language creating panic is a classic phishing tactic! Scammers want you to act quickly without thinking. Other red flags include: spelling errors, suspicious sender addresses, requests for sensitive information, and unexpected attachments. Always slow down and verify before acting on urgent requests."
            },
            {
                type: "multiple-choice",
                question: "Your 'bank' calls asking to verify your account number. What's the safest response?",
                description: "The caller ID shows your bank's name. They sound professional and know your name.",
                options: [
                    "Provide the information since they called you",
                    "Ask them to verify their identity first",
                    "Hang up and call your bank's official number",
                    "Give partial information to test if they're real"
                ],
                correct: 2,
                explanation: "Always hang up and call back using the official number! Caller ID can be spoofed easily. Real banks won't call asking for sensitive information. This is called 'vishing' (voice phishing). Never trust incoming calls requesting personal data - always initiate the call yourself using verified contact information."
            }
        ]
    },
    {
        id: 2,
        title: "Network Security Basics",
        icon: "🌐",
        description: "Understand secure network practices and Wi-Fi safety",
        challenges: [
            {
                type: "multiple-choice",
                question: "You're at a coffee shop. Which Wi-Fi network is SAFEST to use?",
                description: "You need to check your email while getting coffee.",
                options: [
                    "Free public Wi-Fi with no password",
                    "The coffee shop's password-protected Wi-Fi",
                    "Your phone's mobile hotspot with VPN",
                    "Any network - they're all equally safe"
                ],
                correct: 2,
                explanation: "Your mobile hotspot with VPN is the safest option! Public Wi-Fi (even password-protected) can be monitored by attackers. A VPN encrypts your traffic, making it unreadable to eavesdroppers. Mobile data is more secure than public Wi-Fi. If you must use public Wi-Fi, always use a VPN."
            },
            {
                type: "multiple-choice",
                question: "What does HTTPS in a website URL indicate?",
                description: "You're about to enter your credit card on a website. The URL starts with 'https://'",
                options: [
                    "The website is definitely safe and trustworthy",
                    "Your connection to the website is encrypted",
                    "The website has been verified by the government",
                    "The website loads faster than HTTP"
                ],
                correct: 1,
                explanation: "HTTPS means your connection is encrypted - data sent between you and the website is scrambled. However, it doesn't guarantee the site is trustworthy! Phishing sites can also use HTTPS. Always check the full URL and look for other trust indicators. HTTPS protects data in transit but doesn't verify the site's legitimacy."
            },
            {
                type: "multiple-choice",
                question: "What is the purpose of a firewall?",
                description: "Understanding basic security tools is essential for protecting your devices.",
                options: [
                    "To make your computer run faster",
                    "To block unauthorized network access",
                    "To delete viruses from your computer",
                    "To encrypt your hard drive"
                ],
                correct: 1,
                explanation: "A firewall monitors and controls incoming and outgoing network traffic based on security rules. It acts as a barrier between trusted internal networks and untrusted external networks (like the internet). Think of it as a security guard checking who can enter or leave your network. It's your first line of defense against network-based attacks."
            }
        ]
    },
    {
        id: 3,
        title: "Social Engineering Defense",
        icon: "🎭",
        description: "Recognize and defend against manipulation tactics",
        challenges: [
            {
                type: "multiple-choice",
                question: "Someone claiming to be IT support asks for your password to 'fix an issue'. What do you do?",
                description: "They sound convincing and mention a real problem you've been having.",
                options: [
                    "Give them the password to get the issue fixed",
                    "Give them a fake password to test if they're real",
                    "Refuse and report to your actual IT department",
                    "Ask them to come to your desk in person"
                ],
                correct: 2,
                explanation: "Never give your password to anyone - even IT! Legitimate IT staff never need your password. This is social engineering - manipulating people into breaking security procedures. Always verify through official channels. Report suspicious requests immediately. Real IT can reset passwords without knowing your current one."
            },
            {
                type: "multiple-choice",
                question: "You find a USB drive in the parking lot labeled 'Executive Salaries 2024'. What should you do?",
                description: "It looks interesting and you're curious about the contents.",
                options: [
                    "Plug it into your work computer to see what's on it",
                    "Plug it into your personal computer instead",
                    "Report it to security without plugging it in",
                    "Take it home to check it safely later"
                ],
                correct: 2,
                explanation: "This is a classic 'USB drop' attack! Attackers leave infected USB drives hoping curiosity will lead someone to plug them in. Once connected, malware can install automatically. Never plug in unknown USB drives - they could contain malware, ransomware, or keyloggers. Report found devices to security. Curiosity is the attacker's weapon here!"
            },
            {
                type: "multiple-choice",
                question: "What is 'pretexting' in social engineering?",
                description: "Understanding attack techniques helps you recognize them.",
                options: [
                    "Sending fake text messages",
                    "Creating a fabricated scenario to obtain information",
                    "Testing security before an attack",
                    "Encrypting messages before sending"
                ],
                correct: 1,
                explanation: "Pretexting is creating a fake scenario or identity to trick victims into sharing information. For example, pretending to be from the bank, IT support, or a delivery company. Attackers research targets to make their pretext believable. Always verify identities through official channels, not through information the caller provides. Be skeptical of unsolicited requests!"
            }
        ]
    },
    {
        id: 4,
        title: "Data Privacy & Ethics",
        icon: "🔒",
        description: "Learn about responsible data handling and privacy rights",
        challenges: [
            {
                type: "multiple-choice",
                question: "You discover a security vulnerability in a company's website. What's the ETHICAL approach?",
                description: "You found a bug that exposes user data. What should you do?",
                options: [
                    "Post about it on social media to warn users",
                    "Exploit it to prove how serious it is",
                    "Report it privately to the company through responsible disclosure",
                    "Ignore it - it's not your problem"
                ],
                correct: 2,
                explanation: "Responsible disclosure is the ethical approach! Contact the company privately, give them time to fix it, then optionally publish details after it's patched. This protects users while helping improve security. Public disclosure before a fix puts users at risk. Exploiting it is illegal and unethical. Ignoring it leaves users vulnerable. Ethical hackers help make the internet safer!"
            },
            {
                type: "multiple-choice",
                question: "Which principle is MOST important in ethical hacking?",
                description: "Ethical hackers follow strict principles to ensure their work is legal and beneficial.",
                options: [
                    "Finding as many vulnerabilities as possible",
                    "Getting explicit permission before testing",
                    "Using the most advanced tools available",
                    "Working as quickly as possible"
                ],
                correct: 1,
                explanation: "Permission is paramount! Without explicit authorization, hacking is illegal - even with good intentions. Ethical hackers always get written permission, define scope clearly, and follow rules of engagement. This distinguishes white hat hackers from criminals. Always work within legal boundaries and respect privacy. 'Ethical' means following both legal and moral guidelines."
            },
            {
                type: "multiple-choice",
                question: "What should you do if you accidentally access someone else's private data?",
                description: "While testing a system with permission, you accidentally see confidential user information.",
                options: [
                    "Document everything you saw for your report",
                    "Immediately stop, document only that it happened, and report it",
                    "Continue testing since you have permission",
                    "Delete the data to protect the users"
                ],
                correct: 1,
                explanation: "Stop immediately and report the incident! Even with testing permission, accessing private data beyond your scope is serious. Document that it happened (not the actual data), notify relevant parties, and follow their guidance. Don't continue accessing it, don't save it, and don't delete it (that could be tampering). Respect privacy boundaries even during authorized testing. Ethics matter!"
            }
        ]
    }
];

// Game Controller
const game = {
    init() {
        this.loadGameState();
        this.renderLevelSelect();
        this.updateStats();
    },

    loadGameState() {
        const saved = localStorage.getItem('cyberguard-save');
        if (saved) {
            const data = JSON.parse(saved);
            gameState.score = data.score || 0;
            gameState.playerLevel = data.playerLevel || 1;
            gameState.completedLevels = data.completedLevels || [];
        }
    },

    saveGameState() {
        localStorage.setItem('cyberguard-save', JSON.stringify({
            score: gameState.score,
            playerLevel: gameState.playerLevel,
            completedLevels: gameState.completedLevels
        }));
    },

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    },

    showMainMenu() {
        this.showScreen('main-menu');
        this.updateStats();
    },

    startGame() {
        this.showLevelSelect();
    },

    showLevelSelect() {
        this.renderLevelSelect();
        this.showScreen('level-select');
    },

    renderLevelSelect() {
        const container = document.getElementById('levels-container');
        container.innerHTML = '';

        levels.forEach((level, index) => {
            const isLocked = index > 0 && !gameState.completedLevels.includes(index - 1);
            const isCompleted = gameState.completedLevels.includes(index);

            const card = document.createElement('div');
            card.className = `level-card ${isLocked ? 'locked' : ''} ${isCompleted ? 'completed' : ''}`;
            
            if (!isLocked) {
                card.onclick = () => this.startLevel(index);
            }

            card.innerHTML = `
                <div class="level-icon">${level.icon}</div>
                <div class="level-title">${level.title}</div>
                <div class="level-description">${level.description}</div>
                <div class="level-status">
                    ${isLocked ? '🔒 Locked' : isCompleted ? '✅ Completed' : '▶️ Start'}
                </div>
            `;

            container.appendChild(card);
        });
    },

    startLevel(levelIndex) {
        gameState.currentLevel = levelIndex;
        gameState.currentChallenge = 0;
        this.showChallenge();
    },

    showChallenge() {
        const level = levels[gameState.currentLevel];
        const challenge = level.challenges[gameState.currentChallenge];
        
        document.getElementById('current-level-title').textContent = level.title;
        this.updateProgress();
        
        const content = document.getElementById('challenge-content');
        content.innerHTML = `
            <div class="challenge-description">${challenge.description}</div>
            <div class="challenge-question">
                <strong>Question ${gameState.currentChallenge + 1}/${level.challenges.length}:</strong><br>
                ${challenge.question}
            </div>
            ${this.renderChallengeInput(challenge)}
        `;

        this.showScreen('game-screen');
    },

    renderChallengeInput(challenge) {
        if (challenge.type === 'multiple-choice') {
            return `
                <div class="challenge-options">
                    ${challenge.options.map((option, index) => `
                        <button class="option-btn" onclick="game.submitAnswer(${index})">
                            ${option}
                        </button>
                    `).join('')}
                </div>
            `;
        } else if (challenge.type === 'input') {
            return `
                <div class="input-challenge">
                    ${challenge.options ? challenge.options.map(opt => `<div>${opt}</div>`).join('') : ''}
                    <input type="text" id="answer-input" placeholder="Enter your answer...">
                    <button class="btn btn-primary" onclick="game.submitTextAnswer()">Submit Answer</button>
                </div>
            `;
        }
    },

    submitAnswer(answerIndex) {
        const level = levels[gameState.currentLevel];
        const challenge = level.challenges[gameState.currentChallenge];
        const isCorrect = answerIndex === challenge.correct;
        
        this.showResult(isCorrect, challenge.explanation);
    },

    submitTextAnswer() {
        const input = document.getElementById('answer-input');
        const answer = input.value.trim();
        const level = levels[gameState.currentLevel];
        const challenge = level.challenges[gameState.currentChallenge];
        const isCorrect = answer.toLowerCase() === challenge.correct.toLowerCase();
        
        this.showResult(isCorrect, challenge.explanation);
    },

    showResult(isCorrect, explanation) {
        const title = document.getElementById('result-title');
        const message = document.getElementById('result-message');
        const explanationDiv = document.getElementById('result-explanation');

        if (isCorrect) {
            title.textContent = '✅ Correct!';
            title.className = 'success';
            message.textContent = 'Great job! You\'re learning fast.';
            gameState.score += 100;
            this.updateStats();
        } else {
            title.textContent = '❌ Not Quite';
            title.className = 'failure';
            message.textContent = 'Don\'t worry, learning from mistakes makes you stronger!';
        }

        explanationDiv.innerHTML = `
            <h4>📚 Explanation:</h4>
            <p>${explanation}</p>
        `;

        this.showScreen('result-screen');
        this.saveGameState();
    },

    nextChallenge() {
        const level = levels[gameState.currentLevel];
        gameState.currentChallenge++;

        if (gameState.currentChallenge >= level.challenges.length) {
            this.completeLevel();
        } else {
            this.showChallenge();
        }
    },

    completeLevel() {
        if (!gameState.completedLevels.includes(gameState.currentLevel)) {
            gameState.completedLevels.push(gameState.currentLevel);
            gameState.playerLevel = Math.max(gameState.playerLevel, gameState.currentLevel + 2);
            gameState.score += 500; // Bonus for completing level
        }
        
        this.saveGameState();
        this.showLevelComplete();
    },

    showLevelComplete() {
        const level = levels[gameState.currentLevel];
        const title = document.getElementById('result-title');
        const message = document.getElementById('result-message');
        const explanationDiv = document.getElementById('result-explanation');

        title.textContent = '🎉 Level Complete!';
        title.className = 'success';
        message.textContent = `You've mastered ${level.title}!`;
        
        const nextLevel = levels[gameState.currentLevel + 1];
        explanationDiv.innerHTML = `
            <h4>🏆 Congratulations!</h4>
            <p>You've earned 500 bonus points for completing this level.</p>
            ${nextLevel ? `<p>Next up: <strong>${nextLevel.title}</strong> - ${nextLevel.description}</p>` : '<p>You\'ve completed all available levels! You\'re a cybersecurity expert!</p>'}
        `;

        this.showScreen('result-screen');
        this.updateStats();
    },

    updateProgress() {
        const level = levels[gameState.currentLevel];
        const progress = ((gameState.currentChallenge) / level.challenges.length) * 100;
        document.getElementById('progress-fill').style.width = progress + '%';
    },

    updateStats() {
        document.getElementById('player-level').textContent = gameState.playerLevel;
        document.getElementById('player-score').textContent = gameState.score;
    }
};

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    game.init();
});

