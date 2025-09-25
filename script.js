function reviewCode() {
  let code = document.getElementById("codeInput").value;

  if (code.trim() === "") {
    document.getElementById("result").innerHTML = "⚠️ Please paste some code.";
    return;
  }

  // Fake AI review response
  let feedback = `
    ✅ Code received!<br><br>
    🔍 Suggestions:<br>
    - Use proper indentation.<br>
    - Add comments to explain logic.<br>
    - Avoid using too many global variables.<br>
    - Consider error handling.<br>
  `;

  document.getElementById("result").innerHTML = feedback;
}
