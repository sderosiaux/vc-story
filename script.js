// Main Application Class
class VCStoryApp {
    constructor() {
        this.currentRole = 'engineer';
        this.sections = document.querySelectorAll('.section');
        this.progressBar = document.querySelector('.progress-fill');
        this.healthScore = 0;
        this.maxHealthScore = 21; // Total weight of all checklist items
        
        this.init();
    }
    
    init() {
        this.setupRoleToggle();
        this.setupScrollTracking();
        this.setupHealthChecklist();
        this.setupPathSelection();
        this.setupEasterEgg();
        this.setupDownloadFunctionality();
        this.setupShareFunctionality();
        this.setupIntersectionObserver();
        this.setupSmoothScrolling();
        
        // Initialize role-specific content
        this.showRoleSpecificContent();
        
        // Add some personality
        this.addRandomizedAnimationDelays();
        
        console.log('🚀 VC Story loaded. Ready to destroy some startup dreams!');
    }
    
    // Role Toggle System
    setupRoleToggle() {
        const roleButtons = document.querySelectorAll('.role-btn');
        
        roleButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const newRole = e.target.dataset.role;
                
                if (newRole !== this.currentRole) {
                    this.currentRole = newRole;
                    
                    // Update button states
                    roleButtons.forEach(b => b.classList.remove('active'));
                    e.target.classList.add('active');
                    
                    // Show role-specific content
                    this.showRoleSpecificContent();
                    
                    // Add a fun effect
                    this.triggerRoleChangeEffect();
                }
            });
        });
    }
    
    showRoleSpecificContent() {
        const allRoleContent = document.querySelectorAll('.role-specific');
        
        allRoleContent.forEach(element => {
            element.classList.remove('active');
            
            if (element.classList.contains(this.currentRole)) {
                element.classList.add('active');
            }
        });
    }
    
    triggerRoleChangeEffect() {
        // Create a brief pulse effect across the page
        document.body.style.transform = 'scale(1.002)';
        document.body.style.transition = 'transform 0.2s ease-out';
        
        setTimeout(() => {
            document.body.style.transform = 'scale(1)';
            setTimeout(() => {
                document.body.style.transition = '';
            }, 200);
        }, 100);
        
        // Log role change for fun
        const roleMessages = {
            engineer: '🔧 Engineer mode activated. Let\'s see if your startup is worth joining.',
            founder: '👑 Founder mode activated. Time for some harsh truths.',
            advisor: '🎓 Advisor mode activated. Ready to give some tough love.'
        };
        
        console.log(roleMessages[this.currentRole]);
    }
    
    // Scroll Tracking and Progress
    setupScrollTracking() {
        let ticking = false;
        
        const updateProgress = () => {
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = window.pageYOffset;
            const progress = (scrolled / scrollHeight) * 100;
            
            this.progressBar.style.width = `${Math.min(progress, 100)}%`;
            ticking = false;
        };
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateProgress);
                ticking = true;
            }
        });
        
        // Initial progress
        updateProgress();
    }
    
    // Intersection Observer for Animations
    setupIntersectionObserver() {
        const observerOptions = {
            root: null,
            rootMargin: '-10% 0px -10% 0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    this.triggerSectionAnimations(entry.target);
                    
                    // Add some sparkle effects for key sections
                    if (['welcome', 'hiring-cliff', 'zombie-startups'].includes(entry.target.id)) {
                        this.createSparkleEffect(entry.target);
                    }
                }
            });
        }, observerOptions);
        
        this.sections.forEach(section => {
            observer.observe(section);
        });
    }
    
    triggerSectionAnimations(section) {
        const sectionId = section.id;
        
        switch(sectionId) {
            case 'hiring-cliff':
                this.animateHiringChart();
                break;
            case 'ai-teams':
                this.animateTeamEvolution();
                break;
            case 'vc-drug':
                this.animateVCFunnel();
                break;
            case 'bridge-trap':
                this.animateBridgeCollapse();
                break;
            case 'zombie-startups':
                this.animateZombieSlack();
                break;
            case 'solo-founders':
                this.animateSoloFounder();
                break;
            case 'equity-reality':
                this.animateEquityReality();
                break;
        }
    }
    
    animateHiringChart() {
        const bars = document.querySelectorAll('.bar-fill');
        bars.forEach((bar, index) => {
            setTimeout(() => {
                bar.style.animationPlayState = 'running';
            }, index * 300);
        });
    }
    
    animateTeamEvolution() {
        const afterTeam = document.querySelector('.team-after .avatar-grid');
        if (afterTeam) {
            setTimeout(() => {
                afterTeam.style.animation = 'shrinkTeam 2s ease-out forwards';
            }, 1000);
        }
    }
    
    animateVCFunnel() {
        const stages = document.querySelectorAll('.funnel-stage');
        stages.forEach((stage, index) => {
            setTimeout(() => {
                stage.style.transform = 'translateX(0)';
                stage.style.opacity = '1';
            }, index * 200);
        });
    }
    
    animateBridgeCollapse() {
        const bridge = document.querySelector('.bridge-deck');
        const engineer = document.querySelector('.engineer-walking');
        const cracks = document.querySelector('.bridge-cracks');
        
        if (bridge && engineer && cracks) {
            setTimeout(() => {
                bridge.style.animation = 'bridgeCrack 3s ease-out forwards';
                engineer.style.animation = 'walkAndFall 4s ease-out forwards';
                cracks.style.animation = 'crackGrow 1.5s ease-out 2s forwards';
            }, 500);
        }
    }
    
    animateZombieSlack() {
        const messages = document.querySelectorAll('#zombie-startups .message');
        messages.forEach((message, index) => {
            setTimeout(() => {
                message.style.opacity = '1';
            }, index * 1000);
        });
    }
    
    animateSoloFounder() {
        const arms = document.querySelectorAll('.arm');
        arms.forEach((arm, index) => {
            setTimeout(() => {
                arm.style.opacity = '1';
                arm.style.transform = 'scale(1) translateY(0)';
            }, index * 200);
        });
    }
    
    animateEquityReality() {
        const pieChart = document.querySelector('.pie-chart');
        if (pieChart) {
            setTimeout(() => {
                pieChart.style.animation = 'pieChartSpin 2s ease-out forwards';
            }, 500);
        }
    }
    
    // Health Checklist Functionality
    setupHealthChecklist() {
        const checkboxes = document.querySelectorAll('#startup-checklist .checkbox');
        const scoreDisplay = document.querySelector('.score-number');
        const scoreMeanings = document.querySelectorAll('.score-meaning');
        
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                this.calculateHealthScore();
                this.updateHealthDisplay();
            });
        });
    }
    
    calculateHealthScore() {
        const checkboxes = document.querySelectorAll('#startup-checklist .checkbox:checked');
        this.healthScore = 0;
        
        checkboxes.forEach(checkbox => {
            const weight = parseInt(checkbox.closest('.checklist-item').dataset.weight);
            this.healthScore += weight;
        });
    }
    
    updateHealthDisplay() {
        const scoreDisplay = document.querySelector('.score-number');
        const scoreMeanings = document.querySelectorAll('.score-meaning');
        
        // Animate score change
        this.animateScoreChange(scoreDisplay, this.healthScore);
        
        // Update interpretation
        scoreMeanings.forEach(meaning => meaning.classList.remove('active'));
        
        if (this.healthScore >= 15) {
            document.querySelector('[data-score="healthy"]').classList.add('active');
        } else if (this.healthScore >= 8) {
            document.querySelector('[data-score="concerning"]').classList.add('active');
        } else {
            document.querySelector('[data-score="danger"]').classList.add('active');
        }
        
        // Add some personality based on score
        if (this.healthScore === 0) {
            console.log('😬 Yikes. You might want to update that resume...');
        } else if (this.healthScore >= 18) {
            console.log('🚀 Unicorn alert! This startup might actually make it.');
        } else if (this.healthScore <= 5) {
            console.log('☠️ RIP. This startup is deader than my NFT portfolio.');
        }
    }
    
    animateScoreChange(element, targetScore) {
        const currentScore = parseInt(element.textContent) || 0;
        const duration = 600;
        const steps = Math.abs(targetScore - currentScore);
        const stepDuration = duration / Math.max(steps, 1);
        
        let currentValue = currentScore;
        const increment = targetScore > currentScore ? 1 : -1;
        
        const updateScore = () => {
            if (currentValue !== targetScore) {
                currentValue += increment;
                element.textContent = currentValue;
                setTimeout(updateScore, stepDuration);
            }
        };
        
        updateScore();
    }
    
    // Path Selection in Default Alive Section
    setupPathSelection() {
        const paths = document.querySelectorAll('.path');
        const pathDetails = document.querySelector('.path-details');
        const detailContents = document.querySelectorAll('.detail-content');
        
        paths.forEach(path => {
            path.addEventListener('click', () => {
                const pathType = path.dataset.path;
                
                // Update active path
                paths.forEach(p => p.classList.remove('active'));
                path.classList.add('active');
                
                // Show corresponding details
                detailContents.forEach(content => content.classList.remove('active'));
                const targetContent = document.querySelector(`[data-path="${pathType}"]`);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
                
                // Add some personality
                const pathMessages = {
                    raise: '💰 Optimistic! Hope you have that 300% growth ready.',
                    bootstrap: '🛠️ Smart choice. Bootstrap gang rise up!',
                    acquire: '🏢 Strategic thinking. Sometimes the best exit is through the door.',
                    fold: '🪦 Honest choice. Better to fail fast than fail slow.'
                };
                
                console.log(pathMessages[pathType]);
            });
        });
    }
    
    // Easter Egg Functionality
    setupEasterEgg() {
        const eggTrigger = document.getElementById('easter-egg-trigger');
        const eggModal = document.getElementById('easter-egg-modal');
        const modalClose = document.querySelector('.modal-close');
        
        let clickCount = 0;
        
        eggTrigger.addEventListener('click', () => {
            clickCount++;
            
            if (clickCount === 1) {
                console.log('🥚 Keep clicking...');
            } else if (clickCount === 3) {
                eggModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
        
        modalClose.addEventListener('click', () => {
            eggModal.classList.remove('active');
            document.body.style.overflow = '';
            clickCount = 0;
        });
        
        // Close on outside click
        eggModal.addEventListener('click', (e) => {
            if (e.target === eggModal) {
                eggModal.classList.remove('active');
                document.body.style.overflow = '';
                clickCount = 0;
            }
        });
    }
    
    // Download Functionality
    setupDownloadFunctionality() {
        const downloadBtn = document.getElementById('download-checklist');
        
        downloadBtn.addEventListener('click', () => {
            const checklist = this.generateStartupChecklist();
            this.downloadFile('startup-health-checklist.txt', checklist);
            
            // Add some visual feedback
            downloadBtn.textContent = '✅ Downloaded!';
            downloadBtn.style.background = '#00d084';
            
            setTimeout(() => {
                downloadBtn.textContent = '📋 Download the Startup Health Checklist';
                downloadBtn.style.background = '';
            }, 2000);
        });
    }
    
    generateStartupChecklist() {
        return `
STARTUP HEALTH CHECKLIST
========================

Your Role: ${this.currentRole.toUpperCase()}
Generated: ${new Date().toLocaleDateString()}

CRITICAL QUESTIONS TO ASK:
□ When was the last funding round? (Red flag: >18 months ago)
□ Is the company profitable? (Default alive > default dead)
□ How big is the team? (Growing team without revenue growth = problem)
□ What's the ARR per FTE? (Under $200k = trouble, Over $400k = promising)
□ Is there a bridge round happening? (8% success rate - plan accordingly)
□ Do I understand the cap table? (Liquidation preferences will crush dreams)

STARTUP HEALTH INDICATORS:

🚀 HEALTHY (Score: 15-21)
- Recent funding or profitability
- Growing efficiently 
- Clear path forward
- Strong fundamentals

⚠️ CONCERNING (Score: 8-14)
- Mixed signals
- Some red flags
- Need more information
- Proceed with caution

☠️ DANGER (Score: 0-7)
- Multiple red flags
- High risk situation
- Consider other options
- Update your resume

THE FOUR PATHS:

💰 RAISE AGAIN
- Need 300% YoY growth
- AI story is essential
- 18+ month process
- Extremely competitive

🛠️ BOOTSTRAP
- Cut burn to zero
- Focus on revenue
- Eliminate non-essential roles
- Build profitability muscle

🏢 GET ACQUIRED
- Find strategic buyers
- Highlight unique assets
- Build relationships early
- Be realistic about valuation

🪦 FOLD GRACEFULLY
- Return remaining money
- Help team find roles
- Plan your next move
- Sometimes the smartest choice

REMEMBER:
${this.currentRole === 'engineer' ? `
- Your skills matter more than ever
- Learn AI tools (everyone else is)
- Join profitable companies
- Ask about ARR per FTE before joining
- Negotiate salary over equity
` : this.currentRole === 'founder' ? `
- Default alive is the new default dead
- Focus on revenue per employee
- AI isn't optional anymore
- Smaller teams, bigger outcomes
- Have honest conversations with your team
` : `
- Push for profitability conversations
- Help identify acquisition opportunities
- Be honest about funding prospects
- Support graceful exits when needed
`}

The game didn't end. It got smarter.

---
Generated by: It's Not 2021 Anymore
Data sources: Carta, First Round, collective startup trauma
`.trim();
    }
    
    downloadFile(filename, content) {
        const blob = new Blob([content], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }
    
    // Share Functionality
    setupShareFunctionality() {
        const shareButtons = document.querySelectorAll('.share-btn');
        
        shareButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const platform = btn.dataset.platform;
                this.shareContent(platform);
            });
        });
    }
    
    shareContent(platform) {
        const url = window.location.href;
        const title = "It's Not 2021 Anymore - The Real Story of VC-Backed Startups";
        const description = "An honest, interactive exploration of how the startup world changed from 2021 to 2025. Brutal truths for engineers, founders, and advisors.";
        
        const shareUrls = {
            twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}&hashtags=startups,vc,2025`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
            email: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(description + '\n\n' + url)}`
        };
        
        if (shareUrls[platform]) {
            window.open(shareUrls[platform], '_blank', 'width=600,height=400');
        }
    }
    
    // Smooth Scrolling Setup
    setupSmoothScrolling() {
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowDown':
                case ' ':
                    e.preventDefault();
                    this.scrollToNextSection();
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    this.scrollToPrevSection();
                    break;
                case 'Home':
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    break;
                case 'End':
                    e.preventDefault();
                    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                    break;
            }
        });
    }
    
    scrollToNextSection() {
        const currentScrollY = window.pageYOffset;
        const nextSection = Array.from(this.sections).find(section => 
            section.offsetTop > currentScrollY + 100
        );
        
        if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    scrollToPrevSection() {
        const currentScrollY = window.pageYOffset;
        const prevSection = Array.from(this.sections).reverse().find(section => 
            section.offsetTop < currentScrollY - 100
        );
        
        if (prevSection) {
            prevSection.scrollIntoView({ behavior: 'smooth' });
        }
    }
    
    // Sparkle Effects
    createSparkleEffect(element) {
        const rect = element.getBoundingClientRect();
        const sparkleCount = 8;
        
        for (let i = 0; i < sparkleCount; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle-particle';
            sparkle.style.cssText = `
                position: fixed;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top + Math.random() * rect.height}px;
                width: 4px;
                height: 4px;
                background: linear-gradient(45deg, #fff, #00d084, #0066ff);
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                animation: sparkleFloat 2s ease-out forwards;
                animation-delay: ${i * 0.2}s;
            `;
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                if (document.body.contains(sparkle)) {
                    document.body.removeChild(sparkle);
                }
            }, 2500);
        }
    }

    // Add Some Personality
    addRandomizedAnimationDelays() {
        const animatedElements = document.querySelectorAll('.requirement, .sign, .copilot');
        
        animatedElements.forEach((element, index) => {
            const randomDelay = Math.random() * 0.5; // 0 to 0.5 seconds
            element.style.animationDelay = `${randomDelay + (index * 0.1)}s`;
        });
    }
    
    // Performance monitoring
    trackPerformance() {
        if ('performance' in window && 'PerformanceObserver' in window) {
            const observer = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    if (entry.entryType === 'largest-contentful-paint') {
                        console.log('LCP:', entry.startTime);
                    }
                    if (entry.entryType === 'cumulative-layout-shift') {
                        console.log('CLS:', entry.value);
                    }
                });
            });
            
            observer.observe({ entryTypes: ['largest-contentful-paint', 'cumulative-layout-shift'] });
        }
    }
}

