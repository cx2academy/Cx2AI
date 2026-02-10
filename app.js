// BizOptiPro 2.0 - Multi-Model AI Platform
// Complete autonomous business optimization system with API routing

class ModelManager {
    constructor() {
        this.models = [];
        this.stats = {
            totalRequests: 0,
            successfulRequests: 0,
            failedRequests: 0,
            totalCostSaved: 0
        };
        this.loadModels();
    }

    loadModels() {
        const saved = localStorage.getItem('bizopti_models');
        if (saved) {
            this.models = JSON.parse(saved);
            this.updateUI();
        }
    }

    saveModels() {
        localStorage.setItem('bizopti_models', JSON.stringify(this.models));
        this.updateUI();
    }

    addModel() {
        const provider = document.getElementById('modelProvider').value;
        const name = document.getElementById('modelName').value;
        const endpoint = document.getElementById('modelEndpoint').value;
        const apiKey = document.getElementById('modelApiKey').value;
        const specialization = document.getElementById('modelSpecialization').value;
        const cost = document.getElementById('modelCost').value;
        const priority = parseInt(document.getElementById('modelPriority').value);

        if (!name || !endpoint) {
            alert('Please fill in at least the model name and endpoint URL');
            return;
        }

        const model = {
            id: Date.now().toString(),
            provider,
            name,
            endpoint,
            apiKey,
            specialization,
            cost,
            priority,
            status: 'idle',
            requests: 0,
            successes: 0,
            failures: 0,
            lastUsed: null,
            averageResponseTime: 0
        };

        this.models.push(model);
        this.saveModels();
        ui.closeModelConfig();
        ui.log('Model added: ' + name, 'success');
    }

    removeModel(id) {
        if (confirm('Remove this model from the pool?')) {
            this.models = this.models.filter(m => m.id !== id);
            this.saveModels();
            ui.log('Model removed', 'info');
        }
    }

    async testModel(id) {
        const model = this.models.find(m => m.id === id);
        if (!model) return;

        model.status = 'testing';
        this.updateUI();
        ui.log(`Testing ${model.name}...`, 'info');

        try {
            const result = await this.callModel(model, 'Respond with "OK" if you can read this message.');
            model.status = result.success ? 'active' : 'error';
            
            if (result.success) {
                ui.log(`✓ ${model.name} is working!`, 'success');
            } else {
                ui.log(`✗ ${model.name} test failed: ${result.error}`, 'error');
            }
        } catch (error) {
            model.status = 'error';
            ui.log(`✗ ${model.name} error: ${error.message}`, 'error');
        }

        this.saveModels();
    }

    async testAllModels() {
        ui.log('Testing all models...', 'info');
        for (const model of this.models) {
            await this.testModel(model.id);
            await new Promise(resolve => setTimeout(resolve, 500)); // Delay between tests
        }
        ui.log('Model testing complete!', 'success');
    }

