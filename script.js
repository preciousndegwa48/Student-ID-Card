// Student ID Card + QR - Glorious Kids - FIXED VERSION
// Built by Precious Ndegwa - Year 2027 + Photo + Fancy Green

let students = [];
try { students = JSON.parse(localStorage.getItem("glorious_students") || "[]"); } catch(e) { students = []; }
let currentStudent = null;
let currentPhoto = "";

function previewPhoto(event) {
  let file = event.target.files[0];
  if (!file) return;
  let reader = new FileReader();
  reader.onload = function(e) {
    currentPhoto = e.target.result;
    document.getElementById("photoPreview").innerHTML = `<img src="${currentPhoto}" style="width:80px; height:100px; object-fit:cover; border-radius:10px; border:2px solid #16a34a;"><br><small>Photo ready ✓</small>`;
  };
  reader.readAsDataURL(file);
}
// Make it global so HTML onchange works
window.previewPhoto = previewPhoto;

function generateCard() {
  alert("Button clicked! Generating...");
  let name = document.getElementById("sName").value.trim();
  let className = document.getElementById("sClass").value.trim();
  let adm = document.getElementById("sAdm").value.trim();
  let phone = document.getElementById("sPhone").value.trim();
  let year = document.getElementById("sYear").value;

  if (!name || !className || !adm) {
    alert("Please fill Name, Class and Admission Number.");
    return;
  }

  let qrData = `GLORIOUS|${name}|${adm}|${className}|${phone}|${year}`;
  currentStudent = { name, className, adm, phone, year, qrData, photo: currentPhoto };

  let qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrData)}`;
  let photoHtml = currentPhoto
    ? `<img src="${currentPhoto}" class="id-photo">`
    : `<div class="id-photo-placeholder">👦</div>`;

  document.getElementById("idCard").style.display = "block";
  document.getElementById("idCard").innerHTML = `
    <div class="id-card">
      <div class="id-top">
        <h3>GLORIOUS KIDS EDUCATION CENTRE</h3>
        <p>Saika, Nairobi</p>
        <p class="motto">"Springs of Excellence"</p>
      </div>
      <div class="id-body">
        <div class="id-photo-wrap">
          ${photoHtml}
          <small>STUDENT PHOTO</small>
        </div>
        <div class="id-details">
          <div class="row"><span class="icon">👤</span><span><b>${name}</b></span></div>
          <div class="row"><span class="icon">🎓</span><span>Class: ${className}</span></div>
          <div class="row"><span class="icon">🪪</span><span>Adm No: ${adm}</span></div>
          <div class="row"><span class="icon">📞</span><span>Parent: ${phone || "Not provided"}</span></div>
          <div class="row"><span class="icon">📅</span><span>Year: ${year}</span></div>
        </div>
        <div class="id-right">
          <div class="id-badge">STUDENT<br>ID CARD<br>YEAR ${year}</div>
          <div class="id-qr-box">
            <img src="${qrUrl}" alt="QR Code">
            <small>SCAN FOR<br>ATTENDANCE</small>
          </div>
        </div>
      </div>
      <div class="id-footer">
        If found, please return to Glorious Kids Education Centre, Saika.<br>
        This card is for Attendance + Identification. Do not lose it.<br>
        <b>EduLedger by Precious Ndegwa</b>
      </div>
    </div>
  `;

  document.getElementById("printBtn").style.display = "block";
  document.getElementById("saveBtn").style.display = "block";
  window.scrollTo({ top: document.getElementById("idCard").offsetTop, behavior: "smooth" });
}

function saveStudent() {
  if (!currentStudent) return;
  if (students.find(s => s.adm === currentStudent.adm)) {
    alert("This student (Adm " + currentStudent.adm + ") is already saved.");
    return;
  }
  students.push(currentStudent);
  try { localStorage.setItem("glorious_students", JSON.stringify(students)); } catch(e) {}
  showSaved();
  alert("Saved! " + currentStudent.name + " added.");
}

function showSaved() {
  if (students.length === 0) {
    document.getElementById("savedList").innerHTML = "<p>No students saved yet. Generate a card above.</p>";
    return;
  }
  document.getElementById("savedList").innerHTML = students.map((s, i) => `
    <div class="saved-item">
      <div><b>${s.name}</b> (${s.className})<br><small>Adm: ${s.adm} | Year: ${s.year} | ${s.phone}</small></div>
      <button onclick="loadStudent(${i})" style="width:auto; padding:8px 12px; margin:0; font-size:13px;">View Card</button>
    </div>
  `).join("");
}

function loadStudent(i) {
  let s = students[i];
  document.getElementById("sName").value = s.name;
  document.getElementById("sClass").value = s.className;
  document.getElementById("sAdm").value = s.adm;
  document.getElementById("sPhone").value = s.phone;
  document.getElementById("sYear").value = s.year;
  currentPhoto = s.photo || "";
  if (currentPhoto) document.getElementById("photoPreview").innerHTML = `<img src="${currentPhoto}" style="width:80px; height:100px; object-fit:cover; border-radius:10px; border:2px solid #16a34a;">`;
  generateCard();
}
window.loadStudent = loadStudent;

function clearAll() {
  if (confirm("Delete ALL saved students?")) {
    students = [];
    localStorage.removeItem("glorious_students");
    showSaved();
  }
}
window.clearAll = clearAll;

// CONNECT BUTTONS WHEN PAGE LOADS - This fixes A
document.addEventListener("DOMContentLoaded", function() {
  console.log("ID Card JS loaded OK");
  let genBtn = document.getElementById("generateBtn");
  if (genBtn) genBtn.addEventListener("click", generateCard);
  let printBtn = document.getElementById("printBtn");
  if (printBtn) printBtn.addEventListener("click", function(){ window.print(); });
  let saveBtn = document.getElementById("saveBtn");
  if (saveBtn) saveBtn.addEventListener("click", saveStudent);
  let clearBtn = document.querySelector(".danger");
  if (clearBtn) clearBtn.addEventListener("click", clearAll);
  showSaved();
});
