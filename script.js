// ==========================================
// DOM MASTERY - Interactive JavaScript
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    initNavigation();
    initScrollAnimations();
    initSelectingDemos();
    initEventsDemo();
    initBubblingDemo();
    initDelegationDemo();
    initSmoothScroll();
    initLanguageToggle();
    initRoadmap();
    initProgressTracking();
});

// ==========================================
// LANGUAGE TOGGLE
// ==========================================

function initLanguageToggle() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            setLanguage(lang);
        });
    });
}

// ==========================================
// NAVIGATION
// ==========================================

function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle?.classList.remove('active');
        });
    });
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.add('animate-on-scroll');
        observer.observe(section);
    });
    
    // Observe cards and other elements
    document.querySelectorAll('.card, .method-card, .content-card, .attribute-card, .creation-card, .event-card, .style-card').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// ==========================================
// SMOOTH SCROLL
// ==========================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==========================================
// SELECTING ELEMENTS DEMOS
// ==========================================

function initSelectingDemos() {
    document.querySelectorAll('.method-card .demo-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const method = btn.dataset.method;
            const card = btn.closest('.method-card');
            
            // Clear all highlights first
            document.querySelectorAll('.demo-result').forEach(el => {
                el.classList.remove('highlight');
            });
            
            // Clear feedback
            document.querySelectorAll('.demo-feedback').forEach(el => {
                el.textContent = '';
                el.classList.remove('show');
            });
            
            let feedbackEl = card.querySelector('.demo-feedback');
            let feedbackMsg = '';
            
            switch(method) {
                case 'id':
                    const idElement = document.getElementById('demo-id');
                    if (idElement) {
                        idElement.classList.add('highlight');
                        animateElement(idElement);
                        feedbackMsg = `✅ ${t('demo.found')} - getElementById('demo-id')`;
                    }
                    break;
                    
                case 'query':
                    const queryElement = document.querySelector('.query-target');
                    if (queryElement) {
                        queryElement.classList.add('highlight');
                        animateElement(queryElement);
                        feedbackMsg = `✅ ${t('demo.found')} - querySelector('.query-target')`;
                    }
                    break;
                    
                case 'queryAll':
                    const allElements = document.querySelectorAll('.all-target');
                    allElements.forEach((el, index) => {
                        setTimeout(() => {
                            el.classList.add('highlight');
                            animateElement(el);
                        }, index * 150);
                    });
                    feedbackMsg = `✅ ${t('demo.found')} ${allElements.length} elements - querySelectorAll('.all-target')`;
                    break;
                    
                case 'className':
                    const classElements = document.getElementsByClassName('class-target');
                    Array.from(classElements).forEach((el, index) => {
                        setTimeout(() => {
                            el.classList.add('highlight');
                            animateElement(el);
                        }, index * 150);
                    });
                    feedbackMsg = `✅ ${t('demo.found')} ${classElements.length} elements - getElementsByClassName('class-target')`;
                    break;
                    
                case 'tagName':
                    // Get the method card for tagName to scope the search
                    const tagCard = btn.closest('.method-card');
                    const tagElements = tagCard.getElementsByTagName('div');
                    Array.from(tagElements).forEach((el, index) => {
                        setTimeout(() => {
                            el.classList.add('highlight');
                            animateElement(el);
                        }, index * 150);
                    });
                    feedbackMsg = `✅ ${t('demo.found')} ${tagElements.length} elements - getElementsByTagName('div')`;
                    break;
            }
            
            // Show feedback
            if (feedbackEl && feedbackMsg) {
                feedbackEl.textContent = feedbackMsg;
                feedbackEl.classList.add('show');
                
                // Auto-hide after 3 seconds
                setTimeout(() => {
                    feedbackEl.classList.remove('show');
                }, 3000);
            }
        });
    });
}

function animateElement(element) {
    element.style.transition = 'all 0.3s ease';
    element.style.transform = 'scale(1.1)';
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 300);
}

// ==========================================
// CONTENT MANIPULATION DEMOS
// ==========================================

function changeInnerHTML() {
    const element = document.getElementById('inner-html-demo');
    element.innerHTML = t('demo.newHtmlContent');
    animateElement(element);
}

