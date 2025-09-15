// Datos del Quiz
const quizData = [
    {
        question: "¿Qué porcentaje de la comunicación humana se basa en el lenguaje corporal según los estudios de Albert Mehrabian?",
        options: ["25%", "38%", "55%", "70%"],
        correct: 2,
        explanation: "Según Albert Mehrabian, el 55% de la comunicación se basa en el lenguaje corporal, el 38% en el tono de voz y solo el 7% en las palabras."
    },
    {
        question: "¿Cuánto tiempo toma formar una primera impresión sobre una persona?",
        options: ["30 segundos", "2-3 minutos", "7 segundos o menos", "1 minuto"],
        correct: 2,
        explanation: "Las investigaciones muestran que formamos una primera impresión en aproximadamente 7 segundos o menos al conocer a alguien."
    },
    {
        question: "¿Cuál de los siguientes NO es un elemento clave de la presencia física?",
        options: ["Postura corporal", "Nivel de educación", "Expresión facial", "Vestimenta"],
        correct: 1,
        explanation: "El nivel de educación es información que no es inmediatamente visible físicamente. Los elementos clave incluyen postura, expresión facial y vestimenta."
    },
    {
        question: "El 'Efecto Halo' en psicología se refiere a:",
        options: [
            "La tendencia a juzgar basándose en características religiosas",
            "Cuando una característica positiva influye en toda la percepción",
            "El brillo que algunas personas parecen tener",
            "La capacidad de hacer sentir bien a otros"
        ],
        correct: 1,
        explanation: "El Efecto Halo es la tendencia cognitiva donde una característica positiva (como atractivo físico) influye positivamente en la percepción general de una persona."
    },
    {
        question: "¿Cuál es el factor más importante para proyectar confianza a través de la postura?",
        options: [
            "Mantener los brazos cruzados",
            "Postura erguida con hombros hacia atrás",
            "Inclinar el cuerpo hacia adelante",
            "Mantener las manos en los bolsillos"
        ],
        correct: 1,
        explanation: "Una postura erguida con los hombros hacia atrás proyecta confianza, apertura y autoridad. Los brazos cruzados pueden indicar defensividad."
    }
];

// Variables del Quiz
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

// Variables de navegación
let isMenuOpen = false;

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

function initializeWebsite() {
    // Inicializar navegación móvil
    setupMobileNavigation();
    
    // Inicializar animaciones de scroll
    setupScrollAnimations();
    
    // Inicializar métricas animadas
    setupAnimatedMetrics();
    
    // Inicializar tooltips
    setupTooltips();
    
    // Inicializar quiz
    displayQuestion();
    
    // Configurar navegación suave
    setupSmoothScrolling();
}

// === NAVEGACIÓN MÓVIL ===
function setupMobileNavigation() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenu && navMenu) {
        mobileMenu.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            isMenuOpen = !isMenuOpen;
        });
        
        // Cerrar menú al hacer click en un enlace
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (isMenuOpen) {
                    navMenu.classList.remove('active');
                    mobileMenu.classList.remove('active');
                    isMenuOpen = false;
                }
            });
        });
    }
}

// === NAVEGACIÓN SUAVE ===
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = section.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// === ANIMACIONES DE SCROLL ===
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos animables
    const animatableElements = document.querySelectorAll(
        '.fundamento-card, .timeline-item, .factor-card, .section-title'
    );
    
    animatableElements.forEach((element, index) => {
        element.classList.add(`stagger-${(index % 4) + 1}`);
        observer.observe(element);
    });
}

// === MÉTRICAS ANIMADAS ===
function setupAnimatedMetrics() {
    const meters = document.querySelectorAll('.meter-fill');
    
    meters.forEach(meter => {
        const percentage = meter.getAttribute('data-percentage');
        meter.style.setProperty('--percentage', percentage + '%');
    });
}

