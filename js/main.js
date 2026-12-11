/* ========================================
   Main JS — All Enhancements
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ---- 1. Preloader ----
  const preloader = document.getElementById('preloader');
  const preloaderPercent = document.getElementById('preloader-percent');
  let progress = 0;
  const preloaderInterval = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(preloaderInterval);
      setTimeout(() => {
        if (preloader) {
          preloader.classList.add('hidden');
          setTimeout(() => { preloader.style.display = 'none'; }, 600);
        }
      }, 400);
    }
    if (preloaderPercent) preloaderPercent.textContent = Math.floor(progress) + '%';
  }, 200);

  // ---- 2. Custom Cursor (GPU Accelerated, Ultra-Smooth, Natural Typing) ----
  const cursor = document.getElementById('custom-cursor');
  const follower = document.getElementById('cursor-follower');
  
  if (cursor && follower && window.innerWidth > 768) {
    let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
    let followerX = mouseX, followerY = mouseY;
    let isVisible = false;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        cursor.classList.remove('hidden-cursor');
        follower.classList.remove('hidden-cursor');
      }
      cursor.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
    });

    document.addEventListener('mouseleave', () => {
      isVisible = false;
      cursor.classList.add('hidden-cursor');
      follower.classList.add('hidden-cursor');
    });

    // Hide custom cursor when hovering inputs/textareas for natural typing
    document.querySelectorAll('input, textarea, select, .terminal-input').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hidden-cursor');
        follower.classList.add('hidden-cursor');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hidden-cursor');
        follower.classList.remove('hidden-cursor');
      });
    });

    function animateFollower() {
      // Snappy and crisp 0.22 interpolation factor
      followerX += (mouseX - followerX - 16) * 0.22;
      followerY += (mouseY - followerY - 16) * 0.22;
      follower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0)`;
      requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Scale effect on interactive elements
    document.querySelectorAll('a, button, .btn, .project-card, .skill-badge, .social-link, .cert-card, .filter-btn, .cert-filter-btn, .nav-cv-btn').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('active');
        follower.style.borderColor = 'rgba(0, 245, 255, 0.8)';
        follower.style.boxShadow = '0 0 16px rgba(0, 245, 255, 0.4)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('active');
        follower.style.borderColor = 'rgba(0, 245, 255, 0.45)';
        follower.style.boxShadow = '0 0 12px rgba(0, 245, 255, 0.15)';
      });
    });
  }

  // ---- 3. Scroll-to-Top Button ----
  const scrollTopBtn = document.getElementById('scroll-top');
  
  // ---- 4. Navbar Scroll Effect & Smooth Navigation ----
  const navbar = document.getElementById('navbar');

  // Smooth scroll on all anchor links with navbar height offset
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const navH = navbar ? navbar.offsetHeight : 70;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navH;

        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: 'smooth'
        });

        // Close mobile nav if open
        if (navLinks && navLinks.classList.contains('active')) {
          navLinks.classList.remove('active');
          if (hamburger) hamburger.classList.remove('active');
        }
      }
    });
  });

  // ---- 4b. Scroll Progress Bar ----
  const scrollProgress = document.getElementById('scroll-progress');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Scroll progress
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      scrollProgress.style.width = pct + '%';
    }

    // Scroll-to-top visibility
    if (scrollTopBtn) {
      if (scrollY > 500) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }
    
    // Navbar shrink
    if (navbar) {
      if (scrollY > 80) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });

  // ---- Scroll Reveal (Staggered, multi-variant) ----
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-pop');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  reveals.forEach(el => observer.observe(el));

  // ---- 3D Tilt Effect on Project Cards ----
  const cards = document.querySelectorAll('.project-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      // Glare follows cursor
      card.style.setProperty('--mx', x + 'px');
      card.style.setProperty('--my', y + 'px');
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
  });

  // ---- Mobile Nav Toggle ----
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      hamburger.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
      });
    });
  }

  // ---- Active Nav Highlight ----
  const trackedSections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-links a');

  function updateActiveNav() {
    let current = '';
    const scrollPos = window.scrollY + (navbar ? navbar.offsetHeight + 60 : 120);

    trackedSections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      const href = item.getAttribute('href');
      if (href === '#' + current) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // ---- Smooth counter animation for stats ----
  const statNumbers = document.querySelectorAll('.stat-number');
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'));
        const suffix = el.getAttribute('data-suffix') || '';
        let count = 0;
        const increment = Math.ceil(target / 40);
        const timer = setInterval(() => {
          count += increment;
          if (count >= target) {
            count = target;
            clearInterval(timer);
          }
          el.textContent = count + suffix;
        }, 30);
        statObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => statObserver.observe(el));

  // ---- Project Filters ----
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        if (filterValue === 'all') {
          card.classList.remove('hidden-filter');
        } else {
          const categories = card.getAttribute('data-category').split(' ');
          if (categories.includes(filterValue)) {
            card.classList.remove('hidden-filter');
          } else {
            card.classList.add('hidden-filter');
          }
        }
      });
    });
  });

  // ---- Certification Filters & Smart Top-9 Toggle ----
  const certFilterBtns = document.querySelectorAll('.cert-filter-btn');
  const certCards = Array.from(document.querySelectorAll('.cert-card'));
  const certsToggleBtn = document.getElementById('certs-toggle-btn');
  const certsToggleWrap = document.getElementById('certs-toggle-wrap');
  const INITIAL_VISIBLE_CERTS = 9;
  let certsExpanded = false;
  let currentCertFilter = 'all';

  function applyCertVisibility() {
    certCards.forEach((card, idx) => {
      if (currentCertFilter === 'all') {
        card.classList.remove('hidden-filter');
        if (!certsExpanded && idx >= INITIAL_VISIBLE_CERTS) {
          card.classList.add('cert-collapsed');
        } else {
          card.classList.remove('cert-collapsed');
          card.classList.add('visible');
        }
      } else {
        card.classList.remove('cert-collapsed');
        const categories = (card.getAttribute('data-cert-category') || '').split(' ');
        if (categories.includes(currentCertFilter)) {
          card.classList.remove('hidden-filter');
          card.classList.add('visible');
        } else {
          card.classList.add('hidden-filter');
        }
      }
    });

    if (certsToggleWrap && certsToggleBtn) {
      if (currentCertFilter === 'all' && certCards.length > INITIAL_VISIBLE_CERTS) {
        certsToggleWrap.classList.remove('hidden-toggle');
        certsToggleBtn.innerHTML = certsExpanded
          ? '<i class="fas fa-chevron-up"></i> Show Top 9 Certifications Only'
          : `<i class="fas fa-chevron-down"></i> Show All ${certCards.length} Certifications (30 Credentials)`;
      } else {
        certsToggleWrap.classList.add('hidden-toggle');
      }
    }
  }

  applyCertVisibility();

  if (certsToggleBtn) {
    certsToggleBtn.addEventListener('click', () => {
      certsExpanded = !certsExpanded;
      applyCertVisibility();
    });
  }

  certFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      certFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCertFilter = btn.getAttribute('data-cert-filter') || 'all';
      applyCertVisibility();
    });
  });

  // ---- Magnetic Buttons ----
  if (window.innerWidth > 768) {
    document.querySelectorAll('.magnetic').forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0, 0)';
      });
    });
  }

  // ---- Hero Role Rotator ----
  const roleRotator = document.getElementById('role-rotator');
  if (roleRotator) {
    const roles = [
      'Cybersecurity & Network Engineer',
      'Penetration Tester (CEH v12)',
      'SOC & SIEM Analyst',
      'DevSecOps Engineer',
      'IoT & Security Automation'
    ];
    let rIndex = 0, cIndex = 0, deleting = false;
    function typeRole() {
      const current = roles[rIndex];
      if (!deleting) {
        roleRotator.textContent = current.slice(0, ++cIndex);
        if (cIndex === current.length) {
          deleting = true;
          return setTimeout(typeRole, 1600);
        }
      } else {
        roleRotator.textContent = current.slice(0, --cIndex);
        if (cIndex === 0) {
          deleting = false;
          rIndex = (rIndex + 1) % roles.length;
        }
      }
      setTimeout(typeRole, deleting ? 45 : 90);
    }
    setTimeout(typeRole, 1200);
  }

  // ---- Section Title Text Scramble (on reveal) ----
  const scrambleChars = '!<>-_\\/[]{}=+*^?#________';
  function scrambleTitle(el) {
    const finalText = el.dataset.final;
    let frame = 0;
    const queue = finalText.split('').map((ch, i) => ({
      ch, start: Math.floor(i * 2), end: Math.floor(i * 2) + 12 + Math.floor(Math.random() * 12)
    }));
    function update() {
      let out = '';
      let done = 0;
      queue.forEach(q => {
        if (frame >= q.end) { out += q.ch; done++; }
        else if (frame >= q.start) {
          out += `<span style="color:var(--accent-purple);opacity:0.7">${scrambleChars[Math.floor(Math.random() * scrambleChars.length)]}</span>`;
        } else { out += ''; }
      });
      el.innerHTML = out;
      if (done < queue.length) { frame++; requestAnimationFrame(update); }
      else { el.textContent = finalText; }
    }
    update();
  }
  document.querySelectorAll('.section-title').forEach(title => {
    const span = title.querySelector('.prefix');
    if (!span) return;
    const textNode = title.lastChild;
    const labelEl = document.createElement('span');
    labelEl.className = 'title-text';
    labelEl.dataset.final = (textNode.textContent || '').trim();
    textNode.remove();
    title.appendChild(labelEl);
    const tObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          scrambleTitle(labelEl);
          tObserver.unobserve(labelEl);
        }
      });
    }, { threshold: 0.6 });
    tObserver.observe(labelEl);
  });

  // ---- UI Sound Engine (Web Audio, no files) ----
  const SoundFX = (() => {
    let ctx = null;
    let enabled = localStorage.getItem('uiSound') === '1';
    function ensureCtx() {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
    }
    function blip(freq, duration, type, gainVal) {
      if (!enabled) return;
      try {
        ensureCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type || 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(gainVal || 0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(); osc.stop(ctx.currentTime + duration);
      } catch (e) { /* audio not available */ }
    }
    return {
      hover: () => blip(880, 0.06, 'sine', 0.025),
      click: () => blip(440, 0.12, 'triangle', 0.05),
      isEnabled: () => enabled,
      setEnabled: (v) => { enabled = v; localStorage.setItem('uiSound', v ? '1' : '0'); if (v) ensureCtx(); }
    };
  })();

  document.querySelectorAll('a, button, .btn, .project-card, .skill-badge, .social-link, .filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => SoundFX.hover());
    el.addEventListener('click', () => SoundFX.click());
  });

  // ---- Sound Toggle ----
  const soundToggle = document.getElementById('sound-toggle');
  if (soundToggle) {
    const syncSoundIcon = () => {
      const on = SoundFX.isEnabled();
      soundToggle.classList.toggle('active', on);
      soundToggle.querySelector('i').className = on ? 'fas fa-volume-high' : 'fas fa-volume-xmark';
    };
    syncSoundIcon();
    soundToggle.addEventListener('click', () => {
      SoundFX.setEnabled(!SoundFX.isEnabled());
      syncSoundIcon();
      SoundFX.click();
    });
  }

  // ---- Performance / Low-Power Toggle ----
  const perfToggle = document.getElementById('perf-toggle');
  if (perfToggle) {
    const applyLowPower = (on) => {
      document.body.classList.toggle('low-power', on);
      perfToggle.classList.toggle('active', on);
      perfToggle.title = on ? 'Performance mode: ON' : 'Performance mode';
      if (window.PortfolioFX && window.PortfolioFX.particles) {
        on ? window.PortfolioFX.particles.stop() : window.PortfolioFX.particles.start();
      }
    };
    applyLowPower(localStorage.getItem('lowPower') === '1');
    perfToggle.addEventListener('click', () => {
      const on = !(localStorage.getItem('lowPower') === '1');
      localStorage.setItem('lowPower', on ? '1' : '0');
      applyLowPower(on);
    });
  }

  // ---- AJAX Contact Form (Formspree + Direct Fallback) ----
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit');
  if (contactForm && formStatus && submitBtn) {
    const originalBtn = submitBtn.innerHTML;
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const nameInput = contactForm.querySelector('#name');
      const emailInput = contactForm.querySelector('#email');
      const messageInput = contactForm.querySelector('#message');

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      if (!name || !email || !message) {
        formStatus.className = 'form-status error';
        formStatus.innerHTML = '> Please fill in all fields (Name, Email, Message) before sending.';
        return;
      }

      formStatus.className = 'form-status';
      formStatus.innerHTML = '> Transmitting encrypted payload...';
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin" style="margin-left:8px;"></i>';
      
      try {
        const res = await fetch(contactForm.action, {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: name,
            email: email,
            message: message,
            _subject: `New Portfolio Message from ${name}`,
            _captcha: 'false',
            _template: 'table'
          })
        });

        const data = await res.json().catch(() => ({}));
        if (res.ok || data.success === 'true' || data.success === true) {
          formStatus.innerHTML = '> ✓ Message transmitted successfully! I will get back to you shortly.';
          formStatus.className = 'form-status success';
          contactForm.reset();
        } else {
          const errMsg = data.message || 'Transmission notice';
          const mailtoLink = `mailto:ahmedselmy360@gmail.com?subject=Contact%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(message)}%0A%0AFrom:%20${encodeURIComponent(name)}%20(${encodeURIComponent(email)})`;
          formStatus.innerHTML = `> Notice: ${errMsg} <br><a href="${mailtoLink}" class="form-fallback-btn" style="color:var(--accent-cyan);text-decoration:underline;display:inline-block;margin-top:6px;"><i class="fas fa-envelope-open-text"></i> Click here to send directly via Email</a>`;
          formStatus.className = 'form-status error';
        }
      } catch (err) {
        const mailtoLink = `mailto:ahmedselmy360@gmail.com?subject=Contact%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(message)}%0A%0AFrom:%20${encodeURIComponent(name)}%20(${encodeURIComponent(email)})`;
        formStatus.innerHTML = `> Network issue. <a href="${mailtoLink}" style="color:var(--accent-cyan);text-decoration:underline;display:inline-block;margin-top:6px;"><i class="fas fa-envelope-open-text"></i> Click here to send via Email directly</a>`;
        formStatus.className = 'form-status error';
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtn;
      }
    });
  }

  // ---- Click to Copy & Toast Notification ----
  const toast = document.getElementById('toast-notification');
  const toastMsg = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(text) {
    if (!toast) return;
    if (toastMsg) toastMsg.textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  document.querySelectorAll('.contact-item.copyable').forEach(item => {
    item.addEventListener('click', async (e) => {
      const textToCopy = item.getAttribute('data-copy');
      if (!textToCopy) return;

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(textToCopy);
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = textToCopy;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }
        showToast(`✓ Copied ${textToCopy} to clipboard!`);
        if (typeof SoundFX !== 'undefined') SoundFX.click();
      } catch (err) {
        showToast(`✓ Copied: ${textToCopy}`);
      }
    });
  });
});
