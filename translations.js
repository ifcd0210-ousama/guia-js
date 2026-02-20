// ==========================================
// DOM MASTERY - Translations (EN/ES)
// ==========================================

const translations = {
    en: {
        // Navigation
        nav: {
            intro: "Intro",
            selecting: "Selecting",
            content: "Content",
            attributes: "Attributes",
            creating: "Creating",
            traversal: "Traversal",
            events: "Events",
            delegation: "Delegation",
            styles: "Styles",
            playground: "Playground",
            performance: "Performance"
        },
        
        // Hero Section
        hero: {
            titleLine: "Master the",
            titleHighlight: "DOM",
            subtitle: "Your complete guide to the Document Object Model in JavaScript",
            startLearning: "Start Learning",
            tryPlayground: "Try Playground"
        },
        
        // Section 1: Intro
        intro: {
            number: "01",
            title: "What is the DOM?",
            explanation1: "The <strong>Document Object Model (DOM)</strong> is a programming interface for web documents. It represents the page so that programs can change the document structure, style, and content.",
            explanation2: "The DOM represents the document as nodes and objects – that way, programming languages can interact with the page.",
            htmlSource: "HTML Source",
            domTree: "DOM Tree",
            point1: "The DOM is a tree-like structure",
            point2: "JavaScript can manipulate it",
            point3: "Changes update the page instantly",
            // New content
            whyLearnTitle: "Why Learn the DOM?",
            whyLearn1: "Build dynamic, interactive websites",
            whyLearn2: "Create single-page applications (SPAs)",
            whyLearn3: "Understand frameworks like React, Vue, Angular",
            whyLearn4: "Debug and fix web applications",
            renderingTitle: "Browser Rendering Process",
            renderingStep1: "1. Parse HTML",
            renderingStep1Desc: "Browser reads HTML and creates DOM tree",
            renderingStep2: "2. Parse CSS",
            renderingStep2Desc: "Browser processes CSS and creates CSSOM tree",
            renderingStep3: "3. Render Tree",
            renderingStep3Desc: "DOM + CSSOM combined into render tree",
            renderingStep4: "4. Layout & Paint",
            renderingStep4Desc: "Browser calculates positions and paints pixels",
            domVsHtml: "DOM vs HTML: What's the Difference?",
            domVsHtmlHtml: "HTML is the source code - it's static text that defines the initial structure of your page.",
            domVsHtmlDom: "DOM is the live representation - it's created by the browser and can be modified by JavaScript.",
            domVsHtmlExample: "When you use JavaScript to change an element, you're modifying the DOM, not the HTML. View source shows HTML, DevTools shows DOM."
        },
        
        // Section 2: Selecting Elements
        selecting: {
            number: "02",
            title: "Selecting Elements",
            getById: {
                title: "getElementById",
                code: "const element = document.getElementById('myId');",
                desc: "Returns a single element by its ID"
            },
            querySelector: {
                title: "querySelector",
                code: "const element = document.querySelector('.myClass');",
                desc: "Returns the first matching element"
            },
            querySelectorAll: {
                title: "querySelectorAll",
                code: "const elements = document.querySelectorAll('.myClass');",
                desc: "Returns a NodeList of all matches"
            },
            getByClassName: {
                title: "getElementsByClassName",
                code: "const elements = document.getElementsByClassName('myClass');",
                desc: "Returns a live HTMLCollection"
            },
            tryIt: "Try it!",
            targetElement: "Target Element",
            firstMatch: "First Match",
            secondMatch: "Second Match",
            item1: "Item 1",
            item2: "Item 2",
            item3: "Item 3",
            live1: "Live 1",
            live2: "Live 2",
            // New content
            getByTagName: {
                title: "getElementsByTagName",
                code: "const elements = document.getElementsByTagName('div');",
                desc: "Returns a live HTMLCollection by tag name"
            },
            performanceTitle: "Performance: Live vs Static Collections",
            performanceLive: "Live Collections (getElementsBy*)",
            performanceLiveDesc: "Automatically update when DOM changes. Faster for repeated access but can cause unexpected behavior in loops.",
            performanceStatic: "Static Collections (querySelectorAll)",
            performanceStaticDesc: "Snapshot at time of query. Safer for iteration but doesn't reflect DOM changes automatically.",
            performanceTip: "💡 Tip: Use querySelectorAll for most cases. Use live collections when you need real-time updates.",
            specificityTitle: "Selector Specificity Tips",
            specificityTip1: "ID selectors (#id) are fastest but limit you to one element",
            specificityTip2: "Class selectors (.class) are flexible and performant",
            specificityTip3: "Complex selectors ('div > p.active') are slower but powerful",
            specificityTip4: "Cache selections when using multiple times"
        },
        
        // Section 3: Content Manipulation
        content: {
            number: "03",
            title: "Manipulating Content",
            innerHTML: {
                title: "innerHTML",
                code: "element.innerHTML = '<strong>New HTML</strong>';",
                desc: "Gets/sets HTML content inside an element"
            },
            textContent: {
                title: "textContent",
                code: "element.textContent = 'Plain text';",
                desc: "Gets/sets plain text (no HTML parsing)"
            },
            innerText: {
                title: "innerText",
                code: "element.innerText = 'Visible text';",
                desc: "Gets/sets visible text (respects CSS styling)"
            },
            originalContent: "Original content",
            changeInnerHTML: "Change innerHTML",
            changeTextContent: "Change textContent",
            changeInnerText: "Change innerText",
            hiddenText: "Hidden text",
            // Table
            property: "Property",
            parsesHTML: "Parses HTML",
            respectsCSS: "Respects CSS",
            performance: "Performance",
            yes: "✅ Yes",
            no: "❌ No",
            slower: "Slower",
            fastest: "Fastest",
            // New content
            securityTitle: "⚠️ Security: XSS Prevention",
            securityWarning: "Never use innerHTML with user input directly! This can lead to Cross-Site Scripting (XSS) attacks.",
            securitySafe: "Safe approach:",
            securitySanitize: "Sanitize user input before inserting",
            securityTextContent: "Use textContent for plain text",
            securityDOMMethods: "Use DOM methods (createElement, textContent)",
            insertAdjacentTitle: "insertAdjacentHTML & insertAdjacentText",
            insertAdjacentCode: `// Positions: 'beforebegin', 'afterbegin', 'beforeend', 'afterend'
element.insertAdjacentHTML('beforeend', '<span>New</span>');
element.insertAdjacentText('afterbegin', 'Text');`,
            insertAdjacentDesc: "Insert HTML/text at specific positions without parsing the entire element"
        },
        
        // Section 4: Attributes
        attributes: {
            number: "04",
            title: "Attributes & Properties",
            gettingSetting: "Getting/Setting Attributes",
            gettingSettingCode: `// Get attribute
const src = element.getAttribute('src');

// Set attribute
element.setAttribute('src', 'new-image.jpg');

// Remove attribute
element.removeAttribute('disabled');

// Check attribute
element.hasAttribute('data-id');`,
            dataAttributes: "Data Attributes",
            dataAttributesCode: `// HTML: <div data-user-id="123" data-role="admin"></div>

// Access via dataset
const userId = element.dataset.userId; // "123"
const role = element.dataset.role;     // "admin"

// Set via dataset
element.dataset.userId = "456";`,
            interactiveDemo: "Interactive Demo",
            counter: "Counter:",
            name: "Name:",
            demoElement: "Demo Element",
            incrementCounter: "Increment Counter",
            changeName: "Change Name",
            toggleCustomAttr: "Toggle Custom Attr",
            // New content
            booleanAttrsTitle: "Boolean Attributes",
            booleanAttrsDesc: "Some attributes are boolean - their presence means true, absence means false.",
            booleanAttrsCode: `// Boolean attributes: checked, disabled, readonly, required, hidden
checkbox.checked = true;        // Property (recommended)
checkbox.setAttribute('checked', ''); // Attribute way

// Check if disabled
if (input.disabled) { ... }
if (input.hasAttribute('disabled')) { ... }`,
            datasetBestPractices: "Dataset Best Practices",
            datasetTip1: "Use data-* for custom data storage",
            datasetTip2: "Access via dataset property (camelCase)",
            datasetTip3: "Great for storing state without global variables",
            datasetTip4: "Automatically synced with HTML attributes"
        },
        
        // Section 5: Creating Elements
        creating: {
            number: "05",
            title: "Creating & Removing Elements",
            creatingTitle: "Creating Elements",
            creatingCode: `// Create element
const div = document.createElement('div');

// Set content
div.textContent = 'Hello World';
div.className = 'my-class';

// Append to DOM
parent.appendChild(div);

// Other insertion methods
parent.append(div, anotherDiv);  // Multiple elements
parent.prepend(div);             // At beginning
parent.insertBefore(div, referenceNode);
element.insertAdjacentHTML('beforeend', '<span>Hi</span>');`,
            removingTitle: "Removing Elements",
            removingCode: `// Modern way
element.remove();

// Traditional way
parent.removeChild(element);

// Replace element
parent.replaceChild(newElement, oldElement);

// Clear all children
parent.innerHTML = '';
// or
parent.replaceChildren();`,
            interactiveDemo: "Interactive Demo",
            addElement: "Add Element",
            removeLast: "Remove Last",
            clearAll: "Clear All",
            element: "Element",
            // New content
            cloneNodeTitle: "Cloning Elements",
            cloneNodeCode: `// Shallow clone (no children)
const clone = element.cloneNode();

// Deep clone (with children)
const deepClone = element.cloneNode(true);

// Note: Event listeners are NOT cloned!`,
            fragmentTitle: "DocumentFragment for Batch Operations",
            fragmentCode: `// Create a fragment (not in DOM)
const fragment = document.createDocumentFragment();

// Add elements to fragment
for (let i = 0; i < 100; i++) {
    const li = document.createElement('li');
    li.textContent = \`Item \${i}\`;
    fragment.appendChild(li);
}

// Single DOM insertion (much faster!)
list.appendChild(fragment);`,
            fragmentDesc: "DocumentFragment is a lightweight container. When appended, only its children are inserted - it disappears. Perfect for batch operations!",
            performanceTip: "🚀 Performance Tip: When adding multiple elements, use DocumentFragment to minimize reflows. Each DOM insertion triggers reflow - batch them!"
        },
        
        // Section 6: Traversal
        traversal: {
            number: "06",
            title: "DOM Traversal",
            parent: "Parent",
            prevSibling: "Previous Sibling",
            currentElement: "Current Element",
            firstChild: "First Child",
            child: "Child",
            grandchild: "Grandchild",
            lastChild: "Last Child",
            nextSibling: "Next Sibling",
            parentNav: "Parent Navigation",
            parentNavCode: `<code>element.parentNode</code> - Direct parent`,
            parentNavCode2: `<code>element.parentElement</code> - Parent element`,
            parentNavCode3: `<code>element.closest('.selector')</code> - Nearest ancestor matching selector`,
            childrenNav: "Children Navigation",
            childrenNavCode: `<code>element.children</code> - Element children only`,
            childrenNavCode2: `<code>element.childNodes</code> - All nodes (including text)`,
            childrenNavCode3: `<code>element.firstElementChild</code> - First child element`,
            childrenNavCode4: `<code>element.lastElementChild</code> - Last child element`,
            siblingNav: "Sibling Navigation",
            siblingNavCode: `<code>element.nextElementSibling</code> - Next sibling element`,
            siblingNavCode2: `<code>element.previousElementSibling</code> - Previous sibling element`,
            siblingNavCode3: `<code>element.nextSibling</code> - Next sibling (any node)`,
            siblingNavCode4: `<code>element.previousSibling</code> - Previous sibling (any node)`,
            interactiveDemo: "Interactive Demo",
            getParent: "Get Parent",
            prevSiblingBtn: "Previous Sibling",
            nextSiblingBtn: "Next Sibling",
            firstChildBtn: "First Child",
            lastChildBtn: "Last Child",
            child1: "Child 1",
            child2Selected: "Child 2 (Selected)",
            child3: "Child 3",
            clickButton: "Click a button to traverse from \"Child 2\"",
            // New content
            containsTitle: "contains() Method",
            containsCode: `// Check if element contains another
if (parent.contains(child)) {
    console.log('Child is inside parent!');
}

// Useful for event delegation
document.addEventListener('click', (e) => {
    if (dropdown.contains(e.target)) {
        // Click was inside dropdown
    }
});`,
            matchesTitle: "matches() Method",
            matchesCode: `// Check if element matches a selector
if (element.matches('.active')) {
    console.log('Element has .active class!');
}

// Common in event delegation
container.addEventListener('click', (e) => {
    if (e.target.matches('.delete-btn')) {
        deleteItem(e.target);
    }
});`,
            useCasesTitle: "Practical Use Cases",
            useCase1: "Form validation - traverse to find related inputs",
            useCase2: "Dropdown menus - check if click is inside/outside",
            useCase3: "Accordion components - find siblings to close",
            useCase4: "Tree views - navigate parent/child relationships"
        },
        
        // Section 7: Events
        events: {
            number: "07",
            title: "Event Handling",
            addingListeners: "Adding Event Listeners",
            addingListenersCode: `// Basic syntax
element.addEventListener('click', function(event) {
    console.log('Clicked!', event.target);
});

// With arrow function
element.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('Clicked!');
});

// Remove event listener
element.removeEventListener('click', handlerFunction);`,
            eventObject: "Event Object Properties",
            eventObjectCode: `event.target      // Element that triggered event
event.currentTarget // Element with listener
event.type        // Event type (e.g., 'click')
event.timeStamp   // When event occurred
event.preventDefault()  // Stop default behavior
event.stopPropagation() // Stop bubbling`,
            commonEvents: "Common Event Types",
            mouseEvents: "Mouse Events",
            keyboardEvents: "Keyboard Events",
            formEvents: "Form Events",
            documentEvents: "Document Events",
            interactiveDemo: "Interactive Demo",
            interactWithMe: "Interact with me!",
            eventLogHere: "Event log will appear here",
            typeHere: "Type here for input events",
            clickMe: "Click Me",
            // New content
            eventOptionsTitle: "Event Listener Options",
            eventOptionsCode: `// Option object syntax
element.addEventListener('click', handler, {
    once: true,    // Auto-remove after first trigger
    passive: true, // Won't call preventDefault()
    capture: true  // Use capturing phase
});

// Common use: passive scroll listeners
window.addEventListener('scroll', onScroll, { passive: true });`,
            customEventsTitle: "Custom Events",
            customEventsCode: `// Create custom event
const event = new CustomEvent('userLoggedIn', {
    detail: { username: 'john', id: 123 }
});

// Listen for it
document.addEventListener('userLoggedIn', (e) => {
    console.log('User:', e.detail.username);
});

// Dispatch it
document.dispatchEvent(event);`,
            keyboardPropsTitle: "Keyboard Event Properties",
            keyboardPropsCode: `event.key      // 'Enter', 'a', 'ArrowUp'
event.code     // 'Enter', 'KeyA', 'ArrowUp'
event.shiftKey // true if Shift held
event.ctrlKey  // true if Ctrl held
event.altKey   // true if Alt held
event.metaKey  // true if Meta (Cmd/Win) held`
        },
        
        // Section 8: Delegation
        delegation: {
            number: "08",
            title: "Event Delegation & Bubbling",
            bubblingCapturing: "Event Bubbling & Capturing",
            outer: "Outer (Document)",
            middle: "Middle (Body)",
            inner: "Inner (Button)",
            clickButton: "Click Me",
            clickToSee: "Click the button to see event bubbling!",
            pattern: "Event Delegation Pattern",
            patternCode: `// Instead of adding listeners to each element:
document.querySelectorAll('.item').forEach(item => {
    item.addEventListener('click', handleClick);
});

// Add one listener to the parent:
parent.addEventListener('click', (e) => {
    if (e.target.matches('.item')) {
        handleClick(e);
    }
});

// Benefits:
// ✅ Works for dynamically added elements
// ✅ Uses less memory
// ✅ Less code to manage`,
            interactiveDemo: "Interactive Demo - Delegation",
            addItem: "Add Item",
            clickAnyItem: "Click any item - delegation handles all!",
            // New content
            stopPropagationTitle: "stopPropagation vs stopImmediatePropagation",
            stopPropagationCode: `// stopPropagation - stops bubbling to parents
element.addEventListener('click', (e) => {
    e.stopPropagation();
    // Other listeners on THIS element still run
});

// stopImmediatePropagation - stops everything
element.addEventListener('click', (e) => {
    e.stopImmediatePropagation();
    // No other listeners run, including on this element
});`,
            realWorldTitle: "Real-World Delegation Patterns",
            realWorldCode: `// Pattern 1: Dynamic list
list.addEventListener('click', (e) => {
    const item = e.target.closest('.list-item');
    if (item) item.classList.toggle('selected');
});

// Pattern 2: Form with dynamic fields
form.addEventListener('input', (e) => {
    if (e.target.matches('input, textarea')) {
        validateField(e.target);
    }
});

// Pattern 3: Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.target.matches('.editable')) {
        handleEditKeydown(e);
    }
});`
        },
        
        // Section 9: Styles
        styles: {
            number: "09",
            title: "Styles & Classes",
            inlineStyles: "Inline Styles",
            inlineStylesCode: `// Set individual styles
element.style.color = 'red';
element.style.backgroundColor = 'blue';
element.style.padding = '20px';

// Set multiple styles
Object.assign(element.style, {
    color: 'white',
    background: 'black',
    padding: '10px'
});

// Get computed style
const color = getComputedStyle(element).color;`,
            classListAPI: "classList API",
            classListAPICode: `// Add class
element.classList.add('active');

// Remove class
element.classList.remove('active');

// Toggle class
element.classList.toggle('active');

// Check if has class
element.classList.contains('active'); // true/false

// Multiple classes
element.classList.add('a', 'b', 'c');
element.classList.remove('a', 'b');

// Replace class
element.classList.replace('old', 'new');`,
            interactiveDemo: "Interactive Demo",
            styleMe: "Style Me!",
            toggleHighlight: "Toggle Highlight",
            toggleRotate: "Toggle Rotate",
            toggleGrow: "Toggle Grow",
            randomColor: "Random Color",
            // New content
            cssVariablesTitle: "CSS Custom Properties (Variables)",
            cssVariablesCode: `// Read CSS variable
const color = getComputedStyle(element)
    .getPropertyValue('--main-color');

// Set CSS variable on element
element.style.setProperty('--main-color', 'blue');

// Set on :root for global change
document.documentElement.style
    .setProperty('--theme-color', '#FF6B6B');`,
            rafTitle: "requestAnimationFrame for Smooth Animations",
            rafCode: `// Smooth animation with rAF
function animate(element, target) {
    const current = element.offsetLeft;
    
    if (Math.abs(current - target) < 1) {
        element.style.left = target + 'px';
        return;
    }
    
    element.style.left = current + (target - current) * 0.1 + 'px';
    requestAnimationFrame(() => animate(element, target));
}

// Start animation
animate(element, 500);`,
            rafDesc: "requestAnimationFrame syncs with browser's refresh rate (usually 60fps), providing smoother animations than setInterval."
        },
        
        // Section 10: Playground
        playground: {
            number: "10",
            title: "Interactive Playground",
            jsEditor: "JavaScript Editor",
            runCode: "▶ Run Code",
            output: "Output",
            clear: "Clear",
            outputPlaceholder: "Your output will appear here...",
            quickExamples: "Quick Examples",
            selectElements: "Select Elements",
            createElements: "Create Elements",
            eventHandling: "Event Handling",
            domTraversal: "DOM Traversal",
            stylesClasses: "Styles & Classes",
            animation: "Animation",
            // Code examples (translated comments)
            codeExampleSelect: `// Selecting Elements Demo
const output = document.getElementById('playground-output');

// Create a container
const container = document.createElement('div');
container.style.cssText = 'padding: 10px; margin: 10px; background: #FFE66D; border: 3px solid black;';

// Demonstrate different selection methods
container.innerHTML = \`
    <h4>Selection Methods:</h4>
    <p>getElementById: \${document.getElementById('playground-output') ? 'Found!' : 'Not found'}</p>
    <p>querySelector: \${document.querySelector('.section') ? 'Found section!' : 'Not found'}</p>
    <p>querySelectorAll: \${document.querySelectorAll('.section').length} sections found</p>
\`;

output.appendChild(container);`,
            codeExampleCreate: `// Creating Elements Demo
const output = document.getElementById('playground-output');

// Create elements
const card = document.createElement('div');
card.style.cssText = 'padding: 20px; background: #4ECDC4; border: 3px solid black; margin: 10px;';

const title = document.createElement('h3');
title.textContent = 'Created Element';
title.style.cssText = 'margin-bottom: 10px;';

const text = document.createElement('p');
text.textContent = 'This element was created dynamically with JavaScript!';

const button = document.createElement('button');
button.textContent = 'Click me!';
button.style.cssText = 'padding: 10px 20px; background: black; color: white; border: none; cursor: pointer; margin-top: 10px;';
button.addEventListener('click', function() {
    this.textContent = 'Clicked!';
    this.style.background = '#FF6B6B';
});

card.appendChild(title);
card.appendChild(text);
card.appendChild(button);
output.appendChild(card);`,
            codeExampleEvents: `// Event Handling Demo
const output = document.getElementById('playground-output');

const container = document.createElement('div');
container.style.cssText = 'padding: 20px; background: #FF6B6B; border: 3px solid black; margin: 10px; text-align: center;';

const hoverBox = document.createElement('div');
hoverBox.textContent = 'Hover over me!';
hoverBox.style.cssText = 'padding: 30px; background: #FFE66D; border: 3px solid black; margin: 10px; transition: all 0.3s; cursor: pointer;';

hoverBox.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1) rotate(5deg)';
    this.textContent = 'Mouse is here!';
});

hoverBox.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1) rotate(0deg)';
    this.textContent = 'Hover over me!';
});

hoverBox.addEventListener('click', function() {
    this.style.background = this.style.background === 'rgb(78, 205, 196)' ? '#FFE66D' : '#4ECDC4';
});

container.appendChild(hoverBox);
output.appendChild(container);`,
            codeExampleTraverse: `// DOM Traversal Demo
const output = document.getElementById('playground-output');

// Find the navbar
const navbar = document.querySelector('.navbar');

const info = document.createElement('div');
info.style.cssText = 'padding: 20px; background: #C3B1E1; border: 3px solid black; margin: 10px;';

info.innerHTML = \`
    <h4>Traversing from Navbar:</h4>
    <p><strong>Parent:</strong> \${navbar.parentElement.tagName}</p>
    <p><strong>Children:</strong> \${Array.from(navbar.children).map(c => c.className || c.tagName).join(', ')}</p>
    <p><strong>First child:</strong> \${navbar.firstElementChild.className}</p>
    <p><strong>Last child:</strong> \${navbar.lastElementChild.className}</p>
    <p><strong>Next sibling:</strong> \${navbar.nextElementSibling?.className || 'none'}</p>
\`;

output.appendChild(info);`,
            codeExampleStyles: `// Styles & Classes Demo
const output = document.getElementById('playground-output');

const box = document.createElement('div');
box.textContent = 'Style me!';
box.style.cssText = \`
    padding: 40px;
    background: #FFE66D;
    border: 3px solid black;
    margin: 10px;
    text-align: center;
    font-weight: bold;
    transition: all 0.3s ease;
    cursor: pointer;
\`;

// Add multiple event listeners for different styles
box.addEventListener('click', function() {
    // Toggle classes
    this.style.background = this.style.background === 'rgb(255, 107, 107)' ? '#FFE66D' : '#FF6B6B';
    this.style.transform = this.style.transform === 'rotate(0deg)' ? 'rotate(5deg)' : 'rotate(0deg)';
});

box.addEventListener('dblclick', function() {
    this.style.transform = 'scale(1.2)';
    this.style.borderRadius = '50%';
});

output.appendChild(box);

// Add instructions
const instructions = document.createElement('p');
instructions.innerHTML = '<em>Click to change color, double-click to transform!</em>';
output.appendChild(instructions);`,
            codeExampleAnimation: `// Animation Demo
const output = document.getElementById('playground-output');

// Create animated boxes
for (let i = 0; i < 5; i++) {
    const box = document.createElement('div');
    box.textContent = \`Box \${i + 1}\`;
    box.style.cssText = \`
        display: inline-block;
        padding: 20px 30px;
        background: #4ECDC4;
        border: 3px solid black;
        margin: 5px;
        font-weight: bold;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
    \`;
    
    output.appendChild(box);
    
    // Staggered animation
    setTimeout(() => {
        box.style.opacity = '1';
        box.style.transform = 'translateY(0)';
    }, i * 100);
}

// Add a keyframe animation
const style = document.createElement('style');
style.textContent = \`
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }
\`;
document.head.appendChild(style);

// Make boxes pulse on hover
setTimeout(() => {
    output.querySelectorAll('div').forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.5s ease infinite';
        });
        box.addEventListener('mouseleave', function() {
            this.style.animation = 'none';
        });
    });
}, 600);`,
            // Default playground code
            defaultCode: `// Try writing your own DOM code!
// Example: 
const output = document.getElementById('playground-output');
output.innerHTML = '<h3>Hello from your code!</h3>';
output.style.color = '#FF6B6B';

// Try creating elements
const newDiv = document.createElement('div');
newDiv.className = 'created-element';
newDiv.textContent = 'I was created dynamically!';
newDiv.style.cssText = 'padding: 10px; margin: 10px; background: #FFE66D; border: 3px solid black;';
output.appendChild(newDiv);

// Try adding an event listener
newDiv.addEventListener('click', function() {
    this.style.background = this.style.background === 'rgb(255, 107, 107)' ? '#FFE66D' : '#FF6B6B';
    this.textContent = 'I was clicked!';
});`
        },
        
        // Section 11: Performance (New)
        performance: {
            number: "11",
            title: "Performance & Best Practices",
            reflowTitle: "Understanding Reflow & Repaint",
            reflowDesc: "When you modify the DOM, the browser may need to recalculate layout and redraw pixels.",
            reflow: "Reflow",
            reflowDef: "Recalculating the layout when dimensions change. Expensive!",
            repaint: "Repaint",
            repaintDef: "Redrawing pixels when colors change. Less expensive.",
            reflowTriggerTitle: "Triggers Reflow:",
            reflowTriggers: [
                "Changing width, height, margins, padding",
                "Adding/removing elements",
                "Changing font size or family",
                "Reading layout properties (offsetWidth, scrollTop, etc.)"
            ],
            repaintTriggerTitle: "Triggers Repaint:",
            repaintTriggers: [
                "Changing colors (color, background, border-color)",
                "Changing visibility",
                "Changing opacity"
            ],
            optimizationTitle: "Optimization Techniques",
            optimization1: "Batch DOM Changes",
            optimization1Code: `// Bad - multiple reflows
for (let i = 0; i < 100; i++) {
    const div = document.createElement('div');
    container.appendChild(div); // Reflow each time!
}

// Good - single reflow
const fragment = document.createDocumentFragment();
for (let i = 0; i < 100; i++) {
    const div = document.createElement('div');
    fragment.appendChild(div);
}
container.appendChild(fragment); // Single reflow`,
            optimization2: "Use CSS Classes Instead of Inline Styles",
            optimization2Code: `// Bad - multiple style changes
element.style.width = '100px';
element.style.height = '100px';
element.style.background = 'red';

// Good - single class change
element.classList.add('styled');`,
            optimization3: "Read Then Write",
            optimization3Code: `// Bad - forces reflow each time
const h1 = element1.offsetHeight;
element1.style.height = h1 + 10 + 'px';
const h2 = element2.offsetHeight; // Forced reflow!
element2.style.height = h2 + 10 + 'px';

// Good - batch reads, then writes
const h1 = element1.offsetHeight;
const h2 = element2.offsetHeight;
element1.style.height = h1 + 10 + 'px';
element2.style.height = h2 + 10 + 'px';`,
            optimization4: "Hide During Changes",
            optimization4Code: `// Temporarily hide element
element.style.display = 'none';
// Make many changes...
element.style.display = 'block';
// Single reflow when showing`,
            virtualDOMTitle: "Virtual DOM Concept",
            virtualDOMDesc: "Libraries like React use a Virtual DOM to minimize real DOM operations:",
            virtualDOMStep1: "Changes are made to a JavaScript object (Virtual DOM)",
            virtualDOMStep2: "Virtual DOM is compared with previous version (diffing)",
            virtualDOMStep3: "Only the differences are applied to real DOM",
            virtualDOMStep4: "This batches updates and minimizes reflows",
            pitfallsTitle: "Common Pitfalls to Avoid",
            pitfall1: "❌ Reading layout properties in loops",
            pitfall2: "❌ Appending elements one by one",
            pitfall3: "❌ Using innerHTML in tight loops",
            pitfall4: "❌ Not removing event listeners",
            pitfall5: "❌ Modifying the DOM during animations",
            pitfall6: "❌ Using synchronous XMLHttpRequest"
        },
        
        // Roadmap
        roadmap: {
            title: "Learning Roadmap",
            progress: "{count} of {total} completed",
            clearProgress: "Clear",
            progressCleared: "Progress cleared!"
        },
        
        // Footer
        footer: {
            builtWith: "Built with 💛 to help you master the DOM",
            keepLearning: "Keep learning, keep building!"
        },
        
        // Language toggle
        lang: {
            en: "EN",
            es: "ES"
        },
        
        // Demo messages
        demo: {
            found: "Found!",
            notFound: "Not found",
            sectionsFound: "sections found",
            newHtmlContent: "<strong style='color: #FF6B6B;'>New HTML content!</strong><p>With <em>formatted</em> text.</p>",
            plainTextOnly: "Plain text only - no HTML tags rendered!",
            visibleTextOnly: "Only visible text is returned/set!",
            updated: "Updated!",
            changed: "Changed!",
            modified: "Modified!",
            domElement: "DOM Element",
            noPrevSibling: "No previous sibling",
            noNextSibling: "No next sibling",
            parentNode: "parentNode - Found: Parent",
            prevSibling: "previousElementSibling - Found: Child 1",
            nextSibling: "nextElementSibling - Found: Child 3",
            firstChild: "firstElementChild - Found: Child 1",
            lastChild: "lastElementChild - Found: Child 3",
            clickToTraverse: "Click a button to traverse from \"Child 2\"",
            mouseEntered: "Mouse entered the box",
            mouseLeft: "Mouse left the box",
            doubleClicked: "Double clicked!",
            inputFocused: "Input focused",
            inputBlurred: "Input blurred",
            buttonClicked: "Button clicked!",
            clickToSeeBubbling: "Click the button to see event bubbling!",
            capturing: "Capturing",
            target: "Target",
            bubbling: "Bubbling",
            buttonClickedExclaim: "BUTTON CLICKED!",
            delegationHandles: "Click any item - delegation handles all!",
            clicked: "Clicked:",
            handledByDelegation: "(handled by delegation!)",
            outputPlaceholder: "Your output will appear here...",
            error: "Error:",
            createdDynamically: "I was created dynamically!",
            wasClicked: "I was clicked!",
            helloFromCode: "Hello from your code!"
        }
    },
    
    es: {
        // Navegación
        nav: {
            intro: "Intro",
            selecting: "Selección",
            content: "Contenido",
            attributes: "Atributos",
            creating: "Creación",
            traversal: "Recorrido",
            events: "Eventos",
            delegation: "Delegación",
            styles: "Estilos",
            playground: "Práctica",
            performance: "Rendimiento"
        },
        
        // Sección Hero
        hero: {
            titleLine: "Domina el",
            titleHighlight: "DOM",
            subtitle: "Tu guía completa del Modelo de Objetos del Documento en JavaScript",
            startLearning: "Empieza a Aprender",
            tryPlayground: "Prueba el Editor"
        },
        
        // Sección 1: Introducción
        intro: {
            number: "01",
            title: "¿Qué es el DOM?",
            explanation1: "El <strong>Modelo de Objetos del Documento (DOM)</strong> es una interfaz de programación para documentos web. Representa la página para que los programas puedan cambiar la estructura, estilo y contenido del documento.",
            explanation2: "El DOM representa el documento como nodos y objetos – de esta forma, los lenguajes de programación pueden interactuar con la página.",
            htmlSource: "Código HTML",
            domTree: "Árbol DOM",
            point1: "El DOM es una estructura de árbol",
            point2: "JavaScript puede manipularlo",
            point3: "Los cambios actualizan la página al instante",
            // Contenido nuevo
            whyLearnTitle: "¿Por qué aprender el DOM?",
            whyLearn1: "Crear sitios web dinámicos e interactivos",
            whyLearn2: "Desarrollar aplicaciones de una sola página (SPA)",
            whyLearn3: "Entender frameworks como React, Vue, Angular",
            whyLearn4: "Depurar y arreglar aplicaciones web",
            renderingTitle: "Proceso de Renderizado del Navegador",
            renderingStep1: "1. Analizar HTML",
            renderingStep1Desc: "El navegador lee el HTML y crea el árbol DOM",
            renderingStep2: "2. Analizar CSS",
            renderingStep2Desc: "El navegador procesa el CSS y crea el árbol CSSOM",
            renderingStep3: "3. Árbol de Renderizado",
            renderingStep3Desc: "DOM + CSSOM se combinan en el árbol de renderizado",
            renderingStep4: "4. Layout y Pintado",
            renderingStep4Desc: "El navegador calcula posiciones y pinta los píxeles",
            domVsHtml: "DOM vs HTML: ¿Cuál es la diferencia?",
            domVsHtmlHtml: "HTML es el código fuente - es texto estático que define la estructura inicial de tu página.",
            domVsHtmlDom: "DOM es la representación viva - lo crea el navegador y puede modificarse con JavaScript.",
            domVsHtmlExample: "Cuando usas JavaScript para cambiar un elemento, estás modificando el DOM, no el HTML. Ver código fuente muestra HTML, DevTools muestra el DOM."
        },
        
        // Sección 2: Selección de Elementos
        selecting: {
            number: "02",
            title: "Seleccionar Elementos",
            getById: {
                title: "getElementById",
                code: "const elemento = document.getElementById('miId');",
                desc: "Devuelve un único elemento por su ID"
            },
            querySelector: {
                title: "querySelector",
                code: "const elemento = document.querySelector('.miClase');",
                desc: "Devuelve el primer elemento que coincide"
            },
            querySelectorAll: {
                title: "querySelectorAll",
                code: "const elementos = document.querySelectorAll('.miClase');",
                desc: "Devuelve una NodeList con todas las coincidencias"
            },
            getByClassName: {
                title: "getElementsByClassName",
                code: "const elementos = document.getElementsByClassName('miClase');",
                desc: "Devuelve una HTMLCollection en vivo"
            },
            tryIt: "¡Pruébalo!",
            targetElement: "Elemento Objetivo",
            firstMatch: "Primera Coincidencia",
            secondMatch: "Segunda Coincidencia",
            item1: "Elemento 1",
            item2: "Elemento 2",
            item3: "Elemento 3",
            live1: "Vivo 1",
            live2: "Vivo 2",
            // Contenido nuevo
            getByTagName: {
                title: "getElementsByTagName",
                code: "const elementos = document.getElementsByTagName('div');",
                desc: "Devuelve una HTMLCollection en vivo por nombre de etiqueta"
            },
            performanceTitle: "Rendimiento: Colecciones en Vivo vs Estáticas",
            performanceLive: "Colecciones en Vivo (getElementsBy*)",
            performanceLiveDesc: "Se actualizan automáticamente cuando el DOM cambia. Más rápidas para acceso repetido pero pueden causar comportamiento inesperado en bucles.",
            performanceStatic: "Colecciones Estáticas (querySelectorAll)",
            performanceStaticDesc: "Instantánea en el momento de la consulta. Más seguras para iteración pero no reflejan cambios del DOM automáticamente.",
            performanceTip: "💡 Consejo: Usa querySelectorAll para la mayoría de casos. Usa colecciones en vivo cuando necesites actualizaciones en tiempo real.",
            specificityTitle: "Consejos de Especificidad de Selectores",
            specificityTip1: "Los selectores de ID (#id) son los más rápidos pero te limitan a un elemento",
            specificityTip2: "Los selectores de clase (.clase) son flexibles y eficientes",
            specificityTip3: "Los selectores complejos ('div > p.activo') son más lentos pero potentes",
            specificityTip4: "Cachea las selecciones cuando las uses múltiples veces"
        },
        
        // Sección 3: Manipulación de Contenido
        content: {
            number: "03",
            title: "Manipular Contenido",
            innerHTML: {
                title: "innerHTML",
                code: "elemento.innerHTML = '<strong>Nuevo HTML</strong>';",
                desc: "Obtiene/establece contenido HTML dentro de un elemento"
            },
            textContent: {
                title: "textContent",
                code: "elemento.textContent = 'Texto plano';",
                desc: "Obtiene/establece texto plano (sin análisis HTML)"
            },
            innerText: {
                title: "innerText",
                code: "elemento.innerText = 'Texto visible';",
                desc: "Obtiene/establece texto visible (respeta estilos CSS)"
            },
            originalContent: "Contenido original",
            changeInnerHTML: "Cambiar innerHTML",
            changeTextContent: "Cambiar textContent",
            changeInnerText: "Cambiar innerText",
            hiddenText: "Texto oculto",
            // Tabla
            property: "Propiedad",
            parsesHTML: "Analiza HTML",
            respectsCSS: "Respeta CSS",
            performance: "Rendimiento",
            yes: "✅ Sí",
            no: "❌ No",
            slower: "Más lento",
            fastest: "Más rápido",
            // Contenido nuevo
            securityTitle: "⚠️ Seguridad: Prevención XSS",
            securityWarning: "¡Nunca uses innerHTML con entrada de usuario directamente! Esto puede llevar a ataques de Cross-Site Scripting (XSS).",
            securitySafe: "Enfoque seguro:",
            securitySanitize: "Sanea la entrada del usuario antes de insertar",
            securityTextContent: "Usa textContent para texto plano",
            securityDOMMethods: "Usa métodos DOM (createElement, textContent)",
            insertAdjacentTitle: "insertAdjacentHTML e insertAdjacentText",
            insertAdjacentCode: `// Posiciones: 'beforebegin', 'afterbegin', 'beforeend', 'afterend'
elemento.insertAdjacentHTML('beforeend', '<span>Nuevo</span>');
elemento.insertAdjacentText('afterbegin', 'Texto');`,
            insertAdjacentDesc: "Inserta HTML/texto en posiciones específicas sin analizar todo el elemento"
        },
        
        // Sección 4: Atributos
        attributes: {
            number: "04",
            title: "Atributos y Propiedades",
            gettingSetting: "Obtener/Establecer Atributos",
            gettingSettingCode: `// Obtener atributo
const src = elemento.getAttribute('src');

// Establecer atributo
elemento.setAttribute('src', 'nueva-imagen.jpg');

// Eliminar atributo
elemento.removeAttribute('disabled');

// Comprobar atributo
elemento.hasAttribute('data-id');`,
            dataAttributes: "Atributos de Datos",
            dataAttributesCode: `// HTML: <div data-user-id="123" data-role="admin"></div>

// Acceder vía dataset
const userId = elemento.dataset.userId; // "123"
const role = elemento.dataset.role;     // "admin"

// Establecer vía dataset
elemento.dataset.userId = "456";`,
            interactiveDemo: "Demo Interactiva",
            counter: "Contador:",
            name: "Nombre:",
            demoElement: "Elemento Demo",
            incrementCounter: "Incrementar Contador",
            changeName: "Cambiar Nombre",
            toggleCustomAttr: "Alternar Atributo Personalizado",
            // Contenido nuevo
            booleanAttrsTitle: "Atributos Booleanos",
            booleanAttrsDesc: "Algunos atributos son booleanos - su presencia significa true, su ausencia significa false.",
            booleanAttrsCode: `// Atributos booleanos: checked, disabled, readonly, required, hidden
checkbox.checked = true;        // Propiedad (recomendado)
checkbox.setAttribute('checked', ''); // Forma con atributo

// Comprobar si está deshabilitado
if (input.disabled) { ... }
if (input.hasAttribute('disabled')) { ... }`,
            datasetBestPractices: "Buenas Prácticas con Dataset",
            datasetTip1: "Usa data-* para almacenar datos personalizados",
            datasetTip2: "Accede vía propiedad dataset (camelCase)",
            datasetTip3: "Genial para almacenar estado sin variables globales",
            datasetTip4: "Se sincroniza automáticamente con atributos HTML"
        },
        
        // Sección 5: Crear Elementos
        creating: {
            number: "05",
            title: "Crear y Eliminar Elementos",
            creatingTitle: "Crear Elementos",
            creatingCode: `// Crear elemento
const div = document.createElement('div');

// Establecer contenido
div.textContent = 'Hola Mundo';
div.className = 'mi-clase';

// Añadir al DOM
padre.appendChild(div);

// Otros métodos de inserción
padre.append(div, otroDiv);  // Múltiples elementos
padre.prepend(div);          // Al principio
padre.insertBefore(div, nodoReferencia);
elemento.insertAdjacentHTML('beforeend', '<span>Hola</span>');`,
            removingTitle: "Eliminar Elementos",
            removingCode: `// Forma moderna
elemento.remove();

// Forma tradicional
padre.removeChild(elemento);

// Reemplazar elemento
padre.replaceChild(nuevoElemento, viejoElemento);

// Limpiar todos los hijos
padre.innerHTML = '';
// o
padre.replaceChildren();`,
            interactiveDemo: "Demo Interactiva",
            addElement: "Añadir Elemento",
            removeLast: "Eliminar Último",
            clearAll: "Limpiar Todo",
            element: "Elemento",
            // Contenido nuevo
            cloneNodeTitle: "Clonar Elementos",
            cloneNodeCode: `// Clonación superficial (sin hijos)
const clon = elemento.cloneNode();

// Clonación profunda (con hijos)
const clonProfundo = elemento.cloneNode(true);

// Nota: ¡Los event listeners NO se clonan!`,
            fragmentTitle: "DocumentFragment para Operaciones por Lote",
            fragmentCode: `// Crear un fragmento (no está en el DOM)
const fragmento = document.createDocumentFragment();

// Añadir elementos al fragmento
for (let i = 0; i < 100; i++) {
    const li = document.createElement('li');
    li.textContent = \`Elemento \${i}\`;
    fragmento.appendChild(li);
}

// Única inserción en DOM (¡mucho más rápido!)
lista.appendChild(fragmento);`,
            fragmentDesc: "DocumentFragment es un contenedor ligero. Cuando se añade, solo se insertan sus hijos - él desaparece. ¡Perfecto para operaciones por lote!",
            performanceTip: "🚀 Consejo de Rendimiento: Al añadir múltiples elementos, usa DocumentFragment para minimizar reflows. ¡Cada inserción en el DOM desencadena un reflow - agrúpalos!"
        },
        
        // Sección 6: Recorrido del DOM
        traversal: {
            number: "06",
            title: "Recorrido del DOM",
            parent: "Padre",
            prevSibling: "Hermano Anterior",
            currentElement: "Elemento Actual",
            firstChild: "Primer Hijo",
            child: "Hijo",
            grandchild: "Nieto",
            lastChild: "Último Hijo",
            nextSibling: "Hermano Siguiente",
            parentNav: "Navegación al Padre",
            parentNavCode: `<code>elemento.parentNode</code> - Padre directo`,
            parentNavCode2: `<code>elemento.parentElement</code> - Elemento padre`,
            parentNavCode3: `<code>elemento.closest('.selector')</code> - Ancestro más cercano que coincide`,
            childrenNav: "Navegación a Hijos",
            childrenNavCode: `<code>elemento.children</code> - Solo elementos hijos`,
            childrenNavCode2: `<code>elemento.childNodes</code> - Todos los nodos (incluido texto)`,
            childrenNavCode3: `<code>elemento.firstElementChild</code> - Primer elemento hijo`,
            childrenNavCode4: `<code>elemento.lastElementChild</code> - Último elemento hijo`,
            siblingNav: "Navegación a Hermanos",
            siblingNavCode: `<code>elemento.nextElementSibling</code> - Siguiente elemento hermano`,
            siblingNavCode2: `<code>elemento.previousElementSibling</code> - Anterior elemento hermano`,
            siblingNavCode3: `<code>elemento.nextSibling</code> - Siguiente hermano (cualquier nodo)`,
            siblingNavCode4: `<code>elemento.previousSibling</code> - Anterior hermano (cualquier nodo)`,
            interactiveDemo: "Demo Interactiva",
            getParent: "Obtener Padre",
            prevSiblingBtn: "Hermano Anterior",
            nextSiblingBtn: "Hermano Siguiente",
            firstChildBtn: "Primer Hijo",
            lastChildBtn: "Último Hijo",
            child1: "Hijo 1",
            child2Selected: "Hijo 2 (Seleccionado)",
            child3: "Hijo 3",
            clickButton: "Pulsa un botón para recorrer desde \"Hijo 2\"",
            // Contenido nuevo
            containsTitle: "Método contains()",
            containsCode: `// Comprobar si un elemento contiene a otro
if (padre.contains(hijo)) {
    console.log('¡El hijo está dentro del padre!');
}

// Útil para delegación de eventos
document.addEventListener('click', (e) => {
    if (dropdown.contains(e.target)) {
        // El clic fue dentro del dropdown
    }
});`,
            matchesTitle: "Método matches()",
            matchesCode: `// Comprobar si un elemento coincide con un selector
if (elemento.matches('.activo')) {
    console.log('¡El elemento tiene la clase .activo!');
}

// Común en delegación de eventos
contenedor.addEventListener('click', (e) => {
    if (e.target.matches('.btn-eliminar')) {
        eliminarElemento(e.target);
    }
});`,
            useCasesTitle: "Casos de Uso Prácticos",
            useCase1: "Validación de formularios - recorrer para encontrar inputs relacionados",
            useCase2: "Menús desplegables - comprobar si el clic es dentro/fuera",
            useCase3: "Componentes acordeón - encontrar hermanos para cerrar",
            useCase4: "Vistas de árbol - navegar relaciones padre/hijo"
        },
        
        // Sección 7: Eventos
        events: {
            number: "07",
            title: "Manejo de Eventos",
            addingListeners: "Añadir Event Listeners",
            addingListenersCode: `// Sintaxis básica
elemento.addEventListener('click', function(evento) {
    console.log('¡Clic!', evento.target);
});

// Con función flecha
elemento.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('¡Clic!');
});

// Eliminar event listener
elemento.removeEventListener('click', funcionManejadora);`,
            eventObject: "Propiedades del Objeto Event",
            eventObjectCode: `evento.target      // Elemento que disparó el evento
evento.currentTarget // Elemento con el listener
evento.type        // Tipo de evento (ej: 'click')
evento.timeStamp   // Cuándo ocurrió el evento
evento.preventDefault()  // Detener comportamiento por defecto
evento.stopPropagation() // Detener propagación`,
            commonEvents: "Tipos de Eventos Comunes",
            mouseEvents: "Eventos de Ratón",
            keyboardEvents: "Eventos de Teclado",
            formEvents: "Eventos de Formulario",
            documentEvents: "Eventos de Documento",
            interactiveDemo: "Demo Interactiva",
            interactWithMe: "¡Interactúa conmigo!",
            eventLogHere: "El registro de eventos aparecerá aquí",
            typeHere: "Escribe aquí para eventos de input",
            clickMe: "Haz Clic",
            // Contenido nuevo
            eventOptionsTitle: "Opciones de Event Listener",
            eventOptionsCode: `// Sintaxis con objeto de opciones
elemento.addEventListener('click', manejador, {
    once: true,    // Auto-eliminar tras el primer disparo
    passive: true, // No llamará preventDefault()
    capture: true  // Usar fase de captura
});

// Uso común: listeners de scroll pasivos
window.addEventListener('scroll', onScroll, { passive: true });`,
            customEventsTitle: "Eventos Personalizados",
            customEventsCode: `// Crear evento personalizado
const evento = new CustomEvent('usuarioLogueado', {
    detail: { username: 'juan', id: 123 }
});

// Escucharlo
document.addEventListener('usuarioLogueado', (e) => {
    console.log('Usuario:', e.detail.username);
});

// Dispararlo
document.dispatchEvent(evento);`,
            keyboardPropsTitle: "Propiedades de Eventos de Teclado",
            keyboardPropsCode: `evento.key      // 'Enter', 'a', 'ArrowUp'
evento.code     // 'Enter', 'KeyA', 'ArrowUp'
evento.shiftKey // true si Shift pulsado
evento.ctrlKey  // true si Ctrl pulsado
evento.altKey   // true si Alt pulsado
evento.metaKey  // true si Meta (Cmd/Win) pulsado`
        },
        
        // Sección 8: Delegación
        delegation: {
            number: "08",
            title: "Delegación de Eventos y Propagación",
            bubblingCapturing: "Propagación y Captura de Eventos",
            outer: "Externo (Documento)",
            middle: "Medio (Body)",
            inner: "Interno (Botón)",
            clickButton: "Haz Clic",
            clickToSee: "¡Haz clic en el botón para ver la propagación de eventos!",
            pattern: "Patrón de Delegación de Eventos",
            patternCode: `// En lugar de añadir listeners a cada elemento:
document.querySelectorAll('.elemento').forEach(item => {
    item.addEventListener('click', manejarClic);
});

// Añade un listener al padre:
padre.addEventListener('click', (e) => {
    if (e.target.matches('.elemento')) {
        manejarClic(e);
    }
});

// Ventajas:
// ✅ Funciona con elementos añadidos dinámicamente
// ✅ Usa menos memoria
// ✅ Menos código que gestionar`,
            interactiveDemo: "Demo Interactiva - Delegación",
            addItem: "Añadir Elemento",
            clickAnyItem: "¡Haz clic en cualquier elemento - la delegación los maneja todos!",
            // Contenido nuevo
            stopPropagationTitle: "stopPropagation vs stopImmediatePropagation",
            stopPropagationCode: `// stopPropagation - detiene la propagación a padres
elemento.addEventListener('click', (e) => {
    e.stopPropagation();
    // Otros listeners en ESTE elemento siguen ejecutándose
});

// stopImmediatePropagation - detiene todo
elemento.addEventListener('click', (e) => {
    e.stopImmediatePropagation();
    // Ningún otro listener se ejecuta, incluyendo este elemento
});`,
            realWorldTitle: "Patrones de Delegación del Mundo Real",
            realWorldCode: `// Patrón 1: Lista dinámica
lista.addEventListener('click', (e) => {
    const item = e.target.closest('.item-lista');
    if (item) item.classList.toggle('seleccionado');
});

// Patrón 2: Formulario con campos dinámicos
form.addEventListener('input', (e) => {
    if (e.target.matches('input, textarea')) {
        validarCampo(e.target);
    }
});

// Patrón 3: Navegación por teclado
document.addEventListener('keydown', (e) => {
    if (e.target.matches('.editable')) {
        manejarTeclaEdicion(e);
    }
});`
        },
        
        // Sección 9: Estilos
        styles: {
            number: "09",
            title: "Estilos y Clases",
            inlineStyles: "Estilos en Línea",
            inlineStylesCode: `// Establecer estilos individuales
elemento.style.color = 'rojo';
elemento.style.backgroundColor = 'azul';
elemento.style.padding = '20px';

// Establecer múltiples estilos
Object.assign(elemento.style, {
    color: 'blanco',
    background: 'negro',
    padding: '10px'
});

// Obtener estilo computado
const color = getComputedStyle(elemento).color;`,
            classListAPI: "API classList",
            classListAPICode: `// Añadir clase
elemento.classList.add('activo');

// Eliminar clase
elemento.classList.remove('activo');

// Alternar clase
elemento.classList.toggle('activo');

// Comprobar si tiene clase
elemento.classList.contains('activo'); // true/false

// Múltiples clases
elemento.classList.add('a', 'b', 'c');
elemento.classList.remove('a', 'b');

// Reemplazar clase
elemento.classList.replace('antiguo', 'nuevo');`,
            interactiveDemo: "Demo Interactiva",
            styleMe: "¡Estilízame!",
            toggleHighlight: "Alternar Resaltado",
            toggleRotate: "Alternar Rotación",
            toggleGrow: "Alternar Crecimiento",
            randomColor: "Color Aleatorio",
            // Contenido nuevo
            cssVariablesTitle: "Propiedades CSS Personalizadas (Variables)",
            cssVariablesCode: `// Leer variable CSS
const color = getComputedStyle(elemento)
    .getPropertyValue('--color-principal');

// Establecer variable CSS en elemento
elemento.style.setProperty('--color-principal', 'azul');

// Establecer en :root para cambio global
document.documentElement.style
    .setProperty('--color-tema', '#FF6B6B');`,
            rafTitle: "requestAnimationFrame para Animaciones Suaves",
            rafCode: `// Animación suave con rAF
function animar(elemento, objetivo) {
    const actual = elemento.offsetLeft;
    
    if (Math.abs(actual - objetivo) < 1) {
        elemento.style.left = objetivo + 'px';
        return;
    }
    
    elemento.style.left = actual + (objetivo - actual) * 0.1 + 'px';
    requestAnimationFrame(() => animar(elemento, objetivo));
}

// Iniciar animación
animar(elemento, 500);`,
            rafDesc: "requestAnimationFrame se sincroniza con la tasa de refresco del navegador (normalmente 60fps), proporcionando animaciones más suaves que setInterval."
        },
        
        // Sección 10: Práctica
        playground: {
            number: "10",
            title: "Editor Interactivo",
            jsEditor: "Editor JavaScript",
            runCode: "▶ Ejecutar",
            output: "Salida",
            clear: "Limpiar",
            outputPlaceholder: "Tu salida aparecerá aquí...",
            quickExamples: "Ejemplos Rápidos",
            selectElements: "Seleccionar Elementos",
            createElements: "Crear Elementos",
            eventHandling: "Manejo de Eventos",
            domTraversal: "Recorrido DOM",
            stylesClasses: "Estilos y Clases",
            animation: "Animación",
            // Ejemplos de código (comentarios traducidos)
            codeExampleSelect: `// Demo de Selección de Elementos
const output = document.getElementById('playground-output');

// Crear un contenedor
const container = document.createElement('div');
container.style.cssText = 'padding: 10px; margin: 10px; background: #FFE66D; border: 3px solid black;';

// Demostrar diferentes métodos de selección
container.innerHTML = \`
    <h4>Métodos de Selección:</h4>
    <p>getElementById: \${document.getElementById('playground-output') ? '¡Encontrado!' : 'No encontrado'}</p>
    <p>querySelector: \${document.querySelector('.section') ? '¡Sección encontrada!' : 'No encontrado'}</p>
    <p>querySelectorAll: \${document.querySelectorAll('.section').length} secciones encontradas</p>
\`;

output.appendChild(container);`,
            codeExampleCreate: `// Demo de Creación de Elementos
const output = document.getElementById('playground-output');

// Crear elementos
const card = document.createElement('div');
card.style.cssText = 'padding: 20px; background: #4ECDC4; border: 3px solid black; margin: 10px;';

const title = document.createElement('h3');
title.textContent = 'Elemento Creado';
title.style.cssText = 'margin-bottom: 10px;';

const text = document.createElement('p');
text.textContent = '¡Este elemento fue creado dinámicamente con JavaScript!';

const button = document.createElement('button');
button.textContent = '¡Haz clic!';
button.style.cssText = 'padding: 10px 20px; background: black; color: white; border: none; cursor: pointer; margin-top: 10px;';
button.addEventListener('click', function() {
    this.textContent = '¡Clicado!';
    this.style.background = '#FF6B6B';
});

card.appendChild(title);
card.appendChild(text);
card.appendChild(button);
output.appendChild(card);`,
            codeExampleEvents: `// Demo de Manejo de Eventos
const output = document.getElementById('playground-output');

const container = document.createElement('div');
container.style.cssText = 'padding: 20px; background: #FF6B6B; border: 3px solid black; margin: 10px; text-align: center;';

const hoverBox = document.createElement('div');
hoverBox.textContent = '¡Pasa el ratón por encima!';
hoverBox.style.cssText = 'padding: 30px; background: #FFE66D; border: 3px solid black; margin: 10px; transition: all 0.3s; cursor: pointer;';

hoverBox.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1) rotate(5deg)';
    this.textContent = '¡El ratón está aquí!';
});

hoverBox.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1) rotate(0deg)';
    this.textContent = '¡Pasa el ratón por encima!';
});

hoverBox.addEventListener('click', function() {
    this.style.background = this.style.background === 'rgb(78, 205, 196)' ? '#FFE66D' : '#4ECDC4';
});

container.appendChild(hoverBox);
output.appendChild(container);`,
            codeExampleTraverse: `// Demo de Recorrido DOM
const output = document.getElementById('playground-output');

// Encontrar la barra de navegación
const navbar = document.querySelector('.navbar');

const info = document.createElement('div');
info.style.cssText = 'padding: 20px; background: #C3B1E1; border: 3px solid black; margin: 10px;';

info.innerHTML = \`
    <h4>Recorriendo desde la Navbar:</h4>
    <p><strong>Padre:</strong> \${navbar.parentElement.tagName}</p>
    <p><strong>Hijos:</strong> \${Array.from(navbar.children).map(c => c.className || c.tagName).join(', ')}</p>
    <p><strong>Primer hijo:</strong> \${navbar.firstElementChild.className}</p>
    <p><strong>Último hijo:</strong> \${navbar.lastElementChild.className}</p>
    <p><strong>Siguiente hermano:</strong> \${navbar.nextElementSibling?.className || 'ninguno'}</p>
\`;

output.appendChild(info);`,
            codeExampleStyles: `// Demo de Estilos y Clases
const output = document.getElementById('playground-output');

const box = document.createElement('div');
box.textContent = '¡Estilízame!';
box.style.cssText = \`
    padding: 40px;
    background: #FFE66D;
    border: 3px solid black;
    margin: 10px;
    text-align: center;
    font-weight: bold;
    transition: all 0.3s ease;
    cursor: pointer;
\`;

// Añadir múltiples event listeners para diferentes estilos
box.addEventListener('click', function() {
    // Alternar clases
    this.style.background = this.style.background === 'rgb(255, 107, 107)' ? '#FFE66D' : '#FF6B6B';
    this.style.transform = this.style.transform === 'rotate(0deg)' ? 'rotate(5deg)' : 'rotate(0deg)';
});

box.addEventListener('dblclick', function() {
    this.style.transform = 'scale(1.2)';
    this.style.borderRadius = '50%';
});

output.appendChild(box);

// Añadir instrucciones
const instructions = document.createElement('p');
instructions.innerHTML = '<em>¡Clic para cambiar color, doble clic para transformar!</em>';
output.appendChild(instructions);`,
            codeExampleAnimation: `// Demo de Animación
const output = document.getElementById('playground-output');

// Crear cajas animadas
for (let i = 0; i < 5; i++) {
    const box = document.createElement('div');
    box.textContent = \`Caja \${i + 1}\`;
    box.style.cssText = \`
        display: inline-block;
        padding: 20px 30px;
        background: #4ECDC4;
        border: 3px solid black;
        margin: 5px;
        font-weight: bold;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
    \`;
    
    output.appendChild(box);
    
    // Animación escalonada
    setTimeout(() => {
        box.style.opacity = '1';
        box.style.transform = 'translateY(0)';
    }, i * 100);
}

// Añadir animación keyframe
const style = document.createElement('style');
style.textContent = \`
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }
\`;
document.head.appendChild(style);

// Hacer que las cajas pulsen al pasar el ratón
setTimeout(() => {
    output.querySelectorAll('div').forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.animation = 'pulse 0.5s ease infinite';
        });
        box.addEventListener('mouseleave', function() {
            this.style.animation = 'none';
        });
    });
}, 600);`,
            // Código por defecto del playground
            defaultCode: `// ¡Intenta escribir tu propio código DOM!
// Ejemplo: 
const output = document.getElementById('playground-output');
output.innerHTML = '<h3>¡Hola desde tu código!</h3>';
output.style.color = '#FF6B6B';

// Intenta crear elementos
const newDiv = document.createElement('div');
newDiv.className = 'created-element';
newDiv.textContent = '¡Fui creado dinámicamente!';
newDiv.style.cssText = 'padding: 10px; margin: 10px; background: #FFE66D; border: 3px solid black;';
output.appendChild(newDiv);

// Intenta añadir un event listener
newDiv.addEventListener('click', function() {
    this.style.background = this.style.background === 'rgb(255, 107, 107)' ? '#FFE66D' : '#FF6B6B';
    this.textContent = '¡Me hicieron clic!';
});`
        },
        
        // Sección 11: Rendimiento (Nueva)
        performance: {
            number: "11",
            title: "Rendimiento y Buenas Prácticas",
            reflowTitle: "Entender Reflow y Repaint",
            reflowDesc: "Cuando modificas el DOM, el navegador puede necesitar recalcular el layout y redibujar píxeles.",
            reflow: "Reflow",
            reflowDef: "Recalcular el layout cuando cambian las dimensiones. ¡Costoso!",
            repaint: "Repaint",
            repaintDef: "Redibujar píxeles cuando cambian los colores. Menos costoso.",
            reflowTriggerTitle: "Dispara Reflow:",
            reflowTriggers: [
                "Cambiar ancho, alto, márgenes, padding",
                "Añadir/eliminar elementos",
                "Cambiar tamaño o familia de fuente",
                "Leer propiedades de layout (offsetWidth, scrollTop, etc.)"
            ],
            repaintTriggerTitle: "Dispara Repaint:",
            repaintTriggers: [
                "Cambiar colores (color, background, border-color)",
                "Cambiar visibility",
                "Cambiar opacity"
            ],
            optimizationTitle: "Técnicas de Optimización",
            optimization1: "Agrupar Cambios en el DOM",
            optimization1Code: `// Mal - múltiples reflows
for (let i = 0; i < 100; i++) {
    const div = document.createElement('div');
    container.appendChild(div); // ¡Reflow cada vez!
}

// Bien - único reflow
const fragment = document.createDocumentFragment();
for (let i = 0; i < 100; i++) {
    const div = document.createElement('div');
    fragment.appendChild(div);
}
container.appendChild(fragment); // Único reflow`,
            optimization2: "Usar Clases CSS en Vez de Estilos en Línea",
            optimization2Code: `// Mal - múltiples cambios de estilo
elemento.style.width = '100px';
elemento.style.height = '100px';
elemento.style.background = 'rojo';

// Bien - único cambio de clase
elemento.classList.add('estilizado');`,
            optimization3: "Leer y Luego Escribir",
            optimization3Code: `// Mal - fuerza reflow cada vez
const h1 = elemento1.offsetHeight;
elemento1.style.height = h1 + 10 + 'px';
const h2 = elemento2.offsetHeight; // ¡Reflow forzado!
elemento2.style.height = h2 + 10 + 'px';

// Bien - agrupar lecturas, luego escrituras
const h1 = elemento1.offsetHeight;
const h2 = elemento2.offsetHeight;
elemento1.style.height = h1 + 10 + 'px';
elemento2.style.height = h2 + 10 + 'px';`,
            optimization4: "Ocultar Durante los Cambios",
            optimization4Code: `// Ocultar elemento temporalmente
elemento.style.display = 'none';
// Hacer muchos cambios...
elemento.style.display = 'block';
// Único reflow al mostrar`,
            virtualDOMTitle: "Concepto de Virtual DOM",
            virtualDOMDesc: "Librerías como React usan un Virtual DOM para minimizar operaciones en el DOM real:",
            virtualDOMStep1: "Los cambios se hacen en un objeto JavaScript (Virtual DOM)",
            virtualDOMStep2: "El Virtual DOM se compara con la versión anterior (diffing)",
            virtualDOMStep3: "Solo las diferencias se aplican al DOM real",
            virtualDOMStep4: "Esto agrupa actualizaciones y minimiza reflows",
            pitfallsTitle: "Errores Comunes a Evitar",
            pitfall1: "❌ Leer propiedades de layout en bucles",
            pitfall2: "❌ Añadir elementos uno a uno",
            pitfall3: "❌ Usar innerHTML en bucles ajustados",
            pitfall4: "❌ No eliminar event listeners",
            pitfall5: "❌ Modificar el DOM durante animaciones",
            pitfall6: "❌ Usar XMLHttpRequest síncrono"
        },
        
        // Roadmap
        roadmap: {
            title: "Ruta de Aprendizaje",
            progress: "{count} de {total} completados",
            clearProgress: "Limpiar",
            progressCleared: "¡Progreso limpiado!"
        },
        
        // Pie de página
        footer: {
            builtWith: "Hecho con 💛 para ayudarte a dominar el DOM",
            keepLearning: "¡Sigue aprendiendo, sigue creando!"
        },
        
        // Cambio de idioma
        lang: {
            en: "EN",
            es: "ES"
        },
        
        // Mensajes de demo
        demo: {
            found: "¡Encontrado!",
            notFound: "No encontrado",
            sectionsFound: "secciones encontradas",
            newHtmlContent: "<strong style='color: #FF6B6B;'>¡Nuevo contenido HTML!</strong><p>Con texto <em>formateado</em>.</p>",
            plainTextOnly: "¡Solo texto plano - sin etiquetas HTML renderizadas!",
            visibleTextOnly: "¡Solo el texto visible se devuelve/establece!",
            updated: "¡Actualizado!",
            changed: "¡Cambiado!",
            modified: "¡Modificado!",
            domElement: "Elemento DOM",
            noPrevSibling: "No hay hermano anterior",
            noNextSibling: "No hay hermano siguiente",
            parentNode: "parentNode - Encontrado: Padre",
            prevSibling: "previousElementSibling - Encontrado: Hijo 1",
            nextSibling: "nextElementSibling - Encontrado: Hijo 3",
            firstChild: "firstElementChild - Encontrado: Hijo 1",
            lastChild: "lastElementChild - Encontrado: Hijo 3",
            clickToTraverse: "Pulsa un botón para recorrer desde \"Hijo 2\"",
            mouseEntered: "El ratón entró en la caja",
            mouseLeft: "El ratón salió de la caja",
            doubleClicked: "¡Doble clic!",
            inputFocused: "Input enfocado",
            inputBlurred: "Input desenfocado",
            buttonClicked: "¡Botón pulsado!",
            clickToSeeBubbling: "¡Haz clic en el botón para ver la propagación de eventos!",
            capturing: "Capturando",
            target: "Objetivo",
            bubbling: "Propagando",
            buttonClickedExclaim: "¡BOTÓN PULSADO!",
            delegationHandles: "¡Haz clic en cualquier elemento - la delegación los maneja todos!",
            clicked: "Clicado:",
            handledByDelegation: "(¡manejado por delegación!)",
            outputPlaceholder: "Tu salida aparecerá aquí...",
            error: "Error:",
            createdDynamically: "¡Fui creado dinámicamente!",
            wasClicked: "¡Me hicieron clic!",
            helloFromCode: "¡Hola desde tu código!"
        }
    }
};

// ==========================================
// i18n FUNCTIONS
// ==========================================

let currentLang = localStorage.getItem('dom-mastery-lang') || 'en';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('dom-mastery-lang', lang);
    document.documentElement.lang = lang === 'es' ? 'es-ES' : 'en';
    translatePage();
}

function toggleLanguage() {
    setLanguage(currentLang === 'en' ? 'es' : 'en');
}

function t(key) {
    const keys = key.split('.');
    let value = translations[currentLang];
    for (const k of keys) {
        value = value?.[k];
    }
    return value || key;
}

function translatePage() {
    // Translate all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const translation = t(key);
        if (translation) {
            el.innerHTML = translation;
        }
    });
    
    // Translate all elements with data-i18n-placeholder attribute
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        const translation = t(key);
        if (translation) {
            el.placeholder = translation;
        }
    });
    
    // Update code examples in playground
    const codeInput = document.getElementById('code-input');
    if (codeInput && codeInput.dataset.example === 'default') {
        codeInput.value = t('playground.defaultCode');
    }
    
    // Update active language button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLang);
});