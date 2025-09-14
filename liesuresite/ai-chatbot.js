// AI Chatbot Knowledge Base and Functionality

class AIAssistant {
    constructor() {
        this.knowledgeBase = this.initializeKnowledgeBase();
        this.conversationHistory = [];
        this.isTyping = false;
        this.voiceEnabled = false;
        this.initializeEventListeners();
    }

    initializeKnowledgeBase() {
        return {
            // Machine Learning
            "supervised learning": {
                definition: "Supervised learning is a machine learning approach where algorithms learn from labeled training data to make predictions or decisions on new, unseen data.",
                details: "Key characteristics include:\n• Uses input-output pairs for training\n• Goal is to learn a mapping function\n• Examples: classification, regression\n• Popular algorithms: Linear Regression, Decision Trees, SVM, Neural Networks",
                examples: "Email spam detection, image classification, price prediction, medical diagnosis"
            },
            "unsupervised learning": {
                definition: "Unsupervised learning finds hidden patterns in data without labeled examples, discovering structure in unlabeled datasets.",
                details: "Key characteristics include:\n• No target variable or labels\n• Discovers hidden patterns\n• Examples: clustering, dimensionality reduction\n• Popular algorithms: K-means, PCA, DBSCAN, Autoencoders",
                examples: "Customer segmentation, anomaly detection, data compression, market basket analysis"
            },
            "neural networks": {
                definition: "Neural networks are computing systems inspired by biological neural networks, consisting of interconnected nodes (neurons) that process information.",
                details: "Architecture includes:\n• Input layer: receives data\n• Hidden layers: process information\n• Output layer: produces results\n• Weights and biases: learnable parameters\n• Activation functions: introduce non-linearity",
                examples: "Image recognition, natural language processing, game playing (AlphaGo), autonomous vehicles"
            },
            "deep learning": {
                definition: "Deep learning uses neural networks with multiple hidden layers to learn complex patterns and representations from data.",
                details: "Key advantages:\n• Automatic feature extraction\n• Handles large datasets well\n• State-of-the-art performance\n• Types: CNNs (images), RNNs (sequences), Transformers (NLP)",
                examples: "Computer vision, speech recognition, machine translation, drug discovery"
            },
            "transformer": {
                definition: "Transformers are neural network architectures that use self-attention mechanisms to process sequential data, revolutionizing NLP.",
                details: "Key components:\n• Self-attention mechanism\n• Multi-head attention\n• Positional encoding\n• Encoder-decoder architecture\n• Parallel processing capability",
                examples: "GPT models, BERT, T5, machine translation, text generation, code completion"
            },
            "computer vision": {
                definition: "Computer vision enables machines to interpret and understand visual information from the world, mimicking human visual perception.",
                details: "Key tasks include:\n• Image classification\n• Object detection and recognition\n• Image segmentation\n• Face recognition\n• Medical image analysis\n• Autonomous vehicle perception",
                examples: "Self-driving cars, medical imaging, security systems, augmented reality, quality control"
            },
            "natural language processing": {
                definition: "NLP combines computational linguistics with machine learning to help computers understand, interpret, and manipulate human language.",
                details: "Key areas include:\n• Text analysis and understanding\n• Language generation\n• Machine translation\n• Sentiment analysis\n• Question answering\n• Conversational AI",
                examples: "Chatbots, virtual assistants, language translation, content moderation, search engines"
            },
            "reinforcement learning": {
                definition: "Reinforcement learning is a type of machine learning where agents learn to make decisions by interacting with an environment and receiving rewards or penalties.",
                details: "Key concepts:\n• Agent, environment, actions, states\n• Reward function\n• Policy learning\n• Value functions\n• Exploration vs exploitation",
                examples: "Game playing (AlphaGo, Dota 2), robotics, autonomous trading, recommendation systems"
            },
            "ai ethics": {
                definition: "AI ethics addresses the moral implications and societal impact of artificial intelligence systems, ensuring responsible development and deployment.",
                details: "Key concerns include:\n• Bias and fairness\n• Privacy and data protection\n• Transparency and explainability\n• Accountability and responsibility\n• Job displacement\n• Safety and security",
                examples: "Algorithmic bias in hiring, facial recognition privacy, autonomous weapon systems, deepfakes"
            },
            "machine learning algorithms": {
                definition: "ML algorithms are mathematical models that learn patterns from data to make predictions or decisions without being explicitly programmed.",
                details: "Categories include:\n• Linear models: Linear Regression, Logistic Regression\n• Tree-based: Decision Trees, Random Forest, XGBoost\n• Instance-based: K-NN, SVM\n• Probabilistic: Naive Bayes, Gaussian Mixture\n• Ensemble methods: Bagging, Boosting",
                examples: "Predictive analytics, recommendation systems, fraud detection, image recognition"
            },
            "ai trends": {
                definition: "Current AI trends represent the cutting-edge developments and emerging technologies shaping the future of artificial intelligence.",
                details: "2024 trends include:\n• Large Language Models (LLMs)\n• Multimodal AI systems\n• Edge AI and federated learning\n• AI for scientific discovery\n• Responsible AI and governance\n• Quantum machine learning",
                examples: "GPT-4, DALL-E, autonomous systems, AI-powered drug discovery, climate modeling"
            },
            "model training": {
                definition: "Model training is the process of teaching machine learning algorithms to make accurate predictions by learning from training data.",
                details: "Training process includes:\n• Data preprocessing and cleaning\n• Feature engineering\n• Model selection\n• Hyperparameter tuning\n• Training and validation\n• Performance evaluation",
                examples: "Image classification models, language models, recommendation systems, predictive models"
            },
            "feature engineering": {
                definition: "Feature engineering is the process of selecting, transforming, and creating input variables (features) to improve model performance.",
                details: "Techniques include:\n• Feature selection\n• Feature scaling and normalization\n• Feature transformation\n• Feature creation\n• Dimensionality reduction\n• Handling missing values",
                examples: "Text preprocessing, image augmentation, time series features, categorical encoding"
            },
            "overfitting": {
                definition: "Overfitting occurs when a model learns the training data too well, including noise and irrelevant patterns, leading to poor performance on new data.",
                details: "Causes and solutions:\n• Too complex model\n• Insufficient training data\n• Solutions: regularization, cross-validation, early stopping, data augmentation",
                examples: "High training accuracy but low test accuracy, model memorizing training examples"
            },
            "cross validation": {
                definition: "Cross-validation is a technique to assess model performance by splitting data into multiple subsets for training and testing.",
                details: "Types include:\n• K-fold cross-validation\n• Leave-one-out cross-validation\n• Stratified cross-validation\n• Time series cross-validation",
                examples: "Model selection, hyperparameter tuning, performance estimation, avoiding overfitting"
            }
        };
    }

