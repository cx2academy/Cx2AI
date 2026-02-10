# 🚀 Quick Setup Guide - BizOptiPro 2.0

## Step 1: Get Free AI API Keys (5 minutes)

### Option A: Groq (Recommended - Fastest)
1. Go to https://console.groq.com
2. Sign up with email
3. Click "API Keys" → "Create API Key"
4. Copy the key (starts with `gsk_`)
5. Save for later

### Option B: Together AI (Recommended - $25 Free)
1. Go to https://together.ai
2. Sign up
3. Click "API Keys" → "New API Key"
4. Copy the key
5. You get $25 free credits

### Option C: Ollama (Best for 24/7 Free)
1. Download from https://ollama.ai
2. Install on your computer
3. Open terminal/command prompt
4. Run: `ollama pull llama2`
5. Run: `ollama pull mistral`
6. Done! No API key needed

## Step 2: Open BizOptiPro

1. Double-click `index.html`
2. Or right-click → "Open with" → Choose your browser

## Step 3: Add Your First Model

### If you chose Groq:
1. Click "+ Add AI Model"
2. Fill in:
   - Provider: `Groq`
   - Model Name: `llama3-8b-8192`
   - Endpoint: `https://api.groq.com/openai/v1/chat/completions`
   - API Key: `[paste your key]`
   - Specialization: `General Purpose`
   - Cost Tier: `Free`
   - Priority: `1`
3. Click "Add Model"
4. Click "Test" button

### If you chose Together AI:
1. Click "+ Add AI Model"
2. Fill in:
   - Provider: `Together AI`
   - Model Name: `meta-llama/Llama-3-8b-chat-hf`
   - Endpoint: `https://api.together.xyz/v1/chat/completions`
   - API Key: `[paste your key]`
   - Specialization: `General Purpose`
   - Cost Tier: `Free`
   - Priority: `1`
3. Click "Add Model"
4. Click "Test" button

### If you chose Ollama:
1. Make sure Ollama is running (should auto-start)
2. Click "+ Add AI Model"
3. Fill in:
   - Provider: `Ollama (Local)`
   - Model Name: `llama2`
   - Endpoint: `http://localhost:11434/api/generate`
   - API Key: `[leave empty]`
   - Specialization: `General Purpose`
   - Cost Tier: `Free`
   - Priority: `1`
4. Click "Add Model"
5. Click "Test" button

## Step 4: Start Using!

1. Enter your business idea in the text box
2. Add target market and industry (optional)
3. Click "Analyze & Optimize Business" for full analysis
4. Or click individual task buttons for specific insights

## 🎯 Pro Tips for 24/7 Free Operation

### Best Setup (Add Multiple Models):
```
Priority 1: Ollama (llama2) - Local, 100% free, always available
Priority 2: Groq (llama3-8b-8192) - Cloud, free, very fast
Priority 3: Together AI (Mixtral) - Cloud, $25 credits, powerful
```

This gives you:
- ✅ Local fallback if internet is down
- ✅ Fast cloud option when online
- ✅ Powerful model for complex tasks
- ✅ Zero cost for thousands of requests

### To Add Multiple Models:
1. Repeat "Add Model" for each service
2. Set different priorities (1, 2, 3...)
3. System automatically picks cheapest working model
4. If one fails, it tries the next

## ⚡ Quick Test

After adding a model:
1. Enter: "A coffee shop targeting students"
2. Click "Market Research" button
3. Watch the AI analyze your idea!

## 🔧 Troubleshooting

**"No models available"**
- Did you click "Add Model"?
- Did you click "Test" to verify it works?

**"Test failed"**
- Check your API key is correct
- Check your internet connection
- Try a different model

**Ollama not working?**
- Make sure Ollama is installed and running
- Open terminal and run: `ollama serve`
- Try accessing http://localhost:11434 in browser

## 📊 Understanding the Interface

- **Green border**: Model is working
- **Red border**: Model has errors
- **Yellow border**: Model is being tested
- **Success Rate**: How often the model works
- **Total Requests**: How many times it's been used

## 🎉 You're Ready!

You now have a powerful business optimization platform running for FREE on your computer!

### What Can You Do?

- 📊 Market Research
- 🎯 Competitor Analysis  
- 💰 Pricing Strategy
- 📢 Marketing Plans
- 💵 Revenue Stream Ideas
- ⚠️ Risk Assessment

All powered by free AI models that you control!

---

**Need Help?**
- Read the full README.md
- Check API provider documentation
- Start with Ollama (easiest, 100% local)
