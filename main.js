    document.addEventListener('DOMContentLoaded', () => {
        // ═══════════════════════════════════════════════
        // CONFIGURATION — Replace before going live
        // ═══════════════════════════════════════════════
        const CONFIG = {
            WEB3FORMS_KEY: '64b168c0-ba11-468a-9647-24a41d356cc5',
            SUPABASE_URL: '',       // e.g. 'https://xxxx.supabase.co' — set in Vercel env vars, injected at build
            SUPABASE_ANON_KEY: '',  // Public anon key — safe for client-side, RLS protects data
        };

        // Security layer: client-side protections

        // Email obfuscation
        const eLink = document.getElementById('emailLink');
        const eTxt = document.getElementById('emailText');
        if (eLink && eTxt) {
            const u = eLink.dataset.u, d = eLink.dataset.d;
            const full = u + '@' + d;
            eTxt.textContent = full;
            eLink.setAttribute('href', 'mai' + 'lto:' + full + '?subject=' + encodeURIComponent('SOLOMON TEKNIKA: Inquiry'));
        }

        // Input sanitizer — powered by DOMPurify
        function sanitize(str) {
            if (typeof DOMPurify !== 'undefined') {
                return DOMPurify.sanitize(str, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });
            }
            // Fallback if DOMPurify failed to load
            const div = document.createElement('div');
            div.textContent = str;
            return div.innerHTML.trim();
        }

        // Escape helper for safe insertion into HTML templates (analytics dashboard)
        function escHtml(str) {
            const div = document.createElement('div');
            div.textContent = String(str);
            return div.innerHTML;
        }

        // Rate limiter
        const rateLimiter = {
            submissions: [],
            maxPerWindow: 3,      // max 3 submissions
            windowMs: 300000,     // per 5 minutes
            cooldownMs: 600000,   // 10 min cooldown after limit hit
            lockedUntil: 0,
            check() {
                const now = Date.now();
                if (now < this.lockedUntil) return false;
                this.submissions = this.submissions.filter(t => now - t < this.windowMs);
                if (this.submissions.length >= this.maxPerWindow) {
                    this.lockedUntil = now + this.cooldownMs;
                    return false;
                }
                this.submissions.push(now);
                return true;
            }
        };

        // Fraud detection
        const fraudDetector = {
            pageLoadTime: Date.now(),
            fieldInteractions: new Set(),
            keystrokeTimings: [],
            lastKeystroke: 0,
            mouseMovements: 0,
            tabSequence: [],

            trackField(fieldId) { this.fieldInteractions.add(fieldId); },
            trackKeystroke() {
                const now = Date.now();
                if (this.lastKeystroke > 0) {
                    this.keystrokeTimings.push(now - this.lastKeystroke);
                }
                this.lastKeystroke = now;
            },
            trackMouse() { this.mouseMovements++; },
            trackTab(fieldId) { this.tabSequence.push(fieldId); },

            analyze() {
                const flags = [];
                const timeOnPage = Date.now() - this.pageLoadTime;

                // Too fast submission
                if (timeOnPage < 5000) flags.push('SPEED_BOT');

                // No mouse movement
                if (this.mouseMovements < 3) flags.push('NO_MOUSE');

                // Low field interactions
                if (this.fieldInteractions.size < 3) flags.push('LOW_INTERACTION');

                // Uniform keystroke patterns
                if (this.keystrokeTimings.length > 5) {
                    const avg = this.keystrokeTimings.reduce((a,b) => a+b, 0) / this.keystrokeTimings.length;
                    const variance = this.keystrokeTimings.reduce((sum, t) => sum + Math.pow(t - avg, 2), 0) / this.keystrokeTimings.length;
                    if (variance < 10) flags.push('UNIFORM_TYPING');
                }

                // Suspicious content
                const msg = document.getElementById('cfMessage')?.value || '';
                if (/(https?:\/\/[^\s]+){3,}/i.test(msg)) flags.push('LINK_SPAM');
                if (/\b(bitcoin|crypto|wire transfer|western union|urgent|lottery|prince)\b/i.test(msg)) flags.push('SCAM_KEYWORDS');
                if (/(.)\1{10,}/.test(msg)) flags.push('CHAR_REPEAT');

                // Email pattern checks
                const email = document.getElementById('cfEmail')?.value || '';
                if (/^[a-z]{1,3}\d{5,}@/i.test(email)) flags.push('DISPOSABLE_EMAIL');

                return {
                    score: flags.length,
                    flags,
                    isLikelyBot: flags.length >= 3,
                    isSuspicious: flags.length >= 2,
                    timeOnPage: Math.round(timeOnPage / 1000),
                    interactions: this.fieldInteractions.size,
                    mouseEvents: this.mouseMovements
                };
            }
        };

        /* Attach fraud detection listeners */
        const formFields = ['cfName', 'cfEmail', 'cfCompany', 'cfInterest', 'cfMessage'];
        formFields.forEach(id => {
            const el = document.getElementById(id);
            if (!el) return;
            el.addEventListener('focus', () => { fraudDetector.trackField(id); fraudDetector.trackTab(id); });
            el.addEventListener('keydown', () => fraudDetector.trackKeystroke());
        });
        document.addEventListener('mousemove', () => fraudDetector.trackMouse(), { passive: true });

        // Form validation and submission
        const form = document.getElementById('contactForm');
        const status = document.getElementById('formStatus');

        function showStatus(msg, type) {
            status.style.display = 'block';
            status.textContent = msg;
            status.style.background = type === 'error' ? 'rgba(239,68,68,0.15)' : type === 'warn' ? 'rgba(245,158,11,0.15)' : 'rgba(16,185,129,0.15)';
            status.style.color = type === 'error' ? '#EF4444' : type === 'warn' ? '#F59E0B' : '#10B981';
            status.style.border = '1px solid ' + (type === 'error' ? 'rgba(239,68,68,0.3)' : type === 'warn' ? 'rgba(245,158,11,0.3)' : 'rgba(16,185,129,0.3)');
        }

        function validateEmail(email) {
            return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z]{2,})+$/.test(email);
        }

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('cfSubmit');

            // Honeypot check
            if (document.getElementById('hpField').value !== '') {
                showStatus('Message sent successfully!', 'success');
                return;
            }

            // Sanitize inputs
            const name = sanitize(document.getElementById('cfName').value);
            const email = sanitize(document.getElementById('cfEmail').value);
            const company = sanitize(document.getElementById('cfCompany').value);
            const interest = sanitize(document.getElementById('cfInterest').value);
            const message = sanitize(document.getElementById('cfMessage').value);

            // Validate inputs
            if (!name || name.length < 2) { showStatus('Please enter a valid name.', 'error'); return; }
            if (!validateEmail(email)) { showStatus('Please enter a valid email address.', 'error'); return; }
            if (!interest) { showStatus('Please select what you\'re interested in.', 'error'); return; }
            if (!message || message.length < 10) { showStatus('Please enter a message (at least 10 characters).', 'error'); return; }

            // Guard: block submission if Web3Forms key not configured
            if (!CONFIG.WEB3FORMS_KEY || CONFIG.WEB3FORMS_KEY === 'REPLACE_WITH_YOUR_KEY') {
                showStatus('Contact form not configured yet. Please email us directly at blas@solomonteknika.com.', 'error');
                return;
            }

            // hCaptcha: the form service refuses a message without it
            const human = form.querySelector('[name="h-captcha-response"]');
            if (!human || !human.value) { showStatus(human ? 'Please tick the box to show you are human.' : 'The robot check did not load. Please email us directly at blas@solomonteknika.com.', 'error'); return; }

            // Rate limit check: only complete messages count
            if (!rateLimiter.check()) {
                showStatus('Too many submissions. Please try again in a few minutes.', 'error');
                return;
            }

            // Score only: every message is sent, and the score travels with it, so a real visitor is never dropped
            const fraud = fraudDetector.analyze();


            // Submit via Web3Forms
            btn.disabled = true;
            btn.textContent = 'Sending...';

            try {
                const payload = {
                    access_key: CONFIG.WEB3FORMS_KEY,
                    subject: `SOLOMON TEKNIKA: ${interest} inquiry from ${name}${company ? ' (' + company + ')' : ''}`,
                    from_name: 'SOLOMON TEKNIKA Website',
                    replyto: email,
                    name, email, company, interest, message,
                    'h-captcha-response': human.value,
                    _fraud_score: fraud.score,
                    _fraud_flags: fraud.flags.join(', ') || 'CLEAN',
                    _time_on_page: fraud.timeOnPage + 's',
                    _interactions: fraud.interactions,
                    _mouse_events: fraud.mouseEvents,
                    _suspicious: fraud.isSuspicious ? 'YES, review carefully' : 'No'
                };

                const res = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (res.ok) {
                    showStatus('Message sent. We will reply to your email.', 'success');
                    form.reset();
                    if (window.hcaptcha) hcaptcha.reset();
                    fraudDetector.fieldInteractions.clear();
                } else {
                    showStatus('Something went wrong. Please email us directly.', 'error');
                }
            } catch (err) {
                showStatus('Network error. Please email us directly at blas@solomonteknika.com.', 'error');
            } finally {
                btn.disabled = false;
                btn.textContent = 'Send Message';
            }
        });

        // External link protection
        document.querySelectorAll('a[href^="http"]').forEach(link => {
            if (!link.href.includes(window.location.hostname)) {
                link.setAttribute('rel', 'noopener noreferrer');
                link.setAttribute('target', '_blank');
            }
        });

        // Console warning
        console.log('%c⚠ STOP', 'color:red;font-size:40px;font-weight:bold;');
        console.log('%cThis browser feature is for developers. If someone told you to paste something here, it is likely a scam. Do not paste anything you do not understand.', 'color:#1B2A4A;font-size:16px;');
    });