function changeTextContent() {
    const element = document.getElementById('text-content-demo');
    element.textContent = t('demo.plainTextOnly');
    animateElement(element);
}

function changeInnerText() {
    const element = document.getElementById('inner-text-demo');
    element.innerText = t('demo.visibleTextOnly');
    animateElement(element);
}

// ==========================================
// ATTRIBUTES DEMOS
// ==========================================

function incrementCounter() {
    const element = document.getElementById('attr-demo');
    let counter = parseInt(element.dataset.counter) + 1;
    element.dataset.counter = counter;
    document.getElementById('counter-display').textContent = counter;
    animateElement(element);
}

function changeName() {
    const element = document.getElementById('attr-demo');
    const names = [t('attributes.demoElement'), t('demo.updated'), t('demo.changed'), t('demo.modified'), t('demo.domElement')];
    const currentName = element.dataset.name;
    const currentIndex = names.indexOf(currentName);
    const newName = names[(currentIndex + 1) % names.length];
    element.dataset.name = newName;
    document.getElementById('name-display').textContent = newName;
    animateElement(element);
}

function toggleAttribute() {
    const element = document.getElementById('attr-demo');
    if (element.hasAttribute('custom-attr')) {
        element.removeAttribute('custom-attr');
    } else {
        element.setAttribute('custom-attr', 'true');
    }
    animateElement(element);
}

// ==========================================
// CREATING ELEMENTS DEMOS
// ==========================================

let elementCounter = 0;

function addElement() {
    const playground = document.getElementById('creation-playground');
    elementCounter++;
    
    const newElement = document.createElement('div');
    newElement.className = 'created-element';
    newElement.textContent = `${t('creating.element')} ${elementCounter}`;
    newElement.style.background = getRandomColor();
    
    // Add click to remove
    newElement.addEventListener('click', function() {
        this.style.transform = 'scale(0)';
        setTimeout(() => this.remove(), 300);
    });
    
    playground.appendChild(newElement);
}

function removeLastElement() {
    const playground = document.getElementById('creation-playground');
    const lastElement = playground.lastElementChild;
    if (lastElement) {
        lastElement.style.transform = 'scale(0)';
        setTimeout(() => lastElement.remove(), 300);
    }
}

function clearAllElements() {
    const playground = document.getElementById('creation-playground');
    const elements = playground.querySelectorAll('.created-element');
    elements.forEach((el, index) => {
        setTimeout(() => {
            el.style.transform = 'scale(0)';
            setTimeout(() => el.remove(), 300);
        }, index * 50);
    });
    elementCounter = 0;
}

// ==========================================
// DOM TRAVERSAL DEMOS
// ==========================================

function traverseTo(direction) {
    const resultDiv = document.getElementById('traversal-result');
    const child2 = document.getElementById('trav-child-2');
    
    // Clear previous selections
    document.querySelectorAll('.traversal-item').forEach(el => {
        el.classList.remove('selected');
    });
    
    let target = null;
    let message = '';
    
    switch(direction) {
        case 'parent':
            target = child2.parentElement;
            message = t('demo.parentNode');
            break;
        case 'prev':
            target = child2.previousElementSibling;
            message = target ? t('demo.prevSibling') : t('demo.noPrevSibling');
            break;
        case 'next':
            target = child2.nextElementSibling;
            message = target ? t('demo.nextSibling') : t('demo.noNextSibling');
            break;
        case 'first':
            target = child2.parentElement.firstElementChild;
            message = t('demo.firstChild');
            break;
        case 'last':
            target = child2.parentElement.lastElementChild;
            message = t('demo.lastChild');
            break;
    }
    
    if (target) {
        target.classList.add('selected');
        animateElement(target);
    }
    
    resultDiv.textContent = message;
    animateElement(resultDiv);
}

// ==========================================
// EVENTS DEMO
// ==========================================

