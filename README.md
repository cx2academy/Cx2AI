# BizOptiPro 2.0 - Local Multi-Model Edition

A powerful business optimization platform that runs completely locally on your PC with multi-model AI routing for 24/7 free operation.

## 🌟 Features

- **Multi-Model API Routing**: Automatically routes tasks to the best available AI model
- **Free-First Policy**: Prioritizes free and low-cost models
- **Intelligent Fallback**: Automatically switches to backup models if one fails
- **Resource Aware**: Continues operating even when models are unavailable
- **Specialization-Based Routing**: Matches tasks to models based on their strengths
- **No Single Point of Failure**: System never stops due to one API failure
- **Local Storage**: All configurations stored locally on your PC
- **24/7 Operation**: Designed to run continuously without credit limits

## 🚀 Quick Start

1. **Download the Files**
   - Save `index.html`, `styles.css`, and `app.js` in the same folder
   
2. **Open in Browser**
   - Double-click `index.html` or open it with any modern browser
   - Works offline once loaded (except for API calls)

3. **Add AI Models**
   - Click "+ Add AI Model" button
   - Enter your API details (see Free AI APIs section below)
   - Test the model to verify it works
   - Repeat for multiple models for redundancy

4. **Start Optimizing**
   - Enter your business information
   - Run individual tasks or full analysis
   - The system automatically selects the best free model for each task

## 🆓 Free AI APIs You Can Use

### 1. **Groq** (RECOMMENDED - Very Fast & Free)
- **Website**: https://console.groq.com
- **Endpoint**: `https://api.groq.com/openai/v1/chat/completions`
- **Models**: 
  - `llama3-8b-8192` (fast, general purpose)
  - `llama3-70b-8192` (more capable)
  - `mixtral-8x7b-32768` (good for complex tasks)
- **Free Tier**: Generous free tier with fast inference
- **Provider Type**: Select "Groq" or "OpenAI Compatible"

### 2. **Together AI** (RECOMMENDED - Many Free Models)
- **Website**: https://together.ai
- **Endpoint**: `https://api.together.xyz/v1/chat/completions`
- **Models**:
  - `meta-llama/Llama-3-8b-chat-hf`
  - `mistralai/Mixtral-8x7B-Instruct-v0.1`
  - `NousResearch/Nous-Hermes-2-Mixtral-8x7B-DPO`
- **Free Tier**: $25 free credits on signup
- **Provider Type**: Select "Together AI" or "OpenAI Compatible"

### 3. **HuggingFace** (Free Inference API)
- **Website**: https://huggingface.co
- **Endpoint**: `https://api-inference.huggingface.co/models/MODEL_NAME`
- **Models**:
  - `mistralai/Mistral-7B-Instruct-v0.2`
  - `meta-llama/Llama-2-7b-chat-hf`
  - `google/flan-t5-xxl`
- **Free Tier**: Free inference API (with rate limits)
- **Provider Type**: Select "HuggingFace"

### 4. **Ollama** (100% Local & Free)
- **Website**: https://ollama.ai
- **Setup**: Install Ollama on your computer
- **Endpoint**: `http://localhost:11434/api/generate`
- **Models**: Download models like `llama2`, `mistral`, `codellama`
- **Free Tier**: Completely free, runs on your hardware
- **Provider Type**: Select "Ollama (Local)"
- **Note**: No API key needed, runs offline

### 5. **Cohere** (Free Trial)
- **Website**: https://cohere.com
- **Endpoint**: `https://api.cohere.ai/v1/generate`
- **Models**: `command`, `command-light`
- **Free Tier**: Free trial credits
- **Provider Type**: Select "Cohere"

### 6. **OpenRouter** (Access to Many Models)
- **Website**: https://openrouter.ai
- **Endpoint**: `https://openrouter.ai/api/v1/chat/completions`
- **Models**: Access to many free models like:
  - `mistralai/mistral-7b-instruct:free`
  - `meta-llama/llama-3-8b-instruct:free`
- **Free Tier**: Some models are completely free
- **Provider Type**: Select "OpenAI Compatible"

### 7. **Anthropic Claude** (Paid but efficient)
- **Website**: https://console.anthropic.com
- **Endpoint**: `https://api.anthropic.com/v1/messages`
- **Models**: 
  - `claude-3-haiku-20240307` (cheapest)
  - `claude-3-sonnet-20240229`
- **Free Tier**: $5 free credits on signup
- **Provider Type**: Select "Anthropic Claude"

### 8. **OpenAI** (Paid but common)
- **Website**: https://platform.openai.com
- **Endpoint**: `https://api.openai.com/v1/chat/completions`
- **Models**: 
  - `gpt-3.5-turbo` (cheapest)
  - `gpt-4-turbo-preview`
- **Free Tier**: $5 free credits for new accounts
- **Provider Type**: Select "OpenAI Compatible"

## 📋 Recommended Setup Strategy

**For 24/7 Free Operation, set up multiple models in this order:**

1. **Ollama** (Priority 1, Free, Local)
   - Install Ollama locally
   - Download models: `ollama pull llama2` and `ollama pull mistral`
   - Add to BizOptiPro with specialization "general"
   - Cost Tier: Free
   
