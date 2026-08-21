// ============================================================
// CyberShadowSensei Terminal v3 -- Full Filesystem Simulation
// ============================================================

(function () {
    'use strict';

    const outputEl = document.getElementById('output');
    const inputEl = document.getElementById('cmd-input');
    const terminalEl = document.getElementById('terminal');
    const promptEl = document.getElementById('prompt');

    // ── Filesystem ──────────────────────────────────────────

    const fs = {
        'about.txt': [
            'Shriyukt Gupta',
            '------------------------------------',
            'Systems Engineer',
            'AI/ML  |  Edge AI  |  Full-Stack',
            'Dehradun, India',
            '',
            'Currently building:',
            '> Intelligent systems that connect',
            '> software with the physical world.',
            '',
            'I build things that see, hear, and think for themselves.',
            'Patented smart glasses. Hackathon-winning deepfake detector.',
            'Sole engineer keeping an agri-tech CV pipeline alive in the field.',
        ],
        'contact.txt': [
            'GitHub     github.com/CyberShadowSensei',
            'LinkedIn   linkedin.com/in/shriyukt',
            'Email      shriyuktgupta@gmail.com',
        ],
        'experience.txt': [
            'Systems Engineer | Hydroagrix AI | 2025 - Present',
            '  - Engineered a multi-class plant-growth CV model across 3 datasets',
            '  - Deployed ML models to Raspberry Pi and ESP32 edge devices',
            '  - Sole technical hire: own model dev, edge deploy, and HW integration',
            '  - Architecting an autonomous ROS2/SLAM delivery rover',
            '',
            'Software Systems & Automation Intern | Vijit Law Firm | 2024',
            '  - Built a SQL-based automation system for case/document workflows',
            '  - Gathered stakeholder requirements and translated to tech specs',
            '',
            'Robotics Bootcamp Lead & Mentor | TBI-GEU | 2026',
            '  - Mentored two 4-person beginner teams through a 3-day sprint',
            '  - 100% of participants delivered working end-to-end demos',
        ],
        'achievements.txt': [
            'Patent Published (2026)',
            '  Wearable Accessibility System with On-Device Processing',
            '  App No. 202611011625',
            '',
            'Winner -- Escape Da Vinci Hackathon 2026',
            '  Built "Veritas", a multimodal deepfake detector in 24 hours',
            '',
            'Winner -- INNOVEX Hackathon London 2026 (Tara Infotech UK)',
            '  Shipped a live deployment of the Autonomous PM AI Agent',
            '',
            'Selected -- IVI Ventures Cohort 3, ISB Hyderabad',
            '  Pitched smart-glasses venture to investors and AIC CEO',
            '',
            'Top 15 Finalist -- TechSprint 48 (1,792+ teams)',
            'Finalist -- GraphETHon 2.0 (rebuilt smart-glasses on ESP32 live)',
        ],
        'Shriyukt_Gupta_resume.pdf': '__DOWNLOAD__',
        'projects': {
            'real-lies.txt': [
                'real-lies -- Multimodal Misinformation Detection',
                'https://github.com/CyberShadowSensei/real-lies',
                '---------------------------------------------------',
                'Stack: FastAPI, React, Groq, OpenRouter, Whisper',
                '',
                'A fact-checking system combining Vision LLMs, Whisper,',
                'LLaMA-3.3-70B, and the Google Fact Check API to flag',
                'deepfakes across text, audio, and video.',
                '',
                'Winner: Escape Da Vinci Hackathon 2026.',
            ],
            'capsule-corp.txt': [
                'capsule-corp -- Enterprise QA Platform',
                'https://github.com/CyberShadowSensei/capsule-corp',
                '---------------------------------------------------',
                'Stack: Python, LangGraph, EasyOCR, Groq, Docker',
                '',
                'Enterprise QA platform with LangGraph orchestration.',
                'Ingests documents via OCR and RAG pipelines to answer',
                'complex multi-hop questions over large corpora.',
            ],
            'spectra.txt': [
                'spectra -- Accessibility + Real-Time Computer Vision',
                'https://github.com/CyberShadowSensei/spectra',
                '---------------------------------------------------',
                'Stack: YOLOv8, Azure Apps, React, FastAPI',
                '',
                'Real-time computer vision system for accessibility.',
                'Detects objects and hazards to assist visually impaired',
                'users. Deployed on Azure with a React frontend.',
            ],
            'nexus-ticket.txt': [
                'nexus-ticket -- Autonomous Support + Ticket Clustering',
                'https://github.com/CyberShadowSensei/nexus-ticket',
                '---------------------------------------------------',
                'Stack: JavaScript, Ollama, Groq, RAG, Vector Search',
                '',
                'Enterprise support-ticket platform that clusters tickets',
                'by intent and auto-generates resolution SOPs across 5 domains.',
                'Deterministic generative-AI fallback for high availability.',
            ],
            'pm-ai-agent.txt': [
                'pm-ai-agent -- AI Project Manager + Agentic Workflows',
                'https://github.com/CyberShadowSensei/Project-Manager-AI-Agent',
                '---------------------------------------------------',
                'Stack: TypeScript, Next.js, React 19, MongoDB, LangChain, Groq',
                '',
                'AI agent that ingests project docs via RAG, tracks execution',
                'health, and auto-generates dependency-mapped task plans.',
                '',
                'Winner: INNOVEX Hackathon 2026 (London).',
            ],
            'contextAI.txt': [
                'contextAI -- Contextual AI + Memory Engine + Voice',
                'https://github.com/CyberShadowSensei/contextAI',
                '---------------------------------------------------',
                'Stack: Python, FAISS, Whisper, Voice I/O',
                '',
                'Multimodal RAG "second brain" assistant.',
                'Fuses speech-to-text, vision, and vector retrieval',
                'with local-first privacy and a knowledge-graph visualizer.',
            ],
        },
    };

    // ── State ───────────────────────────────────────────────

    let cwd = '/home/cyber';
    const HOME = '/home/cyber';
    const history = [];
    let historyIndex = -1;

    // ── Helpers ─────────────────────────────────────────────

    function resolvePath(input) {
        let target = input.trim();
        if (target === '~' || target === '') return HOME;
        if (target === '..') {
            if (cwd === HOME) return HOME;
            return HOME;
        }
        if (target === '.') return cwd;
        // Absolute path
        if (target.startsWith('/home/cyber/')) return target.replace(/\/+$/, '');
        if (target.startsWith('/home/cyber')) return HOME;
        // Relative path
        if (cwd === HOME) return HOME + '/' + target.replace(/\/+$/, '');
        return cwd + '/' + target.replace(/\/+$/, '');
    }

    function getNode(path) {
        if (path === HOME) return fs;
        const rel = path.replace(HOME + '/', '');
        const parts = rel.split('/');
        let node = fs;
        for (const p of parts) {
            if (node && typeof node === 'object' && !Array.isArray(node) && p in node) {
                node = node[p];
            } else {
                return undefined;
            }
        }
        return node;
    }

    function isDir(node) {
        return node && typeof node === 'object' && !Array.isArray(node);
    }

    function promptStr() {
        const display = cwd === HOME ? '~' : '~' + cwd.replace(HOME, '');
        return 'cyber@shadowsensei:' + display + '$';
    }

    // ── Output ──────────────────────────────────────────────

    function print(text, cls) {
        const div = document.createElement('div');
        div.className = 'line' + (cls ? ' ' + cls : '');
        div.innerHTML = text;
        outputEl.appendChild(div);
    }

    function printLines(lines, cls) {
        lines.forEach(function (l) { print(l, cls); });
    }

    function printGap() {
        print('', 'section-gap');
    }

    function echoCmd(cmd) {
        const div = document.createElement('div');
        div.className = 'cmd-echo';
        div.innerHTML = '<span class="prompt-echo">' + promptStr() + '</span> ' + escapeHtml(cmd);
        outputEl.appendChild(div);
    }

    function escapeHtml(s) {
        const d = document.createElement('div');
        d.textContent = s;
        return d.innerHTML;
    }

    function scrollBottom() {
        terminalEl.scrollTop = terminalEl.scrollHeight;
    }

    // ── Commands ────────────────────────────────────────────

    const commands = {};

    commands.help = function () {
        printLines([
            '',
            'Available commands:',
            '',
            '  help          Show this help message',
            '  whoami        Display profile summary',
            '  ls            List files in current directory',
            '  cd <dir>      Change directory',
            '  cat <file>    View file contents',
            '  pwd           Print working directory',
            '  tree          Show directory tree',
            '  projects      List all projects with descriptions',
            '  experience    View professional work history',
            '  achievements  View patents, awards, recognitions',
            '  contact       Display contact information',
            '  resume        Download resume PDF',
            '  clear         Clear terminal',
            '',
        ]);
    };

    commands.whoami = function () {
        printLines([
            '',
            '<span class="line-bold line-green">Shriyukt Gupta</span>',
            '────────────────────────────────',
            'Systems Engineer',
            'AI/ML  |  Edge AI  |  Hardware',
            'Dehradun, India',
            '',
            '<span class="line-dim">Currently building:</span>',
            '<span class="line-dim">&gt; Intelligent systems that connect</span>',
            '<span class="line-dim">&gt; software with the physical world.</span>',
            '',
        ]);
    };

    commands.pwd = function () {
        print(cwd);
    };

    commands.clear = function () {
        outputEl.innerHTML = '';
    };

    commands.ls = function (args) {
        const target = args.length > 0 ? resolvePath(args[0]) : cwd;
        const node = getNode(target);
        if (node === undefined) {
            print('ls: cannot access \'' + args[0] + '\': No such file or directory', 'line-red');
            return;
        }
        if (!isDir(node)) {
            print(args[0] || target.split('/').pop());
            return;
        }
        const entries = Object.keys(node).sort();
        let out = '';
        entries.forEach(function (e) {
            if (isDir(node[e])) {
                out += '<span class="line-blue line-bold">' + e + '/</span>  ';
            } else {
                out += e + '  ';
            }
        });
        print(out);
    };

    commands.cd = function (args) {
        if (args.length === 0 || args[0] === '~') {
            cwd = HOME;
            updatePrompt();
            return;
        }
        const target = resolvePath(args[0]);
        const node = getNode(target);
        if (node === undefined) {
            print('cd: no such file or directory: ' + args[0], 'line-red');
            return;
        }
        if (!isDir(node)) {
            print('cd: not a directory: ' + args[0], 'line-red');
            return;
        }
        cwd = target;
        updatePrompt();
    };

    commands.cat = function (args) {
        if (args.length === 0) {
            print('cat: missing operand', 'line-red');
            return;
        }
        const target = resolvePath(args[0]);
        const node = getNode(target);
        if (node === undefined) {
            print('cat: ' + args[0] + ': No such file or directory', 'line-red');
            return;
        }
        if (isDir(node)) {
            print('cat: ' + args[0] + ': Is a directory', 'line-red');
            return;
        }
        if (node === '__DOWNLOAD__') {
            printLines([
                '',
                'Shriyukt_Gupta_resume.pdf -- binary file.',
                'Use the "resume" command to download.',
                '',
            ]);
            return;
        }
        printGap();
        printLines(node);
        printGap();
    };

    commands.tree = function (args) {
        const target = args.length > 0 ? resolvePath(args[0]) : cwd;
        const node = getNode(target);
        if (node === undefined || !isDir(node)) {
            print('tree: \'' + (args[0] || '.') + '\' is not a valid directory', 'line-red');
            return;
        }
        const displayName = target === HOME ? '~' : target.split('/').pop();
        print('<span class="line-blue line-bold">' + displayName + '/</span>');
        const entries = Object.keys(node).sort();
        entries.forEach(function (e, i) {
            const isLast = i === entries.length - 1;
            const prefix = isLast ? '└── ' : '├── ';
            if (isDir(node[e])) {
                print(prefix + '<span class="line-blue line-bold">' + e + '/</span>');
                const subEntries = Object.keys(node[e]).sort();
                subEntries.forEach(function (se, si) {
                    const subIsLast = si === subEntries.length - 1;
                    const subPrefix = (isLast ? '    ' : '│   ') + (subIsLast ? '└── ' : '├── ');
                    print(subPrefix + se);
                });
            } else {
                print(prefix + e);
            }
        });
    };

    commands.projects = function () {
        const pDir = fs['projects'];
        const names = Object.keys(pDir).sort();
        printGap();
        names.forEach(function (name, i) {
            const lines = pDir[name];
            const title = lines[0] || name;
            const url = lines[1] || '';
            print('<span class="line-bold line-green">' + (i + 1) + '. ' + title + '</span>');
            if (url) print('   <a href="' + url + '" target="_blank">' + url + '</a>', 'line-dim');
            // Print stack line
            if (lines[3]) print('   ' + lines[3], 'line-dim');
            print('');
        });
        print('Use "cat projects/&lt;name&gt;.txt" for full details.', 'line-dim');
        printGap();
    };

    commands.experience = function () {
        commands.cat(['experience.txt']);
    };

    commands.achievements = function () {
        commands.cat(['achievements.txt']);
    };

    commands.contact = function () {
        commands.cat(['contact.txt']);
    };

    commands.resume = function () {
        printLines([
            '',
            'Initiating file transfer...',
            '',
        ], 'line-dim');
        printLines([
            '<a href="Shriyukt_Gupta_resume.pdf" target="_blank">[Download Shriyukt_Gupta_resume.pdf]</a>',
            '',
            '<span class="line-dim">If the file does not load, place Shriyukt_Gupta_resume.pdf in the repository root.</span>',
            '',
        ]);
    };

    commands.sudo = function () {
        print('cyber is not in the sudoers file. This incident will be reported.', 'line-red');
    };

    // ── Input handling ──────────────────────────────────────

    function updatePrompt() {
        promptEl.textContent = promptStr();
    }

    function processCommand(raw) {
        const trimmed = raw.trim();
        if (!trimmed) return;

        history.push(trimmed);
        historyIndex = history.length;

        echoCmd(trimmed);

        const parts = trimmed.split(/\s+/);
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1);

        if (commands[cmd]) {
            commands[cmd](args);
        } else {
            print(cmd + ': command not found. Type "help" for available commands.', 'line-red');
        }
        scrollBottom();
    }

    // ── Event listeners ─────────────────────────────────────

    inputEl.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            processCommand(this.value);
            this.value = '';
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex > 0) {
                historyIndex--;
                this.value = history[historyIndex];
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex < history.length - 1) {
                historyIndex++;
                this.value = history[historyIndex];
            } else {
                historyIndex = history.length;
                this.value = '';
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            autocomplete(this);
        }
    });

    terminalEl.addEventListener('click', function () {
        inputEl.focus();
    });

    // ── Tab completion ──────────────────────────────────────

    function autocomplete(el) {
        const val = el.value;
        const parts = val.split(/\s+/);
        if (parts.length <= 1) {
            // Complete command names
            const prefix = parts[0].toLowerCase();
            const matches = Object.keys(commands).filter(function (c) { return c.startsWith(prefix); });
            if (matches.length === 1) {
                el.value = matches[0] + ' ';
            } else if (matches.length > 1) {
                echoCmd(val);
                print(matches.join('  '), 'line-dim');
            }
        } else {
            // Complete filenames
            const fileArg = parts[parts.length - 1];
            const node = getNode(cwd);
            if (!isDir(node)) return;
            const entries = Object.keys(node);
            const matches = entries.filter(function (e) { return e.startsWith(fileArg); });
            if (matches.length === 1) {
                parts[parts.length - 1] = matches[0];
                el.value = parts.join(' ');
                // Add trailing slash if directory
                if (isDir(node[matches[0]])) {
                    el.value += '/';
                }
            } else if (matches.length > 1) {
                echoCmd(val);
                print(matches.join('  '), 'line-dim');
            }
        }
    }

    // ── Boot sequence ───────────────────────────────────────

    function boot() {
        const bootLines = [
            { text: '<span class="line-dim">CyberShadowSensei Terminal v3.0</span>', delay: 0 },
            { text: '<span class="line-dim">Connecting to secure datastore...</span>', delay: 150 },
            { text: '<span class="line-green">Connection established.</span>', delay: 300 },
            { text: '', delay: 400 },
            { text: 'Welcome. Type <span class="line-green line-bold">help</span> to see available commands.', delay: 500 },
            { text: '', delay: 600 },
        ];

        inputEl.disabled = true;

        bootLines.forEach(function (item) {
            setTimeout(function () {
                print(item.text);
                scrollBottom();
            }, item.delay);
        });

        setTimeout(function () {
            // Auto-run whoami
            processCommand('whoami');
            inputEl.disabled = false;
            inputEl.focus();
            scrollBottom();
        }, 700);
    }

    boot();
})();
