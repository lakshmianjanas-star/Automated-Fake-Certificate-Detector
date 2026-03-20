const form = document.getElementById("uploadForm");
const fileInput = document.getElementById("fileInput");
const resultDiv = document.getElementById("result");
const loadingDiv = document.getElementById("loading");

const API_URL = "http://localhost:8000/analyze";

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const file = fileInput.files[0];
  if (!file) {
    alert("Please select a file");
    return;
  }

  loadingDiv.classList.remove("hidden");
  resultDiv.innerHTML = "";

  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    resultDiv.innerHTML = `
      <h3>Analysis Result</h3>
      <p><b>Legitimate:</b> ${(data.confidence_legit * 100).toFixed(2)}%</p>
      <p><b>Fake:</b> ${(data.confidence_fake * 100).toFixed(2)}%</p>

      <h4>Extracted Fields</h4>
      <pre>${JSON.stringify(data.extracted_fields, null, 2)}</pre>

      <h4>Issues</h4>
      <pre>${JSON.stringify(data.analysis, null, 2)}</pre>
    `;

  } catch (error) {
    resultDiv.innerHTML = "<p style='color:red'>Error connecting to server</p>";
  }

  loadingDiv.classList.add("hidden");
});
