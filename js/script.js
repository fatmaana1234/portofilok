/* ==========================================================================
   Firebase Configuration (Fatma's Real Keys)
   ========================================================================== */
const firebaseConfig = {
  apiKey: "AIzaSyAZvvJOO9pZUODb4v9MMbYsxhk-64Ai7Vc",
  authDomain: "fatma-portfolio.firebaseapp.com",
  projectId: "fatma-portfolio",
  storageBucket: "fatma-portfolio.firebasestorage.app",
  messagingSenderId: "611447591534",
  appId: "1:611447591534:web:b17ef5b85692885c964c7f",
  measurementId: "G-57NCH1TCSQ"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

/* ==========================================================================
   State Management
   ========================================================================== */
let currentLang = localStorage.getItem('site_lang') || 'en';
let currentTheme = localStorage.getItem('site_theme') || 'dark';

const htmlElement = document.documentElement;
const langToggleBtn = document.getElementById('langToggle');
const themeToggleBtn = document.getElementById('themeToggle');
const sunIcon = document.querySelector('.sun-icon');
const moonIcon = document.querySelector('.moon-icon');

function init() {
    document.getElementById('year').textContent = new Date().getFullYear();
    setLanguage(currentLang);
    setTheme(currentTheme);
    loadProjects();
    loadReviews();
    setupIntersectionObservers();
    setupChatbot();
}

/* ==========================================================================
   Translations
   ========================================================================== */
const translations = {
    en: {
        nav_home: "Home", nav_about: "About", nav_services: "Services", nav_projects: "Projects", nav_testimonials: "Reviews", nav_contact: "Contact",
        hero_pill: "WordPress Developer | Digital Marketing Specialist",
        hero_title: "Building Beautiful <span>WordPress Websites</span> That Attract, Engage, and Convert",
        hero_subtitle: "I create modern, fast, and user-friendly WordPress websites designed to help your business grow and stand out in the digital world.",
        hero_cta1: "View My Work", hero_cta2: "Start Your Project",
        about_heading: "About Me", about_text: "I am a passionate WordPress developer with a strong background in digital marketing and content creation.",
        services_heading: "My Services", projects_heading: "Featured Projects", projects_subtitle: "A showcase of my recent WordPress websites and creative design work.", testimonials_heading: "What Clients Say", contact_heading: "Let’s Build Something Amazing Together",
        filter_all: "All", filter_wp: "WordPress Websites", filter_other: "Other Projects",
        chat_status: "Online", chat_ph: "Type a message...", chat_q1: "Pricing & Value", chat_q2: "Your Services", chat_q3: "Hire Fatma"
    },
    ar: {
        nav_home: "الرئيسية", nav_about: "نبذة عني", nav_services: "خدماتي", nav_projects: "مشاريعي", nav_testimonials: "الآراء", nav_contact: "تواصل معي",
        hero_pill: "مطور ووردبريس | أخصائي تسويق رقمي",
        hero_title: "بناء <span>مواقع ووردبريس</span> جذابة وتفاعلية تحول الزوار إلى عملاء",
        hero_subtitle: "أقوم بإنشاء مواقع ووردبريس حديثة وسريعة وسهلة الاستخدام مصممة لمساعدة عملك على النمو والتميز في العالم الرقمي.",
        hero_cta1: "شاهد أعمالي", hero_cta2: "ابدأ مشروعك",
        about_heading: "نبذة عني", about_text: "أنا مطور ووردبريس شغوف بخلفية قوية في التسويق الرقمي وإنشاء المحتوى.",
        services_heading: "خدماتي", projects_heading: "أبرز المشاريع", projects_subtitle: "عرض لأحدث المواقع التي قمت ببنائها باستخدام ووردبريس بالإضافة إلى مشاريعي الإبداعية الأخرى.", testimonials_heading: "ماذا يقول العملاء", contact_heading: "لنقم ببناء شيء مذهل معاً",
        filter_all: "الكل", filter_wp: "مواقع ووردبريس", filter_other: "مشاريع أخرى",
        chat_status: "نشط الآن", chat_ph: "اكتب رسالة...", chat_q1: "الأسعار والقيمة", chat_q2: "خدمات فاطمة", chat_q3: "توظيف فاطمة"
    }
};

/* ==========================================================================
   Theme & Language Functions
   ========================================================================== */
function setTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('site_theme', theme);
    sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
    moonIcon.style.display = theme === 'dark' ? 'none' : 'block';
}
themeToggleBtn.addEventListener('click', () => setTheme(currentTheme === 'dark' ? 'light' : 'dark'));