    async callModel(model, prompt, systemPrompt = '') {
        const startTime = Date.now();
        
        try {
            // Build request based on provider
            let requestBody, headers;
            
            if (model.provider === 'ollama') {
                // Ollama local API
                requestBody = {
                    model: model.name,
                    prompt: prompt,
                    stream: false
                };
                headers = {
                    'Content-Type': 'application/json'
                };
            } else if (model.provider === 'anthropic') {
                // Anthropic Claude API
                requestBody = {
                    model: model.name,
                    max_tokens: 4096,
                    messages: [{
                        role: 'user',
                        content: systemPrompt ? `${systemPrompt}\n\n${prompt}` : prompt
                    }]
                };
                headers = {
                    'Content-Type': 'application/json',
                    'x-api-key': model.apiKey,
                    'anthropic-version': '2023-06-01'
                };
            } else if (model.provider === 'huggingface') {
                // HuggingFace Inference API
                requestBody = {
                    inputs: systemPrompt ? `${systemPrompt}\n\n${prompt}` : prompt,
                    parameters: {
                        max_new_tokens: 2000,
                        temperature: 0.7,
                        return_full_text: false
                    }
                };
                headers = {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${model.apiKey}`
                };
            } else {
                // OpenAI-compatible APIs (OpenAI, Together, Groq, Cohere, etc.)
                const messages = [];
                if (systemPrompt) {
                    messages.push({ role: 'system', content: systemPrompt });
                }
                messages.push({ role: 'user', content: prompt });

                requestBody = {
                    model: model.name,
                    messages: messages,
                    temperature: 0.7,
                    max_tokens: 4096
                };
                headers = {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${model.apiKey}`
                };
            }

            const response = await fetch(model.endpoint, {
                method: 'POST',
                headers: headers,
                body: JSON.stringify(requestBody)
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(`HTTP ${response.status}: ${errorText}`);
            }

            const data = await response.json();
            const responseTime = Date.now() - startTime;

            // Extract response text based on provider
            let text = '';
            if (model.provider === 'ollama') {
                text = data.response;
            } else if (model.provider === 'anthropic') {
                text = data.content[0].text;
            } else if (model.provider === 'huggingface') {
                text = Array.isArray(data) ? data[0].generated_text : data.generated_text;
            } else {
                // OpenAI-compatible
                text = data.choices[0].message.content;
            }

            // Update model stats
            model.requests++;
            model.successes++;
            model.lastUsed = Date.now();
            model.averageResponseTime = model.averageResponseTime 
                ? (model.averageResponseTime + responseTime) / 2 
                : responseTime;

            return {
                success: true,
                text: text,
                responseTime: responseTime
            };

        } catch (error) {
            model.requests++;
            model.failures++;
            return {
                success: false,
                error: error.message
            };
        }
    }

    // TASK ROUTING - Core intelligence for selecting the right model
    selectModelForTask(taskType, specialization = 'general') {
        // Filter models by availability and specialization
        let candidates = this.models.filter(m => {
            if (m.status === 'error') return false;
            if (m.specialization === specialization || m.specialization === 'general') return true;
            return specialization === 'general';
        });

        if (candidates.length === 0) {
            // Fallback: try any working model
            candidates = this.models.filter(m => m.status !== 'error');
        }

        if (candidates.length === 0) {
            ui.log('⚠️ No models available! Please add and test AI models.', 'warning');
            return null;
        }

        // FREE-FIRST POLICY: Sort by cost tier, then priority
        const costOrder = { free: 0, low: 1, medium: 2, high: 3 };
        candidates.sort((a, b) => {
            const costDiff = costOrder[a.cost] - costOrder[b.cost];
            if (costDiff !== 0) return costDiff;
            return a.priority - b.priority;
        });

        return candidates[0];
    }

    async executeWithFallback(taskType, prompt, systemPrompt = '', specialization = 'general') {
        this.stats.totalRequests++;
        
        // Try primary model
        let model = this.selectModelForTask(taskType, specialization);
        if (!model) return null;

        ui.log(`🤖 Using ${model.name} for ${taskType}...`, 'info');
        
        let result = await this.callModel(model, prompt, systemPrompt);
        
        if (result.success) {
            this.stats.successfulRequests++;
            // Estimate cost saved (assuming average paid API costs $0.002/request)
            if (model.cost === 'free') {
                this.stats.totalCostSaved += 0.002;
            }
            this.saveModels();
            ui.updateStats();
            return result.text;
        }

        // FALLBACK ROUTING
        ui.log(`⚠️ ${model.name} failed: ${result.error}`, 'warning');
        ui.log(`🔄 Attempting fallback...`, 'info');

        // Try remaining models in order of priority
        const fallbackCandidates = this.models
            .filter(m => m.id !== model.id && m.status !== 'error')
            .sort((a, b) => a.priority - b.priority);

        for (const fallbackModel of fallbackCandidates) {
            ui.log(`🤖 Trying ${fallbackModel.name}...`, 'info');
            result = await this.callModel(fallbackModel, prompt, systemPrompt);
            
            if (result.success) {
                this.stats.successfulRequests++;
                if (fallbackModel.cost === 'free') {
                    this.stats.totalCostSaved += 0.002;
                }
                this.saveModels();
                ui.updateStats();
                return result.text;
            }
            
            ui.log(`⚠️ ${fallbackModel.name} also failed: ${result.error}`, 'warning');
        }

        // All models failed
        this.stats.failedRequests++;
        ui.log(`❌ All models failed for this task. Please check your API configurations.`, 'error');
        this.saveModels();
        ui.updateStats();
        return null;
    }

    updateUI() {
        const modelList = document.getElementById('modelList');
        const activeCount = this.models.filter(m => m.status === 'active').length;
        
        document.getElementById('activeModelCount').textContent = activeCount;
        document.getElementById('activeModels').textContent = `Models: ${activeCount}/${this.models.length}`;

        if (this.models.length === 0) {
            modelList.innerHTML = '<p class="text-muted">No models configured. Add free AI APIs to get started!</p>';
            return;
        }

        modelList.innerHTML = this.models.map(model => {
            const costBadge = `<span class="model-badge badge-${model.cost}">${model.cost.toUpperCase()}</span>`;
            const statusClass = model.status || 'idle';
            const successRate = model.requests > 0 
                ? Math.round((model.successes / model.requests) * 100) 
                : 0;

            return `
                <div class="model-item ${statusClass}">
                    <div class="model-header">
                        <div>
                            <span class="model-name">${model.name}</span>
                            ${costBadge}
                        </div>
                    </div>
                    <div class="model-info">
                        Provider: ${model.provider} | Specialization: ${model.specialization}<br>
                        Requests: ${model.requests} | Success Rate: ${successRate}%
                        ${model.averageResponseTime ? ` | Avg: ${Math.round(model.averageResponseTime)}ms` : ''}
                    </div>
                    <div class="model-actions">
                        <button class="btn-small btn-success" onclick="modelManager.testModel('${model.id}')">Test</button>
                        <button class="btn-small btn-danger" onclick="modelManager.removeModel('${model.id}')">Remove</button>
                    </div>
                </div>
            `;
        }).join('');
    }
}

class BusinessOptimizer {
    constructor() {
        this.taskQueue = [];
        this.isProcessing = false;
    }

