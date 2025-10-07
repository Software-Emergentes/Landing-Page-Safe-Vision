// Internationalization (i18n) System
const translations = {
    es: {
        // Meta and Title
        title: "SafeVision - Conduce seguro, llega tranquilo",
        "meta-description": "Tecnología de inteligencia artificial que detecta fatiga y somnolencia en tiempo real, protegiendo a conductores y flotas las 24 horas del día",
        
        // Navigation
        nav: {
            empresa: "Empresa",
            conductor: "Conductor", 
            nosotros: "Nosotros",
            contactanos: "Contáctanos",
            faq: "FAQ",
            descargar: "Descargar"
        },
        
        // Hero Section
        hero: {
            badge: "¿Eres gerente o conductor?",
            title1: "Conduce seguro,",
            title2: "llega tranquilo",
            description: "Tecnología de inteligencia artificial que detecta fatiga y somnolencia en tiempo real, protegiendo a conductores y flotas las 24 horas del día",
            googlePlay: "🤖 Google Play",
            appStore: "🍎 App Store"
        },
        
        // Features Section
        features: {
            title1: "Diseñado",
            title2: "para todos",
            tab1: "Soy gerente de flota",
            tab2: "Soy conductor profesional",
            fleet: {
                monitor: {
                    title: "Monitorea",
                    desc: "Monitorea en tiempo real el recorrido de tu flota"
                },
                contact: {
                    title: "Contacta",
                    desc: "Recibe alertas que te permitirán contactar con tu flota en el momento preciso"
                },
                manage: {
                    title: "Gestiona",
                    desc: "Genera contenido atractivo y relevante"
                },
                admin: {
                    title: "Administra",
                    desc: "Toma decisiones bien fundadas, respaldadas por información real"
                }
            },
            driver: {
                safety: {
                    title: "Conduce seguro",
                    desc: "Recibe alertas cuando detectemos signos de fatiga o somnolencia."
                },
                alerts: {
                    title: "Mantente alerta",
                    desc: "La IA monitorea tu estado constantemente para tu seguridad."
                },
                reports: {
                    title: "Descansa mejor",
                    desc: "Optimiza tus tiempos de descanso con datos reales."
                },
                support: {
                    title: "Protégete",
                    desc: "Viaja con la tranquilidad de tener tecnología que cuida de ti."
                }
            }
        },
        
        // Fleet Management Section
        fleet: {
            badge: "Para gerentes",
            title: "Protege a tu flota en tiempo real",
            benefits: {
                accidents: {
                    title: "Reduce accidentes",
                    desc: "laborales gracias a la detección temprana de fatiga."
                },
                decisions: {
                    title: "Toma decisiones",
                    desc: "rápidas con alertas críticas inmediatas."
                },
                shifts: {
                    title: "Optimiza turnos",
                    desc: "y descansos con reportes basados en datos reales"
                },
                productivity: {
                    title: "Mejora la productividad",
                    desc: "al identificar patrones de riesgo en tus conductores."
                }
            },
            security: {
                title: "La seguridad está en tus manos",
                description: "Comienza a trabajar con nosotros, desde S/80 por bus e incorpora:"
            },
            services: {
                ai: {
                    title: "Inteligencia Artificial",
                    desc: "Detección de signos de fatiga con IA"
                },
                dashboard: {
                    title: "Dashboards",
                    desc: "Mantiene una conexión genuina con su audiencia."
                },
                iot: {
                    title: "Dispositivos IoT",
                    desc: "Dispositivos a trabajar con diversas marcas y emprendedores."
                },
                alerts: {
                    title: "Alertas personalizadas",
                    desc: "Capaz de influir en las decisiones de compra de su audiencia."
                }
            }
        },
        
        // About Us Section
        about: {
            title: "¿Quiénes somos?",
            subtitle: "Somos SafeVision y creemos que los seguridad de las personas puede estar en nuestras manos",
            mission: {
                badge: "Misión",
                text: "Nuestra misión es reducir los accidentes de tránsito causados por fatiga y somnolencia mediante tecnología de inteligencia artificial accesible y efectiva, protegiendo a conductores, pasajeros y peatones en cada viaje."
            },
            vision: {
                badge: "Visión",
                text: "Ser la plataforma líder en seguridad vial en Latinoamérica, presente en cada flota de transporte, contribuyendo a un futuro donde los accidentes por fatiga sean cosa del pasado, y cada conductor llegue seguro a su destino."
            },
            team: {
                title: "Saluda a los miembros de nuestros equipo",
                angelo: {
                    role: "CEO & Fundador"
                },
                karen: {
                    role: "CTO & Co-fundadora"
                },
                fernando: {
                    role: "Director de IA"
                },
                leonardo: {
                    role: "Director de Marketing"
                }
            }
        },
        
        // Video Section
        video: {
            title: "Video de SafeVision",
            description: "Conoce más sobre SafeVision y cómo estamos revolucionando la seguridad vial con inteligencia artificial."
        },
        
        // FAQ Section
        faq: {
            ready: "¿Listo para viajar",
            with: "con SafeVision?",
            help: {
                title: "¿En qué podemos ayudarte?"
            },
            questions: {
                what: {
                    question: "¿Qué es SafeVision?",
                    answer: "SafeVision es una plataforma de seguridad vial que utiliza inteligencia artificial para detectar signos de fatiga y somnolencia en conductores en tiempo real, ayudando a prevenir accidentes y proteger vidas."
                },
                how: {
                    question: "¿Cómo detecta SafeVision la somnolencia del conductor?",
                    answer: "Utilizamos algoritmos avanzados de visión por computadora e inteligencia artificial que analizan patrones faciales, movimientos oculares, postura y otros indicadores biométricos para detectar signos tempranos de fatiga y somnolencia."
                },
                alerts: {
                    question: "¿Qué tipos de alertas recibe el conductor?",
                    answer: "El conductor recibe alertas sonoras y visuales inmediatas cuando el sistema detecta signos de fatiga. Los gerentes de flota también reciben notificaciones en tiempo real para poder tomar acción preventiva."
                },
                benefits: {
                    question: "¿Qué beneficios ofrece a los gerentes de flota?",
                    answer: "Los gerentes obtienen dashboards en tiempo real, reportes detallados de comportamiento, alertas críticas inmediatas, optimización de turnos basada en datos, y reducción significativa de accidentes laborales."
                },
                schedule: {
                    question: "¿El sistema funciona de día y de noche?",
                    answer: "Sí, SafeVision funciona las 24 horas del día, los 7 días de la semana. Nuestro sistema está optimizado para trabajar en diferentes condiciones de iluminación, tanto de día como de noche."
                },
                trial: {
                    question: "¿Se puede probar SafeVision antes de contratarlo?",
                    answer: "Sí, ofrecemos demostraciones gratuitas y períodos de prueba para que puedas experimentar los beneficios de SafeVision antes de tomar una decisión. Contáctanos para agendar tu demo."
                }
            },
            still: {
                doubts: "¿Aún tienes dudas?"
            },
            contact: {
                email: "Contáctanos por correo",
                message: "Escríbenos a contacto@safevision.com"
            }
        },
        
        // Footer
        footer: {
            description: "Tecnología avanzada para una conducción más segura",
            copyright: "© 2025 SafeVision. Todos los derechos reservados.",
            product: {
                title: "Producto",
                features: "Características",
                pricing: "Precios",
                download: "Descargar"
            },
            company: {
                title: "Empresa",
                about: "Nosotros",
                careers: "Carreras",
                press: "Prensa"
            },
            support: {
                title: "Soporte",
                help: "Centro de ayuda",
                contact: "Contacto",
                status: "Estado del servicio"
            }
        }
    },
    
    en: {
        // Meta and Title
        title: "SafeVision - Drive safe, arrive calm",
        "meta-description": "Artificial intelligence technology that detects fatigue and drowsiness in real time, protecting drivers and fleets 24 hours a day",
        
        // Navigation
        nav: {
            empresa: "Company",
            conductor: "Driver",
            nosotros: "About us", 
            contactanos: "Contact us",
            faq: "FAQ",
            descargar: "Download"
        },
        
        // Hero Section
        hero: {
            badge: "Are you a manager or driver?",
            title1: "Drive safe,",
            title2: "arrive calm",
            description: "Artificial intelligence technology that detects fatigue and drowsiness in real time, protecting drivers and fleets 24 hours a day",
            googlePlay: "🤖 Google Play",
            appStore: "🍎 App Store"
        },
        
        // Features Section
        features: {
            title1: "Designed",
            title2: "for everyone",
            tab1: "I'm a fleet manager",
            tab2: "I'm a professional driver",
            fleet: {
                monitor: {
                    title: "Monitor",
                    desc: "Monitor your fleet's route in real time"
                },
                contact: {
                    title: "Contact",
                    desc: "Receive alerts that will allow you to contact your fleet at the right time"
                },
                manage: {
                    title: "Manage",
                    desc: "Generate attractive and relevant content"
                },
                admin: {
                    title: "Administer",
                    desc: "Make well-founded decisions, backed by real information"
                }
            },
            driver: {
                safety: {
                    title: "Drive safe",
                    desc: "Receive alerts when we detect signs of fatigue or drowsiness."
                },
                alerts: {
                    title: "Stay alert",
                    desc: "AI monitors your condition constantly for your safety."
                },
                reports: {
                    title: "Rest better",
                    desc: "Optimize your rest times with real data."
                },
                support: {
                    title: "Protect yourself",
                    desc: "Travel with peace of mind having technology that takes care of you."
                }
            }
        },
        
        // Fleet Management Section
        fleet: {
            badge: "For managers",
            title: "Protect your fleet in real time",
            benefits: {
                accidents: {
                    title: "Reduce accidents",
                    desc: "workplace thanks to early fatigue detection."
                },
                decisions: {
                    title: "Make decisions",
                    desc: "quickly with immediate critical alerts."
                },
                shifts: {
                    title: "Optimize shifts",
                    desc: "and breaks with reports based on real data"
                },
                productivity: {
                    title: "Improve productivity",
                    desc: "by identifying risk patterns in your drivers."
                }
            },
            security: {
                title: "Safety is in your hands",
                description: "Start working with us, from S/80 per bus and incorporate:"
            },
            services: {
                ai: {
                    title: "Artificial Intelligence",
                    desc: "AI fatigue sign detection"
                },
                dashboard: {
                    title: "Dashboards",
                    desc: "Maintain a genuine connection with your audience."
                },
                iot: {
                    title: "IoT Devices",
                    desc: "Devices to work with various brands and entrepreneurs."
                },
                alerts: {
                    title: "Personalized alerts",
                    desc: "Able to influence your audience's purchasing decisions."
                }
            }
        },
        
        // About Us Section
        about: {
            title: "Who are we?",
            subtitle: "We are SafeVision and we believe that people's safety can be in our hands",
            mission: {
                badge: "Mission",
                text: "Our mission is to reduce traffic accidents caused by fatigue and drowsiness through accessible and effective artificial intelligence technology, protecting drivers, passengers and pedestrians on every trip."
            },
            vision: {
                badge: "Vision",
                text: "To be the leading road safety platform in Latin America, present in every transport fleet, contributing to a future where fatigue accidents are a thing of the past, and every driver arrives safely at their destination."
            },
            team: {
                title: "Meet our team members",
                angelo: {
                    role: "CEO & Founder"
                },
                karen: {
                    role: "CTO & Co-founder"
                },
                fernando: {
                    role: "AI Director"
                },
                leonardo: {
                    role: "Marketing Director"
                }
            }
        },
        
        // Video Section
        video: {
            title: "SafeVision Video",
            description: "Learn more about SafeVision and how we are revolutionizing road safety with artificial intelligence."
        },
        
        // FAQ Section
        faq: {
            ready: "Ready to travel",
            with: "with SafeVision?",
            help: {
                title: "How can we help you?"
            },
            questions: {
                what: {
                    question: "What is SafeVision?",
                    answer: "SafeVision is a road safety platform that uses artificial intelligence to detect signs of fatigue and drowsiness in drivers in real time, helping to prevent accidents and protect lives."
                },
                how: {
                    question: "How does SafeVision detect driver drowsiness?",
                    answer: "We use advanced computer vision and artificial intelligence algorithms that analyze facial patterns, eye movements, posture and other biometric indicators to detect early signs of fatigue and drowsiness."
                },
                alerts: {
                    question: "What types of alerts does the driver receive?",
                    answer: "The driver receives immediate audio and visual alerts when the system detects signs of fatigue. Fleet managers also receive real-time notifications so they can take preventive action."
                },
                benefits: {
                    question: "What benefits does it offer to fleet managers?",
                    answer: "Managers get real-time dashboards, detailed behavior reports, immediate critical alerts, data-based shift optimization, and significant reduction in workplace accidents."
                },
                schedule: {
                    question: "Does the system work day and night?",
                    answer: "Yes, SafeVision works 24 hours a day, 7 days a week. Our system is optimized to work in different lighting conditions, both day and night."
                },
                trial: {
                    question: "Can you try SafeVision before hiring it?",
                    answer: "Yes, we offer free demonstrations and trial periods so you can experience the benefits of SafeVision before making a decision. Contact us to schedule your demo."
                }
            },
            still: {
                doubts: "Still have doubts?"
            },
            contact: {
                email: "Contact us by email",
                message: "Write to us at contacto@safevision.com"
            }
        },
        
        // Footer
        footer: {
            description: "Advanced technology for safer driving",
            copyright: "© 2025 SafeVision. All rights reserved.",
            product: {
                title: "Product",
                features: "Features",
                pricing: "Pricing",
                download: "Download"
            },
            company: {
                title: "Company",
                about: "About us",
                careers: "Careers",
                press: "Press"
            },
            support: {
                title: "Support",
                help: "Help center",
                contact: "Contact",
                status: "Service status"
            }
        }
    }
};

