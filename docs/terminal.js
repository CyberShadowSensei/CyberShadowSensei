const input = document.getElementById('cmd-input');
const output = document.getElementById('output');
const cursor = document.querySelector('.cursor');
const terminalContainer = document.getElementById('terminal-container');

// Update custom cursor position
function updateCursor() {
    const promptWidth = document.querySelector('.prompt').offsetWidth;
    // Estimate text width (Fira Code usually ~9.6px per char at 16px size)
    const textWidth = input.value.length * 9.6; 
    cursor.style.left = (promptWidth + textWidth + 10) + 'px';
}

input.addEventListener('input', updateCursor);
window.addEventListener('resize', updateCursor);

// Ensure clicking anywhere focuses input
document.addEventListener('click', () => input.focus());

// Output formatting helper
function print(text, className = '') {
    const el = document.createElement('div');
    el.innerHTML = text;
    if (className) el.className = className;
    output.appendChild(el);
    terminalContainer.scrollTop = terminalContainer.scrollHeight;
}

// Boot sequence
const bootText = [
    '<span class="dim">Initializing CyberShadowSensei Terminal v3.0...</span>',
    '<span class="dim">Connecting to secure datastore... </span><span class="highlight">OK</span>',
    '<span class="dim">Loading neural pathways... </span><span class="highlight">OK</span>',
    '<br>Welcome to the interactive portfolio of <span class="highlight">Shriyukt Gupta</span>.',
    'Type <span class="command">help</span> to view available commands.<br>'
];

let bootIndex = 0;
function runBoot() {
    if (bootIndex < bootText.length) {
        print(bootText[bootIndex]);
        bootIndex++;
        setTimeout(runBoot, 200);
    } else {
        input.disabled = false;
        input.focus();
        updateCursor();
    }
}

// Commands dictionary
const commands = {
    'help': `
Available Commands:
  <span class="command">about</span>       - Print short bio and skills
  <span class="command">experience</span>  - View professional work history
  <span class="command">projects</span>    - View featured engineering projects
  <span class="command">hackathons</span>  - List hackathon victories and standings
  <span class="command">achievements</span>- View patents, awards, and recognitions
  <span class="command">resume</span>      - Download or view full PDF resume
  <span class="command">clear</span>       - Clear the terminal screen
  <span class="command">sudo</span>        - ?????
`,
    'about': `
<span class="highlight">SHRIYUKT GUPTA</span>
Software Engineer — Full-Stack, AI Systems & Automation

Systems-focused Software Engineer specializing in deploying AI to the edge, 
multimodal processing, and building scalable full-stack applications.

<span class="warn">[TECH STACK]</span>
<span class="dim">Languages:</span> JavaScript/TypeScript, Python, Node.js (MERN)
<span class="dim">AI/ML:</span>     Computer Vision (YOLOv8), GenAI (LLaMA-3, Groq), RAG, Whisper, LangChain
<span class="dim">Systems:</span>   Raspberry Pi, ESP32, ROS2 & SLAM, Docker, Linux, Azure
`,
    'experience': `
<span class="highlight">Systems Engineer | Hydroagrix AI (2025 - Present)</span>
- Engineered a multi-class plant-growth CV model by consolidating 3 datasets.
- Deployed ML models directly to Raspberry Pi/ESP32, achieving 0ms cloud-latency.
- Spearheaded hardware/software integration for a 2-person startup.
- Architecting an autonomous ROS2/SLAM delivery rover using RPLIDAR S2.

<span class="highlight">Software Systems & Automation Intern | Vijit Law Firm (2024)</span>
- Designed and built a SQL-based automation system for case/document workflows.
- Accelerated document retrieval, saving an estimated 10 hours of manual work weekly.

<span class="highlight">Robotics Bootcamp Lead & Mentor | TBI-GEU (2026)</span>
- Mentored two beginner teams through a 3-day sprint to build AI surveillance tools.
`,
    'projects': `
<span class="warn">[PROJECT CLASSIFICATION: TOP SECRET]</span>

<span class="highlight">1. Smart Glasses for Accessibility</span>
   Built low-cost smart glasses utilizing on-device vision/NLP to assist impaired users.
   Optimized SBC OS for strict real-time latency. (Published Indian Patent)

<span class="highlight">2. Personal Memory Core (PMC)</span>
   Developed a multimodal RAG "second brain" fusing Whisper STT, Moondream vision, 
   and ChromaDB with local-first privacy safeguards.

<span class="highlight">3. Autonomous PM AI Agent</span>
   Engineered an AI agent (React, Node, Llama-3) that ingests docs via RAG, 
   tracks execution health, and auto-generates dependency task plans.

<span class="highlight">4. NexusAI Ticket Studio</span>
   Architected an enterprise support platform clustering tickets by intent 
   with a deterministic generative-AI fallback engine (Ollama, Groq).
`,
    'hackathons': `
<span class="highlight">-> Escape Da Vinci Hackathon 2026 (Winner)</span>
   Built "Veritas", a multimodal deepfake detector in 24 hours.

<span class="highlight">-> INNOVEX Hackathon London 2026 (Winner)</span>
   Shipped a live deployment of the Autonomous PM AI Agent.

<span class="highlight">-> TechSprint 48 (Top 15 Finalist)</span>
   Selected from 1,792+ participating teams.

<span class="highlight">-> GraphETHon 2.0 (Finalist)</span>
   Rebuilt smart-glasses core on ESP32 during the live event.
`,
    'achievements': `
<span class="dim">[RECORDS FOUND]</span>

- <span class="highlight">Patent Published (2026):</span> Wearable Accessibility System with On-Device Processing
- <span class="highlight">Selected Cohort Member:</span> IVI Ventures Cohort 3, ISB Hyderabad
- Pitched smart-glasses venture directly to investors and CEO of Atal Incubation Centre.
`,
    'resume': `
<span class="dim">Initiating file transfer protocol...</span>
<span class="highlight">SUCCESS:</span> File located.

Click the link below to download or view the PDF:
<a class="link" href="resume.pdf" target="_blank">[Download Shriyukt_Gupta_Resume.pdf]</a>

<span class="dim">(Note: Ensure 'resume.pdf' is placed in the docs/ folder on the server for this link to resolve properly.)</span>
`,
    'sudo': `
<span class="alert">cyber@shadowsensei is not in the sudoers file. This incident will be reported.</span>
`
};

input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const val = this.value.trim().toLowerCase();
        
        // Echo command
        print(`<span class="prompt">cyber@shadowsensei:~$</span> ${this.value}`);
        
        if (val === 'clear') {
            output.innerHTML = '';
        } else if (val === '') {
            // do nothing
        } else if (commands[val]) {
            print(commands[val]);
        } else {
            print(`<span class="alert">Command not found: ${val}. Type 'help' for a list of commands.</span><br>`);
        }
        
        this.value = '';
        updateCursor();
    }
});

// Start initialization
input.disabled = true;
setTimeout(runBoot, 500);