// Utility Functions
class AnimationUtils {
    static easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }
    
    static easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }
    
    static animateValue(element, start, end, duration, suffix = '') {
        const startTime = performance.now();
        
        const updateValue = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = AnimationUtils.easeOutCubic(progress);
            
            const currentValue = Math.round(start + (end - start) * easedProgress);
            element.textContent = currentValue.toLocaleString() + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(updateValue);
            }
        };
        
        requestAnimationFrame(updateValue);
    }
    
    static createParticleEffect(element, particleCount = 10) {
        const rect = element.getBoundingClientRect();
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
                width: 4px;
                height: 4px;
                background: #0066ff;
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                animation: particleExplode 1s ease-out forwards;
            `;
            
            const angle = (i / particleCount) * 2 * Math.PI;
            const velocity = 50 + Math.random() * 50;
            
            particle.style.setProperty('--dx', `${Math.cos(angle) * velocity}px`);
            particle.style.setProperty('--dy', `${Math.sin(angle) * velocity}px`);
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                document.body.removeChild(particle);
            }, 1000);
        }
    }
}

// Add particle explosion animation
const particleCSS = document.createElement('style');
particleCSS.textContent = `
    @keyframes particleExplode {
        from {
            transform: translate(0, 0);
            opacity: 1;
        }
        to {
            transform: translate(var(--dx), var(--dy));
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleCSS);

// Fun Console Messages
const consoleMessages = [
    '🚀 Welcome to the startup reality check!',
    '💸 Hope you enjoyed the funding party while it lasted.',
    '🤖 AI copilots are the new humans. Deal with it.',
    '🪦 RIP to all the bridge rounds that went nowhere.',
    '📊 ARR per FTE is the only metric that matters now.',
    '🔮 2025: The year everyone pretended to pivot to AI.',
    '💼 Update your LinkedIn. You\'re going to need it.',
    '🎯 Built for engineers, founders, and advisors in denial.',
    '📈 Growth at any cost → Growth at all costs (but profitable)',
    '🏴‍☠️ Yarrr! Here be startup zombies!'
];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    new VCStoryApp();
    
    // Fun console message
    const randomMessage = consoleMessages[Math.floor(Math.random() * consoleMessages.length)];
    console.log(randomMessage);
    
    // Easter egg: Konami code
    let konamiCode = [];
    const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA
    
    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.keyCode);
        konamiCode = konamiCode.slice(-10);
        
        if (konamiCode.join(',') === konamiSequence.join(',')) {
            document.body.style.animation = 'rainbow 2s ease-in-out infinite';
            console.log('🌈 KONAMI CODE ACTIVATED! You have unlocked rainbow mode!');
            
            setTimeout(() => {
                document.body.style.animation = '';
            }, 10000);
        }
    });
});

// Add rainbow animation for Konami code
const rainbowCSS = document.createElement('style');
rainbowCSS.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        25% { filter: hue-rotate(90deg); }
        50% { filter: hue-rotate(180deg); }
        75% { filter: hue-rotate(270deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowCSS);

// Performance optimization: Reduce animations on low-end devices
if (navigator.hardwareConcurrency <= 2 || navigator.deviceMemory <= 4) {
    document.documentElement.style.setProperty('--transition-base', '0.1s');
    document.documentElement.style.setProperty('--transition-slow', '0.2s');
    console.log('🐌 Low-end device detected. Animations optimized for performance.');
}