// i18n Class
class I18n {
    constructor() {
        this.currentLang = localStorage.getItem('language') || 'es';
        this.init();
    }
    
    init() {
        this.updateLanguage(this.currentLang);
        this.bindEvents();
    }
    
    bindEvents() {
        // Language selector buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lang = e.target.getAttribute('data-lang');
                this.updateLanguage(lang);
            });
        });
    }
    
    updateLanguage(lang) {
        this.currentLang = lang;
        localStorage.setItem('language', lang);
        
        // Update HTML lang attribute
        document.documentElement.lang = lang;
        
        // Update active language button
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
        });
        
        // Translate all elements
        this.translateElements();
    }
    
    translateElements() {
        const elements = document.querySelectorAll('[data-i18n]');
        
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.getTranslation(key);
            
            if (translation) {
                if (element.tagName === 'INPUT' && element.type === 'submit') {
                    element.value = translation;
                } else if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translation;
                } else if (element.tagName === 'OPTION') {
                    element.textContent = translation;
                } else {
                    element.innerHTML = translation;
                }
            }
        });
    }
    
    getTranslation(key) {
        const keys = key.split('.');
        let translation = translations[this.currentLang];
        
        for (const k of keys) {
            if (translation && translation[k]) {
                translation = translation[k];
            } else {
                console.warn(`Translation not found for key: ${key}`);
                return null;
            }
        }
        
        return translation;
    }
    
    translate(key) {
        return this.getTranslation(key) || key;
    }
}

