const input = document.getElementById('cmd-input');
const output = document.getElementById('output');
const cursor = document.querySelector('.cursor');
const terminalContainer = document.getElementById('terminal-container');
const promptText = document.getElementById('prompt-text');

let currentPath = '~';

// File System Simulation
const fileSystem = {
    '~': {
        type: 'dir',
        contents: {
            'about.txt': { type: 'file', content: 'Systems-focused Software Engineer specializing in deploying AI to the edge, multimodal processing, and building scalable full-stack applications.' },
            'experience.txt': { type: 'file', content: '-> Systems Engineer | Hydroagrix AI (2025-Present)\n-> Software Systems Intern | Vijit Law Firm (2024)\n-> Robotics Bootcamp Lead | TBI-GEU (2026)' },
            'achievements.txt': { type: 'file', content: '- Patent Published: Wearable Accessibility System with On-Device Processing\n- Winner: Escape Da Vinci Hackathon 2026\n- Winner: INNOVEX Hackathon London 2026\n- Selected Cohort Member: IVI Ventures Cohort 3, ISB Hyderabad' },
            'resume.pdf': { type: 'file', content: 'To download the resume, click here: <a class="highlight" href="resume.pdf" target="_blank">[Download PDF]</a>' },
            'contact.txt': { type: 'file', content: 'Email: shriyuktgupta@gmail.com\nGitHub: github.com/CyberShadowSensei\nLinkedIn: linkedin.com/in/shriyukt' },
            'projects': {
                type: 'dir',
                contents: {
                    'smart-glasses.txt': { type: 'file', content: 'Built low-cost smart glasses utilizing on-device vision/NLP to assist impaired users. Optimized SBC OS for strict real-time latency.' },
                    'pmc.txt': { type: 'file', content: 'Personal Memory Core: Developed a multimodal RAG "second brain" fusing Whisper STT, Moondream vision, and ChromaDB.' },
                    'veritas.txt': { type: 'file', content: 'Multimodal Misinformation Detection: React + FastAPI fact-checking system combining Vision LLMs, Whisper, LLaMA-3. (Hackathon Winner)' },
                    'nexus-ai.txt': { type: 'file', content: 'Enterprise support platform clustering tickets by intent with a deterministic generative-AI fallback engine (Ollama, Groq).' }
                }
            }
        }
    }
};

function getDirObj(path) {
    if (path === '~') return fileSystem['~'];
    if (path === '~/projects') return fileSystem['~'].contents['projects'];
    return null;
}

// Special Commands Output
const specialOutputs = {
    'help': `
Available Commands:
  <span class="highlight">ls</span>       - List directory contents
  <span class="highlight">cd</span>       - Change directory
  <span class="highlight">cat</span>      - Read file contents
  <span class="highlight">pwd</span>      - Print working directory
  <span class="highlight">tree</span>     - List contents in a tree format
  <span class="highlight">clear</span>    - Clear the terminal screen

Shortcuts (Executable Commands):
  <span class="highlight">whoami</span>       <span class="highlight">projects</span>      <span class="highlight">resume</span>
  <span class="highlight">experience</span>   <span class="highlight">contact</span>       <span class="highlight">hackathons</span>
`,
    'whoami': `
<br>
Shriyukt Gupta
────────────────────────────
Systems Engineer
AI/ML • Edge AI • Hardware
Dehradun, India


Currently building:
> Intelligent systems that connect
> software with the physical world.
<br>
`,
    'projects': `Executing script: /bin/projects.sh...\n\n- Smart Glasses for Accessibility\n- Personal Memory Core (PMC)\n- Veritas Deepfake Detector\n- NexusAI Ticket Studio\n- Autonomous PM AI Agent\n\n(Tip: 'cd projects' and 'cat' the files for details!)`,
    'experience': fileSystem['~'].contents['experience.txt'].content,
    'contact': fileSystem['~'].contents['contact.txt'].content,
    'resume': fileSystem['~'].contents['resume.pdf'].content,
    'hackathons': fileSystem['~'].contents['achievements.txt'].content
};