function setLanguage(lang) {
    localStorage.setItem('site_lang', lang);
    htmlElement.setAttribute('lang', lang);
    htmlElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) el.innerHTML = translations[lang][key];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const key = el.getAttribute('data-i18n-ph');
        if (translations[lang][key]) el.setAttribute('placeholder', translations[lang][key]);
    });
}
langToggleBtn.addEventListener('click', () => { currentLang = currentLang === 'en' ? 'ar' : 'en'; setLanguage(currentLang); });

/* ==========================================================================
   Projects Management (Firebase Firestore)
   ========================================================================== */
function loadProjects() {
    // Definitive projects list for immediate display
    const myProjects = [
        { 
            title: "Premium WordPress Showcase", 
            desc: "A high-end demonstration of custom WordPress development and creative web engineering.", 
            image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop", 
            link: "https://fatmaana1234.github.io/wordpress/", 
            category: "WordPress" 
        },
        { 
            title: "NurseLearn: Aging Care", 
            desc: "Innovative healthcare platform focused on specialized aging care and clinical nursing education.", 
            image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800&auto=format&fit=crop", 
            link: "https://fatmaana1234.github.io/NurseLearn-Aging/", 
            category: "WordPress" 
        },
        { 
            title: "AI Customer Experience", 
            desc: "Smart customer support interface with a professional agent and automated intelligence.", 
            image: "https://images.unsplash.com/photo-1549923746-c50264f39a18?q=80&w=800&auto=format&fit=crop", 
            link: "https://fatmaana1234.github.io/customer-service/", 
            category: "WordPress" 
        },
        { 
            title: "LearnWithMe Academy", 
            desc: "AI-powered learning platform designed for graduates to master digital skills.", 
            image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop", 
            link: "http://learnwithme.42web.io/", 
            category: "WordPress" 
        },
        { 
            title: "Wedding Invitation Design", 
            desc: "Luxury digital wedding invitation with elegant AI-enhanced floral aesthetics.", 
            image: "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?q=80&w=800&auto=format&fit=crop", 
            link: "https://canva.link/8vnnlluoys6nh3b", 
            category: "Other" 
        },
        { 
            title: "Professional CV Design", 
            desc: "Sleek, modern resume design generated with professional layouts for career growth.", 
            image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=800&auto=format&fit=crop", 
            link: "https://canva.link/menpsya3mf0mal1", 
            category: "Other" 
        },
        { 
            title: "Cinematic Video Concept 1", 
            desc: "Abstract cinematic AI video design focusing on motion and visual storytelling.", 
            image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop", 
            link: "https://canva.link/9d7u8qje5r8ma8r", 
            category: "Other" 
        },
        { 
            title: "Motion Graphics Design", 
            desc: "Futuristic 3D motion graphics and video editing design.", 
            image: "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?q=80&w=800&auto=format&fit=crop", 
            link: "https://canva.link/mj6x81jm20ntnv6", 
            category: "Other" 
        },
        { 
            title: "Nursing Care Video", 
            desc: "Educational AI-driven healthcare video content for clinical training.", 
            image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=800&auto=format&fit=crop", 
            link: "https://canva.link/pskodg7m15m2uec", 
            category: "Other" 
        },
        { 
            title: "Identity Branding Update", 
            desc: "Modern digital identity refresh and branding elements.", 
            image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=800&auto=format&fit=crop", 
            link: "https://canva.link/5h3jhvtxvctswje", 
            category: "Other" 
        },
        { 
            title: "Compassionate Elderly Care", 
            desc: "Soft-toned AI-style visual representing professional and caring elderly support.", 
            image: "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?q=80&w=800&auto=format&fit=crop", 
            link: "https://drive.google.com/file/d/1g2WhHfUcBeei6LkjJ-AFbUozBEsHmPVB/view?usp=drive_link", 
            category: "Other" 
        },
        { 
            title: "Modern Child Upbringing", 
            desc: "Joyful and educational AI-style visual for nurturing child upbringing.", 
            image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?q=80&w=800&auto=format&fit=crop", 
            link: "https://drive.google.com/file/d/1UFD5dZMRnny1Gwm17E3oMOjOKiKQ8EGU/view?usp=sharing", 
            category: "Other" 
        }
    ];

    // Combine Firebase projects with hardcoded ones, prioritizing hardcoded for the core 12
    db.collection("projects").orderBy("createdAt", "desc").onSnapshot((snapshot) => {
        const firebaseProjects = [];
        snapshot.forEach(doc => firebaseProjects.push({id: doc.id, ...doc.data()}));
        
        // We ensure the core 12 projects are always the latest hardcoded ones
        // Any EXTRA projects from Firebase will be appended
        const otherFirebaseProjects = firebaseProjects.filter(fp => 
            !myProjects.some(mp => mp.link === fp.link || mp.title === fp.title)
        );

        const finalProjects = [...myProjects, ...otherFirebaseProjects];
        renderProjects(finalProjects);
        setupProjectFilters(finalProjects);
    }, (err) => {
        console.warn("Firebase Error, using fallback:", err);
        renderProjects(myProjects);
        setupProjectFilters(myProjects);
    });
}


