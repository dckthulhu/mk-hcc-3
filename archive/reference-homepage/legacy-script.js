// Initialize smooth scrolling with Lenis
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
})

function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Connect Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update)

gsap.ticker.add((time)=>{
  lenis.raf(time * 1000)
})

gsap.ticker.lagSmoothing(0)

// Document ready
document.addEventListener('DOMContentLoaded', () => {
    
    // Header Scroll Effect
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle (Placeholder for full implementation)
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            // Toggle menu overlay here
        });
    }

    // Initial GSAP Animations
    const initAnimations = () => {
        // Hero Entrance
        const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
        
        heroTl.to('.animate-up', {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.2, // Stagger elements by 0.2s each
            delay: 0.2 // Small delay on load
        });

        // Simple scroll parallax for hero background
        gsap.to('.hero-bg', {
            yPercent: 30, // Moves down slightly as user scrolls down
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top", 
                end: "bottom top",
                scrub: true
            } 
        });

        // Batch scroll animations for sections
        ScrollTrigger.batch(".fade-in-up", {
            onEnter: batch => gsap.to(batch, {
                opacity: 1, 
                y: 0, 
                autoAlpha: 1, 
                stagger: 0.15, 
                overwrite: true,
                duration: 1,
                ease: "power3.out"
            }),
            start: "top 85%",
        });
    };

    initAnimations();
});

/* ==========================================================================
   Bio Modal System
   ========================================================================== */
const teamBios = {
    mabel: `
        <div class="modal-body">
            <h2>Mabel Abatania</h2>
            <span class="modal-role">Inclusion and Diversity Consultant</span>
            <p>Mabel is a dynamic and passionate Inclusion and Diversity Consultant with a rich background in mental health nursing and injury management. She is the founder and Principal consultant at Mabatan Consulting.</p>
            <p>Her outgoing nature and enthusiasm for making new connections are complemented by her deep fascination with the mind-body connection. Mabel's expertise shines in her ability to understand and appreciate the unique manifestations of this connection in different individuals.</p>
            <p>Mabel's journey has been shaped by overcoming adversity and embracing diversity. As a Ghanaian-Australian woman who has navigated various cultural contexts, she understands firsthand the challenges faced by underrepresented individuals. She is fuelled by her determination to dismantle barriers and champion inclusivity.</p>
            <ul>
                <li><strong>Specialist Areas:</strong> Mental Health, Neurodiversity, Cultural Competence, Leadership</li>
                <li><strong>Qualifications:</strong> Master of Nursing (Mental Health), Cert. in Acceptance and Commitment Therapy</li>
            </ul>
        </div>
    `,
    vish: `
        <div class="modal-body">
            <h2>Dr. Vish Ramakonar</h2>
            <span class="modal-role">Lecturer, Facilitator and Coach</span>
            <p>Dr Vish Ramakonar is a certified NeuroChangeSolutions and HeartMath consultant, lecturer, and researcher. She is passionate about teaching organisations how to apply the neuroscience of change to increase employee engagement, collaboration, creativity, productivity, and ultimately — business results.</p>
            <p>Dr. Vish has over 20 years’ experience implementing successful organisational change initiatives. For the past 10 years, she has excelled as a corporate trainer, facilitator and speaker in customer relationship management, change management, project management, and more recently as a NeuroChangeSolutions coach.</p>
            <p>She also lectures and writes curriculum at Edith Cowan University in the School of Business and Law.</p>
            <ul>
                <li><strong>Specialist Areas:</strong> Change Management backed by Neuroscience, Leadership Coaching, Agile Project Management</li>
                <li><strong>Qualifications:</strong> PhD Telecommunications Engineering, Certified Dr Joe Dispenza NCS Consultant</li>
            </ul>
        </div>
    `,
    monica: `
        <div class="modal-body">
            <h2>Monica Kander</h2>
            <span class="modal-role">Founder, Principal Consultant and Leadership Coach</span>
            <p>Monica is an experienced leader, coach and start-up company founder and director. She has over 15 years’ global HR experience, where she has held both in-house management and consulting roles.</p>
            <p>She is passionate about transforming the world of work, creating safe workplace cultures characterised by trust, honesty, and organisational justice that allows individuals to thrive. As a certified coach and advocate for human-centered organisations, she empowers leaders with the skills to foster creativity and drive exceptional performance.</p>
            <p>Her work spans various industries, including mining, oil and gas, renewable energy, government, education, health, and First Nations organisations and communities. Monica specialises in transformational change for individuals, teams and organisations, deep facilitation of groups to create change and helping people have the conversations that really matter!</p>
            <ul>
                <li><strong>Specialist Areas:</strong> Leadership and Team Coaching, Group Facilitation, Strategic HR Management, Psychosocial risk</li>
                <li><strong>Qualifications:</strong> Master of Business Leadership, Diploma in Coaching (ICF Accredited)</li>
            </ul>
        </div>
    `,
    nancy: `
        <div class="modal-body">
            <h2>Dr Nancy Bonfiglio-Pavisich</h2>
            <span class="modal-role">Leadership, Management and Communications Consultant</span>
            <p>With a rich experience spanning over two decades, Dr. Nancy has carved a niche for herself in the realm of leadership. She specializes in the design and facilitation of programs and workshops, training, coaching, mentoring, and public speaking.</p>
            <p>Her expertise and insights have found their way into various journal articles, reflecting her extensive research and experience across diverse sectors. Dr. Nancy is also the author of the acclaimed book, “It’s All About It!”</p>
            <p>Dr. Nancy leverages her academic prowess and practical experience to foster the growth and development of individuals, teams, and organisations. She respectfully challenges individuals to scrutinize their biases, fixed mindsets, and approaches to leadership, management, and communication.</p>
            <ul>
                <li><strong>Specialist Areas:</strong> Leadership, Management, Communication, Mentoring and Coaching</li>
                <li><strong>Qualifications:</strong> PhD Philosophy (Mentoring), Master Education Leadership</li>
            </ul>
        </div>
    `,
    michaela: `
        <div class="modal-body">
            <h2>Michaela Minogue</h2>
            <span class="modal-role">Senior Consultant</span>
            <p>Michaela is a seasoned payroll manager with extensive experience with SuccessFactors implementations. She has more than 15 years of managerial experience as a Human Resources professional specialising in Payroll and HRIS system implementations in mining, utilities and hospitality sectors.</p>
            <p>Michaela is recognised for her adeptness in leading change and fostering a positive culture within dynamic business environments. She possesses a strong passion for analysing and optimising systems, processes, and procedures to drive continuous improvements.</p>
            <p>Known for establishing credible relationships, Michaela collaborates effectively with a diverse range of stakeholders.</p>
        </div>
    `
};

const modal = document.getElementById('bioModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close-modal');

window.openBio = function(memberId) {
    if (teamBios[memberId] && modal && modalBody) {
        modalBody.innerHTML = teamBios[memberId];
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        if(typeof lenis !== 'undefined') lenis.stop();
    }
}

function closeModal() {
    if(modal) modal.classList.remove('active');
    document.body.style.overflow = '';
    if(typeof lenis !== 'undefined') lenis.start();
}

if(closeBtn) closeBtn.addEventListener('click', closeModal);
if(modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}
