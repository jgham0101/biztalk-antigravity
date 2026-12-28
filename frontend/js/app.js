const API_BASE = window.location.protocol === "file:" ? "http://localhost:8000" : "";

const targetButtons = document.querySelectorAll(".target-btn");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const convertBtn = document.getElementById("convertBtn");
const copyBtn = document.getElementById("copyBtn");
const loadingIndicator = document.getElementById("loadingIndicator");
const errorMessage = document.getElementById("errorMessage");

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
}

function clearError() {
  errorMessage.textContent = "";
  errorMessage.hidden = true;
}

function setLoading(isLoading) {
  convertBtn.disabled = isLoading;
  loadingIndicator.hidden = !isLoading;
}

targetButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    targetButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    clearError();
  });
});

async function convertTone() {
  const text = inputText.value.trim();
  const activeTarget = document.querySelector(".target-btn.active")?.dataset.target;

  clearError();

  if (!text) {
    showError("변환할 내용을 입력해 주세요.");
    inputText.focus();
    return;
  }

  if (!activeTarget) {
    showError("받는 사람을 선택해 주세요.");
    return;
  }

  setLoading(true);

  try {
    const response = await fetch(`${API_BASE}/api/convert`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text,
        target_audience: activeTarget,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.detail || "말투 변환 중 오류가 발생했습니다.");
    }

    const data = await response.json();
    outputText.value = data.converted_text;
  } catch (error) {
    showError(error.message || "서버와 통신할 수 없습니다. 잠시 후 다시 시도해 주세요.");
  } finally {
    setLoading(false);
  }
}

async function copyResult() {
  const text = outputText.value.trim();
  if (!text) {
    showError("복사할 변환 결과가 없습니다.");
    return;
  }

  clearError();

  try {
    await navigator.clipboard.writeText(text);
    const originalLabel = copyBtn.textContent;
    copyBtn.textContent = "복사 완료";
    setTimeout(() => {
      copyBtn.textContent = originalLabel;
    }, 1800);
  } catch {
    outputText.select();
    document.execCommand("copy");
  }
}

convertBtn.addEventListener("click", convertTone);
copyBtn.addEventListener("click", copyResult);