function syncDefaultProjects() {
    // Definitive list of projects with exact links provided by the user
    const defaultProjects = [
        {
            title: "Personal Portfolio v1",
            desc: "My professional digital presence and portfolio website.",
            image: "wp_portfolio_image_1776635045081.png",
            link: "https://fatmaana.netlify.app/",
            category: "WordPress"
        },
        {
            title: "NurseLearn Education",
            desc: "A specialized graduation platform for nursing students and healthcare learners.",
            image: "https://images.unsplash.com/photo-1576091160550-2173bdd9962a?q=80&w=800&auto=format&fit=crop",
            link: "https://nurselearn1.netlify.app/",
            category: "WordPress"
        },
        {
            title: "Fatma Customer Support",
            desc: "Professional customer service and communication portal.",
            image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop",
            link: "https://fatmacustomer.netlify.app/",
            category: "WordPress"
        },
        {
            title: "LearnWithMe Hub",
            desc: "Learning platform designed for graduates to advance their skills.",
            image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop",
            link: "http://learnwithme.42web.io/",
            category: "WordPress"
        },
        {
            title: "Wedding Invitation Design",
            desc: "Elegant and modern wedding invitation design created on Canva.",
            image: "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?q=80&w=800&auto=format&fit=crop",
            link: "https://canva.link/8vnnlluoys6nh3b",
            category: "Other"
        },
        {
            title: "Professional Resume Design",
            desc: "Modern and efficient resume design for career growth.",
            image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=800&auto=format&fit=crop",
            link: "https://canva.link/menpsya3mf0mal1",
            category: "Other"
        },
        {
            title: "Creative Video Design 1",
            desc: "Stunning video design project showcasing digital creativity.",
            image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=800&auto=format&fit=crop",
            link: "https://canva.link/9d7u8qje5r8ma8r",
            category: "Other"
        },
        {
            title: "Creative Video Design 2",
            desc: "Advanced motion graphics and professional video design.",
            image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop",
            link: "https://canva.link/mj6x81jm20ntnv6",
            category: "Other"
        },
        {
            title: "Nursing Related Video",
            desc: "Healthcare education video content for nursing students.",
            image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=800&auto=format&fit=crop",
            link: "https://canva.link/pskodg7m15m2uec",
            category: "Other"
        },
        {
            title: "Portfolio Visual Identity",
            desc: "Visual updates and identity design for my professional portfolio.",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
            link: "https://canva.link/5h3jhvtxvctswje",
            category: "Other"
        },
        {
            title: "Elderly Care Support Video",
            desc: "Compassionate video about professional and caring elderly support.",
            image: "https://images.unsplash.com/photo-1581578731522-aa796ca87648?q=80&w=800&auto=format&fit=crop",
            link: "https://drive.google.com/file/d/1g2WhHfUcBeei6LkjJ-AFbUozBEsHmPVB/view?usp=drive_link",
            category: "Other"
        },
        {
            title: "Child Care & Upbringing",
            desc: "Educational video content on effective childcare and nurturing development.",
            image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=800&auto=format&fit=crop",
            link: "https://drive.google.com/file/d/1UFD5dZMRnny1Gwm17E3oMOjOKiKQ8EGU/view?usp=sharing",
            category: "Other"
        }
    ];

    // Forced update: If user visits, we ensure at least these exist
    db.collection("projects").get().then((querySnapshot) => {
        if (querySnapshot.size < defaultProjects.length) {
            defaultProjects.forEach((proj, index) => {
                const exists = querySnapshot.docs.find(doc => doc.data().link === proj.link);
                if (!exists) {
                    const p = {...proj, createdAt: firebase.firestore.Timestamp.now()};
                    db.collection("projects").add(p);
                }
            });
        }
    });
}


