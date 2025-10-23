<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Philippine Corruption Watch - Breaking News & Analysis</title>
    <link href="https://fonts.googleapis.com/css2?family=Merriweather:wght@300;400;700;900&family=Open+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        :root {
            --primary-red: #C8102E;
            --dark-bg: #1a1a1a;
            --medium-gray: #2d2d2d;
            --light-gray: #f5f5f5;
            --text-dark: #222;
            --text-gray: #666;
            --border-color: #e0e0e0;
        }

        body {
            font-family: 'Open Sans', sans-serif;
            line-height: 1.6;
            color: var(--text-dark);
            background: #fff;
        }

        .top-bar {
            background: var(--dark-bg);
            color: #fff;
            padding: 0.5rem 0;
            font-size: 0.875rem;
            border-bottom: 3px solid var(--primary-red);
        }

        .top-bar-content {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 1rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .breaking-label {
            background: var(--primary-red);
            padding: 0.25rem 0.75rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
            font-size: 0.75rem;
        }

        .live-updates {
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }

        .live-dot {
            width: 8px;
            height: 8px;
            background: #ff0000;
            border-radius: 50%;
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.3; }
        }

        header {
            background: #fff;
            border-bottom: 1px solid var(--border-color);
            position: sticky;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 5px rgba(0,0,0,0.05);
        }

        .header-main {
            max-width: 1200px;
            margin: 0 auto;
            padding: 1.5rem 1rem;
            text-align: center;
        }

        .site-logo {
            font-family: 'Merriweather', serif;
            font-size: 2.5rem;
            font-weight: 900;
            color: var(--dark-bg);
            margin-bottom: 0.25rem;
            letter-spacing: -1px;
        }

        .site-tagline {
            font-size: 0.875rem;
            color: var(--text-gray);
            font-style: italic;
            border-top: 1px solid var(--border-color);
            border-bottom: 1px solid var(--border-color);
            padding: 0.5rem 0;
            margin-top: 0.5rem;
        }

        nav {
            background: var(--medium-gray);
        }

        .nav-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 1rem;
        }

        .nav-menu {
            display: flex;
            list-style: none;
            justify-content: center;
            gap: 0;
            flex-wrap: wrap;
        }

        .nav-menu a {
            display: block;
            color: #fff;
            text-decoration: none;
            padding: 1rem 1.5rem;
            font-weight: 600;
            font-size: 0.875rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            transition: background 0.3s;
        }

        .nav-menu a:hover,
        .nav-menu a.active {
            background: var(--primary-red);
        }

        .hero {
            background: linear-gradient(135deg, var(--dark-bg) 0%, var(--medium-gray) 100%);
            color: #fff;
            padding: 3rem 0;
            position: relative;
        }

        .hero-content {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 1rem;
        }

        .hero-label {
            color: var(--primary-red);
            font-weight: 700;
            text-transform: uppercase;
            font-size: 0.875rem;
            letter-spacing: 1px;
            margin-bottom: 1rem;
        }

        .hero h1 {
            font-family: 'Merriweather', serif;
            font-size: 3rem;
            font-weight: 900;
            line-height: 1.2;
            margin-bottom: 1rem;
        }

        .hero-meta {
            display: flex;
            gap: 1.5rem;
            font-size: 0.875rem;
            color: rgba(255,255,255,0.8);
            margin-bottom: 1rem;
            flex-wrap: wrap;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 3rem 1rem;
        }

        .section-header {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 2rem;
            padding-bottom: 1rem;
            border-bottom: 3px solid var(--primary-red);
            flex-wrap: wrap;
        }

        .section-header h2 {
            font-family: 'Merriweather', serif;
            font-size: 2rem;
            font-weight: 900;
            text-transform: uppercase;
        }

        .section-label {
            background: var(--primary-red);
            color: #fff;
            padding: 0.25rem 0.75rem;
            font-size: 0.75rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        .news-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
            gap: 2rem;
            margin: 2rem 0;
        }

        .news-card {
            border: 1px solid var(--border-color);
            background: #fff;
            transition: transform 0.3s, box-shadow 0.3s;
            cursor: pointer;
        }

        .news-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }

        .news-image {
            width: 100%;
            height: 220px;
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 4rem;
        }

        .news-category {
            position: absolute;
            top: 1rem;
            left: 1rem;
            background: var(--primary-red);
            color: #fff;
            padding: 0.25rem 0.75rem;
            font-size: 0.75rem;
            font-weight: 700;
            text-transform: uppercase;
        }

        .news-content {
            padding: 1.5rem;
        }

        .news-title {
            font-family: 'Merriweather', serif;
            font-size: 1.25rem;
            font-weight: 700;
            line-height: 1.3;
            margin-bottom: 0.75rem;
        }

        .news-excerpt {
            color: var(--text-gray);
            font-size: 0.9375rem;
            margin-bottom: 1rem;
            line-height: 1.6;
        }

        .news-meta {
            display: flex;
            justify-content: space-between;
            font-size: 0.8125rem;
            color: var(--text-gray);
            padding-top: 1rem;
            border-top: 1px solid var(--border-color);
        }

        .timeline {
            position: relative;
            padding: 2rem 0;
        }

        .timeline::before {
            content: '';
            position: absolute;
            left: 30px;
            top: 0;
            bottom: 0;
            width: 3px;
            background: var(--primary-red);
        }

        .timeline-item {
            position: relative;
            padding-left: 80px;
            margin-bottom: 3rem;
        }

        .timeline-marker {
            position: absolute;
            left: 18px;
            top: 0;
            width: 25px;
            height: 25px;
            border-radius: 50%;
            background: var(--primary-red);
            border: 4px solid #fff;
            box-shadow: 0 0 0 3px var(--primary-red);
        }

        .timeline-content {
            background: #fff;
            border: 1px solid var(--border-color);
            padding: 1.5rem;
        }

        .timeline-date {
            font-weight: 700;
            color: var(--primary-red);
            font-size: 0.875rem;
            margin-bottom: 0.5rem;
            text-transform: uppercase;
        }

        .timeline-content h3 {
            font-family: 'Merriweather', serif;
            font-size: 1.25rem;
            margin-bottom: 0.75rem;
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
            margin: 2rem 0;
        }

        .stat-box {
            background: var(--dark-bg);
            color: #fff;
            padding: 2rem;
            text-align: center;
            border-left: 4px solid var(--primary-red);
        }

        .stat-number {
            font-size: 3rem;
            font-weight: 900;
            font-family: 'Merriweather', serif;
            color: var(--primary-red);
            margin-bottom: 0.5rem;
        }

        .stat-label {
            font-size: 0.875rem;
            text-transform: uppercase;
            letter-spacing: 1px;
            font-weight: 600;
        }

        .quiz-container {
            background: var(--light-gray);
            border: 3px solid var(--primary-red);
            padding: 2rem;
            margin: 3rem 0;
        }

        .quiz-header {
            text-align: center;
            margin-bottom: 2rem;
        }

        .quiz-header h2 {
            font-family: 'Merriweather', serif;
            font-size: 2rem;
            font-weight: 900;
            margin-bottom: 0.5rem;
        }

        .quiz-intro {
            color: var(--text-gray);
            max-width: 600px;
            margin: 0 auto;
        }

        .quiz-question {
            background: #fff;
            padding: 2rem;
            margin-bottom: 1.5rem;
            border-left: 4px solid var(--primary-red);
            display: none;
        }

        .quiz-question.active {
            display: block;
            animation: slideIn 0.4s ease;
        }

        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateX(-20px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }

        .question-number {
            font-size: 0.875rem;
            color: var(--primary-red);
            font-weight: 700;
            text-transform: uppercase;
            margin-bottom: 0.5rem;
        }

        .question-text {
            font-family: 'Merriweather', serif;
            font-size: 1.25rem;
            font-weight: 700;
            margin-bottom: 1.5rem;
            line-height: 1.4;
        }

        .quiz-options {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }

        .quiz-option {
            background: var(--light-gray);
            border: 2px solid var(--border-color);
            padding: 1rem 1.5rem;
            cursor: pointer;
            transition: all 0.3s;
            font-size: 1rem;
            text-align: left;
        }

        .quiz-option:hover {
            border-color: var(--primary-red);
            background: #fff;
        }

        .quiz-option.selected {
            background: var(--primary-red);
            color: #fff;
            border-color: var(--primary-red);
        }

        .quiz-option.correct {
            background: #28a745;
            color: #fff;
            border-color: #28a745;
        }

        .quiz-option.incorrect {
            background: #dc3545;
            color: #fff;
            border-color: #dc3545;
        }

        .quiz-navigation {
            display: flex;
            justify-content: space-between;
            margin-top: 2rem;
            gap: 1rem;
        }

        .quiz-btn {
            background: var(--dark-bg);
            color: #fff;
            border: none;
            padding: 1rem 2rem;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            text-transform: uppercase;
            letter-spacing: 1px;
            transition: background 0.3s;
        }

        .quiz-btn:hover {
            background: var(--primary-red);
        }

        .quiz-btn:disabled {
            background: #ccc;
            cursor: not-allowed;
        }

        .quiz-result {
            display: none;
            text-align: center;
            padding: 3rem;
        }

        .quiz-result.active {
            display: block;
            animation: slideIn 0.4s ease;
        }

        .result-score {
            font-size: 4rem;
            font-weight: 900;
            color: var(--primary-red);
            font-family: 'Merriweather', serif;
            margin: 1rem 0;
        }

        .result-message {
            font-size: 1.5rem;
            font-family: 'Merriweather', serif;
            margin-bottom: 1rem;
        }

        .result-feedback {
            color: var(--text-gray);
            max-width: 500px;
            margin: 0 auto 2rem;
        }

        footer {
            background: var(--dark-bg);
            color: #fff;
            padding: 3rem 0 1rem;
            border-top: 3px solid var(--primary-red);
        }

        .footer-content {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 1rem;
            text-align: center;
        }

        .footer-links {
            display: flex;
            justify-content: center;
            gap: 2rem;
            margin-bottom: 2rem;
            flex-wrap: wrap;
        }

        .footer-links a {
            color: #fff;
            text-decoration: none;
            font-size: 0.875rem;
            text-transform: uppercase;
            font-weight: 600;
        }

        .footer-links a:hover {
            color: var(--primary-red);
        }

        .copyright {
            padding-top: 2rem;
            border-top: 1px solid rgba(255,255,255,0.1);
            font-size: 0.875rem;
            color: rgba(255,255,255,0.6);
        }

        @media (max-width: 768px) {
            .hero h1 {
                font-size: 2rem;
            }
            .news-grid {
                grid-template-columns: 1fr;
            }
            .timeline::before {
                left: 15px;
            }
            .timeline-marker {
                left: 3px;
            }
            .timeline-item {
                padding-left: 50px;
            }
        }
    </style>
