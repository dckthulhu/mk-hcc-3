/**
 * Harambee Consulting Collective - Interactive Engine
 * GSAP Motion, Smooth Scrolling, Collective Tapestry, Ecosystem Constellation & Split Modals
 */

// Initialize Lenis Smooth Scroll
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const lenis = !reducedMotion.matches && typeof Lenis !== 'undefined'
    ? new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    })
    : null;

if (lenis) {
    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
}

// GSAP ScrollTrigger Registration
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    if (lenis) {
        lenis.on('scroll', ScrollTrigger.update);
    }
}

function revealWithoutAnimation() {
    document.querySelectorAll('.animate-up, .fade-in-up').forEach((element) => {
        element.style.opacity = '1';
        element.style.transform = 'none';
    });
}

// Resolve dynamic images from the script's location on every page.
const siteRoot = new URL('.', document.currentScript?.src || document.baseURI);

function getAssetPath(relativePath) {
    return new URL(relativePath, siteRoot).href;
}

// Full Team Biographies
const teamBookingUrl = 'https://outlook.office.com/book/MonicaKanderBookaCoachingSession@monicakander.com/';
const teamBios = {
    monica: {
        name: "Monica Kander",
        role: "Founder & Director, Organisational Development Consultant & Leadership Coach",
        image: "assets/images/team/dec-2026/monica-kander.jpg",
        summary: "Monica brings more than 20 years of global experience in HR, organisational development and consulting. She helps leaders tackle complex organisational challenges and build workplaces grounded in trust, inclusion and psychological safety.",
        consultUrl: teamBookingUrl,
        narrative: [
            "Monica brings more than 20 years of global experience in HR, organisational development and consulting to her work as a certified coach, founder and director. Her background spans senior leadership and advisory roles across diverse industry sectors. Grounded in social work and human rights, she combines strategic insight with a human-centred approach to leadership and organisational performance.",
            "Monica connects strategic HR, organisational development and leadership capability to help leaders navigate change and create the conditions for people, teams and organisations to thrive.",
            "Her foundation in social work with vulnerable communities in apartheid-era South Africa, complemented by a Master of Business Leadership, shapes a human-centred approach that balances care, creativity and performance.",
            "Her experience spans private and public sectors, from mining, oil and gas and renewable energy to government, arts and culture, education, health, aged care, clinical practice and not-for-profit organisations, as well as work with First Nations communities. As a coach, facilitator and strategist, she helps leaders clarify purpose, strengthen resilience and lead with confidence.",
            "Collaborative and pragmatic, Monica partners with leaders to build safe, healthy workplace cultures and translate strategy into action. She designs and delivers leadership programs, assessments, coaching and mentoring from executive to frontline levels for state agencies and listed and private organisations.",
            "Drawing on her HR and organisational development expertise, in complex settings, she facilitates meaningful conversations that help individuals, teams and organisations navigate complexity, strengthen alignment and have the conversations that really matter.",
            "Monica is a member of the International Coaching Federation (ICF) and a volunteer speaker curator for TEDx Kings Park. She is also a Director on the Board of Encounter Theatre."
        ],
        specialistAreas: [
            "Executive leadership and succession planning",
            "Leadership and team alignment",
            "Culture, trust and psychologically safe workplaces",
            "Strategic people leadership and organisational change",
            "Career development and leadership identity",
            "Board strategy"
        ],
        qualifications: [
            "Master of Business Leadership",
            "BA (Honours) in Social Work",
            "Diploma in Coaching (ICF)",
            "Certified Team Coach, Global Team Coaching Institute",
            "Accredited in PRINT\u00ae and REACH LX\u00ae",
            "Certified Member, Australian HR Institute",
            "Member, International Coaching Federation"
        ]
    },
    melanie: {
        name: "Melanie Freeman",
        role: "Director, Management Consultant and Psychologist",
        image: "assets/images/team/dec-2026/melanie-freeman.jpg",
        summary: "Mel brings more than 25 years of experience in organisational psychology. She helps leaders and teams turn evidence about culture, safety and performance into practical changes.",
        consultUrl: teamBookingUrl,
        narrative: [
            "Melanie brings over 25 years\u2019 experience as an organisational development consultant and psychologist, helping leaders and organisations strengthen their capabilities, performance and effectiveness. Her experience spans government, community services, health, defence, utilities, resources, finance, technology and international development.",
            "Melanie began her consulting career in safety culture and psychosocial hazard management in major hazard facilities. She embeds change within broader HR and organisational development systems to support lasting outcomes. She is the founder and director of Performance Science HPO",
            "Her experience spans oil and gas, mining, IT, finance, government, defence, utilities and not-for-profit organisations. In international development, she has built the capabilities of leaders and local HR practitioners.",
            "She combines organisational psychology with practical expertise in leadership, safety culture, workplace wellbeing and psychosocial risk, making complex evidence accessible and useful to leaders.",
            "Previously a lecturer in Murdoch University\u2019s Masters of Organisational Psychology, Melanie taught safety systems, workplace wellbeing, mental health and psychosocial risk management.",
            "She has contributed leadership development, performance and training expertise to the Australia/Fiji Law and Justice Sector Program, a regional mission in the Solomon Islands, and public service development and change in Bhutan.",
            "A reserve military psychologist with over 15 years in Special Operations, Melanie advises on selection and training for mission-critical teams. She developed an SAS leadership framework integrated into 360-degree feedback and coaching at all levels.",
            "Since 2024, Melanie has designed and facilitated the Copland Leadership Program for the Committee for Economic Development of Australia (CEDA), supporting high-potential leaders across the public and private sectors."
        ],
        specialistAreas: [
            "Organisational Culture and Metrics",
            "Psychosocial Risks and Workplace Trauma",
            "Safety culture, Wellbeing and organisational performance",
            "Leadership behaviour and effectiveness",
            "Culture measurement and evidence-led change.",
            "Board Reviews"
        ],
        qualifications: [
            "Master of Industrial Organisational Psychology (with distinction)",
            "Bachelor of Arts (Honours) in Psychology",
            "Registered Psychologist, Psychology Board of Australia",
            "Professional Affiliate, Society for Industrial and Organisational Psychology Australia",
            "Hogan, LEA 360 and SHL accredited",
            "Accredited in Insights Discovery, MSCEIT, Emotify, MBTI and Human Synergistics tools"
        ]
    },
    michaela: {
        name: "Michaela Minogue",
        role: "Payroll & HR Information Systems Consultant",
        image: "assets/images/team/michaela-minogue.webp",
        summary: "Michaela makes payroll and HR systems easier to use and depend on. She connects people, processes and technology so teams can work with reliable information.",
        consultUrl: teamBookingUrl,
        narrative: [
            "Michaela helps organisations create payroll and HR information systems that are dependable, practical and easier for people to use. Working at the intersection of people, process and technology, she brings clarity to complex system requirements and helps translate them into streamlined workflows, reliable information and stronger operational decisions.",
            "Her focus is on building solutions that support both organisational needs and a positive employee experience, reducing friction for leaders, People & Culture teams and the people who rely on accurate, timely payroll and workforce information."
        ]
    },
    justin: {
        name: "Justin Williams",
        role: "Leadership Coach & PRINT\u00ae Accredited Practitioner",
        image: "assets/images/team/dec-2026/justin-williams.jpeg",
        summary: "Justin draws on 28 years of military leadership experience to coach executives and frontline leaders. He helps them understand their responses under pressure and build trust in their teams.",
        consultUrl: teamBookingUrl,
        narrative: [
            "Justin brings 28 years of military leadership experience, including two decades in the UK and Australian Special Forces, to his work as a leadership coach. He supports executives and frontline leaders across sectors including resources, defence and sport to lead with greater clarity, confidence and personal impact.",
            "As a PRINT\u00ae Accredited practitioner, Justin helps leaders understand the motivations and patterns that shape how they respond under pressure.",
            "His grounded, practical style connects deep self-awareness with real-world leadership choices, enabling individuals and teams to build trust, strengthen performance and represent themselves and their organisations with confidence."
        ],
        qualifications: [
            "PRINT\u00ae Accredited Practitioner"
        ]
    },
    jo: {
        name: "Dr Johanne Klap",
        role: "Management Consultant & Leadership Coach",
        image: "assets/images/team/dec-2026/dr-johanne-klap.png",
        summary: "Jo is an executive coach, facilitator and learning specialist. She draws on strengths-based practice, mindfulness and neuroscience to help leaders connect what they value with how they work.",
        consultUrl: teamBookingUrl,
        narrative: [
            "Jo is an executive leadership coach, skilled facilitator and experienced learning specialist who helps leaders connect culture, values and performance with the outcomes that matter.",
            "Her work is grounded in strengths-based and solution-focused practice, drawing out the wisdom and potential already present within individuals and teams. A trained Corporate Based Mindfulness Consultant, Jo also brings expertise in neuroscience and PhD research into authentic and mindful leadership. She creates thoughtful, energising spaces where leaders can slow down, see the situation more clearly and move forward with greater purpose, confidence and shared ownership."
        ]
    },
    diren: {
        name: "Diren Inderjeeth",
        role: "Technology & AI Consultant",
        image: "assets/images/team/dec-2026/diren-inderjeeth.jpg",
        summary: "Diren helps organisations use technology and AI to simplify people processes, improve access to information and make better-informed decisions.",
        consultUrl: teamBookingUrl,
        narrative: [
            "Diren helps organisations use technology and artificial intelligence to simplify people processes, improve access to information and support better decisions.",
            "His work connects automation, HR operations and data-driven insight to reduce unnecessary administration and create more responsive ways of working.",
            "His experience includes supporting AI-driven research insights in the healthcare sector, where accuracy, usefulness and responsible application matter. Diren brings a practical, future-focused perspective to the collective, helping clients explore where technology can genuinely add value while keeping people, purpose and good judgement at the centre."
        ]
    },
    nancy: {
        name: "Dr Nancy Pavisich",
        role: "Leadership Coach, Mentor & Facilitator",
        image: "assets/images/team/dec-2026/dr-nancy-pavisich.png",
        summary: "Nancy brings more than two decades of experience in leadership, management and communications. She coaches and facilitates across sectors, with a focus on team effectiveness.",
        consultUrl: teamBookingUrl,
        narrative: [
            "Nancy is a leadership, management and communications consultant with more than two decades of experience in education, healthcare, government, not-for-profit and corporate environments.",
            "Nancy is a dynamic and insightful coach, mentor and facilitator who specialises in leadership, management, communication and team effectiveness. She helps individuals and organisations navigate complexity and change with greater clarity, confidence and purpose."
        ],
        qualifications: [
            "Accredited in PRINT\u00ae, EQ-i 2.0, DiSC and Human Synergistics"
        ]
    },
    vish: {
        name: "Dr Vish Ramakonar",
        role: "NeuroChangeSolutions\u00ae & HeartMath\u00ae Consultant and Coach",
        image: "assets/images/team/dec-2026/dr-vish-ramakonar.jpeg",
        summary: "Vish translates the neuroscience of change into practices people can use at work. She helps leaders and teams recognise patterns, build resilience and collaborate through change.",
        consultUrl: teamBookingUrl,
        narrative: [
            "Vish is a certified NeuroChangeSolutions\u00ae and HeartMath\u00ae consultant, lecturer and researcher who helps organisations understand the human science of change.",
            "She translates neuroscience into practical approaches that support people to shift patterns, build resilience and engage more intentionally with change. Her work helps leaders and teams strengthen collaboration, creativity, engagement and performance by connecting what happens in the brain and body with what happens in everyday work. Vish brings research depth, warmth and practical curiosity to complex challenges, making sophisticated ideas accessible and useful for real people and real organisations."
        ]
    }
};

