async function generateTitle() {

  const input = document.getElementById("input").value;
  const output = document.getElementById("output");
  const loader = document.getElementById("loader");

  if (!input) {
    alert("Enter bug text");
    return;
  }

  loader.style.display = "block";
  output.innerText = "";

  const prompt = `
Convert this into professional QA bug title:

${input}
`;

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer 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",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openrouter/auto",
        messages: [{ role: "user", content: prompt }]
      })
    });

    const data = await response.json();

    if (data.choices && data.choices[0]) {
      output.innerText = data.choices[0].message.content;
    } else {
      throw new Error("API failed");
    }

  } catch (error) {
    // 🔥 FALLBACK LOGIC (ALWAYS WORKS)
    output.innerText = generateFallbackTitle(input);
  }

  loader.style.display = "none";
}


// 🔥 Local fallback generator (VERY IMPORTANT)
function generateFallbackTitle(text) {

  const words = text.toLowerCase();

  let module = "Application";
  if (words.includes("nurture")) module = "Nurture Page";
  if (words.includes("login")) module = "Login";
  if (words.includes("registration")) module = "Registration";

  return `${module} >> Issue >> ${capitalize(text)} Not Working as Expected`;
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}


function clearText() {
  document.getElementById("input").value = "";
  document.getElementById("output").innerText = "";
}

function copyText() {
  const text = document.getElementById("input").value;

  if (!text) {
    alert("Nothing to copy!");
    return;
  }

  navigator.clipboard.writeText(text);
  alert("Copied!");
}