// === TOOLTIPS ===
function setupTooltips() {
    const planets = document.querySelectorAll('.planet[data-tooltip]');
    
    planets.forEach(planet => {
        const tooltip = planet.getAttribute('data-tooltip');
        
        planet.addEventListener('mouseenter', function(e) {
            showTooltip(e, tooltip);
        });
        
        planet.addEventListener('mouseleave', function() {
            hideTooltip();
        });
    });
}

function showTooltip(e, text) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = text;
    tooltip.style.cssText = `
        position: fixed;
        background: rgba(0,0,0,0.8);
        color: white;
        padding: 8px 12px;
        border-radius: 4px;
        font-size: 14px;
        pointer-events: none;
        z-index: 1000;
        transform: translateX(-50%);
    `;
    
    document.body.appendChild(tooltip);
    
    const rect = e.target.getBoundingClientRect();
    tooltip.style.left = rect.left + rect.width / 2 + 'px';
    tooltip.style.top = rect.top - 40 + 'px';
}

function hideTooltip() {
    const tooltip = document.querySelector('.tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

// === FUNCIONALIDAD DE FACTORES EXPANDIBLES ===
function toggleFactor(header) {
    const factorCard = header.closest('.factor-card');
    const isExpanded = factorCard.classList.contains('expanded');
    
    // Cerrar todos los otros factores
    document.querySelectorAll('.factor-card.expanded').forEach(card => {
        if (card !== factorCard) {
            card.classList.remove('expanded');
        }
    });
    
    // Toggle el factor actual
    factorCard.classList.toggle('expanded', !isExpanded);
}

// === FUNCIONALIDAD DEL QUIZ ===
function displayQuestion() {
    const questionContainer = document.getElementById('question-container');
    const resultsContainer = document.getElementById('results-container');
    
    if (currentQuestionIndex >= quizData.length) {
        showResults();
        return;
    }
    
    questionContainer.style.display = 'block';
    resultsContainer.style.display = 'none';
    
    const question = quizData[currentQuestionIndex];
    
    document.getElementById('current-question').textContent = currentQuestionIndex + 1;
    document.getElementById('total-questions').textContent = quizData.length;
    document.getElementById('question-text').textContent = question.question;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.onclick = () => selectOption(index, optionElement);
        optionsContainer.appendChild(optionElement);
    });
    
    // Reset estado
    selectedAnswer = null;
    document.getElementById('feedback-container').classList.remove('show');
    document.getElementById('next-btn').style.display = 'none';
}

function selectOption(index, element) {
    // Desseleccionar opciones anteriores
    document.querySelectorAll('.option').forEach(opt => {
        opt.classList.remove('selected', 'correct', 'incorrect');
    });
    
    // Seleccionar la opción actual
    element.classList.add('selected');
    selectedAnswer = index;
    
    // Verificar respuesta
    checkAnswer();
}

