/* ====================================
   CHATBOT.JS - Asistente Virtual IESTP AACD
   ==================================== */

// Configuración del chatbot
const CHATBOT_CONFIG = {
    name: 'Asistente IESTP',
    version: '1.0.0',
    greetingMessage: '¡Hola! Soy el Asistente Virtual del Sistema de Gestión de Proyectos. ¿En qué puedo ayudarte?',
    typingDelay: 1000,
    enabled: true
};

// Base de conocimiento del chatbot
const KNOWLEDGE_BASE = {
    saludos: {
        keywords: ['hola', 'buenos días', 'buenas tardes', 'buenas noches', 'hey', 'saludos', 'qué tal'],
        responses: [
            '¡Hola! ¿En qué puedo ayudarte hoy?',
            '¡Bienvenido! Estoy aquí para asistirte con tus consultas sobre proyectos de investigación.',
            '¡Hola! Soy tu asistente virtual. ¿Qué necesitas saber?'
        ]
    },
    despedida: {
        keywords: ['adiós', 'hasta luego', 'chao', 'bye', 'gracias', 'nos vemos'],
        responses: [
            '¡Hasta luego! Si tienes más preguntas, estaré aquí para ayudarte.',
            '¡Gracias por usar el sistema! ¡Éxito con tu proyecto!',
            '¡Nos vemos! No dudes en volver si necesitas ayuda.'
        ]
    },
    proyectos: {
        keywords: ['proyecto', 'proyectos', 'registrar proyecto', 'crear proyecto', 'nuevo proyecto', 'subir proyecto'],
        responses: [
            '📋 <strong>Para registrar un proyecto:</strong><br><br>1. Ve al dashboard de investigador<br>2. Haz clic en "Nuevo Proyecto"<br>3. Completa todos los campos requeridos<br>4. Sube los documentos necesarios<br>5. Envía tu proyecto para evaluación',
            '💡 Los proyectos pueden ser de 3 categorías:<br>• Investigación Aplicada<br>• Innovación Tecnológica<br>• Innovación Pedagógica<br><br>¿Sobre cuál te gustaría saber más?'
        ]
    },
    investigacion_aplicada: {
        keywords: ['investigación aplicada', 'investigacion aplicada', 'aplicada'],
        responses: [
            '🔬 <strong>Investigación Aplicada:</strong><br><br>Es aquella que busca resolver problemas prácticos mediante la aplicación del conocimiento científico. Se enfoca en generar soluciones a problemas específicos del sector productivo o social.<br><br>📌 <em>Ejemplos:</em> Desarrollo de nuevos materiales, mejora de procesos industriales, soluciones tecnológicas para empresas locales.'
        ]
    },
    innovacion_tecnologica: {
        keywords: ['innovación tecnológica', 'innovacion tecnologica', 'tecnológica', 'tecnologica'],
        responses: [
            '💻 <strong>Innovación Tecnológica:</strong><br><br>Proyectos orientados al desarrollo de nuevas tecnologías o mejoras significativas en productos, servicios o procesos mediante el uso de tecnologías emergentes.<br><br>📌 <em>Ejemplos:</em> Apps móviles, sistemas IoT, automatización de procesos, software especializado.'
        ]
    },
    innovacion_pedagogica: {
        keywords: ['innovación pedagógica', 'innovacion pedagogica', 'pedagógica', 'pedagogica'],
        responses: [
            '📚 <strong>Innovación Pedagógica:</strong><br><br>Proyectos que proponen nuevas metodologías, estrategias o herramientas para mejorar los procesos de enseñanza-aprendizaje.<br><br>📌 <em>Ejemplos:</em> Metodologías activas, gamificación educativa, recursos didácticos digitales, plataformas e-learning.'
        ]
    },
    evaluacion: {
        keywords: ['evaluación', 'evaluacion', 'evaluar', 'revisión', 'revision', 'estado', 'aprobado', 'rechazado', 'pendiente'],
        responses: [
            '📊 <strong>Proceso de Evaluación:</strong><br><br>1. <span style="color:#FF9800;">⏳ Pendiente:</span> Tu proyecto está en cola de evaluación<br>2. <span style="color:#4CAF50;">✅ Aprobado:</span> Tu proyecto cumple los requisitos<br>3. <span style="color:#f44336;">❌ Rechazado:</span> Necesita correcciones<br><br>Los evaluadores revisan: metodología, viabilidad, impacto y calidad del documento.'
        ]
    },
    documentos: {
        keywords: ['documento', 'documentos', 'archivos', 'pdf', 'subir', 'formato', 'plantilla'],
        responses: [
            '📄 <strong>Documentos requeridos:</strong><br><br>• Ficha de inscripción del proyecto<br>• Documento de proyecto completo (PDF)<br>• Cronograma de actividades<br>• Presupuesto detallado<br><br>📌 Todos los documentos deben estar en formato PDF y no superar los 10MB.'
        ]
    },
    plazos: {
        keywords: ['plazo', 'plazos', 'fecha', 'fechas', 'vencimiento', 'tiempo', 'cuando', 'cuándo', 'límite'],
        responses: [
            '📅 <strong>Fechas importantes:</strong><br><br>• Registro de proyectos: Según convocatoria vigente<br>• Evaluación inicial: 15 días hábiles<br>• Subsanación de observaciones: 7 días hábiles<br>• Publicación de resultados: Según cronograma<br><br>Consulta el calendario del sistema para fechas específicas.'
        ]
    },
    roles: {
        keywords: ['rol', 'roles', 'usuario', 'usuarios', 'permisos', 'administrador', 'evaluador', 'investigador'],
        responses: [
            '👥 <strong>Roles del Sistema:</strong><br><br>👔 <strong>Administrador:</strong> Gestiona usuarios, categorías y reportes generales<br><br>🔬 <strong>Investigador:</strong> Registra y da seguimiento a sus proyectos<br><br>📋 <strong>Evaluador:</strong> Revisa y califica los proyectos asignados'
        ]
    },
    ayuda: {
        keywords: ['ayuda', 'help', 'soporte', 'problema', 'error', 'no funciona', 'cómo', 'como'],
        responses: [
            '❓ <strong>Puedo ayudarte con:</strong><br><br>• 📋 Registro de proyectos<br>• 📊 Estados y evaluaciones<br>• 📄 Documentos requeridos<br>• 👥 Roles y permisos<br>• 📅 Plazos y fechas<br>• 🔬 Categorías de investigación<br><br>¿Sobre qué tema necesitas información?'
        ]
    },
    contacto: {
        keywords: ['contacto', 'teléfono', 'telefono', 'email', 'correo', 'comunicar', 'soporte técnico'],
        responses: [
            '📞 <strong>Contacto:</strong><br><br>📧 Email: unidad.investigacion@institutocajas.edu.pe<br>📱 Teléfono: (064) 123-4567<br>🏢 Oficina: Edificio Principal, 2do piso<br>⏰ Horario: Lunes a Viernes 8:00 - 17:00'
        ]
    }
};