    async analyzeFullBusiness() {
        const idea = document.getElementById('businessIdea').value;
        const market = document.getElementById('targetMarket').value;
        const industry = document.getElementById('industry').value;

        if (!idea) {
            alert('Please enter a business idea first!');
            return;
        }

        ui.log('🚀 Starting comprehensive business analysis...', 'info');
        
        const context = `Business: ${idea}\nTarget Market: ${market || 'General'}\nIndustry: ${industry || 'Various'}`;

        // Queue multiple analysis tasks
        const tasks = [
            { type: 'research', label: 'Market Research' },
            { type: 'competitor', label: 'Competitor Analysis' },
            { type: 'value', label: 'Value Proposition' },
            { type: 'revenue', label: 'Revenue Streams' },
            { type: 'marketing', label: 'Marketing Strategy' },
            { type: 'risks', label: 'Risk Assessment' }
        ];

        for (const task of tasks) {
            await this.runTask(task.type, context);
            await new Promise(resolve => setTimeout(resolve, 1000)); // Delay between tasks
        }

        ui.log('✅ Comprehensive analysis complete!', 'success');
    }

    async runTask(taskType, customContext = null) {
        const idea = customContext || document.getElementById('businessIdea').value;
        const market = document.getElementById('targetMarket').value;
        const industry = document.getElementById('industry').value;

        if (!idea && !customContext) {
            alert('Please enter business information first!');
            return;
        }

        const context = customContext || `Business: ${idea}\nTarget Market: ${market || 'General'}\nIndustry: ${industry || 'Various'}`;

        const prompts = {
            research: {
                system: 'You are a market research expert. Provide detailed, data-driven market analysis.',
                prompt: `Analyze the market for this business:\n\n${context}\n\nProvide:\n1. Market size and growth trends\n2. Target customer segments\n3. Market opportunities\n4. Key market drivers`,
                specialization: 'research'
            },
            competitor: {
                system: 'You are a competitive intelligence analyst.',
                prompt: `Analyze competitors for:\n\n${context}\n\nProvide:\n1. Main competitors\n2. Their strengths and weaknesses\n3. Competitive advantages we can leverage\n4. Market gaps`,
                specialization: 'research'
            },
            pricing: {
                system: 'You are a pricing strategy consultant.',
                prompt: `Develop a pricing strategy for:\n\n${context}\n\nProvide:\n1. Recommended pricing model\n2. Price points\n3. Competitor pricing comparison\n4. Value justification`,
                specialization: 'general'
            },
            marketing: {
                system: 'You are a marketing strategist.',
                prompt: `Create a marketing plan for:\n\n${context}\n\nProvide:\n1. Marketing channels\n2. Campaign ideas\n3. Content strategy\n4. Customer acquisition tactics`,
                specialization: 'drafting'
            },
            revenue: {
                system: 'You are a business model expert.',
                prompt: `Identify revenue streams for:\n\n${context}\n\nProvide:\n1. Primary revenue sources\n2. Secondary revenue opportunities\n3. Pricing strategies\n4. Scalability potential`,
                specialization: 'general'
            },
            risks: {
                system: 'You are a business risk analyst.',
                prompt: `Assess risks for:\n\n${context}\n\nProvide:\n1. Market risks\n2. Operational risks\n3. Financial risks\n4. Mitigation strategies`,
                specialization: 'research'
            },
            value: {
                system: 'You are a value proposition expert.',
                prompt: `Define the value proposition for:\n\n${context}\n\nProvide:\n1. Unique value proposition\n2. Key benefits\n3. Differentiation factors\n4. Customer pain points addressed`,
                specialization: 'drafting'
            }
        };

        const taskConfig = prompts[taskType];
        if (!taskConfig) {
            ui.log(`Unknown task type: ${taskType}`, 'error');
            return;
        }

        ui.log(`📊 Running: ${taskConfig.prompt.split('\n')[0].substring(0, 50)}...`, 'info');

        const result = await modelManager.executeWithFallback(
            taskType,
            taskConfig.prompt,
            taskConfig.system,
            taskConfig.specialization
        );

        if (result) {
            ui.log(`✅ ${taskType.toUpperCase()} ANALYSIS:\n${result}`, 'success');
        }
    }
}

class UIController {
    constructor() {
        this.logs = [];
    }

