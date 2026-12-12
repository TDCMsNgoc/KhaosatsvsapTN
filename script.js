(() => {
  const form = document.getElementById("surveyForm");
  const button = document.getElementById("submitButton");
  const message = document.getElementById("formMessage");

  const getValue = (name) => {
    const el = form.querySelector(`[name="${name}"]:checked`);
    return el ? el.value : "";
  };
  const getChecked = (name) =>
    [...form.querySelectorAll(`[name="${name}"]:checked`)].map(el => el.value);

  function showMessage(text, type) {
    message.textContent = text;
    message.className = `form-message ${type || ""}`;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    showMessage("", "");

    if (!form.reportValidity()) {
      const firstInvalid = form.querySelector(":invalid");
      if (firstInvalid) firstInvalid.focus();
      showMessage("Vui lòng kiểm tra và hoàn thành các câu hỏi bắt buộc.", "error");
      return;
    }

    // Checkbox questions require at least one selected answer.
    const checkboxGroups = ["startupFields", "startupDifficulties", "supportNeeds"];
    for (const groupName of checkboxGroups) {
      const group = [...form.querySelectorAll(`input[type="checkbox"][name="${groupName}"]`)];
      if (!group.some(item => item.checked)) {
        group[0].focus();
        showMessage("Vui lòng chọn ít nhất một phương án ở Câu 6, Câu 7 và Câu 8.", "error");
        return;
      }
    }

    const endpoint = window.SURVEY_CONFIG?.GOOGLE_SCRIPT_URL?.trim();
    if (!endpoint) {
      showMessage("Website chưa được cấu hình địa chỉ Google Apps Script. Vui lòng liên hệ người phụ trách khảo sát.", "error");
      return;
    }

    const payload = {
      studentId: form.studentId.value.trim(),
      employmentStatus: getValue("employmentStatus"),
      jobField: getValue("jobField"),
      jobFieldOther: form.jobFieldOther.value.trim(),
      englishUse: getValue("englishUse"),
      expectedEmployment: getValue("expectedEmployment"),
      startupPlan: getValue("startupPlan"),
      startupFields: getChecked("startupFields"),
      startupFieldsOther: form.startupFieldsOther.value.trim(),
      startupDifficulties: getChecked("startupDifficulties"),
      startupDifficultiesOther: form.startupDifficultiesOther.value.trim(),
      supportNeeds: getChecked("supportNeeds"),
      supportNeedsOther: form.supportNeedsOther.value.trim(),
      comments: form.comments.value.trim()
    };

    button.disabled = true;
    button.querySelector("span:first-child").textContent = "Đang gửi...";
    showMessage("Đang gửi câu trả lời của bạn, vui lòng không đóng trang.", "");

    try {
      // URLSearchParams avoids a CORS preflight. Apps Script receives the
      // encoded payload in e.parameter.payload.
      const body = new URLSearchParams();
      body.append("payload", JSON.stringify(payload));
      await fetch(endpoint, { method: "POST", mode: "no-cors", body });
      form.reset();
      showMessage("Cảm ơn bạn! Phiếu khảo sát đã được gửi. Nếu kết nối mạng không ổn định, vui lòng liên hệ người phụ trách để xác nhận dữ liệu.", "success");
      window.scrollTo({ top: document.querySelector(".submit-area").offsetTop - 30, behavior: "smooth" });
    } catch (error) {
      showMessage("Chưa gửi được phiếu khảo sát. Vui lòng kiểm tra kết nối mạng và thử lại.", "error");
    } finally {
      button.disabled = false;
      button.querySelector("span:first-child").textContent = "Gửi phiếu khảo sát";
    }
  });
})();