</head>
<body>
    <div class="top-bar">
        <div class="top-bar-content">
            <div class="live-updates">
                <span class="live-dot"></span>
                <span>LIVE UPDATES</span>
            </div>
            <span class="breaking-label">BREAKING NEWS</span>
        </div>
    </div>

    <header>
        <div class="header-main">
            <h1 class="site-logo">CORRUPTION WATCH</h1>
            <p class="site-tagline">Truth, Transparency, Accountability</p>
        </div>
        <nav>
            <div class="nav-container">
                <ul class="nav-menu">
                    <li><a href="#hero" class="active">Home</a></li>
                    <li><a href="#latest-news">Latest</a></li>
                    <li><a href="#major-cases">Major Cases</a></li>
                    <li><a href="#statistics">Statistics</a></li>
                    <li><a href="#quiz">Quiz</a></li>
                    <li><a href="#resources">Resources</a></li>
                </ul>
            </div>
        </nav>
    </header>

    <main>
        <section id="hero" class="hero">
            <div class="hero-content">
                <div class="hero-label">SPECIAL REPORT</div>
                <h1>Understanding Corruption in the Philippines</h1>
                <div class="hero-meta">
                    <span>📅 Updated Today</span>
                    <span>✍️ Investigative Team</span>
                    <span>⏱️ 15 min read</span>
                </div>
                <p style="font-size: 1.125rem; margin-top: 1rem; line-height: 1.7;">
                    Comprehensive coverage of corruption cases, statistics, and anti-corruption efforts across the Philippines.
                </p>
            </div>
        </section>

        <section id="latest-news" class="container">
            <div class="section-header">
                <span class="section-label">Latest</span>
                <h2>Breaking Stories</h2>
            </div>

            <div class="news-grid">
                <div class="news-card">
                    <div class="news-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
                        <div class="news-category">Investigation</div>
                        📊
                    </div>
                    <div class="news-content">
                        <h3 class="news-title">PDAF Scam: The Pork Barrel Scandal</h3>
                        <p class="news-excerpt">₱10 billion in congressional funds misused through fake NGOs and ghost projects between 2013-2016.</p>
                        <div class="news-meta">
                            <span>Oct 23, 2025</span>
                            <span>5 min read</span>
                        </div>
                    </div>
                </div>

                <div class="news-card">
                    <div class="news-image" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
                        <div class="news-category">Analysis</div>
                        🏥
                    </div>
                    <div class="news-content">
                        <h3 class="news-title">PhilHealth Fraud: ₱15B Lost</h3>
                        <p class="news-excerpt">Systematic fraud within PhilHealth involving fraudulent claims and fake dialysis treatments.</p>
                        <div class="news-meta">
                            <span>Oct 22, 2025</span>
                            <span>8 min read</span>
                        </div>
                    </div>
                </div>

                <div class="news-card">
                    <div class="news-image" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
                        <div class="news-category">Transparency</div>
                        🔍
                    </div>
                    <div class="news-content">
                        <h3 class="news-title">Transparency Initiatives</h3>
                        <ul style="margin: 1rem 0; padding-left: 1.5rem; color: var(--text-gray); line-height: 1.8;">
                            <li>Full Disclosure Policy</li>
                            <li>Open Data Philippines</li>
                            <li>Freedom of Information</li>
                            <li>Citizen Participatory Audit</li>
                        </ul>
                    </div>
                </div>

                <div class="news-card">
                    <div class="news-image" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);">
                        <div class="news-category">Learn</div>
                        📚
                    </div>
                    <div class="news-content">
                        <h3 class="news-title">Educational Resources</h3>
                        <ul style="margin: 1rem 0; padding-left: 1.5rem; color: var(--text-gray); line-height: 1.8;">
                            <li>Anti-Corruption Curricula</li>
                            <li>Public Awareness Campaigns</li>
                            <li>Transparency International PH</li>
                            <li>Civil Society Organizations</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <footer>
        <div class="footer-content">
            <div class="footer-links">
                <a href="#hero">Home</a>
                <a href="#latest-news">Latest News</a>
                <a href="#major-cases">Major Cases</a>
                <a href="#statistics">Statistics</a>
                <a href="#quiz">Quiz</a>
                <a href="#resources">Resources</a>
            </div>
            <div class="copyright">
                <p>&copy; 2025 Philippine Corruption Watch. All rights reserved.</p>
                <p>Educational and informational purposes only.</p>
            </div>
        </div>
    </footer>

    <script>
        let currentQuestion = 1;
        let score = 0;
        let answers = {};

        document.querySelectorAll('.quiz-option').forEach(option => {
            option.addEventListener('click', function() {
                const question = this.closest('.quiz-question');
                const questionNum = question.dataset.question;
                
                question.querySelectorAll('.quiz-option').forEach(opt => {
                    opt.classList.remove('selected');
                });
                
                this.classList.add('selected');
                answers[questionNum] = this.dataset.answer;
                document.getElementById('nextBtn').disabled = false;
            });
        });

        function nextQuestion() {
            if (currentQuestion < 5) {
                document.querySelector(`[data-question="${currentQuestion}"]`).classList.remove('active');
                currentQuestion++;
                document.querySelector(`[data-question="${currentQuestion}"]`).classList.add('active');
                
                document.getElementById('prevBtn').disabled = false;
                document.getElementById('nextBtn').disabled = !answers[currentQuestion];
                
                if (currentQuestion === 5 && answers[currentQuestion]) {
                    document.getElementById('nextBtn').textContent = 'Finish Quiz';
                    document.getElementById('nextBtn').onclick = finishQuiz;
                }
            }
        }

        function previousQuestion() {
            if (currentQuestion > 1) {
                document.querySelector(`[data-question="${currentQuestion}"]`).classList.remove('active');
                currentQuestion--;
                document.querySelector(`[data-question="${currentQuestion}"]`).classList.add('active');
                
                document.getElementById('prevBtn').disabled = currentQuestion === 1;
                document.getElementById('nextBtn').disabled = false;
                document.getElementById('nextBtn').textContent = 'Next →';
                document.getElementById('nextBtn').onclick = nextQuestion;
            }
        }

        function finishQuiz() {
            score = Object.values(answers).filter(answer => answer === 'correct').length;
            
            document.querySelectorAll('.quiz-question').forEach(q => q.classList.remove('active'));
            
            const resultDiv = document.querySelector('.quiz-result');
            resultDiv.classList.add('active');
            
            document.getElementById('finalScore').textContent = `${score}/5`;
            
            let feedback = '';
            if (score === 5) {
                feedback = '🎉 Perfect score! You\'re extremely knowledgeable about corruption issues in the Philippines. Share this awareness with others!';
            } else if (score >= 3) {
                feedback = '👏 Good job! You have a solid understanding of corruption issues. Keep staying informed and engaged!';
            } else {
                feedback = '📚 Keep learning! Understanding corruption is the first step to fighting it. Review the information and try again!';
            }
            document.getElementById('resultFeedback').textContent = feedback;
            
            document.querySelector('.quiz-navigation').style.display = 'none';
            
            document.querySelectorAll('.quiz-question').forEach(question => {
                const selectedOption = question.querySelector('.quiz-option.selected');
                const correctOption = question.querySelector('[data-answer="correct"]');
                
                if (selectedOption) {
                    if (selectedOption.dataset.answer === 'correct') {
                        selectedOption.classList.add('correct');
                    } else {
                        selectedOption.classList.add('incorrect');
                        correctOption.classList.add('correct');
                    }
                } else {
                    correctOption.classList.add('correct');
                }
            });
        }

        function restartQuiz() {
            currentQuestion = 1;
            score = 0;
            answers = {};
            
            document.querySelectorAll('.quiz-option').forEach(option => {
                option.classList.remove('selected', 'correct', 'incorrect');
            });
            
            document.querySelector('.quiz-result').classList.remove('active');
            document.querySelector(`[data-question="1"]`).classList.add('active');
            
            document.querySelector('.quiz-navigation').style.display = 'flex';
            document.getElementById('prevBtn').disabled = true;
            document.getElementById('nextBtn').disabled = true;
            document.getElementById('nextBtn').textContent = 'Next →';
            document.getElementById('nextBtn').onclick = nextQuestion;
        }

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    
                    document.querySelectorAll('.nav-menu a').forEach(link => {
                        link.classList.remove('active');
                    });
                    this.classList.add('active');
                }
            });
        });

        let sections = document.querySelectorAll('section[id]');
        let navLinks = document.querySelectorAll('.nav-menu a');

        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollY >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').slice(1) === current) {
                    link.classList.add('active');
                }
            });
        });

        let hasAnimated = false;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !hasAnimated) {
                    hasAnimated = true;
                    animateStats();
                }
            });
        }, { threshold: 0.5 });

        const statsSection = document.querySelector('#statistics');
        if (statsSection) {
            observer.observe(statsSection);
        }

        function animateStats() {
            document.querySelectorAll('.stat-number').forEach(stat => {
                const targetNumber = parseInt(stat.textContent);
                if (isNaN(targetNumber)) return;
                
                let currentNumber = 0;
                const increment = targetNumber / 50;
                
                const timer = setInterval(() => {
                    currentNumber += increment;
                    if (currentNumber >= targetNumber) {
                        currentNumber = targetNumber;
                        clearInterval(timer);
                    }
                    stat.textContent = Math.floor(currentNumber);
                }, 30);
            });
        }

        console.log('Philippine Corruption Watch - Ready! 🇵🇭');
    </script>