// Main App Class
class SafeVisionApp {
    constructor() {
        this.i18n = new I18n();
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.initAnimations();
        this.initMobileMenu();
        this.initTabs();
        this.initScrollEffects();
        this.initAboutSection();
        this.initFAQSection();
    }
    
    bindEvents() {
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
        
        // Download buttons
        document.querySelectorAll('.btn-download, .btn-store').forEach(btn => {
            btn.addEventListener('click', () => {
                this.showDownloadModal();
            });
        });
    }
    
    initMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger && navMenu) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
            
            // Close menu when clicking on a link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            });
        }
    }
    
    initTabs() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabPanels = document.querySelectorAll('.tab-panel');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const targetTab = button.getAttribute('data-tab');
                
                // Update active button
                tabButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Update active panel
                tabPanels.forEach(panel => {
                    panel.classList.remove('active');
                    if (panel.id === `${targetTab}-panel`) {
                        panel.classList.add('active');
                    }
                });
            });
        });
    }
    
    initScrollEffects() {
        // Header background on scroll
        const header = document.querySelector('.header');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = 'none';
            }
        });
        
        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fadeInUp');
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        document.querySelectorAll('.feature-item, .hero-content, .contact-content').forEach(el => {
            observer.observe(el);
        });
    }
    
    initAnimations() {
        // Stagger animations for feature items
        const featureItems = document.querySelectorAll('.feature-item');
        featureItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
        });
    }
    

    
    showNotification(message, type = 'info') {
        // Remove existing notifications
        document.querySelectorAll('.notification').forEach(n => n.remove());
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
        
        // Manual close
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });
        
        // Trigger animation
        setTimeout(() => notification.classList.add('show'), 100);
    }
    
    initAboutSection() {
        // Video functionality
        const videoPlayBtn = document.querySelector('.video-play-btn');
        if (videoPlayBtn) {
            videoPlayBtn.addEventListener('click', () => {
                this.showVideoModal();
            });
        }
        
        // Team members hover effects
        this.initTeamEffects();
    }
    
    initTeamEffects() {
        const teamMembers = document.querySelectorAll('.team-member');
        
        teamMembers.forEach((member, index) => {
            // Stagger animation delays
            member.style.animationDelay = `${index * 0.1}s`;
            
            // Enhanced hover effects
            member.addEventListener('mouseenter', () => {
                member.style.transform = 'translateY(-8px) scale(1.02)';
            });
            
            member.addEventListener('mouseleave', () => {
                member.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
    
    initFAQSection() {
        const faqItems = document.querySelectorAll('.faq-item');
        const faqContactBtn = document.querySelector('.faq-contact-btn');
        
        // FAQ Accordion functionality
        faqItems.forEach((item, index) => {
            const question = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');
            
            // Set unique ID for accessibility
            const questionId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;
            
            question.setAttribute('id', questionId);
            question.setAttribute('aria-expanded', 'false');
            question.setAttribute('aria-controls', answerId);
            
            answer.setAttribute('id', answerId);
            answer.setAttribute('aria-labelledby', questionId);
            
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all other FAQ items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                        const otherQuestion = otherItem.querySelector('.faq-question');
                        otherQuestion.setAttribute('aria-expanded', 'false');
                    }
                });
                
                // Toggle current item
                if (isActive) {
                    item.classList.remove('active');
                    question.setAttribute('aria-expanded', 'false');
                } else {
                    item.classList.add('active');
                    question.setAttribute('aria-expanded', 'true');
                    
                    // Smooth scroll to question if needed
                    setTimeout(() => {
                        const rect = item.getBoundingClientRect();
                        const isVisible = rect.top >= 0 && rect.bottom <= window.innerHeight;
                        
                        if (!isVisible) {
                            item.scrollIntoView({
                                behavior: 'smooth',
                                block: 'center'
                            });
                        }
                    }, 100);
                }
            });
            
            // Keyboard navigation
            question.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    question.click();
                }
            });
        });
        
        // FAQ Contact button
        if (faqContactBtn) {
            faqContactBtn.addEventListener('click', () => {
                // Show notification with contact information
                this.showNotification(
                    this.i18n.translate('faq.contact.message') || 'Escríbenos a contacto@safevision.com',
                    'info'
                );
            });
        }
        
        // Add stagger animation to FAQ items
        faqItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
            item.classList.add('animate-fadeInUp');
        });
    }
    
    showVideoModal() {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay video-modal';
        modal.innerHTML = `
            <div class="modal video-modal-content">
                <div class="modal-header">
                    <h3>${this.i18n.translate('video.title') || 'Video de SafeVision'}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-content">
                    <div class="video-embed">
                        <iframe 
                            src="https://www.youtube.com/embed/dQw4w9WgXcQ" 
                            title="SafeVision Video" 
                            frameborder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                            allowfullscreen>
                        </iframe>
                    </div>
                    <p class="video-description">
                        ${this.i18n.translate('video.description') || 'Conoce más sobre SafeVision y cómo estamos revolucionando la seguridad vial con inteligencia artificial.'}
                    </p>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        setTimeout(() => modal.classList.add('show'), 100);
        
        // Close modal
        const closeModal = () => modal.remove();
        modal.querySelector('.modal-close').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        // Escape key to close
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    }
    
    showDownloadModal() {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal">
                <div class="modal-header">
                    <h3>${this.i18n.translate('download.title') || 'Descargar SafeVision'}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-content">
                    <p>${this.i18n.translate('download.description') || 'Elige tu plataforma preferida para descargar la aplicación:'}</p>
                    <div class="download-options">
                        <a href="#" class="download-option">
                            <img src="assets/images/google-play.png" alt="Google Play">
                            <span>Google Play</span>
                        </a>
                        <a href="#" class="download-option">
                            <img src="assets/images/app-store.png" alt="App Store">
                            <span>App Store</span>
                        </a>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        setTimeout(() => modal.classList.add('show'), 100);
        
        // Close modal
        const closeModal = () => modal.remove();
        modal.querySelector('.modal-close').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        // Handle download links
        modal.querySelectorAll('.download-option').forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                this.showNotification(
                    this.i18n.translate('download.coming-soon') || 'La aplicación estará disponible próximamente en las tiendas oficiales.',
                    'info'
                );
                closeModal();
            });
        });
    }
}

// Utility functions
const utils = {
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    },
    
    isMobile() {
        return window.innerWidth <= 768;
    },
    
    isTablet() {
        return window.innerWidth > 768 && window.innerWidth <= 1024;
    },
    
    isDesktop() {
        return window.innerWidth > 1024;
    }
};

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.safeVisionApp = new SafeVisionApp();
});

// Handle window resize
window.addEventListener('resize', utils.debounce(() => {
    // Recalculate any responsive elements if needed
    console.log('Window resized to:', window.innerWidth);
}, 250));

// Service Worker registration (if available)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}