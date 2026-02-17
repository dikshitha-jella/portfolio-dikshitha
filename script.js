document.getElementById("year").textContent = new Date().getFullYear();

/* ======================
   EmailJS Contact Form
====================== */
const SERVICE_ID = "service_dbfaqq4";
const TEMPLATE_ID = "template_m9jyv9g";
const PUBLIC_KEY = "VwFW8x9ruC61NCzo8";

emailjs.init(PUBLIC_KEY);

const form = document.getElementById("contactForm");
const statusEl = document.getElementById("status");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("msg").value.trim();

  if (name.length < 2) {
    statusEl.textContent = "Please enter a valid name.";
    return;
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    statusEl.textContent = "Please enter a valid email address.";
    return;
  }

  if (message.length < 5) {
    statusEl.textContent = "Please type a message (min 5 characters).";
    return;
  }

  if (message.length > 1000) {
    statusEl.textContent = "Message too long (max 1000 characters).";
    return;
  }

  // Rate limit: 1 message per 60 sec (per browser)
  const lastSent = Number(localStorage.getItem("lastSentTime") || 0);
  const now = Date.now();
  if (now - lastSent < 60 * 1000) {
    statusEl.textContent = "Please wait 1 minute before sending another message.";
    return;
  }

  const btn = form.querySelector("button[type='submit']");
  btn.disabled = true;
  btn.style.opacity = "0.7";
  statusEl.textContent = "Sending...";

  emailjs.send(SERVICE_ID, TEMPLATE_ID, {
    from_name: name,
    from_email: email,
    message: message
  })
  .then(() => {
    localStorage.setItem("lastSentTime", Date.now().toString());
    statusEl.textContent = "✅ Message sent successfully!";
    form.reset();
  })
  .catch((error) => {
    console.error("EmailJS Error:", error);
    statusEl.textContent = "❌ Failed to send message. Try again.";
  })
  .finally(() => {
    btn.disabled = false;
    btn.style.opacity = "1";
  });
});


/* ======================
   Image Zoom Modal
====================== */
const imgModal = document.getElementById("imgModal");
const imgModalSrc = document.getElementById("imgModalSrc");
const imgClose = document.getElementById("imgClose");

function openImgModal(src, alt) {
  imgModalSrc.src = src;
  imgModalSrc.alt = alt || "Preview";
  imgModal.classList.add("show");
  imgModal.setAttribute("aria-hidden", "false");
}

function closeImgModal() {
  imgModal.classList.remove("show");
  imgModal.setAttribute("aria-hidden", "true");
  imgModalSrc.src = "";
}

document.querySelectorAll(".zoom-img").forEach(img => {
  img.addEventListener("click", () => openImgModal(img.src, img.alt));
});

imgClose.addEventListener("click", closeImgModal);

imgModal.addEventListener("click", (e) => {
  if (e.target === imgModal) closeImgModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && imgModal.classList.contains("show")) {
    closeImgModal();
  }
});


/* ======================
   Video Zoom Modal
====================== */
const videoModal = document.getElementById("videoModal");
const videoClose = document.getElementById("videoClose");
const videoPlayer = document.getElementById("videoModalPlayer");
const videoSource = document.getElementById("videoModalSrc");

function openVideoModal(src) {
  videoSource.src = src;
  videoPlayer.load(); // user clicks play
  videoModal.classList.add("show");
  videoModal.setAttribute("aria-hidden", "false");
}

function closeVideoModal() {
  videoPlayer.pause();
  videoSource.src = "";
  videoPlayer.load();
  videoModal.classList.remove("show");
  videoModal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".zoom-video").forEach(v => {
  v.addEventListener("click", () => {
    const srcEl = v.querySelector("source");
    if (srcEl && srcEl.src) openVideoModal(srcEl.src);
  });
});

videoClose.addEventListener("click", closeVideoModal);

videoModal.addEventListener("click", (e) => {
  if (e.target === videoModal) closeVideoModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && videoModal.classList.contains("show")) {
    closeVideoModal();
  }
});