</body>
</html><div class="news-category">Progress</div>
                        ✅
                    </div>
                    <div class="news-content">
                        <h3 class="news-title">Anti-Corruption Reforms Show Results</h3>
                        <p class="news-excerpt">Digital services and oversight bodies reducing corruption opportunities across sectors.</p>
                        <div class="news-meta">
                            <span>Oct 21, 2025</span>
                            <span>6 min read</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="major-cases" class="container">
            <div class="section-header">
                <span class="section-label">Timeline</span>
                <h2>Major Corruption Cases</h2>
            </div>

            <div class="timeline">
                <div class="timeline-item">
                    <div class="timeline-marker"></div>
                    <div class="timeline-content">
                        <div class="timeline-date">2013-2016</div>
                        <h3>PDAF Scam</h3>
                        <p>Misuse of congressional funds through fake NGOs. Multiple senators and congressmen implicated in channeling funds meant for development projects.</p>
                    </div>
                </div>

                <div class="timeline-item">
                    <div class="timeline-marker"></div>
                    <div class="timeline-content">
                        <div class="timeline-date">2015</div>
                        <h3>Mamasapano Clash Investigation</h3>
                        <p>Investigation revealed command responsibility issues leading to 44 police officers' deaths, highlighting government accountability problems.</p>
                    </div>
                </div>

                <div class="timeline-item">
                    <div class="timeline-marker"></div>
                    <div class="timeline-content">
                        <div class="timeline-date">2019-2020</div>
                        <h3>PhilHealth Fraud</h3>
                        <p>Systematic fraud involving billions through fraudulent claims and "ghost dialysis" treatments exposed by whistleblowers.</p>
                    </div>
                </div>
            </div>
        </section>

        <section id="statistics" class="container">
            <div class="section-header">
                <span class="section-label">Data</span>
                <h2>By The Numbers</h2>
            </div>

            <div class="stats-grid">
                <div class="stat-box">
                    <div class="stat-number">117</div>
                    <div class="stat-label">CPI Rank (2023)</div>
                    <p style="font-size: 0.8125rem; margin-top: 0.5rem; opacity: 0.8;">Out of 180 countries</p>
                </div>
                <div class="stat-box">
                    <div class="stat-number">33</div>
                    <div class="stat-label">CPI Score (2023)</div>
                    <p style="font-size: 0.8125rem; margin-top: 0.5rem; opacity: 0.8;">0 = corrupt, 100 = clean</p>
                </div>
                <div class="stat-box">
                    <div class="stat-number">15</div>
                    <div class="stat-label">₱15B+ PhilHealth</div>
                    <p style="font-size: 0.8125rem; margin-top: 0.5rem; opacity: 0.8;">Amount lost</p>
                </div>
                <div class="stat-box">
                    <div class="stat-number">10</div>
                    <div class="stat-label">₱10B PDAF Scam</div>
                    <p style="font-size: 0.8125rem; margin-top: 0.5rem; opacity: 0.8;">Total involved</p>
                </div>
            </div>
        </section>

        <section id="quiz" class="container">
            <div class="quiz-container">
                <div class="quiz-header">
                    <h2>📝 Test Your Knowledge</h2>
                    <p class="quiz-intro">How much do you know about corruption in the Philippines? Take this quiz!</p>
                </div>

                <div id="quizContent">
                    <div class="quiz-question active" data-question="1">
                        <div class="question-number">Question 1 of 5</div>
                        <div class="question-text">What does PDAF stand for?</div>
                        <div class="quiz-options">
                            <div class="quiz-option" data-answer="wrong">Philippine Development Allocation Fund</div>
                            <div class="quiz-option" data-answer="correct">Priority Development Assistance Fund</div>
                            <div class="quiz-option" data-answer="wrong">Public Development Action Fund</div>
                            <div class="quiz-option" data-answer="wrong">Presidential Development Aid Fund</div>
                        </div>
                    </div>

                    <div class="quiz-question" data-question="2">
                        <div class="question-number">Question 2 of 5</div>
                        <div class="question-text">How much was lost in the PhilHealth fraud scandal?</div>
                        <div class="quiz-options">
                            <div class="quiz-option" data-answer="wrong">₱5 billion</div>
                            <div class="quiz-option" data-answer="correct">₱15 billion+</div>
                            <div class="quiz-option" data-answer="wrong">₱25 billion</div>
                            <div class="quiz-option" data-answer="wrong">₱50 billion</div>
                        </div>
                    </div>

                    <div class="quiz-question" data-question="3">
                        <div class="question-number">Question 3 of 5</div>
                        <div class="question-text">Which body investigates corruption cases?</div>
                        <div class="quiz-options">
                            <div class="quiz-option" data-answer="wrong">Department of Justice</div>
                            <div class="quiz-option" data-answer="correct">Office of the Ombudsman</div>
                            <div class="quiz-option" data-answer="wrong">Supreme Court</div>
                            <div class="quiz-option" data-answer="wrong">Commission on Elections</div>
                        </div>
                    </div>

                    <div class="quiz-question" data-question="4">
                        <div class="question-number">Question 4 of 5</div>
                        <div class="question-text">What was the Philippines' CPI score in 2023?</div>
                        <div class="quiz-options">
                            <div class="quiz-option" data-answer="wrong">25</div>
                            <div class="quiz-option" data-answer="correct">33</div>
                            <div class="quiz-option" data-answer="wrong">45</div>
                            <div class="quiz-option" data-answer="wrong">50</div>
                        </div>
                    </div>

                    <div class="quiz-question" data-question="5">
                        <div class="question-number">Question 5 of 5</div>
                        <div class="question-text">What is the special anti-graft court called?</div>
                        <div class="quiz-options">
                            <div class="quiz-option" data-answer="wrong">Court of Appeals</div>
                            <div class="quiz-option" data-answer="correct">Sandiganbayan</div>
                            <div class="quiz-option" data-answer="wrong">Regional Trial Court</div>
                            <div class="quiz-option" data-answer="wrong">Metropolitan Trial Court</div>
                        </div>
                    </div>

                    <div class="quiz-result">
                        <h2 class="result-message">🎉 Quiz Complete!</h2>
                        <div class="result-score" id="finalScore">0/5</div>
                        <p class="result-feedback" id="resultFeedback"></p>
                        <button class="quiz-btn" onclick="restartQuiz()">Take Quiz Again</button>
                    </div>
                </div>

                <div class="quiz-navigation">
                    <button class="quiz-btn" id="prevBtn" onclick="previousQuestion()" disabled>← Previous</button>
                    <button class="quiz-btn" id="nextBtn" onclick="nextQuestion()" disabled>Next →</button>
                </div>
            </div>
        </section>

        <section id="resources" class="container">
            <div class="section-header">
                <span class="section-label">Take Action</span>
                <h2>Resources & Reporting</h2>
            </div>

            <div class="news-grid">
                <div class="news-card">
                    <div class="news-image" style="background: linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%);">
                        <div class="news-category">Report</div>
                        📞
                    </div>
                    <div class="news-content">
                        <h3 class="news-title">Report Corruption</h3>
                        <ul style="margin: 1rem 0; padding-left: 1.5rem; color: var(--text-gray); line-height: 1.8;">
                            <li>Ombudsman: 8-924-9936</li>
                            <li>Sandiganbayan: (02) 8-455-2870</li>
                            <li>COA Hotline: 8-951-4985</li>
                        </ul>
                    </div>
                </div>

                <div class="news-card">
                    <div class="news-image" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
                        