function renderProjects(projects) {
    const container = document.getElementById('projectsContainer');
    if (!container) return;
    if (projects.length === 0) {
        container.innerHTML = `<p class="text-center w-full" style="grid-column: 1/-1;">${currentLang === 'ar' ? 'لا توجد مشاريع حالياً.' : 'No projects available yet.'}</p>`;
        return;
    }
    
    container.innerHTML = '';
    projects.forEach(proj => {
        const isVideo = proj.link.includes('canva.link') || proj.title.toLowerCase().includes('video') || proj.link === '#';
        const typeIcon = isVideo ? '🎬' : '🌐';
        
        const div = document.createElement('div');
        div.className = `project-card glass fade-up visible ${proj.category}`;
        div.innerHTML = `
            <a href="${proj.link}" target="_blank" class="project-card-link">
                <div class="project-img-container">
                    <img src="${proj.image}" alt="${proj.title}" class="project-img" onerror="this.src='https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=600&auto=format&fit=crop'">
                    <div class="project-overlay">
                        <span class="btn btn-primary">${currentLang === 'ar' ? 'معاينة المشروع' : 'Preview Project'}</span>
                    </div>
                    <div class="project-type-badge">${typeIcon}</div>
                </div>
                <div class="project-info">
                    <span class="project-category">${proj.category === 'WordPress' ? (currentLang === 'ar' ? 'موقع ووردبريس' : 'WordPress Website') : (currentLang === 'ar' ? 'أعمال إبداعية' : 'Creative Work')}</span>
                    <h3>${proj.title}</h3>
                    <p>${proj.desc}</p>
                </div>
            </a>`;
        container.appendChild(div);
    });
}

function setupProjectFilters(allProjects) {
    const filters = document.querySelectorAll('.filter-btn');
    filters.forEach(btn => {
        btn.onclick = () => {
            filters.forEach(f => f.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            const filtered = filter === 'all' ? allProjects : allProjects.filter(p => p.category === filter);
            renderProjects(filtered);
        };
    });
}

/* ==========================================================================
   Testimonials (Firebase Firestore)
   ========================================================================== */
function loadReviews() {
    db.collection("reviews").orderBy("createdAt", "desc").onSnapshot((snapshot) => {
        const reviews = [];
        snapshot.forEach(doc => reviews.push(doc.data()));
        const container = document.getElementById('testimonialsContainer');
        if (!container) return;
        container.innerHTML = reviews.length === 0 ? '<p>No reviews yet.</p>' : '';
        reviews.forEach(review => {
            const div = document.createElement('div');
            div.className = 'testimonial-card glass fade-up visible';
            div.innerHTML = `<div class="stars">★`.repeat(review.rating) + `☆`.repeat(5-review.rating) + `</div><p>"${review.text}"</p><p><strong>- ${review.name}</strong></p>`;
            container.appendChild(div);
        });
    });
}

/* ==========================================================================
   AI Chatbot Logic (Interactive & Persuasive)
   ========================================================================== */
function setupChatbot() {
    const chatToggleBtn = document.getElementById('chatToggleBtn');
    const chatCloseBtn = document.getElementById('chatCloseBtn');
    const chatInterface = document.getElementById('chatInterface');
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const chatBody = document.getElementById('chatBody');
    const quickReplies = document.querySelectorAll('.chat-chip');

    if (!chatInterface) return;

    // Toggle Chat
    const toggleChat = () => {
        const isVisible = chatInterface.style.display === 'flex';
        chatInterface.style.display = isVisible ? 'none' : 'flex';
        if (!isVisible && chatBody.children.length === 0) {
            sendBotMessage(getWelcomeMessage());
        }
    };

    chatToggleBtn?.addEventListener('click', toggleChat);
    chatCloseBtn?.addEventListener('click', () => { chatInterface.style.display = 'none'; });

    // Auto-open after 2 seconds
    setTimeout(() => {
        if (chatInterface.style.display !== 'flex') {
            toggleChat();
        }
    }, 2000);

    // Send Message
    const handleSend = () => {
        const text = chatInput.value.trim();
        if (!text) return;
        appendMessage('user', text);
        chatInput.value = '';
        processAIResponse(text);
    };

    chatSendBtn?.addEventListener('click', handleSend);
    chatInput?.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSend(); });

    // Quick Replies
    quickReplies.forEach(chip => {
        chip.addEventListener('click', () => {
            const msg = chip.textContent;
            appendMessage('user', msg);
            processAIResponse(chip.getAttribute('data-msg'));
        });
    });
}