function updateCursor() {
    const promptWidth = promptText.offsetWidth;
    const textWidth = input.value.length * 9.0; // Approx char width for Fira Code at 15px
    cursor.style.left = (promptWidth + textWidth + 10) + 'px';
}

input.addEventListener('input', updateCursor);
window.addEventListener('resize', updateCursor);
document.addEventListener('click', () => input.focus());

function print(text, className = '') {
    const el = document.createElement('div');
    el.innerHTML = text;
    if (className) el.className = className;
    output.appendChild(el);
    terminalContainer.scrollTop = terminalContainer.scrollHeight;
}

const bootText = [
    '<span class="dim">Booting CyberShadowSensei OS v4.0...</span>',
    '<span class="dim">Mounting virtual file system... </span><span class="success">OK</span>',
    '<span class="dim">Type </span><span class="highlight">help</span><span class="dim"> to view available commands.</span><br>'
];

let bootIndex = 0;
function runBoot() {
    if (bootIndex < bootText.length) {
        print(bootText[bootIndex]);
        bootIndex++;
        setTimeout(runBoot, 150);
    } else {
        input.disabled = false;
        input.focus();
        updateCursor();
    }
}

input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const rawCmd = this.value.trim();
        const args = rawCmd.split(' ').filter(Boolean);
        const cmd = args[0] ? args[0].toLowerCase() : '';
        
        print(`<span class="prompt">cyber@shadowsensei:${currentPath}$</span> ${rawCmd}`);
        
        if (cmd === 'clear') {
            output.innerHTML = '';
        } else if (cmd === '') {
            // do nothing
        } else if (specialOutputs[cmd]) {
            print(specialOutputs[cmd]);
        } else if (cmd === 'pwd') {
            print('/home/cyber' + currentPath.substring(1));
        } else if (cmd === 'ls') {
            const dir = getDirObj(currentPath);
            let out = [];
            for (let key in dir.contents) {
                if (dir.contents[key].type === 'dir') {
                    out.push(`<span class="dir">${key}/</span>`);
                } else {
                    out.push(`<span class="file">${key}</span>`);
                }
            }
            print(out.join('  '));
        } else if (cmd === 'cd') {
            const target = args[1];
            if (!target || target === '~') {
                currentPath = '~';
            } else if (target === '..') {
                currentPath = '~';
            } else if (target === 'projects' && currentPath === '~') {
                currentPath = '~/projects';
            } else if (target === 'projects/' && currentPath === '~') {
                currentPath = '~/projects';
            } else {
                print(`<span class="alert">cd: ${target}: No such file or directory</span>`);
            }
            promptText.textContent = \`cyber@shadowsensei:\${currentPath}$\`;
        } else if (cmd === 'cat') {
            const target = args[1];
            if (!target) {
                print(`<span class="alert">cat: missing file operand</span>`);
            } else {
                const dir = getDirObj(currentPath);
                if (dir.contents[target] && dir.contents[target].type === 'file') {
                    print(dir.contents[target].content);
                } else if (dir.contents[target] && dir.contents[target].type === 'dir') {
                    print(`<span class="alert">cat: ${target}: Is a directory</span>`);
                } else {
                    print(`<span class="alert">cat: ${target}: No such file or directory</span>`);
                }
            }
        } else if (cmd === 'tree') {
            if (currentPath === '~') {
                print(`.<br>├── about.txt<br>├── achievements.txt<br>├── contact.txt<br>├── experience.txt<br>├── resume.pdf<br>└── <span class="dir">projects/</span><br>    ├── nexus-ai.txt<br>    ├── pmc.txt<br>    ├── smart-glasses.txt<br>    └── veritas.txt`);
            } else {
                print(`.<br>├── nexus-ai.txt<br>├── pmc.txt<br>├── smart-glasses.txt<br>└── veritas.txt`);
            }
        } else {
            print(`<span class="alert">bash: ${cmd}: command not found</span>`);
        }
        
        this.value = '';
        updateCursor();
    }
});

input.disabled = true;
setTimeout(runBoot, 300);