// Social impact panels on the homepage.
const impactPanels = {
    global: {
        title: "Participants working together in a team workshop",
        headline: "Business for Good",
        image: "Old Website Docs and Photos/IMG_3808.jpeg",
        narrative: "Through our partnership with B1G1 Business for Good, each Harambee engagement contributes to initiatives aligned with the United Nations Sustainable Development Goals."
    },
    firstnations: {
        title: "People meeting in a community setting",
        headline: "Supporting First Nations Enterprises",
        image: "Old Website Docs and Photos/20201124_144033.jpg",
        narrative: "Through Building Bridges to Success, we offer pro bono coaching and mentoring to Aboriginal Native Title Corporations, First Nations start-ups and emerging not-for-profits. We take our lead from the people doing the work."
    }
};

document.addEventListener('DOMContentLoaded', () => {
    setupMeaningPreview();
    // Header Scroll State
    const header = document.getElementById('header');
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const headerNav = document.querySelector('.header-nav');

    function updateHeaderState() {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 40);
        }
    }

    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });

    if (headerNav) {
        headerNav.id = 'primary-navigation';
        headerNav.setAttribute('data-lenis-prevent', '');
        mobileToggle?.setAttribute('aria-controls', headerNav.id);
    }
    const closeNavigation = () => {
        headerNav?.classList.remove('active');
        mobileToggle?.classList.remove('active');
        mobileToggle?.setAttribute('aria-expanded', 'false');
    };
    document.addEventListener('click', (event) => {
        if (!header?.contains(event.target)) closeNavigation();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && headerNav?.classList.contains('active')) {
            closeNavigation();
            mobileToggle?.focus();
        }
    });
    window.matchMedia('(max-width: 1100px)').addEventListener('change', closeNavigation);
    document.querySelectorAll('.nav-dropdown').forEach((dropdown) => {
        dropdown.addEventListener('pointerenter', () => dropdown.classList.remove('is-dismissed'));
        dropdown.addEventListener('focusin', () => dropdown.classList.remove('is-dismissed'));
        dropdown.addEventListener('keydown', (event) => {
            if (event.key !== 'Escape' || window.innerWidth <= 1100) return;
            event.preventDefault();
            dropdown.querySelector('.nav-dropdown-trigger')?.focus();
            dropdown.classList.add('is-dismissed');
        });
    });
    // Mobile Navigation Toggle
    if (mobileToggle) {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.addEventListener('click', () => {
            const isActive = mobileToggle.classList.toggle('active');
            mobileToggle.setAttribute('aria-expanded', String(isActive));

            if (headerNav) {
                headerNav.classList.toggle('active', isActive);
            }
        });
    }

    if (headerNav) {
        headerNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                headerNav.classList.remove('active');
                if (mobileToggle) {
                    mobileToggle.classList.remove('active');
                    mobileToggle.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }

    // Acknowledgement of Country - Hover & Click Sync
    const ackBoxes = document.querySelectorAll('.ack-box');
    ackBoxes.forEach((box) => {
        const toggleBtn = box.querySelector('.ack-toggle-btn');
        const content = box.querySelector('.ack-expandable-content');
        const textSpan = box.querySelector('.ack-btn-text');

        if (toggleBtn && content) {
            toggleBtn.setAttribute('aria-expanded', 'false');
            toggleBtn.setAttribute('aria-controls', content.id);
            toggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isExpanded = content.classList.toggle('active');
                toggleBtn.classList.toggle('active', isExpanded);
                toggleBtn.setAttribute('aria-expanded', String(isExpanded));
                if (textSpan) {
                    textSpan.textContent = isExpanded ? 'Collapse Cultural Acknowledgement' : 'Read Full Cultural Acknowledgement';
                }
            });
        }
    });

    document.querySelectorAll('.tapestry-avatar-btn').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.classList.contains('active')));
        button.setAttribute('aria-controls', 'tapestryStageCard');
    });
    // Social impact switcher
    const ecosystemTabs = document.querySelectorAll('.ecosystem-node-tab');
    const ecosystemDisplay = document.getElementById('ecosystemDisplayCanvas');

    if (ecosystemTabs.length && ecosystemDisplay) {
        ecosystemTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const key = tab.getAttribute('data-ecosystem');
                const data = impactPanels[key];
                if (!data) return;

                ecosystemTabs.forEach((item) => {
                    item.classList.toggle('active', item === tab);
                    item.setAttribute('aria-pressed', String(item === tab));
                });
                updateEcosystemContent(data);
                if (!reducedMotion.matches && typeof gsap !== 'undefined') {
                    gsap.killTweensOf(ecosystemDisplay);
                    gsap.fromTo(ecosystemDisplay, { opacity: .5, y: 5 },
                        { opacity: 1, y: 0, duration: .3, ease: 'power2.out' });
                }
            });
        });
    }

    function updateEcosystemContent(data) {
        if (!ecosystemDisplay) return;
        const imgEl = ecosystemDisplay.querySelector('.ecosystem-display-media img');
        const titleEl = ecosystemDisplay.querySelector('.ecosystem-display-body h3');
        const textEl = ecosystemDisplay.querySelector('.ecosystem-display-body p');

        if (imgEl) { imgEl.src = getAssetPath(data.image); imgEl.alt = data.title; }
        if (titleEl) titleEl.textContent = data.headline;
        if (textEl) textEl.textContent = data.narrative;
    }

    // Interactive "Collective Tapestry" Team Switcher
    const tapestryAvatarBtns = document.querySelectorAll('.tapestry-avatar-btn');
    const tapestryStage = document.getElementById('tapestryStageCard');

    if (tapestryAvatarBtns.length && tapestryStage) {
        tapestryAvatarBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const memberKey = btn.getAttribute('data-member');
                const member = teamBios[memberKey];
                if (!member) return;

                tapestryAvatarBtns.forEach((item) => {
                    item.classList.toggle('active', item === btn);
                    item.setAttribute('aria-pressed', String(item === btn));
                });
                updateTapestryStage(member, memberKey);
                if (!reducedMotion.matches && typeof gsap !== 'undefined') {
                    gsap.killTweensOf(tapestryStage);
                    gsap.fromTo(tapestryStage, { opacity: .5 },
                        { opacity: 1, duration: .3, ease: 'power2.out' });
                }
            });
        });
    }

    function updateTapestryStage(member, memberKey) {
        if (!tapestryStage) return;
        const portrait = tapestryStage.querySelector('.tapestry-stage-portrait');
        const nameEl = tapestryStage.querySelector('.tapestry-stage-details h3');
        const roleEl = tapestryStage.querySelector('.tapestry-stage-role');
        const narrativeEl = tapestryStage.querySelector('.tapestry-stage-narrative');
        const bioBtn = tapestryStage.querySelector('.tapestry-bio-btn');
        const consultLink = tapestryStage.querySelector('.tapestry-consult-link');

        if (portrait) { portrait.src = getAssetPath(member.image); portrait.alt = member.name; }
        if (nameEl) nameEl.textContent = member.name;
        if (roleEl) roleEl.textContent = member.role;
        if (narrativeEl) narrativeEl.textContent = member.summary;
        if (bioBtn) {
            bioBtn.onclick = () => window.openBio(memberKey);
        }
        if (consultLink) {
            consultLink.href = member.consultUrl;
        }
    }

    // GSAP ScrollTrigger Animations
    if (!reducedMotion.matches && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        // Hero entrance sequence
        if (document.querySelector('.animate-up')) {
            gsap.set('.animate-up', { y: 24, opacity: 0 });
            const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
            heroTl.to('.animate-up', {
                y: 0,
                opacity: 1,
                duration: 1.1,
                stagger: 0.18,
                delay: 0.15,
            });
        }

        // Hero Parallax
        if (document.querySelector('.hero-bg') && document.querySelector('.hero')) {
            gsap.to('.hero-bg', {
                yPercent: 22,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                },
            });
        }

        gsap.set('.fade-in-up', { y: 24, opacity: 0 });

        // General Card & Section Batch Reveals
        const fadeTargets = document.querySelectorAll('.fade-in-up');
        if (fadeTargets.length) {
            ScrollTrigger.batch(fadeTargets, {
                onEnter: (batch) => gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    stagger: 0.12,
                    duration: 0.9,
                    ease: 'power3.out',
                    overwrite: true,
                }),
                start: 'top 88%',
            });
        }
    } else {
        revealWithoutAnimation();
    }

    // Form Handling (Mailto Dispatch)
    document.querySelectorAll('form[data-mailto-target]').forEach((form) => {
        form.addEventListener('submit', (event) => {
            event.preventDefault();

            const target = form.getAttribute('data-mailto-target');
            if (!target) return;

            const subject = form.getAttribute('data-mailto-subject') || 'Harambee website enquiry';
            const formData = new FormData(form);
            const lines = [];

            formData.forEach((value, key) => {
                const text = String(value).trim();
                if (text) {
                    lines.push(`${key}: ${text}`);
                }
            });

            window.location.href = `mailto:${encodeURIComponent(target)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
        });
    });
});

// Modal Popups
const modal = document.getElementById('bioModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close-modal');

function stopSmoothScroll() {
    if (lenis) lenis.stop();
}

function startSmoothScroll() {
    if (lenis) lenis.start();
}

function renderBioList(title, items) {
    if (!items?.length) return '';
    return `
        <h4 class="modal-section-title">${title}</h4>
        <ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>
    `;
}

window.openBio = function(memberId) {
    const member = teamBios[memberId];
    if (member && modal && modalBody) {
        const imagePath = getAssetPath(member.image);

        modalBody.innerHTML = `
            <div class="modal-split-grid">
                <div class="modal-sidebar">
                    <img src="${imagePath}" alt="${member.name}" class="modal-portrait">
                    <h3>${member.name}</h3>
                    <p class="modal-role">${member.role}</p>
                    <a href="${member.consultUrl}" target="_blank" rel="noreferrer" class="btn btn-primary">
                        <span>Book Consultation</span>
                        <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
                <div class="modal-main-content">
                    <h2>${member.name}</h2>
                    <span class="modal-subtitle">${member.role}</span>

                    ${member.narrative.map(p => `<p>${p}</p>`).join('')}

                    ${renderBioList('Areas of focus', member.specialistAreas)}
                    ${renderBioList('Qualifications &amp; accreditations', member.qualifications)}
                </div>
            </div>
        `;

        bioReturnFocus = document.activeElement;
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', member.name + ' biography');
        modal.setAttribute('data-lenis-prevent', '');
        modal.classList.add('active');
        window.HarambeeEffects?.openBio(modal);
        closeBtn?.focus();
        document.body.style.overflow = 'hidden';
        stopSmoothScroll();
    }
};

let bioReturnFocus;

function closeModal() {
    const finish = () => {
        modal?.classList.remove('active');
        document.body.style.overflow = '';
        startSmoothScroll();
        bioReturnFocus?.focus();
    };
    if (window.HarambeeEffects) window.HarambeeEffects.closeBio(modal, finish);
    else finish();
}

if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
}

if (modal) {
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab' && modal?.classList.contains('active')) {
        const controls = Array.from(modal.querySelectorAll('a[href], button:not([disabled]), [tabindex="0"]'));
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
    if (event.key === 'Escape' && modal && modal.classList.contains('active')) {
        closeModal();
    }
});
function setupMeaningPreview() {
    const trigger = document.querySelector('.harambee-meaning-trigger');
    const panel = document.getElementById('harambee-meaning');
    if (!trigger || !panel) return;
    document.body.appendChild(panel);
    let showTimer;
    let hideTimer;
    let pinned = false;
    let hovered = false;
    let focused = false;
    let dismissed = false;
    const close = () => {
        clearTimeout(showTimer);
        clearTimeout(hideTimer);
        if (window.HarambeeEffects) window.HarambeeEffects.hideMeaning(panel);
        else panel.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
        pinned = false;
        dismissed = true;
    };
    const place = () => {
        if (panel.hidden) return;
        const rect = trigger.getBoundingClientRect();
        const headerBottom = document.getElementById('header')?.getBoundingClientRect().bottom || 0;
        if (rect.bottom < headerBottom || rect.top > window.innerHeight) return close();
        const margin = 16;
        const gap = 12;
        const box = panel.getBoundingClientRect();
        const below = window.innerHeight - rect.bottom - gap - margin;
        const above = rect.top - Math.max(headerBottom + gap, margin) - gap;
        if (Math.max(above, below) < 140) {
            panel.style.left = margin + 'px';
            panel.style.top = (headerBottom + gap) + 'px';
            panel.style.maxHeight = Math.max(0, window.innerHeight - headerBottom - gap - margin) + 'px';
            return;
        }
        const useBelow = below >= Math.min(panel.scrollHeight + 2, 350) || below >= above;
        panel.style.maxHeight = Math.max(100, useBelow ? below : above) + 'px';
        panel.style.left = Math.max(margin, Math.min(rect.left, window.innerWidth - box.width - margin)) + 'px';
        const height = panel.getBoundingClientRect().height;
        panel.style.top = (useBelow ? rect.bottom + gap : rect.top - gap - height) + 'px';
    };
    const show = () => {
        if (dismissed) return;
        panel.hidden = false;
        trigger.setAttribute('aria-expanded', 'true');
        place();
        window.HarambeeEffects?.revealMeaning(panel);
    };
    const leave = () => {
        clearTimeout(showTimer);
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
            if (!hovered && !focused && !pinned) close();
        }, 320);
    };
    trigger.addEventListener('pointerenter', () => {
        if (!finePointer.matches) return;
        dismissed = false;
        hovered = true;
        clearTimeout(hideTimer);
        showTimer = setTimeout(show, 180);
    });
    trigger.addEventListener('pointerleave', () => { hovered = false; leave(); });
    trigger.addEventListener('focus', () => {
        if (!trigger.matches(':focus-visible')) return;
        dismissed = false;
        focused = true;
        show();
    });
    trigger.addEventListener('blur', () => { focused = false; leave(); });
    trigger.addEventListener('click', () => {
        if (pinned) return close();
        dismissed = false;
        pinned = true;
        show();
    });
    panel.addEventListener('pointerenter', () => { hovered = true; clearTimeout(hideTimer); });
    panel.addEventListener('pointerleave', () => { hovered = false; leave(); });
    panel.addEventListener('focusin', () => { focused = true; clearTimeout(hideTimer); });
    panel.addEventListener('focusout', (event) => {
        if (!panel.contains(event.relatedTarget)) { focused = false; leave(); }
    });
    panel.querySelector('.meaning-close').addEventListener('click', () => {
        trigger.focus();
        close();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape' || panel.hidden) return;
        if (panel.contains(document.activeElement)) trigger.focus();
        close();
    });
    document.addEventListener('click', (event) => {
        if (event.target !== trigger && !panel.contains(event.target)) close();
    });
    window.addEventListener('scroll', place, { passive: true });
    window.addEventListener('resize', place);
}