// Respuesta por defecto
const DEFAULT_RESPONSE = 'No estoy seguro de cómo ayudarte con eso. Puedes preguntarme sobre:<br><br>• Registro de proyectos<br>• Estados y evaluaciones<br>• Documentos requeridos<br>• Categorías de investigación<br>• Roles del sistema<br><br>¿En qué más puedo asistirte?';

// Clase del Chatbot
class ChatbotAssistant {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.initialized = false;
    }

    init() {
        if (this.initialized) return;
        this.createChatbotUI();
        this.attachEventListeners();
        this.initialized = true;
    }

    createChatbotUI() {
        // Crear botón flotante
        const chatbotButton = document.createElement('div');
        chatbotButton.id = 'chatbot-button';
        chatbotButton.className = 'chatbot-button';
        chatbotButton.innerHTML = `
            <div class="chatbot-button-inner">
                <span class="chatbot-icon">💬</span>
                <span class="chatbot-pulse"></span>
            </div>
        `;
        document.body.appendChild(chatbotButton);

        // Crear contenedor del chat
        const chatbotContainer = document.createElement('div');
        chatbotContainer.id = 'chatbot-container';
        chatbotContainer.className = 'chatbot-container';
        chatbotContainer.innerHTML = `
            <div class="chatbot-header">
                <div class="chatbot-header-info">
                    <div class="chatbot-avatar">🤖</div>
                    <div class="chatbot-header-text">
                        <h4>${CHATBOT_CONFIG.name}</h4>
                        <span class="chatbot-status">En línea</span>
                    </div>
                </div>
                <button class="chatbot-close" id="chatbot-close">✕</button>
            </div>
            <div class="chatbot-messages" id="chatbot-messages">
                <!-- Los mensajes se agregarán aquí -->
            </div>
            <div class="chatbot-input-container">
                <div class="chatbot-suggestions" id="chatbot-suggestions">
                    <button class="chatbot-suggestion" data-text="¿Cómo registro un proyecto?">📋 Registrar proyecto</button>
                    <button class="chatbot-suggestion" data-text="¿Cuáles son las categorías?">🔬 Categorías</button>
                    <button class="chatbot-suggestion" data-text="¿Cómo es la evaluación?">📊 Evaluación</button>
                    <button class="chatbot-suggestion" data-text="Necesito ayuda">❓ Ayuda</button>
                </div>
                <div class="chatbot-input-wrapper">
                    <input type="text" id="chatbot-input" class="chatbot-input" placeholder="Escribe tu mensaje..." autocomplete="off">
                    <button id="chatbot-send" class="chatbot-send">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M22 2L11 13M22 2L15 22L11 13M11 13L2 9L22 2"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(chatbotContainer);
    }

    attachEventListeners() {
        // Botón abrir/cerrar
        document.getElementById('chatbot-button').addEventListener('click', () => this.toggle());
        document.getElementById('chatbot-close').addEventListener('click', () => this.close());

        // Enviar mensaje
        document.getElementById('chatbot-send').addEventListener('click', () => this.sendMessage());
        document.getElementById('chatbot-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        // Sugerencias
        document.querySelectorAll('.chatbot-suggestion').forEach(btn => {
            btn.addEventListener('click', () => {
                const text = btn.getAttribute('data-text');
                document.getElementById('chatbot-input').value = text;
                this.sendMessage();
            });
        });
    }

    toggle() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    }

    open() {
        const container = document.getElementById('chatbot-container');
        const button = document.getElementById('chatbot-button');
        container.classList.add('active');
        button.classList.add('active');
        this.isOpen = true;

        // Mostrar mensaje de bienvenida si es la primera vez
        if (this.messages.length === 0) {
            this.addBotMessage(CHATBOT_CONFIG.greetingMessage);
        }

        // Focus en el input
        setTimeout(() => {
            document.getElementById('chatbot-input').focus();
        }, 300);
    }

    close() {
        const container = document.getElementById('chatbot-container');
        const button = document.getElementById('chatbot-button');
        container.classList.remove('active');
        button.classList.remove('active');
        this.isOpen = false;
    }

    sendMessage() {
        const input = document.getElementById('chatbot-input');
        const message = input.value.trim();

        if (!message) return;

        // Agregar mensaje del usuario
        this.addUserMessage(message);
        input.value = '';

        // Ocultar sugerencias después del primer mensaje
        document.getElementById('chatbot-suggestions').style.display = 'none';

        // Mostrar indicador de escritura
        this.showTypingIndicator();

        // Procesar y responder
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.getResponse(message);
            this.addBotMessage(response);
        }, CHATBOT_CONFIG.typingDelay);
    }

    addUserMessage(text) {
        const messagesContainer = document.getElementById('chatbot-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chatbot-message user';
        messageDiv.innerHTML = `
            <div class="message-content">${this.escapeHtml(text)}</div>
            <div class="message-time">${this.getCurrentTime()}</div>
        `;
        messagesContainer.appendChild(messageDiv);
        this.messages.push({ type: 'user', text: text });
        this.scrollToBottom();
    }

    addBotMessage(text) {
        const messagesContainer = document.getElementById('chatbot-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chatbot-message bot';
        messageDiv.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-bubble">
                <div class="message-content">${text}</div>
                <div class="message-time">${this.getCurrentTime()}</div>
            </div>
        `;
        messagesContainer.appendChild(messageDiv);
        this.messages.push({ type: 'bot', text: text });
        this.scrollToBottom();
    }

    showTypingIndicator() {
        const messagesContainer = document.getElementById('chatbot-messages');
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typing-indicator';
        typingDiv.className = 'chatbot-message bot typing';
        typingDiv.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-bubble">
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        messagesContainer.appendChild(typingDiv);
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    getResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();

        // Buscar en la base de conocimiento
        for (const category in KNOWLEDGE_BASE) {
            const data = KNOWLEDGE_BASE[category];
            for (const keyword of data.keywords) {
                if (lowerMessage.includes(keyword)) {
                    // Retornar respuesta aleatoria de la categoría
                    const randomIndex = Math.floor(Math.random() * data.responses.length);
                    return data.responses[randomIndex];
                }
            }
        }

        return DEFAULT_RESPONSE;
    }

    scrollToBottom() {
        const messagesContainer = document.getElementById('chatbot-messages');
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Instancia global del chatbot
const chatbot = new ChatbotAssistant();

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Solo inicializar si está habilitado
    if (CHATBOT_CONFIG.enabled) {
        chatbot.init();
    }
});

// Exportar para uso externo
window.ChatbotAssistant = ChatbotAssistant;
window.chatbot = chatbot;
