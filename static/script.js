const camera = document.getElementById("camera");
const cameraPlaceholder = document.getElementById("cameraPlaceholder");
const cameraBtn = document.getElementById("cameraBtn");
const scanBtn = document.getElementById("scanBtn");
const stopBtn = document.getElementById("stopBtn");
const statusText = document.getElementById("status");
const activityText = document.getElementById("activity");

let cameraStream = null;

async function enableCamera() {
  try {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error("Camera access requires HTTPS or localhost.");
    }

    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
      audio: false
    });

    camera.srcObject = cameraStream;
    cameraPlaceholder.hidden = true;
    cameraBtn.disabled = true;
    stopBtn.disabled = false;
    statusText.textContent = "CAMERA PREVIEW ACTIVE";
  } catch (error) {
    statusText.textContent = "CAMERA ACCESS UNAVAILABLE";
    console.error("Camera error:", error);
    alert("Camera could not be started. Check browser permission and use HTTPS.");
  }
}

function stopCamera() {
  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
  }
  camera.srcObject = null;
  cameraPlaceholder.hidden = false;
  cameraBtn.disabled = false;
  stopBtn.disabled = true;
  statusText.textContent = "CAMERA STOPPED";
}

async function runScan() {
  scanBtn.disabled = true;
  statusText.textContent = "RUNNING SIMULATION...";
  activityText.textContent = "Simulated activity: --%";

  try {
    const response = await fetch("/api/scan", {
      headers: { "Accept": "application/json" }
    });

    if (!response.ok) throw new Error(`Server returned ${response.status}`);

    const data = await response.json();
    if (!data.success) throw new Error(data.message || "Simulation failed");

    statusText.textContent = data.message;
    activityText.textContent = `Simulated activity: ${data.activity}%`;
  } catch (error) {
    statusText.textContent = "SIMULATION FAILED";
    console.error("Scan error:", error);
  } finally {
    scanBtn.disabled = false;
  }
}

cameraBtn.addEventListener("click", enableCamera);
stopBtn.addEventListener("click", stopCamera);
scanBtn.addEventListener("click", runScan);
window.addEventListener("pagehide", stopCamera);