2. **Groq** (Priority 2, Free, Fast)
   - Sign up for free API key
   - Add llama3-8b-8192 for lightweight tasks
   - Specialization: "lightweight"
   - Cost Tier: Free

3. **Together AI** (Priority 3, Free Credits)
   - Get free $25 credits
   - Add Mixtral model for complex research
   - Specialization: "research"
   - Cost Tier: Free/Low

4. **HuggingFace** (Priority 4, Free Backup)
   - Free inference API
   - Add Mistral-7B as fallback
   - Specialization: "general"
   - Cost Tier: Free

5. **OpenRouter** (Priority 5, Free Models)
   - Use free models as last resort
   - Specialization: "general"
   - Cost Tier: Free

This setup gives you:
- ✅ Multiple free options
- ✅ Local fallback (Ollama)
- ✅ Fast cloud options (Groq)
- ✅ No single point of failure
- ✅ 24/7 operation without costs

## 🎯 How to Add a Model

1. Click "Add AI Model" button
2. Fill in the details:
   - **Provider**: Select from dropdown or use "Custom"
   - **Model Name**: The specific model identifier
   - **Endpoint**: Full API URL
   - **API Key**: Your API key (if required)
   - **Specialization**: What this model is best at
   - **Cost Tier**: Free/Low/Medium/High
   - **Priority**: Lower number = higher priority (1-10)
3. Click "Add Model"
4. Click "Test" to verify it works

## 🔧 System Operation

### Task Routing Logic
1. Task type is classified (research, drafting, coding, etc.)
2. System finds models matching specialization
3. Models sorted by: Cost (free first) → Priority (low first)
4. Lowest-cost capable model is selected
5. If it fails, system tries next model
6. Continues until success or all models exhausted

### Resource Management
- Monitors all model availability in real-time
- Queues tasks when resources are low
- Never stops completely
- Automatically resumes when models return

### Fallback Strategy
```
Primary Model (Free, Priority 1)
    ↓ (if fails)
Fallback Model 1 (Free, Priority 2)
    ↓ (if fails)
Fallback Model 2 (Low Cost, Priority 3)
    ↓ (if fails)
Continue with remaining models...
```

## 📊 Task Specializations

- **General**: Any task, all-purpose models
- **Research**: Market research, data analysis, competitor intel
- **Coding**: Code generation, technical tasks
- **Drafting**: Content creation, marketing copy
- **Summarization**: Condensing information
- **Lightweight**: Quick, simple tasks

## 💾 Data Storage

All data is stored locally in your browser:
- Model configurations
- API keys (stored securely in browser)
- Statistics and logs
- No data sent to external servers except AI API calls

## 🛡️ Security Notes

- API keys are stored in browser localStorage
- Clear browser data to remove all saved information
- Use environment variables for production deployments
- Consider using Ollama for sensitive data (runs locally)

## 📱 Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ✅ Brave

## 🔄 Import/Export Configuration

### Export
- Click "Export Config" to save all models and settings
- Backup your configuration as JSON file

### Import
- Click "Import Config" to restore from backup
- Share configurations across computers

## 🎓 Usage Tips

1. **Start with free models**: Test Groq and Together AI first
2. **Install Ollama**: Great for offline work and unlimited usage
3. **Use multiple models**: Better redundancy and uptime
4. **Set priorities correctly**: Lower number = used first
5. **Mark cost tiers accurately**: System will prefer free models
6. **Test regularly**: Click "Test All Models" to verify status
7. **Monitor success rate**: Check which models work best
8. **Export your config**: Backup your model configurations

## 🐛 Troubleshooting

### "No models available"
- Add at least one model through the UI
- Test the model to ensure it's working
- Check API key and endpoint are correct

### "All models failed"
- Verify internet connection
- Check API keys are valid
- Test each model individually
- Try simpler prompts first

### CORS Errors
- Some APIs may have CORS restrictions
- Use Ollama for local operation (no CORS issues)
- Consider using a CORS proxy for development

### Slow Response
- Check your internet connection
- Use Groq for fastest free inference
- Reduce prompt length
- Use lightweight models for simple tasks

## 🚀 Advanced Features

### Custom Providers
You can add any OpenAI-compatible API by:
1. Setting Provider to "Custom"
2. Entering the full endpoint URL
3. Ensuring the API follows OpenAI's chat completion format

### Batch Processing
The system can queue multiple tasks and process them sequentially with optimal model selection.

### Cost Tracking
Monitor estimated costs saved by using free models vs paid alternatives.

## 📞 Support

For issues or questions:
- Check the troubleshooting section above
- Review API provider documentation
- Test with simpler prompts first
- Verify API keys and endpoints

## 📄 License

Free to use and modify for personal and commercial purposes.

## 🎉 Get Started Now!

1. Open `index.html` in your browser
2. Add your first free AI model (try Groq!)
3. Test it
4. Start optimizing your business!

---

**Happy Optimizing! 🚀**

Remember: The more models you add, the more reliable your system becomes!