function appendMessage(role, text) {
    const chatBody = document.getElementById('chatBody');
    if (!chatBody) return;
    const div = document.createElement('div');
    div.className = `chat-message ${role}`;
    div.innerHTML = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function sendBotMessage(text) {
    setTimeout(() => {
        appendMessage('bot', text);
    }, 600);
}

function getWelcomeMessage() {
    return currentLang === 'ar' 
        ? "مرحباً! أنا مساعد فاطمة الذكي. كيف يمكنني مساعدتك في مشروع الووردبريس القادم الخاص بك اليوم؟ ✨"
        : "Hi there! I'm Fatma's AI assistant. How can I help you with your next WordPress project today? ✨";
}

function processAIResponse(input) {
    const lowerInput = input.toLowerCase();
    let response = "";

    if (currentLang === 'ar') {
        if (lowerInput.includes('pricing') || lowerInput.includes('سعر') || lowerInput.includes('تكلفة')) {
            response = "فاطمة تقدم باقات متنوعة تناسب احتياجاتك. هل تبحث عن متجر إلكتروني أم موقع تعريفي لخدماتك؟";
        } else if (lowerInput.includes('services') || lowerInput.includes('خدمات')) {
            response = "فاطمة متخصصة في تصميم مواقع الووردبريس، تحسين السرعة (SEO)، وإنشاء المتاجر الإلكترونية الاحترافية.";
        } else if (lowerInput.includes('contact') || lowerInput.includes('تواصل') || lowerInput.includes('توظيف')) {
            response = "يمكنك مراسلة فاطمة مباشرة عبر البريد الإلكتروني: fatmaana4444@gmail.com أو ملء نموذج التواصل أسفله!";
        } else {
            response = "أنا هنا للمساعدة! هل تود معرفة المزيد عن أعمال فاطمة السابقة في الووردبريس؟";
        }
    } else {
        if (lowerInput.includes('pricing') || lowerInput.includes('cost') || lowerInput.includes('price')) {
            response = "Fatma offers competitive pricing models. Are you looking for a simple portfolio or a full WooCommerce store?";
        } else if (lowerInput.includes('services') || lowerInput.includes('what do you do')) {
            response = "Fatma specializes in Custom WordPress Design, Speed Optimization, and E-commerce scaling.";
        } else if (lowerInput.includes('contact') || lowerInput.includes('hire')) {
            response = "You can reach Fatma at fatmaana4444@gmail.com. She usually responds within a few hours!";
        } else {
            response = "That sounds interesting! Fatma has helped many businesses grow with WordPress. Would you like to see her process?";
        }
    }
    sendBotMessage(response);
}



function setupIntersectionObservers() {
    const fadeElements = document.querySelectorAll('.fade-up, .fade-in, .scale-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    fadeElements.forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', init);