function initEventsDemo() {
    const eventBox = document.getElementById('event-box');
    const eventLog = document.getElementById('event-log');
    const eventInput = document.getElementById('event-input');
    const eventButton = document.getElementById('event-button');
    
    if (eventBox) {
        // Mouse events
        eventBox.addEventListener('click', (e) => {
            logEvent('click', `at (${e.offsetX}, ${e.offsetY})`);
            eventBox.classList.add('active');
            setTimeout(() => eventBox.classList.remove('active'), 300);
        });
        
        eventBox.addEventListener('mouseenter', () => {
            logEvent('mouseenter', t('demo.mouseEntered'));
        });
        
        eventBox.addEventListener('mouseleave', () => {
            logEvent('mouseleave', t('demo.mouseLeft'));
        });
        
        eventBox.addEventListener('dblclick', () => {
            logEvent('dblclick', t('demo.doubleClicked'));
        });
    }
    
    if (eventInput) {
        eventInput.addEventListener('input', (e) => {
            logEvent('input', `Value: "${e.target.value}"`);
        });
        
        eventInput.addEventListener('focus', () => {
            logEvent('focus', t('demo.inputFocused'));
        });
        
        eventInput.addEventListener('blur', () => {
            logEvent('blur', t('demo.inputBlurred'));
        });
    }
    
    if (eventButton) {
        eventButton.addEventListener('click', () => {
            logEvent('click', t('demo.buttonClicked'));
        });
    }
    
    function logEvent(type, details) {
        if (eventLog) {
            const time = new Date().toLocaleTimeString();
            eventLog.textContent = `[${time}] ${type}: ${details}`;
        }
    }
}

// ==========================================
// BUBBLING DEMO
// ==========================================

function initBubblingDemo() {
    const bubbleOuter = document.getElementById('bubble-outer');
    const bubbleMiddle = document.getElementById('bubble-middle');
    const bubbleInner = document.getElementById('bubble-inner');
    const bubbleButton = document.getElementById('bubble-button');
    const bubbleLog = document.getElementById('bubble-log');
    
    if (!bubbleButton) return;
    
    const logBubble = (phase, element) => {
        const p = document.createElement('p');
        p.textContent = `${phase}: ${element}`;
        p.style.borderLeft = `4px solid ${getPhaseColor(phase)}`;
        p.style.paddingLeft = '8px';
        bubbleLog.appendChild(p);
        bubbleLog.scrollTop = bubbleLog.scrollHeight;
    };
    
    const getPhaseColor = (phase) => {
        switch(phase) {
            case t('demo.capturing'): return '#FFE66D';
            case t('demo.target'): return '#FF6B6B';
            case t('demo.bubbling'): return '#4ECDC4';
            default: return '#FFFFFF';
        }
    };
    
    // Capturing phase (third parameter = true)
    bubbleOuter?.addEventListener('click', () => {
        bubbleOuter.classList.add('active');
        setTimeout(() => bubbleOuter.classList.remove('active'), 200);
        logBubble(t('demo.capturing'), t('delegation.outer'));
    }, true);
    
    bubbleMiddle?.addEventListener('click', () => {
        bubbleMiddle.classList.add('active');
        setTimeout(() => bubbleMiddle.classList.remove('active'), 200);
        logBubble(t('demo.capturing'), t('delegation.middle'));
    }, true);
    
    bubbleInner?.addEventListener('click', () => {
        bubbleInner.classList.add('active');
        setTimeout(() => bubbleInner.classList.remove('active'), 200);
        logBubble(t('demo.capturing'), t('delegation.inner'));
    }, true);
    
    // Bubbling phase (default)
    bubbleOuter?.addEventListener('click', () => {
        logBubble(t('demo.bubbling'), t('delegation.outer'));
    });
    
    bubbleMiddle?.addEventListener('click', () => {
        logBubble(t('demo.bubbling'), t('delegation.middle'));
    });
    
    bubbleInner?.addEventListener('click', () => {
        logBubble(t('demo.bubbling'), t('delegation.inner'));
    });
    
    bubbleButton.addEventListener('click', (e) => {
        logBubble(t('demo.target'), t('demo.buttonClickedExclaim'));
    });
}

// ==========================================
// DELEGATION DEMO
// ==========================================