function checkAnswer() {
    if (selectedAnswer === null) return;
    
    const question = quizData[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    const feedbackContainer = document.getElementById('feedback-container');
    const nextBtn = document.getElementById('next-btn');
    
    // Mostrar respuestas correctas/incorrectas
    options.forEach((option, index) => {
        if (index === question.correct) {
            option.classList.add('correct');
        } else if (index === selectedAnswer && index !== question.correct) {
            option.classList.add('incorrect');
        }
        // Deshabilitar clicks
        option.style.pointerEvents = 'none';
    });
    
    // Mostrar feedback
    const isCorrect = selectedAnswer === question.correct;
    if (isCorrect) {
        score++;
        feedbackContainer.className = 'quiz-feedback show correct';
        feedbackContainer.innerHTML = `
            <strong>¡Correcto!</strong><br>
            ${question.explanation}
        `;
    } else {
        feedbackContainer.className = 'quiz-feedback show incorrect';
        feedbackContainer.innerHTML = `
            <strong>Incorrecto.</strong><br>
            ${question.explanation}
        `;
    }
    
    // Mostrar botón siguiente
    nextBtn.style.display = 'inline-block';
}

function nextQuestion() {
    currentQuestionIndex++;
    displayQuestion();
}

function showResults() {
    const questionContainer = document.getElementById('question-container');
    const resultsContainer = document.getElementById('results-container');
    
    questionContainer.style.display = 'none';
    resultsContainer.style.display = 'block';
    
    const finalScore = Math.round((score / quizData.length) * 100);
    const scoreElement = document.getElementById('final-score');
    const feedbackElement = document.getElementById('results-feedback');
    const scoreCircle = document.querySelector('.score-circle');
    
    // Animar puntuación
    animateScore(scoreElement, finalScore);
    
    // Actualizar círculo de puntuación
    const angle = (finalScore / 100) * 360;
    scoreCircle.style.setProperty('--score-angle', angle + 'deg');
    
    // Feedback personalizado
    let feedback = '';
    if (finalScore >= 80) {
        feedback = `
            <div style="color: #28a745; font-weight: 600;">
                ¡Excelente conocimiento! 🎉
            </div>
            <p>Tienes una comprensión sólida de los fundamentos de la presencia física y su impacto social. ¡Sigue aplicando estos conocimientos!</p>
        `;
    } else if (finalScore >= 60) {
        feedback = `
            <div style="color: #ffc107; font-weight: 600;">
                ¡Buen trabajo! 👍
            </div>
            <p>Tienes una base sólida, pero hay algunos conceptos que podrías repasar para mejorar tu comprensión.</p>
        `;
    } else {
        feedback = `
            <div style="color: #dc3545; font-weight: 600;">
                ¡Sigue aprendiendo! 📚
            </div>
            <p>Te recomendamos revisar el contenido sobre los fundamentos de la presencia física para fortalecer tu conocimiento.</p>
        `;
    }
    
    feedbackElement.innerHTML = feedback;
}

function animateScore(element, targetScore) {
    let currentScore = 0;
    const increment = targetScore / 50; // 50 pasos de animación
    
    const animation = setInterval(() => {
        currentScore += increment;
        if (currentScore >= targetScore) {
            currentScore = targetScore;
            clearInterval(animation);
        }
        element.textContent = Math.round(currentScore);
    }, 40);
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    displayQuestion();
}

// === EFECTOS DE HEADER AL SCROLL ===
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// === UTILIDADES ADICIONALES ===

// Función para detectar dispositivos móviles
function isMobileDevice() {
    return window.innerWidth <= 768;
}

// Función para debounce (optimización de eventos)
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimizar resize events
window.addEventListener('resize', debounce(function() {
    // Recalcular elementos si es necesario
    if (!isMobileDevice() && isMenuOpen) {
        const navMenu = document.querySelector('.nav-menu');
        const mobileMenu = document.getElementById('mobile-menu');
        
        navMenu.classList.remove('active');
        mobileMenu.classList.remove('active');
        isMenuOpen = false;
    }
}, 250));

// === EASTER EGGS Y INTERACTIVIDAD ADICIONAL ===

// Efecto de partículas en el hero (opcional)
function createParticleEffect() {
    // Implementación opcional de efectos de partículas
    // Se puede añadir una librería como particles.js si se desea
}

// Contador de visitas a secciones (analytics básico)
const sectionVisits = {
    inicio: 0,
    fundamentos: 0,
    impacto: 0,
    factores: 0,
    interactivo: 0
};

function trackSectionVisit(sectionId) {
    if (sectionVisits.hasOwnProperty(sectionId)) {
        sectionVisits[sectionId]++;
        console.log(`Sección visitada: ${sectionId} (${sectionVisits[sectionId]} veces)`);
    }
}

// Configurar tracking de secciones
const sectionObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            trackSectionVisit(entry.target.id);
        }
    });
}, { threshold: 0.5 });

// Observar todas las secciones principales
document.querySelectorAll('section[id]').forEach(section => {
    sectionObserver.observe(section);
});

console.log('🎯 Sitio web de Presencia Física cargado correctamente!');
console.log('📊 Funcionalidades activas: Quiz interactivo, Animaciones, Navegación suave, Responsive design');