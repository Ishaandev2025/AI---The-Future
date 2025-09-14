// AI Widget Functionality
class AIWidget {
    constructor() {
        this.isOpen = false;
        this.isTyping = false;
        this.knowledgeBase = this.initializeKnowledgeBase();
        this.conversationHistory = [];
        this.initializeWidget();
    }

    initializeWidget() {
        // Create widget HTML if it doesn't exist
        if (!document.getElementById('aiWidget')) {
            this.createWidget();
        }
        
        this.initializeEventListeners();
        this.loadWidgetState();
    }

    createWidget() {
        const widgetHTML = `
            <div id="aiWidget" class="ai-widget">
                <div class="ai-widget-toggle" id="aiWidgetToggle">
                    <i class="fas fa-robot"></i>
                    <span class="ai-widget-badge">AI</span>
                </div>
                <div class="ai-widget-container" id="aiWidgetContainer">
                    <div class="ai-widget-header">
                        <div class="ai-widget-avatar">
                            <i class="fas fa-robot"></i>
                        </div>
                        <div class="ai-widget-info">
                            <h4>AI Assistant</h4>
                            <span class="ai-widget-status">Online</span>
                        </div>
                        <div class="ai-widget-controls">
                            <button class="ai-widget-btn" id="aiWidgetMinimize" title="Minimize">
                                <i class="fas fa-minus"></i>
                            </button>
                            <button class="ai-widget-btn" id="aiWidgetClose" title="Close">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>
                    </div>
                    <div class="ai-widget-messages" id="aiWidgetMessages">
                        <div class="ai-widget-message ai-message">
                            <div class="ai-widget-avatar-small">
                                <i class="fas fa-robot"></i>
                            </div>
                            <div class="ai-widget-message-content">
                                <div class="ai-widget-message-text">
                                    Hi! I'm your AI assistant. Ask me anything about AI, machine learning, or our services!
                                </div>
                                <div class="ai-widget-message-time">Just now</div>
                            </div>
                        </div>
                    </div>
                    <div class="ai-widget-quick-actions">
                        <button class="ai-widget-quick-btn" data-question="What services do you offer?">
                            Services
                        </button>
                        <button class="ai-widget-quick-btn" data-question="How can AI help my business?">
                            Business AI
                        </button>
                        <button class="ai-widget-quick-btn" data-question="What is machine learning?">
                            ML Basics
                        </button>
                    </div>
                    <div class="ai-widget-input-container">
                        <div class="ai-widget-input-wrapper">
                            <input type="text" id="aiWidgetInput" placeholder="Ask me anything..." autocomplete="off">
                            <button id="aiWidgetSend" class="ai-widget-send-btn">
                                <i class="fas fa-paper-plane"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', widgetHTML);
    }

    initializeEventListeners() {
        const toggle = document.getElementById('aiWidgetToggle');
        const container = document.getElementById('aiWidgetContainer');
        const closeBtn = document.getElementById('aiWidgetClose');
        const minimizeBtn = document.getElementById('aiWidgetMinimize');
        const sendBtn = document.getElementById('aiWidgetSend');
        const input = document.getElementById('aiWidgetInput');
        const quickBtns = document.querySelectorAll('.ai-widget-quick-btn');

        // Toggle widget
        toggle.addEventListener('click', () => {
            this.toggleWidget();
        });

        // Close widget
        closeBtn.addEventListener('click', () => {
            this.closeWidget();
        });

        // Minimize widget
        minimizeBtn.addEventListener('click', () => {
            this.minimizeWidget();
        });

        // Send message
        sendBtn.addEventListener('click', () => {
            this.sendMessage();
        });

        // Send on Enter
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Quick action buttons
        quickBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const question = btn.getAttribute('data-question');
                this.askQuestion(question);
            });
        });

        // Auto-focus input when widget opens
        container.addEventListener('animationend', () => {
            if (this.isOpen) {
                input.focus();
            }
        });
    }

    initializeKnowledgeBase() {
        return {
            "services": {
                definition: "AI Future offers comprehensive artificial intelligence solutions including machine learning, computer vision, natural language processing, and predictive analytics.",
                details: "Our services include:\n• Machine Learning Solutions\n• Computer Vision & Image Processing\n• Natural Language Processing\n• Robotic Process Automation\n• Business Intelligence & Analytics\n• AI Security Solutions",
                examples: "Custom ML models, image recognition systems, chatbots, automated workflows, data analytics, fraud detection"
            },
            "business ai": {
                definition: "AI can transform your business by automating processes, improving decision-making, and creating new opportunities for growth and innovation.",
                details: "Business benefits include:\n• Process Automation\n• Predictive Analytics\n• Customer Experience Enhancement\n• Cost Reduction\n• Risk Management\n• Competitive Advantage",
                examples: "Customer service automation, demand forecasting, personalized recommendations, fraud prevention, supply chain optimization"
            },
            "machine learning": {
                definition: "Machine learning is a subset of AI that enables computers to learn and improve from experience without being explicitly programmed.",
                details: "Types include:\n• Supervised Learning (classification, regression)\n• Unsupervised Learning (clustering, dimensionality reduction)\n• Reinforcement Learning (trial and error learning)",
                examples: "Email spam detection, recommendation systems, image classification, autonomous vehicles, medical diagnosis"
            },
            "ai implementation": {
                definition: "Successful AI implementation requires careful planning, data preparation, model development, and ongoing monitoring.",
                details: "Implementation steps:\n• Data Collection & Preparation\n• Model Selection & Training\n• Testing & Validation\n• Deployment & Integration\n• Monitoring & Maintenance",
                examples: "Data pipelines, model training, A/B testing, cloud deployment, performance monitoring"
            },
            "ai costs": {
                definition: "AI implementation costs vary based on complexity, data requirements, and infrastructure needs.",
                details: "Cost factors include:\n• Development & Training\n• Infrastructure & Computing\n• Data Storage & Processing\n• Maintenance & Updates\n• Team & Expertise",
                examples: "Cloud computing costs, data storage fees, development time, ongoing maintenance, staff training"
            },
            "ai timeline": {
                definition: "AI project timelines depend on complexity, data availability, and business requirements.",
                details: "Typical timelines:\n• Simple solutions: 2-4 weeks\n• Medium complexity: 2-3 months\n• Complex enterprise: 3-6 months\n• Custom research: 6+ months",
                examples: "Chatbot development, image recognition, predictive analytics, custom algorithms, enterprise integration"
            }
        };
    }

    toggleWidget() {
        const container = document.getElementById('aiWidgetContainer');
        if (this.isOpen) {
            this.closeWidget();
        } else {
            this.openWidget();
        }
    }

    openWidget() {
        const container = document.getElementById('aiWidgetContainer');
        container.classList.add('active');
        this.isOpen = true;
        this.saveWidgetState();
        
        // Focus input after animation
        setTimeout(() => {
            document.getElementById('aiWidgetInput').focus();
        }, 300);
    }

    closeWidget() {
        const container = document.getElementById('aiWidgetContainer');
        container.classList.remove('active');
        this.isOpen = false;
        this.saveWidgetState();
    }

    minimizeWidget() {
        this.closeWidget();
    }

    async sendMessage() {
        const input = document.getElementById('aiWidgetInput');
        const message = input.value.trim();
        
        if (!message || this.isTyping) return;

        // Add user message
        this.addMessage(message, 'user');
        input.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Generate response
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateResponse(message);
            this.addMessage(response, 'ai');
        }, 1000 + Math.random() * 1000);
    }

    askQuestion(question) {
        const input = document.getElementById('aiWidgetInput');
        input.value = question;
        this.sendMessage();
    }

    addMessage(content, sender) {
        const messagesContainer = document.getElementById('aiWidgetMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `ai-widget-message ${sender}-message`;

        const avatar = document.createElement('div');
        avatar.className = 'ai-widget-avatar-small';
        avatar.innerHTML = sender === 'ai' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';

        const messageContent = document.createElement('div');
        messageContent.className = 'ai-widget-message-content';

        const messageText = document.createElement('div');
        messageText.className = 'ai-widget-message-text';
        messageText.innerHTML = this.formatMessage(content);

        const messageTime = document.createElement('div');
        messageText.className = 'ai-widget-message-time';
        messageTime.textContent = this.getCurrentTime();

        messageContent.appendChild(messageText);
        messageContent.appendChild(messageTime);
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(messageContent);

        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        // Add to conversation history
        this.conversationHistory.push({ sender, content, timestamp: new Date() });
    }

    formatMessage(content) {
        // Format code blocks
        content = content.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');
        content = content.replace(/`([^`]+)`/g, '<code>$1</code>');
        
        // Format lists
        content = content.replace(/\n• /g, '\n<li>');
        content = content.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
        
        // Format line breaks
        content = content.replace(/\n/g, '<br>');
        
        return content;
    }

    showTypingIndicator() {
        const messagesContainer = document.getElementById('aiWidgetMessages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'ai-widget-typing';
        typingDiv.id = 'aiWidgetTyping';

        const avatar = document.createElement('div');
        avatar.className = 'ai-widget-avatar-small';
        avatar.innerHTML = '<i class="fas fa-robot"></i>';

        const typingDots = document.createElement('div');
        typingDots.className = 'ai-widget-typing-dots';
        typingDots.innerHTML = '<div class="ai-widget-typing-dot"></div><div class="ai-widget-typing-dot"></div><div class="ai-widget-typing-dot"></div>';

        typingDiv.appendChild(avatar);
        typingDiv.appendChild(typingDots);
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;

        this.isTyping = true;
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('aiWidgetTyping');
        if (typingIndicator) {
            typingIndicator.remove();
        }
        this.isTyping = false;
    }

    generateResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Check for specific topics
        for (const [topic, info] of Object.entries(this.knowledgeBase)) {
            if (message.includes(topic) || this.findSimilarTopics(message, topic)) {
                return this.generateDetailedResponse(topic, info, message);
            }
        }

        // Handle general questions
        if (this.isGeneralQuestion(message)) {
            return this.generateGeneralResponse(message);
        }

        // Default response
        return this.generateDefaultResponse(message);
    }

    findSimilarTopics(message, topic) {
        const synonyms = {
            'services': ['service', 'offerings', 'solutions', 'what do you do'],
            'business ai': ['business', 'company', 'enterprise', 'help my business'],
            'machine learning': ['ml', 'learning', 'algorithms', 'models'],
            'ai implementation': ['implement', 'deploy', 'setup', 'get started'],
            'ai costs': ['cost', 'price', 'expensive', 'budget'],
            'ai timeline': ['time', 'how long', 'duration', 'schedule']
        };

        if (synonyms[topic]) {
            return synonyms[topic].some(synonym => message.includes(synonym));
        }
        return false;
    }

    generateDetailedResponse(topic, info, message) {
        let response = `**${topic.charAt(0).toUpperCase() + topic.slice(1)}**\n\n`;
        response += `${info.definition}\n\n`;
        
        if (message.includes('how') || message.includes('work') || message.includes('process')) {
            response += `**Details:**\n${info.details}\n\n`;
        }
        
        if (message.includes('example') || message.includes('use case') || message.includes('application')) {
            response += `**Examples:**\n${info.examples}\n\n`;
        }
        
        response += `Would you like to know more about any specific aspect?`;
        
        return response;
    }

    isGeneralQuestion(message) {
        const generalKeywords = ['hello', 'hi', 'help', 'what can you do', 'who are you'];
        return generalKeywords.some(keyword => message.includes(keyword));
    }

    generateGeneralResponse(message) {
        if (message.includes('hello') || message.includes('hi')) {
            return `Hello! I'm your AI assistant. I can help you with:\n\n• **Our AI Services** - Machine learning, computer vision, NLP\n• **Business AI Solutions** - How AI can help your business\n• **Technical Questions** - About AI, ML, and implementation\n• **Project Planning** - Costs, timelines, and requirements\n\nWhat would you like to know?`;
        }

        if (message.includes('help') || message.includes('what can you do')) {
            return `I can help you with:\n\n**Services & Solutions:**\n• Machine Learning implementation\n• Computer Vision projects\n• Natural Language Processing\n• Business automation\n\n**Technical Support:**\n• AI strategy planning\n• Implementation guidance\n• Cost and timeline estimates\n• Best practices and recommendations\n\nJust ask me anything!`;
        }

        return this.generateDefaultResponse(message);
    }

    generateDefaultResponse(message) {
        const responses = [
            "That's an interesting question! I'd be happy to help you with AI-related topics. Could you be more specific about what you'd like to know?",
            
            "I understand you're curious about AI. To give you the best answer, could you tell me more about your specific interest or use case?",
            
            "Great question! I can help you with AI services, implementation strategies, technical concepts, or business applications. What area interests you most?",
            
            "I'd love to help you with that! AI is a broad field. Are you interested in our services, technical implementation, or business applications?",
            
            "That's a good question about AI! I can provide information about our services, technical concepts, or help you plan your AI project. What would be most helpful?"
        ];

        return responses[Math.floor(Math.random() * responses.length)];
    }

    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    saveWidgetState() {
        localStorage.setItem('aiWidgetOpen', this.isOpen);
    }

    loadWidgetState() {
        const savedState = localStorage.getItem('aiWidgetOpen');
        if (savedState === 'true') {
            this.openWidget();
        }
    }
}

// Initialize the AI Widget when the page loads
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize if not on the dedicated chatbot page
    if (!window.location.pathname.includes('ai-chatbot.html')) {
        window.aiWidget = new AIWidget();
        console.log('AI Widget initialized successfully!');
    }
});