    openModelConfig() {
        document.getElementById('modelModal').classList.add('active');
    }

    closeModelConfig() {
        document.getElementById('modelModal').classList.remove('active');
        // Reset form
        document.getElementById('modelProvider').value = 'custom';
        document.getElementById('modelName').value = '';
        document.getElementById('modelEndpoint').value = '';
        document.getElementById('modelApiKey').value = '';
        document.getElementById('modelSpecialization').value = 'general';
        document.getElementById('modelCost').value = 'free';
        document.getElementById('modelPriority').value = '5';
    }

    updateModelTemplate() {
        const provider = document.getElementById('modelProvider').value;
        const templates = {
            openai: {
                endpoint: 'https://api.openai.com/v1/chat/completions',
                model: 'gpt-3.5-turbo'
            },
            anthropic: {
                endpoint: 'https://api.anthropic.com/v1/messages',
                model: 'claude-3-haiku-20240307'
            },
            together: {
                endpoint: 'https://api.together.xyz/v1/chat/completions',
                model: 'meta-llama/Llama-3-8b-chat-hf'
            },
            groq: {
                endpoint: 'https://api.groq.com/openai/v1/chat/completions',
                model: 'llama3-8b-8192'
            },
            huggingface: {
                endpoint: 'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2',
                model: 'mistralai/Mistral-7B-Instruct-v0.2'
            },
            ollama: {
                endpoint: 'http://localhost:11434/api/generate',
                model: 'llama2'
            },
            cohere: {
                endpoint: 'https://api.cohere.ai/v1/generate',
                model: 'command'
            }
        };

        if (templates[provider]) {
            document.getElementById('modelEndpoint').value = templates[provider].endpoint;
            document.getElementById('modelName').value = templates[provider].model;
        }
    }

