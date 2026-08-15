/* ========================================
   Terminal Typing Effect
   ======================================== */

function initTerminal() {
  const lines = [
    { prompt: '$ ', command: 'whoami', delay: 80 },
    { output: 'Ahmed Selmy', delay: 40 },
    { prompt: '$ ', command: 'cat role.txt', delay: 80 },
    { output: 'Cybersecurity & Network Engineer', delay: 40 },
    { prompt: '$ ', command: 'cat location.txt', delay: 80 },
    { output: 'Cairo, Egypt 🇪🇬', delay: 40 },
    { prompt: '$ ', command: 'ls skills/', delay: 80 },
    { output: 'pentesting/  networking/  devops/  forensics/', delay: 40 }
  ];

  const container = document.getElementById('terminal-body');
  if (!container) return;

  let lineIndex = 0;

  function typeLine() {
    if (lineIndex >= lines.length) { startInteractive(container); return; }

    const line = lines[lineIndex];
    const div = document.createElement('div');
    div.className = 'terminal-line';
    container.appendChild(div);

    if (line.output) {
      // Output line — type it directly
      let charIndex = 0;
      const text = line.output;
      div.innerHTML = '<span class="output"></span>';
      const span = div.querySelector('.output');

      const typeChar = () => {
        if (charIndex < text.length) {
          span.textContent += text[charIndex];
          charIndex++;
          setTimeout(typeChar, line.delay);
        } else {
          lineIndex++;
          setTimeout(typeLine, 300);
        }
      };
      typeChar();
    } else if (line.command === '_') {
      // Final blinking cursor
      div.innerHTML = '<span class="prompt">' + line.prompt + '</span><span class="cursor-blink"></span>';
    } else {
      // Command line — type with prompt
      let charIndex = 0;
      const text = line.command;
      div.innerHTML = '<span class="prompt">' + line.prompt + '</span><span class="command"></span><span class="cursor-blink"></span>';
      const span = div.querySelector('.command');
      const cursor = div.querySelector('.cursor-blink');

      const typeChar = () => {
        if (charIndex < text.length) {
          span.textContent += text[charIndex];
          charIndex++;
          setTimeout(typeChar, line.delay);
        } else {
          cursor.remove();
          lineIndex++;
          setTimeout(typeLine, 400);
        }
      };
      setTimeout(typeChar, 500);
    }
  }

  // Start after a brief delay
  setTimeout(typeLine, 800);
}

/* ---- Interactive shell ---- */
function startInteractive(container) {
  const hint = document.createElement('div');
  hint.className = 'terminal-line terminal-hint';
  hint.innerHTML = '<span class="output">Type <b>help</b> to explore. Try: about · projects · skills · contact</span>';
  container.appendChild(hint);
  showPrompt(container);
}

function showPrompt(container) {
  const line = document.createElement('div');
  line.className = 'terminal-line terminal-input-line';
  line.innerHTML = '<span class="prompt">ahmed@kali:~$&nbsp;</span>' +
    '<input class="terminal-input" id="terminal-input" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="terminal input">';
  container.appendChild(line);
  const input = line.querySelector('input');
  input.focus();
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const value = input.value.trim();
    input.removeAttribute('id');
    input.disabled = true;
    line.innerHTML = '<span class="prompt">ahmed@kali:~$&nbsp;</span><span class="command">' +
      escapeHtml(value) + '</span>';
    runCommand(value, container);
    showPrompt(container);
    container.scrollTop = container.scrollHeight;
  });
  // Refocus input when clicking anywhere in the terminal
  container.onclick = () => { const i = document.getElementById('terminal-input'); if (i) i.focus(); };
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function printOutput(container, html, cls) {
  const div = document.createElement('div');
  div.className = 'terminal-line';
  div.innerHTML = '<span class="output ' + (cls || '') + '">' + html + '</span>';
  container.appendChild(div);
}