    initializeEventListeners() {
        const chatInput = document.getElementById('chatInput');
        const sendButton = document.getElementById('sendButton');
        const clearButton = document.getElementById('clearChat');
        const voiceButton = document.getElementById('toggleVoice');
        const questionChips = document.querySelectorAll('.question-chip');

        // Send message on Enter key
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Send button click
        sendButton.addEventListener('click', () => {
            this.sendMessage();
        });

        // Clear chat
        clearButton.addEventListener('click', () => {
            this.clearChat();
        });

        // Voice input toggle
        voiceButton.addEventListener('click', () => {
            this.toggleVoiceInput();
        });

        // Quick question chips
        questionChips.forEach(chip => {
            chip.addEventListener('click', () => {
                const question = chip.getAttribute('data-question');
                this.askQuestion(question);
            });
        });

        // Input focus effects
        chatInput.addEventListener('focus', () => {
            this.showSuggestions();
        });

        chatInput.addEventListener('blur', () => {
            setTimeout(() => this.hideSuggestions(), 200);
        });
    }

    async sendMessage() {
        const chatInput = document.getElementById('chatInput');
        const message = chatInput.value.trim();
        
        if (!message || this.isTyping) return;

        // Add user message to chat
        this.addMessage(message, 'user');
        chatInput.value = '';

        // Show typing indicator
        this.showTypingIndicator();

        // Process message and generate response
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.generateResponse(message);
            this.addMessage(response, 'ai');
        }, 1500 + Math.random() * 1000);
    }

    askQuestion(question) {
        const chatInput = document.getElementById('chatInput');
        chatInput.value = question;
        this.sendMessage();
    }

    addMessage(content, sender) {
        const chatMessages = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = sender === 'ai' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';

        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';

        const messageText = document.createElement('div');
        messageText.className = 'message-text';
        messageText.innerHTML = this.formatMessage(content);

        const messageTime = document.createElement('div');
        messageTime.className = 'message-time';
        messageTime.textContent = this.getCurrentTime();

        messageContent.appendChild(messageText);
        messageContent.appendChild(messageTime);
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(messageContent);

        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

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
        const chatMessages = document.getElementById('chatMessages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator';
        typingDiv.id = 'typingIndicator';

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = '<i class="fas fa-robot"></i>';

        const typingDots = document.createElement('div');
        typingDots.className = 'typing-dots';
        typingDots.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';

        typingDiv.appendChild(avatar);
        typingDiv.appendChild(typingDots);
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        this.isTyping = true;
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
        this.isTyping = false;
    }

    generateResponse(userMessage) {
        const message = userMessage.toLowerCase();
        
        // Check for specific topics in knowledge base
        for (const [topic, info] of Object.entries(this.knowledgeBase)) {
            if (message.includes(topic) || this.findSimilarTopics(message, topic)) {
                return this.generateDetailedResponse(topic, info, message);
            }
        }

        // Handle general AI questions
        if (this.isGeneralAIQuestion(message)) {
            return this.generateGeneralResponse(message);
        }

        // Handle comparison questions
        if (this.isComparisonQuestion(message)) {
            return this.generateComparisonResponse(message);
        }

        // Default response
        return this.generateDefaultResponse(message);
    }

    findSimilarTopics(message, topic) {
        const synonyms = {
            'supervised learning': ['supervised', 'labeled data', 'classification', 'regression'],
            'unsupervised learning': ['unsupervised', 'clustering', 'unlabeled data'],
            'neural networks': ['neural net', 'deep learning', 'neurons', 'perceptron'],
            'deep learning': ['deep neural', 'deep net', 'cnn', 'rnn'],
            'transformer': ['attention', 'gpt', 'bert', 'self-attention'],
            'computer vision': ['cv', 'image processing', 'visual ai', 'image recognition'],
            'natural language processing': ['nlp', 'text processing', 'language model'],
            'reinforcement learning': ['rl', 'reward learning', 'agent learning'],
            'ai ethics': ['bias', 'fairness', 'responsible ai', 'ai safety'],
            'machine learning algorithms': ['ml algorithms', 'algorithms', 'models'],
            'ai trends': ['latest ai', 'current ai', 'ai developments', 'future ai'],
            'model training': ['training', 'learning', 'fitting'],
            'feature engineering': ['features', 'feature selection', 'preprocessing'],
            'overfitting': ['overfit', 'generalization', 'bias variance'],
            'cross validation': ['cv', 'validation', 'k-fold']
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
            response += `**How it works:**\n${info.details}\n\n`;
        }
        
        if (message.includes('example') || message.includes('use case') || message.includes('application')) {
            response += `**Examples and Applications:**\n${info.examples}\n\n`;
        }
        
        response += `Would you like me to elaborate on any specific aspect of ${topic}?`;
        
        return response;
    }

    isGeneralAIQuestion(message) {
        const generalKeywords = ['what is ai', 'artificial intelligence', 'machine learning', 'ai basics', 'ai introduction'];
        return generalKeywords.some(keyword => message.includes(keyword));
    }

    generateGeneralResponse(message) {
        if (message.includes('what is ai') || message.includes('artificial intelligence')) {
            return `**Artificial Intelligence (AI)** is a broad field of computer science focused on creating systems that can perform tasks typically requiring human intelligence.

**Key Areas:**
• **Machine Learning**: Algorithms that learn from data
• **Deep Learning**: Neural networks with multiple layers
• **Computer Vision**: Understanding visual information
• **Natural Language Processing**: Understanding and generating human language
• **Robotics**: Physical AI systems

**Current Applications:**
• Virtual assistants (Siri, Alexa)
• Recommendation systems (Netflix, Amazon)
• Autonomous vehicles
• Medical diagnosis
• Financial trading

AI is transforming industries and creating new possibilities for solving complex problems. What specific aspect of AI interests you most?`;
        }

        if (message.includes('machine learning')) {
            return `**Machine Learning** is a subset of AI that enables computers to learn and improve from experience without being explicitly programmed.

**Types of Machine Learning:**
• **Supervised Learning**: Learning from labeled examples
• **Unsupervised Learning**: Finding patterns in unlabeled data
• **Reinforcement Learning**: Learning through trial and error with rewards

**Common Algorithms:**
• Linear Regression, Decision Trees
• Neural Networks, Support Vector Machines
• K-means Clustering, Principal Component Analysis

**Applications:**
• Predictive analytics, fraud detection
• Image and speech recognition
• Recommendation systems, autonomous systems

Would you like to explore any specific type of machine learning in detail?`;
        }

        return this.generateDefaultResponse(message);
    }

    isComparisonQuestion(message) {
        const comparisonKeywords = ['vs', 'versus', 'difference between', 'compare', 'better than'];
        return comparisonKeywords.some(keyword => message.includes(keyword));
    }

    generateComparisonResponse(message) {
        if (message.includes('supervised') && message.includes('unsupervised')) {
            return `**Supervised vs Unsupervised Learning**

**Supervised Learning:**
• Uses labeled training data
• Goal: Learn input-output mapping
• Examples: Classification, Regression
• Algorithms: Linear Regression, Decision Trees, SVM

**Unsupervised Learning:**
• Uses unlabeled data
• Goal: Find hidden patterns
• Examples: Clustering, Dimensionality Reduction
• Algorithms: K-means, PCA, DBSCAN

**Key Differences:**
• **Data**: Supervised needs labels, unsupervised doesn't
• **Goal**: Supervised predicts, unsupervised discovers
• **Evaluation**: Supervised has clear metrics, unsupervised is subjective
• **Applications**: Supervised for prediction, unsupervised for exploration

**When to use which?**
• Use supervised when you have labeled data and want predictions
• Use unsupervised when exploring data or finding patterns

Both approaches are valuable and often used together in real-world applications.`;
        }

        if (message.includes('deep learning') && message.includes('machine learning')) {
            return `**Deep Learning vs Traditional Machine Learning**

**Traditional Machine Learning:**
• Requires manual feature engineering
• Works well with smaller datasets
• More interpretable
• Faster training and inference
• Examples: Linear Regression, Random Forest

**Deep Learning:**
• Automatic feature learning
• Excels with large datasets
• Less interpretable (black box)
• Requires more computational resources
• Examples: CNNs, RNNs, Transformers

**Key Differences:**
• **Feature Engineering**: Manual vs Automatic
• **Data Requirements**: Small vs Large datasets
• **Performance**: Good vs State-of-the-art
• **Interpretability**: High vs Low
• **Computational Cost**: Low vs High

**When to choose:**
• Traditional ML: Small datasets, need interpretability, limited resources
• Deep Learning: Large datasets, complex patterns, high performance needed

Both have their place in the AI toolkit!`;
        }

        return this.generateDefaultResponse(message);
    }

    generateDefaultResponse(message) {
        const responses = [
            "That's an interesting question! While I have extensive knowledge about AI and machine learning, I'd be happy to help you explore this topic further. Could you provide more specific details about what you'd like to know?",
            
            "I understand you're curious about AI concepts. To give you the most helpful response, could you clarify which specific aspect you'd like me to explain? For example, are you interested in algorithms, applications, or implementation?",
            
            "Great question! AI is a vast field with many fascinating areas. I can help you with topics like machine learning algorithms, deep learning architectures, computer vision, NLP, or AI ethics. What would you like to dive into?",
            
            "I'd love to help you understand this better! AI encompasses many different technologies and approaches. Could you tell me more about your specific interest or use case? This will help me provide a more targeted explanation.",
            
            "That's a thought-provoking question about AI! To give you the most relevant information, could you specify whether you're interested in the theoretical concepts, practical applications, or implementation details?"
        ];

        return responses[Math.floor(Math.random() * responses.length)];
    }

    clearChat() {
        const chatMessages = document.getElementById('chatMessages');
        chatMessages.innerHTML = `
            <div class="message ai-message">
                <div class="message-avatar">
                    <i class="fas fa-robot"></i>
                </div>
                <div class="message-content">
                    <div class="message-text">
                        Hello! I'm your AI assistant. I can help you with questions about:
                        <ul>
                            <li>Machine Learning algorithms and techniques</li>
                            <li>Deep Learning and Neural Networks</li>
                            <li>Computer Vision and NLP</li>
                            <li>AI Ethics and Future Trends</li>
                            <li>Implementation strategies</li>
                        </ul>
                        What would you like to know about AI?
                    </div>
                    <div class="message-time">Just now</div>
                </div>
            </div>
        `;
        this.conversationHistory = [];
    }

    toggleVoiceInput() {
        this.voiceEnabled = !this.voiceEnabled;
        const voiceButton = document.getElementById('toggleVoice');
        const icon = voiceButton.querySelector('i');
        
        if (this.voiceEnabled) {
            icon.className = 'fas fa-microphone-slash';
            voiceButton.style.background = 'var(--gradient-secondary)';
            this.startVoiceRecognition();
        } else {
            icon.className = 'fas fa-microphone';
            voiceButton.style.background = '';
            this.stopVoiceRecognition();
        }
    }

    startVoiceRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = 'en-US';

            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                document.getElementById('chatInput').value = transcript;
                this.sendMessage();
            };

            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.toggleVoiceInput();
            };

            this.recognition.start();
        } else {
            alert('Speech recognition is not supported in this browser.');
            this.toggleVoiceInput();
        }
    }

    stopVoiceRecognition() {
        if (this.recognition) {
            this.recognition.stop();
        }
    }

    showSuggestions() {
        const suggestions = document.getElementById('inputSuggestions');
        suggestions.style.display = 'flex';
    }

    hideSuggestions() {
        const suggestions = document.getElementById('inputSuggestions');
        suggestions.style.display = 'none';
    }

    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
}

// Initialize the AI Assistant when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.aiAssistant = new AIAssistant();
    console.log('AI Assistant initialized successfully!');
});
