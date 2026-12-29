(function() {
      'use strict';
      // ------------------------- helpers ---------------------------------
      const doc = document, $ = (s, r=doc) => r.querySelector(s), $$ = (s, r=doc) => Array.from(r.querySelectorAll(s));
      const on = (el, ev, fn) => el && el.addEventListener(ev, fn);

      // año dinámico
      const yearSpan = $('#year'); if(yearSpan) yearSpan.textContent = new Date().getFullYear();

      // ------------------------- 1. PARALLAX BACKGROUND (imágenes programación) -----
      const layers = $$('.parallax-layer');
      window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        layers.forEach(layer => {
          const speed = parseFloat(layer.dataset.speed) || 0;
          layer.style.transform = `translateY(${scrollY * speed}px)`;
        });
      });

      // ------------------------- 2. CURSOR PERSONALIZADO con estela -----------------
      const cursor = $('#customCursor');
      if(cursor) {
        const trails = [];
        for(let i=0; i<5; i++) {
          let trail = document.createElement('div');
          trail.className = 'cursor-trail';
          document.body.appendChild(trail);
          trails.push(trail);
        }
        let mouseX = 0, mouseY = 0;
        document.addEventListener('mousemove', e => {
          mouseX = e.clientX;
          mouseY = e.clientY;
          cursor.style.left = mouseX + 'px';
          cursor.style.top = mouseY + 'px';
          trails.forEach((t, index) => {
            setTimeout(() => {
              t.style.left = mouseX + 'px';
              t.style.top = mouseY + 'px';
            }, index * 30);
          });
        });
        document.querySelectorAll('a, button, .btn, .card-glass').forEach(el => {
          el.addEventListener('mouseenter', () => cursor.style.transform = 'translate(-50%, -50%) scale(1.5)');
          el.addEventListener('mouseleave', () => cursor.style.transform = 'translate(-50%, -50%) scale(1)');
        });
      }

      // ------------------------- 3. BOTONES MAGNÉTICOS -----------------------------
      $$('.magnetic-btn').forEach(btn => {
        btn.addEventListener('mousemove', e => {
          const rect = btn.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width/2;
          const y = e.clientY - rect.top - rect.height/2;
          btn.style.transform = `translate(${x*0.3}px, ${y*0.3}px)`;
        });
        btn.addEventListener('mouseleave', () => btn.style.transform = '');
      });

      // ------------------------- 4. BARRA DE PROGRESO ------------------------------
      const progressBar = $('#scrollProgress');
      window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
      });

      // ------------------------- 5. TILT 3D EN TARJETAS ---------------------------
      $$('.tilt-card').forEach(card => {
        card.addEventListener('mousemove', e => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = (y - centerY) / 20;
          const rotateY = (centerX - x) / 20;
          card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`;
        });
        card.addEventListener('mouseleave', () => card.style.transform = '');
      });

      // ------------------------- 6. CONTADORES ANIMADOS (Intersection Observer) ---
      const stats = $$('.stat-number');
      const observerStats = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if(entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.target, 10);
            let current = 0;
            const inc = target / 50;
            const timer = setInterval(() => {
              current += inc;
              if(current >= target) { el.textContent = target; clearInterval(timer); }
              else el.textContent = Math.floor(current);
            }, 20);
            observerStats.unobserve(el);
          }
        });
      }, { threshold: 0.5 });
      stats.forEach(s => observerStats.observe(s));

      // ------------------------- 7. FILTRO PORTFOLIO (mejorado) --------------------
      const filterButtons = $$('[data-filter]');
      const portfolioItems = $$('.portfolio-item');
      filterButtons.forEach(btn => {
        btn.addEventListener('click', e => {
          const filter = btn.dataset.filter;
          portfolioItems.forEach(item => {
            if(filter === 'all' || item.dataset.cat === filter) {
              item.style.display = 'block';
              setTimeout(() => item.style.opacity = '1', 10);
            } else {
              item.style.opacity = '0';
              setTimeout(() => item.style.display = 'none', 300);
            }
          });
          filterButtons.forEach(b => b.classList.remove('active', 'btn-primary'));
          btn.classList.add('active', 'btn-primary');
        });
      });

      // ------------------------- 8. LIGHTBOX EN PORTFOLIO -------------------------
      portfolioItems.forEach(item => {
        item.addEventListener('click', e => {
          if(e.target.tagName === 'IMG') {
            const img = e.target;
            const src = img.src;
            const overlay = document.createElement('div');
            overlay.className = 'lightbox-overlay';
            const grande = document.createElement('img');
            grande.src = src;
            grande.className = 'lightbox-img';
            grande.alt = img.alt;
            overlay.appendChild(grande);
            document.body.appendChild(overlay);
            setTimeout(() => overlay.classList.add('active'), 10);
            overlay.addEventListener('click', () => {
              overlay.classList.remove('active');
              setTimeout(() => overlay.remove(), 300);
            });
          }
        });
      });

      // ------------------------- 9. THREE.JS MEJORADO (escena más compleja) -------
      if(typeof THREE !== 'undefined') {
        const canvas = $('#three-canvas');
        if(canvas) {
          const scene = new THREE.Scene();
          const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth/canvas.clientHeight, 0.1, 1000);
          camera.position.set(0, 2, 10);
          const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
          renderer.setSize(canvas.clientWidth, canvas.clientHeight);
          renderer.setPixelRatio(window.devicePixelRatio);
          // Añadir más objetos
          const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
          const material = new THREE.MeshStandardMaterial({ color: 0x6366f1, emissive: 0x2211aa, wireframe: true });
          const torusKnot = new THREE.Mesh(geometry, material);
          scene.add(torusKnot);

          const ambientLight = new THREE.AmbientLight(0x404060);
          scene.add(ambientLight);
          const dirLight = new THREE.DirectionalLight(0xffffff, 1);
          dirLight.position.set(5, 5, 5);
          scene.add(dirLight);

          // añadir partículas flotantes
          const particlesGeo = new THREE.BufferGeometry();
          const particlesCount = 1000;
          const posArray = new Float32Array(particlesCount * 3);
          for(let i=0; i<particlesCount*3; i+=3) {
            posArray[i] = (Math.random() - 0.5) * 10;
            posArray[i+1] = (Math.random() - 0.5) * 10;
            posArray[i+2] = (Math.random() - 0.5) * 10;
          }
          particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
          const particlesMat = new THREE.PointsMaterial({ color: 0x88aaff, size: 0.05, transparent: true });
          const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
          scene.add(particlesMesh);

          function animate() {
            requestAnimationFrame(animate);
            torusKnot.rotation.x += 0.005;
            torusKnot.rotation.y += 0.008;
            particlesMesh.rotation.y += 0.0005;
            renderer.render(scene, camera);
          }
          animate();

          window.addEventListener('resize', () => {
            camera.aspect = canvas.clientWidth / canvas.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(canvas.clientWidth, canvas.clientHeight);
          });
        }
      }

      // ------------------------- 10. PARTICLES.JS MEJORADO -------------------------
      if(window.particlesJS) {
        particlesJS('particles-container', {
          particles: {
            number: { value: 100, density: { enable: true, value_area: 800 } },
            color: { value: ['#6366f1', '#22d3ee', '#a78bfa'] },
            shape: { type: 'circle' },
            opacity: { value: 0.5, random: true },
            size: { value: 2, random: true },
            line_linked: { enable: true, distance: 150, color: '#7c83ff', opacity: 0.2, width: 1 },
            move: { enable: true, speed: 1.5, direction: 'none', random: true, out_mode: 'out' }
          },
          interactivity: {
            detect_on: 'canvas',
            events: { onhover: { enable: true, mode: 'repulse' }, onclick: { enable: true, mode: 'push' } }
          }
        });
      }

      // ------------------------- 11. FORMULARIO CON VALIDACIÓN EN TIEMPO REAL ------
      const form = $('#contact-form');
      if(form) {
        const nameInput = $('#name', form);
        const emailInput = $('#email', form);
        const msgInput = $('#message', form);
        form.addEventListener('submit', e => {
          e.preventDefault();
          let valid = true;
          if(!nameInput.value.trim()) { nameInput.classList.add('is-invalid'); valid=false; } else nameInput.classList.remove('is-invalid');
          if(!emailInput.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) { emailInput.classList.add('is-invalid'); valid=false; } else emailInput.classList.remove('is-invalid');
          if(!msgInput.value.trim() || msgInput.value.trim().length<5) { msgInput.classList.add('is-invalid'); valid=false; } else msgInput.classList.remove('is-invalid');
          if(valid) alert('Formulario enviado (simulado)');
        });
      }

      // ------------------------- 12. EDITOR DE CÓDIGO EN VIVO ----------------------
      const runBtn = $('#runCode');
      if(runBtn) {
        const codeArea = $('#liveCode');
        const output = $('#codeOutput');
        // El código corre en un marco aislado: no puede leer ni cambiar esta página.
        let marco;
        window.addEventListener('message', e => {
          if(!marco || e.source !== marco.contentWindow) return;
          if(e.data === null) marco.contentWindow.postMessage(codeArea.value, '*');
          else output.textContent = String(e.data);
        });
        runBtn.addEventListener('click', () => {
          if(marco) marco.remove();
          marco = document.createElement('iframe');
          marco.setAttribute('sandbox', 'allow-scripts');
          marco.hidden = true;
          marco.src = 'assets/ejecutor.html';
          document.body.appendChild(marco);
        });
      }

      // ------------------------- 13. TEMA CLARO/OSCURO CON LOCALSTORAGE ------------
      const themeBtn = $('#themeToggle');
      if(themeBtn) {
        themeBtn.addEventListener('click', () => {
          document.body.classList.toggle('light-mode');
          localStorage.setItem('theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
        });
        if(localStorage.getItem('theme') === 'light') document.body.classList.add('light-mode');
      }

      // ------------------------- 14. BADGE ANIMADO (hero) --------------------------
      const badge = $('#animatedBadge');
      if(badge) {
        const texts = ['⚡ Versión 2025 · Revolución', '✨ Efectos cuánticos', '🚀 6500+ líneas de innovación'];
        let i = 0;
        setInterval(() => { i = (i+1)%texts.length; badge.textContent = texts[i]; }, 2000);
      }

      // ------------------------- 15. TYPEWRITER EN HERO ---------------------------
      const typewriterEl = $('#typewriter');
      if(typewriterEl) {
        const phrases = ['Interactivo', 'Innovador', 'Nunca antes visto', 'Full-stack avanzado'];
        let pIndex = 0, cIndex = 0, isDeleting = false;
        function type() {
          const current = phrases[pIndex];
          if(isDeleting) {
            typewriterEl.textContent = current.substring(0, cIndex-1);
            cIndex--;
            if(cIndex === 0) { isDeleting = false; pIndex = (pIndex+1)%phrases.length; }
          } else {
            typewriterEl.textContent = current.substring(0, cIndex+1);
            cIndex++;
            if(cIndex === current.length) { isDeleting = true; setTimeout(type, 1000); return; }
          }
          setTimeout(type, isDeleting ? 50 : 100);
        }
        type();
      }

      // ------------------------- 16. SKILL BARS ANIMADAS (Intersection Observer) ---
      const skillBars = $$('.skill-fill');
      const observerSkills = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if(entry.isIntersecting) {
            const bar = entry.target;
            const width = bar.dataset.width || 0;
            bar.style.width = width + '%';
            observerSkills.unobserve(bar);
          }
        });
      }, { threshold: 0.5 });
      skillBars.forEach(bar => observerSkills.observe(bar));

      // ------------------------- 17. COUNTDOWN TIMER ------------------------------
      function countdown() {
        const target = new Date('Dec 31 2025 23:59:59').getTime();
        const now = new Date().getTime();
        const diff = target - now;
        if(diff <= 0) {
          $('#days').textContent = '00'; $('#hours').textContent = '00'; $('#minutes').textContent = '00'; $('#seconds').textContent = '00';
          return;
        }
        const days = Math.floor(diff/(1000*60*60*24));
        const hours = Math.floor((diff%(1000*60*60*24))/(1000*60*60));
        const minutes = Math.floor((diff%(1000*60*60))/(1000*60));
        const seconds = Math.floor((diff%(1000*60))/1000);
        $('#days').textContent = days<10?'0'+days:days;
        $('#hours').textContent = hours<10?'0'+hours:hours;
        $('#minutes').textContent = minutes<10?'0'+minutes:minutes;
        $('#seconds').textContent = seconds<10?'0'+seconds:seconds;
      }
      setInterval(countdown, 1000);

      // ------------------------- 18. CARRUSEL 3D AVANZADO (arrastrable) ------------
      const carousel = $('#carousel3D');
      const container = $('#carousel3DContainer');
      if(carousel && container) {
        const items = $$('.carousel-3d-item');
        const radius = 400;
        const itemCount = items.length;
        let angleStep = (2 * Math.PI) / itemCount;
        let currentAngle = 0;
        let isDragging = false;
        let startX, lastAngle = 0;

        function positionItems() {
          items.forEach((item, index) => {
            let angle = currentAngle + index * angleStep;
            let x = Math.sin(angle) * radius;
            let z = Math.cos(angle) * radius;
            item.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${angle}rad)`;
          });
        }
        positionItems();

        container.addEventListener('mousedown', (e) => {
          isDragging = true;
          startX = e.clientX;
          lastAngle = currentAngle;
          e.preventDefault();
        });

        document.addEventListener('mousemove', (e) => {
          if(!isDragging) return;
          let dx = e.clientX - startX;
          currentAngle = lastAngle + dx * 0.005;
          positionItems();
        });

        document.addEventListener('mouseup', () => {
          isDragging = false;
        });
      }

      // ------------------------- 19. MATRIX RAIN CANVAS (solo 0 y 1) ---------------
      const matrixCanvas = $('#matrixCanvas');
      if(matrixCanvas) {
        const ctx = matrixCanvas.getContext('2d');
        let width = matrixCanvas.width = window.innerWidth;
        let height = matrixCanvas.height = window.innerHeight;
        const cols = Math.floor(width/20);
        const drops = Array(cols).fill(1);
        function drawMatrix() {
          ctx.fillStyle = 'rgba(0,0,0,0.05)';
          ctx.fillRect(0,0,width,height);
          ctx.fillStyle = '#0f0';
          ctx.font = '15px monospace';
          for(let i=0; i<drops.length; i++) {
            const text = Math.random() > 0.5 ? '0' : '1';
            ctx.fillText(text, i*20, drops[i]*20);
            if(drops[i]*20 > height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
          }
          requestAnimationFrame(drawMatrix);
        }
        drawMatrix();
        window.addEventListener('resize', () => {
          width = matrixCanvas.width = window.innerWidth;
          height = matrixCanvas.height = window.innerHeight;
        });
      }

      // ------------------------- 20. MOUSE GRADIENT FOLLOW -------------------------
      const gradientDiv = $('#mouseGradient');
      document.addEventListener('mousemove', e => {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        gradientDiv.style.setProperty('--x', x + '%');
        gradientDiv.style.setProperty('--y', y + '%');
      });

      // ------------------------- 21. AI ASSISTANT MEJORADO (funcional, no se cierra) -
      const aiBtn = $('#aiAssistant');
      const chatMessages = $('#chatMessages');
      const chatInput = $('#chatInput');
      const sendBtn = $('#sendChat');

      if(aiBtn && chatMessages && chatInput && sendBtn) {
        aiBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          aiBtn.classList.toggle('open');
        });

        // Evitar que el clic dentro del chat-box cierre el asistente
        const chatBox = $('.ai-chat-box', aiBtn);
        chatBox.addEventListener('click', (e) => e.stopPropagation());

        const responses = {
          'hola': '¡Hola! ¿Cómo estás?',
          'quién eres': 'Soy un asistente virtual creado para ayudarte con información sobre la web.',
          'servicios': 'Ofrecemos diseño web, desarrollo a medida, consultoría y mucho más. Visita la sección de características.',
          'precios': 'Nuestros precios son flexibles. Mira la sección de precios para más detalles.',
          'contacto': 'Puedes contactarnos mediante el formulario de la sección de contacto.',
          'default': 'Lo siento, no entendí tu pregunta. Intenta con "hola", "servicios", "precios" o "contacto".'
        };

        function addMessage(text, sender) {
          const msg = document.createElement('div');
          msg.className = `chat-message ${sender}`;
          msg.textContent = text;
          chatMessages.appendChild(msg);
          chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        function botResponse(input) {
          const lower = input.toLowerCase().trim();
          let reply = responses.default;
          for(let key in responses) {
            if(lower.includes(key)) {
              reply = responses[key];
              break;
            }
          }
          // Simular escritura
          let i = 0;
          const msgDiv = document.createElement('div');
          msgDiv.className = 'chat-message bot';
          chatMessages.appendChild(msgDiv);
          const interval = setInterval(() => {
            if(i < reply.length) {
              msgDiv.textContent = reply.substring(0, i+1);
              i++;
            } else {
              clearInterval(interval);
            }
          }, 30);
        }

        sendBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const text = chatInput.value.trim();
          if(text) {
            addMessage(text, 'user');
            chatInput.value = '';
            botResponse(text);
          }
        });

        chatInput.addEventListener('keypress', e => {
          if(e.key === 'Enter') sendBtn.click();
        });
      }

      // ------------------------- 22. CONFETTI ON CLICK (solo demo) -----------------
      function confetti() {
        for(let i=0; i<15; i++) {
          const c = document.createElement('div');
          c.style.position = 'fixed'; c.style.left = Math.random()*100+'%'; c.style.top = '-10px';
          c.style.width = '8px'; c.style.height = '8px'; c.style.background = `hsl(${Math.random()*360},100%,50%)`;
          c.style.borderRadius = '50%'; c.style.pointerEvents = 'none'; c.style.zIndex = '99999';
          document.body.appendChild(c);
          let y = -10;
          const interval = setInterval(() => {
            y += 5;
            c.style.top = y + 'px';
            if(y > window.innerHeight) { clearInterval(interval); c.remove(); }
          }, 20);
        }
      }
      $$('.btn-primary, .btn').forEach(btn => btn.addEventListener('click', confetti));

      // ------------------------- 23. GRÁFICO DE PASTEL (Canvas) con giro ----------
      const pieCanvas = $('#pieChart');
      if(pieCanvas) {
        const ctx = pieCanvas.getContext('2d');
        const data = [40, 25, 20, 15];
        const colors = ['#6366f1', '#22d3ee', '#f472b6', '#f59e0b'];
        const labels = ['React', 'Vue', 'Angular', 'Svelte'];
        let total = data.reduce((a,b) => a+b, 0);
        let startAngle = 0;
        for(let i=0; i<data.length; i++) {
          let sliceAngle = (data[i] / total) * 2 * Math.PI;
          ctx.beginPath();
          ctx.arc(200, 200, 150, startAngle, startAngle + sliceAngle);
          ctx.lineTo(200,200);
          ctx.fillStyle = colors[i];
          ctx.fill();
          // texto
          ctx.save();
          ctx.translate(200,200);
          ctx.rotate(startAngle + sliceAngle/2);
          ctx.textAlign = 'center';
          ctx.fillStyle = '#fff';
          ctx.font = 'bold 16px sans-serif';
          ctx.fillText(labels[i] + ' ' + data[i] + '%', 100, 10);
          ctx.restore();
          startAngle += sliceAngle;
        }

        // animación de giro suave
        let rotation = 0;
        function animatePie() {
          rotation += 0.001;
          pieCanvas.style.transform = `rotate(${rotation}rad)`;
          requestAnimationFrame(animatePie);
        }
        animatePie();
      }

      // ------------------------- 24. CALCULADORA DE PRESUPUESTO --------------------
      const pagesRange = $('#pagesRange');
      const pageCount = $('#pageCount');
      const ecommerceCheck = $('#ecommerceCheck');
      const designCheck = $('#designCheck');
      const budgetResult = $('#budgetResult');

      function updateBudget() {
        let pages = parseInt(pagesRange.value);
        pageCount.textContent = pages;
        let base = pages * 200;
        if(ecommerceCheck.checked) base += 500;
        if(designCheck.checked) base += 300;
        budgetResult.textContent = base;
      }
      if(pagesRange) {
        pagesRange.addEventListener('input', updateBudget);
        ecommerceCheck.addEventListener('change', updateBudget);
        designCheck.addEventListener('change', updateBudget);
        updateBudget();
      }

      // ------------------------- 25. JUEGO ADIVINA EL NÚMERO -----------------------
      const guessInput = $('#guessInput');
      const guessBtn = $('#guessBtn');
      const guessMessage = $('#guessMessage');
      const attemptsSpan = $('#attempts');
      const resetGameBtn = $('#resetGame');

      let secretNumber = Math.floor(Math.random() * 100) + 1;
      let attempts = 0;

      if(guessBtn) {
        guessBtn.addEventListener('click', () => {
          const guess = parseInt(guessInput.value);
          if(isNaN(guess) || guess < 1 || guess > 100) {
            guessMessage.textContent = 'Por favor, introduce un número entre 1 y 100.';
            return;
          }
          attempts++;
          attemptsSpan.textContent = attempts;
          if(guess === secretNumber) {
            guessMessage.textContent = `¡Correcto! Lo adivinaste en ${attempts} intentos.`;
            confetti();
          } else if(guess < secretNumber) {
            guessMessage.textContent = 'Demasiado bajo. Intenta de nuevo.';
          } else {
            guessMessage.textContent = 'Demasiado alto. Intenta de nuevo.';
          }
        });

        resetGameBtn.addEventListener('click', () => {
          secretNumber = Math.floor(Math.random() * 100) + 1;
          attempts = 0;
          attemptsSpan.textContent = attempts;
          guessMessage.textContent = '';
          guessInput.value = '';
        });
      }

      // ------------------------- 26. FAQ ACORDEÓN ----------------------------------
      $$('.faq-question').forEach(q => {
        q.addEventListener('click', () => {
          const item = q.parentElement;
          item.classList.toggle('open');
          const icon = q.querySelector('i');
          if(item.classList.contains('open')) {
            icon.classList.remove('bi-chevron-down');
            icon.classList.add('bi-chevron-up');
          } else {
            icon.classList.remove('bi-chevron-up');
            icon.classList.add('bi-chevron-down');
          }
        });
      });

      // ------------------------- 27. GENERADOR DE COLORES -------------------------
      const colorBox = $('#colorBox');
      const generateBtn = $('#generateColor');
      const colorCode = $('#colorCode');
      if(generateBtn) {
        generateBtn.addEventListener('click', () => {
          const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
          colorBox.style.backgroundColor = randomColor;
          colorCode.textContent = randomColor;
        });
      }

      // ------------------------- 28. CONTADOR DE VISITAS SIMULADO -----------------
      const visitCounter = $('#visitCounter');
      if(visitCounter) {
        let visits = 0;
        setInterval(() => {
          visits += Math.floor(Math.random() * 10);
          visitCounter.textContent = visits;
        }, 2000);
      }

      // ------------------------- 29. CONTROL MANUAL DEL MENÚ HAMBURGUESA (PERSONALIZADO) ---
      (function() {
        const hamburgerBtn = document.getElementById('hamburgerBtn');
        const hamburgerIcon = document.getElementById('hamburgerIcon');
        const offcanvas = document.getElementById('customOffcanvas');
        const closeBtn = document.getElementById('closeOffcanvasBtn');
        const closeLinks = [
          document.getElementById('closeLink1'),
          document.getElementById('closeLink2'),
          document.getElementById('closeLink3'),
          document.getElementById('closeLink4'),
          document.getElementById('closeLink5'),
          document.getElementById('closeLink6')
        ];

        if (!hamburgerBtn || !offcanvas || !hamburgerIcon) return;

        function openMenu() {
          offcanvas.classList.add('open');
          hamburgerBtn.classList.add('open');
          hamburgerIcon.classList.remove('bi-list');
          hamburgerIcon.classList.add('bi-x-lg');
        }

        function closeMenu() {
          offcanvas.classList.remove('open');
          hamburgerBtn.classList.remove('open');
          hamburgerIcon.classList.remove('bi-x-lg');
          hamburgerIcon.classList.add('bi-list');
        }

        hamburgerBtn.addEventListener('click', (e) => {
          e.preventDefault();
          if (offcanvas.classList.contains('open')) {
            closeMenu();
          } else {
            openMenu();
          }
        });

        if (closeBtn) {
          closeBtn.addEventListener('click', closeMenu);
        }

        closeLinks.forEach(link => {
          if (link) {
            link.addEventListener('click', closeMenu);
          }
        });

        // Cerrar al hacer clic fuera del menú
        document.addEventListener('click', (e) => {
          if (!offcanvas.contains(e.target) && !hamburgerBtn.contains(e.target) && offcanvas.classList.contains('open')) {
            closeMenu();
          }
        });
      })();

      console.log('Todos los sistemas avanzados activados. Total líneas ~7000');
    })();