    log(message, type = 'info') {
        const timestamp = new Date().toLocaleTimeString();
        const logEntry = {
            timestamp,
            message,
            type
        };
        
        this.logs.push(logEntry);
        
        const resultsArea = document.getElementById('resultsArea');
        const logDiv = document.createElement('div');
        logDiv.className = `log-entry log-${type}`;
        logDiv.innerHTML = `<span class="log-timestamp">${timestamp}</span><strong>${type.toUpperCase()}:</strong> ${message}`;
        
        resultsArea.appendChild(logDiv);
        resultsArea.scrollTop = resultsArea.scrollHeight;
    }

    clearLogs() {
        this.logs = [];
        document.getElementById('resultsArea').innerHTML = '<div class="log-entry log-info"><strong>Log cleared</strong></div>';
    }

    downloadResults() {
        const text = this.logs.map(log => 
            `[${log.timestamp}] ${log.type.toUpperCase()}: ${log.message}`
        ).join('\n\n');
        
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `bizoptipro-results-${Date.now()}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    }

    exportConfig() {
        const config = {
            models: modelManager.models,
            stats: modelManager.stats,
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `bizoptipro-config-${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        this.log('Configuration exported', 'success');
    }

    importConfig() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const config = JSON.parse(event.target.result);
                    if (config.models && Array.isArray(config.models)) {
                        modelManager.models = config.models;
                        if (config.stats) {
                            modelManager.stats = config.stats;
                        }
                        modelManager.saveModels();
                        this.log('Configuration imported successfully!', 'success');
                    } else {
                        this.log('Invalid configuration file', 'error');
                    }
                } catch (error) {
                    this.log('Error importing configuration: ' + error.message, 'error');
                }
            };
            reader.readAsText(file);
        };
        input.click();
    }

    updateStats() {
        const stats = modelManager.stats;
        document.getElementById('statTasks').textContent = stats.totalRequests;
        document.getElementById('statSuccess').textContent = stats.successfulRequests;
        document.getElementById('statFailed').textContent = stats.failedRequests;
        document.getElementById('statCost').textContent = `$${stats.totalCostSaved.toFixed(4)}`;
        document.getElementById('totalRequests').textContent = stats.totalRequests;
        
        const successRate = stats.totalRequests > 0 
            ? Math.round((stats.successfulRequests / stats.totalRequests) * 100)
            : 100;
        document.getElementById('successRate').textContent = successRate + '%';
    }
}

// Initialize application
const modelManager = new ModelManager();
const optimizer = new BusinessOptimizer();
const ui = new UIController();

// Update UI on load
document.addEventListener('DOMContentLoaded', () => {
    ui.updateStats();
    ui.log('🎯 BizOptiPro 2.0 initialized. Add AI models to begin.', 'info');
});

// Periodic status update
setInterval(() => {
    const activeModels = modelManager.models.filter(m => m.status === 'active').length;
    const statusEl = document.getElementById('systemStatus');
    if (activeModels > 0) {
        statusEl.textContent = '● System Active';
        statusEl.style.color = '#28a745';
    } else {
        statusEl.textContent = '● Waiting for Models';
        statusEl.style.color = '#ffc107';
    }
}, 5000);