function initDelegationDemo() {
    const playground = document.getElementById('delegation-playground');
    const resultDiv = document.getElementById('delegation-result');
    
    if (!playground) return;
    
    // Event delegation - one listener for all items
    playground.addEventListener('click', (e) => {
        if (e.target.matches('.delegation-item')) {
            // Remove clicked class from all
            playground.querySelectorAll('.delegation-item').forEach(item => {
                item.classList.remove('clicked');
            });
            
            // Add clicked class to clicked item
            e.target.classList.add('clicked');
            
            // Update result
            resultDiv.textContent = `${t('demo.clicked')} ${e.target.textContent} ${t('demo.handledByDelegation')}`;
            animateElement(resultDiv);
        }
    });
}

let delegationCounter = 3;

function addDelegationItem() {
    const playground = document.getElementById('delegation-playground');
    delegationCounter++;
    
    const newItem = document.createElement('button');
    newItem.className = 'delegation-item';
    newItem.textContent = `Item ${delegationCounter}`;
    
    playground.appendChild(newItem);
}

// ==========================================
// STYLES DEMO
// ==========================================

function toggleStyle(className) {
    const styleBox = document.getElementById('style-box');
    styleBox.classList.toggle(className);
}

function randomColor() {
    const styleBox = document.getElementById('style-box');
    const colors = ['#FFE66D', '#FF6B6B', '#4ECDC4', '#95E1A3', '#C3B1E1', '#FFA94D'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    styleBox.style.backgroundColor = randomColor;
    animateElement(styleBox);
}

// ==========================================
// PLAYGROUND
// ==========================================

function runCode() {
    const codeInput = document.getElementById('code-input');
    const output = document.getElementById('playground-output');
    
    try {
        // Clear previous output
        output.innerHTML = '';
        
        // Create a function from the code and execute it
        const code = codeInput.value;
        const func = new Function(code);
        func();
        
    } catch (error) {
        output.innerHTML = `<div style="color: #FF6B6B; padding: 10px; border: 2px solid #FF6B6B;">
            <strong>${t('demo.error')}</strong> ${error.message}
        </div>`;
    }
}

function clearOutput() {
    const output = document.getElementById('playground-output');
    output.innerHTML = `<p>${t('demo.outputPlaceholder')}</p>`;
}

// Code examples
function getCodeExamples() {
    return {
        select: t('playground.codeExampleSelect'),
        create: t('playground.codeExampleCreate'),
        events: t('playground.codeExampleEvents'),
        traverse: t('playground.codeExampleTraverse'),
        styles: t('playground.codeExampleStyles'),
        animation: t('playground.codeExampleAnimation')
    };
}

function loadExample(name) {
    const codeInput = document.getElementById('code-input');
    const codeExamples = getCodeExamples();
    if (codeExamples[name]) {
        codeInput.value = codeExamples[name];
        codeInput.dataset.example = name;
        animateElement(codeInput);
    }
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

function getRandomColor() {
    const colors = ['#FFE66D', '#FF6B6B', '#4ECDC4', '#95E1A3', '#C3B1E1', '#FFA94D'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================

document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to run code in playground
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        const codeInput = document.getElementById('code-input');
        if (document.activeElement === codeInput) {
            e.preventDefault();
            runCode();
        }
    }
});

// ==========================================
// ROADMAP SIDEBAR
// ==========================================

function initRoadmap() {
    const roadmapSidebar = document.getElementById('roadmap-sidebar');
    const roadmapCloseBtn = document.getElementById('roadmap-close-btn');
    const roadmapMobileToggle = document.getElementById('roadmap-mobile-toggle');
    const clearProgressBtn = document.getElementById('clear-progress-btn');
    const roadmapItems = document.querySelectorAll('.roadmap-item');
    
    // Create overlay for mobile
    const overlay = document.createElement('div');
    overlay.className = 'roadmap-overlay';
    overlay.id = 'roadmap-overlay';
    document.body.appendChild(overlay);
    
    // Close sidebar with X button
    if (roadmapCloseBtn) {
        roadmapCloseBtn.addEventListener('click', () => {
            roadmapSidebar.classList.add('collapsed');
            roadmapSidebar.classList.remove('active');
            overlay.classList.remove('active');
        });
    }
    
    // Toggle sidebar on mobile
    if (roadmapMobileToggle) {
        roadmapMobileToggle.addEventListener('click', () => {
            roadmapSidebar.classList.remove('collapsed');
            roadmapSidebar.classList.add('active');
            overlay.classList.add('active');
        });
    }
    
    // Close sidebar when clicking overlay
    overlay.addEventListener('click', () => {
        roadmapSidebar.classList.remove('active');
        overlay.classList.remove('active');
    });
    
    // Clear progress button
    if (clearProgressBtn) {
        clearProgressBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            clearAllProgress();
        });
    }
    
    // Click on roadmap item to navigate
    roadmapItems.forEach(item => {
        item.addEventListener('click', () => {
            const sectionId = item.dataset.section;
            const section = document.getElementById(sectionId);
            
            if (section) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = section.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile sidebar
                if (window.innerWidth <= 768) {
                    roadmapSidebar.classList.remove('active');
                    overlay.classList.remove('active');
                }
            }
        });
    });
}