function runCommand(raw, container) {
  const cmd = raw.toLowerCase();
  if (cmd === '') return;
  const commands = {
    help: 'Available commands:<br>' +
      '&nbsp;<b>about</b> &nbsp; &nbsp;- who I am<br>' +
      '&nbsp;<b>skills</b> &nbsp;- my technical stack<br>' +
      '&nbsp;<b>projects</b> - featured work<br>' +
      '&nbsp;<b>cv</b> &nbsp; &nbsp; &nbsp; - download my CV / Resume (PDF)<br>' +
      '&nbsp;<b>contact</b> &nbsp;- how to reach me<br>' +
      '&nbsp;<b>social</b> &nbsp;- my profiles<br>' +
      '&nbsp;<b>clear</b> &nbsp; - clear the screen',
    about: 'Ahmed Selmy — Cybersecurity &amp; Network Engineering student based in Cairo, Egypt. ' +
      'Focused on penetration testing, secure web development, network security and digital forensics.',
    whoami: 'ahmed_selmy',
    skills: 'Pen Testing · Network Security · Zero Trust · OWASP Top 10 · Digital Forensics · ' +
      'DevSecOps · Incident Response · Python · Linux',
    projects: '01. Zero-Trust Authentication Platform<br>' +
      '02. Campus Network Compiler<br>' +
      '03. Smart Parking Finder (AI)<br>' +
      '04. MeshZone · Container Scanner · Forensics Toolkit<br>' +
      '<span style="color:var(--text-muted)">→ scroll to the Projects section for details &amp; GitHub links</span>',
    cv: '📄 <a href="assets/Ahmed_Selmy_CV.pdf" download="Ahmed_Selmy_CV.pdf" target="_blank" style="color:var(--accent-cyan);text-decoration:underline;">Click here to download Ahmed_Selmy_CV.pdf</a>',
    resume: '📄 <a href="assets/Ahmed_Selmy_CV.pdf" download="Ahmed_Selmy_CV.pdf" target="_blank" style="color:var(--accent-cyan);text-decoration:underline;">Click here to download Ahmed_Selmy_CV.pdf</a>',
    contact: 'email: ahmedselmy360@gmail.com<br>location: Cairo, Egypt 🇪🇬<br>status: open to work ✓',
    email: 'ahmedselmy360@gmail.com',
    social: 'github:   github.com/ahmed230104036<br>linkedin: linkedin.com/in/ahmed-selmy-1ab2a52bb',
    date: new Date().toString(),
    banner: '&lt;A.Selmy/&gt; — secure systems, one commit at a time.',
    sudo: '<span class="term-error">[sudo] password for guest: </span> nice try 😏 — permission denied.',
    ls: 'about  skills  projects  cv  contact  social',
    pwd: '/home/ahmed/portfolio'
  };

  if (cmd === 'clear') {
    container.querySelectorAll('.terminal-line').forEach(n => n.remove());
    return;
  }
  if (commands.hasOwnProperty(cmd)) {
    printOutput(container, commands[cmd]);
  } else {
    printOutput(container,
      'command not found: ' + escapeHtml(raw) + ' — type <b>help</b> for a list.',
      'term-error');
  }
}

function setupTerminalChips(container) {
  document.querySelectorAll('.terminal-chip').forEach(chip => {
    chip.addEventListener('click', (e) => {
      e.stopPropagation();
      const cmd = chip.getAttribute('data-cmd');
      if (!cmd) return;

      if (cmd === 'clear') {
        container.querySelectorAll('.terminal-line').forEach(n => n.remove());
        showPrompt(container);
        return;
      }

      // Print command as if user typed it
      const cmdLine = document.createElement('div');
      cmdLine.className = 'terminal-line';
      cmdLine.innerHTML = '<span class="prompt">ahmed@kali:~$&nbsp;</span><span class="command">' + escapeHtml(cmd) + '</span>';
      
      const existingInput = container.querySelector('.terminal-input-line');
      if (existingInput) {
        container.insertBefore(cmdLine, existingInput);
      } else {
        container.appendChild(cmdLine);
      }

      runCommand(cmd, container);

      if (existingInput) {
        container.appendChild(existingInput);
        const input = existingInput.querySelector('input');
        if (input) input.focus();
      } else {
        showPrompt(container);
      }

      container.scrollTop = container.scrollHeight;
    });
  });
}

function initTerminalWrapper() {
  initTerminal();
  const container = document.getElementById('terminal-body');
  if (container) setupTerminalChips(container);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTerminalWrapper);
} else {
  initTerminalWrapper();
}
