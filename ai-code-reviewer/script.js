// Configuration
const API_KEY = 'your-openai-api-key'; // Replace with your actual OpenAI API key

async function reviewCode() {
    const codeInput = document.getElementById("codeInput");
    const resultDiv = document.getElementById("result");
    const code = codeInput.value;

    if (code.trim() === "") {
        resultDiv.innerHTML = "⚠️ Please paste some code.";
        return;
    }

    try {
        resultDiv.innerHTML = "🔄 Analyzing code...";
        
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: [{
                    role: "system",
                    content: "You are an experienced code reviewer. Analyze the code and provide detailed feedback on:"
                        + "\n1. Code quality"
                        + "\n2. Potential bugs"
                        + "\n3. Security concerns"
                        + "\n4. Performance improvements"
                        + "\n5. Best practices"
                        + "\nBe specific and provide examples where possible."
                }, {
                    role: "user",
                    content: code
                }],
                temperature: 0.7
            })
        });

        const data = await response.json();
        
        if (data.error) {
            throw new Error(data.error.message);
        }

        const feedback = data.choices[0].message.content;
        
        // Format the feedback with proper HTML and styling
        const formattedFeedback = formatFeedback(feedback);
        resultDiv.innerHTML = formattedFeedback;

    } catch (error) {
        resultDiv.innerHTML = `❌ Error: ${error.message}`;
    }
}

function formatFeedback(feedback) {
    // Convert markdown-style bullets to HTML
    return feedback
        .replace(/\n/g, '<br>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/- /g, '• ')
        .replace(/```(.*?)```/g, '<pre><code>$1</code></pre>');
}

// Add syntax highlighting
function initCodeEditor() {
    const codeInput = document.getElementById("codeInput");
    
    // Add line numbers
    codeInput.addEventListener('input', function() {
        const lines = this.value.split('\n').length;
        this.style.backgroundSize = `40px ${lines * 20}px`;
    });

    // Enable tab indentation
    codeInput.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            e.preventDefault();
            const start = this.selectionStart;
            const end = this.selectionEnd;
            this.value = this.value.substring(0, start) + '    ' + this.value.substring(end);
            this.selectionStart = this.selectionEnd = start + 4;
        }
    });
}