// Clear all progress
function clearAllProgress() {
    // Clear session storage
    sessionStorage.removeItem(STORAGE_KEY);
    
    // Update UI
    updateProgressUI();
    
    // Show feedback
    const progressText = document.getElementById('progress-text');
    if (progressText) {
        const originalText = progressText.textContent;
        progressText.textContent = t('roadmap.progressCleared');
        progressText.style.color = '#FF6B6B';
        setTimeout(() => {
            progressText.textContent = originalText;
            progressText.style.color = '';
        }, 2000);
    }
    
    // Animate the clear action
    const roadmapItems = document.querySelectorAll('.roadmap-item');
    roadmapItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.remove('completed');
            item.style.transform = 'translateX(-10px)';
            setTimeout(() => {
                item.style.transform = '';
            }, 150);
        }, index * 30);
    });
}

// ==========================================
// PROGRESS TRACKING
// ==========================================

const TOTAL_SECTIONS = 11;
const STORAGE_KEY = 'dom-mastery-progress';

// Get progress from session storage
function getProgress() {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
}

// Save progress to session storage
function saveProgress(progress) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

// Mark a section as completed
function markSectionCompleted(sectionId) {
    const progress = getProgress();
    if (!progress.includes(sectionId)) {
        progress.push(sectionId);
        saveProgress(progress);
        updateProgressUI();
    }
}

// Update the progress bar and text
function updateProgressUI() {
    const progress = getProgress();
    const completed = progress.length;
    const percentage = (completed / TOTAL_SECTIONS) * 100;
    
    // Update progress bar
    const progressBar = document.getElementById('progress-bar');
    if (progressBar) {
        progressBar.style.width = `${percentage}%`;
    }
    
    // Update progress text
    const progressText = document.getElementById('progress-text');
    if (progressText) {
        progressText.textContent = t('roadmap.progress').replace('{count}', completed).replace('{total}', TOTAL_SECTIONS);
    }
    
    // Update mobile badge
    const roadmapBadge = document.getElementById('roadmap-badge');
    if (roadmapBadge) {
        roadmapBadge.textContent = `${completed}/${TOTAL_SECTIONS}`;
    }
    
    // Update roadmap items
    const roadmapItems = document.querySelectorAll('.roadmap-item');
    roadmapItems.forEach(item => {
        const sectionId = item.dataset.section;
        if (progress.includes(sectionId)) {
            item.classList.add('completed');
        } else {
            item.classList.remove('completed');
        }
    });
}

// Initialize progress tracking with Intersection Observer
function initProgressTracking() {
    // Load existing progress
    updateProgressUI();
    
    // Create observer for sections
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                if (sectionId) {
                    markSectionCompleted(sectionId);
                    updateActiveRoadmapItem(sectionId);
                }
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('.section').forEach(section => {
        sectionObserver.observe(section);
    });
}

// Update active state in roadmap
function updateActiveRoadmapItem(activeSectionId) {
    const roadmapItems = document.querySelectorAll('.roadmap-item');
    roadmapItems.forEach(item => {
        if (item.dataset.section === activeSectionId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// ==========================================
// CONSOLE HELPER
// ==========================================

console.log('%c DOM Mastery ', 'background: #FFE66D; color: black; font-size: 20px; font-weight: bold; padding: 10px; border: 3px solid black;');
console.log('%c Welcome to the DOM learning playground! ', 'background: #4ECDC4; color: black; padding: 5px;');
console.log('Try using the interactive playground to experiment with DOM manipulation!');
