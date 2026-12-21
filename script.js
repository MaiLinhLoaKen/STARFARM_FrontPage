// EDIT HERE: your pictures (inside the "images" folder) and your links
const items = {
  hero:   { image: "/STARFARM_FrontPage/WebGIS_FrontPage_Photos/Screenshot 2026-12-17 220851.png",   link: "https://mailinhloaken.github.io/STARFARM_maps_Eng/" },
  intro:   { image: "PhotoGoesHere",   link: "IntroPageLinkGoesHere" },
  storymap1:   { image: "/STARFARM_FrontPage/WebGIS_FrontPage_Photos/Screenshot 2026-12-17 215127.png",   link: "https://arcg.is/vTi4n" },
  storymap2: { image: "/STARFARM_FrontPage/WebGIS_FrontPage_Photos/AZHE5901.JPG", link: "https://arcg.is/1Tbreb1" },
  storymap3: { image: "PhotoGoesHere", link: "StoryMapLinkGoesHere" },
  youtube:  { image: "/STARFARM_FrontPage/WebGIS_FrontPage_Photos/DSC09621.JPG",  link: "https://youtube.com/@chungmotkhunghinh?si=dyMaKdHI7jX7K_No" },
  dashboard:   { image: "/STARFARM_FrontPage/WebGIS_FrontPage_Photos/Screenshot 2026-12-17 224956.png",   link: "https://dashboard-star-farm.vercel.app/" },

};

document.querySelectorAll(".pic").forEach((a) => {
  const { image, link } = items[a.dataset.id];
  const img = a.querySelector("img");
  a.href = link;
  // Show a plain color block, not a broken icon, if a file is missing
  img.onerror = () => (img.style.visibility = "hidden");
  img.src = image;
});

// Share button: QR code + copy link
(() => {
  const nav = document.querySelector(".nav");
  if (!nav) return;

  document.head.insertAdjacentHTML("beforeend", `<style>
    .nav .search { margin-left: auto; }
    .share-btn { margin-left: max(16px, calc(40 * var(--u))); background: none; border: 0; cursor: pointer; line-height: 0; color: #000; }
    .share-btn svg { width: max(20px, calc(32 * var(--u))); height: max(20px, calc(32 * var(--u))); fill: none; stroke: currentColor; stroke-width: 2; }
    .share-box { margin: auto; border: 0; border-radius: 12px; padding: 24px; width: min(300px, 90vw); text-align: center; font-family: inherit; }
    .share-box::backdrop { background: rgba(0,0,0,.6); }
    .share-qr { width: 200px; margin: 16px auto; min-height: 200px; }
    .share-box input { width: 100%; padding: 8px; margin-bottom: 10px; font: inherit; font-size: 14px; }
    .share-box button.act { font: inherit; font-weight: 600; border: 0; border-radius: 6px; padding: 8px 16px; margin: 0 4px; cursor: pointer; background: #eee; color: #000; }
    .share-box button.copy { background: var(--yellow); }
  </style>`);

  nav.insertAdjacentHTML("beforeend", `
    <button type="button" class="share-btn" aria-label="Share">
      <svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>
    </button>`);

  document.body.insertAdjacentHTML("beforeend", `
    <dialog class="share-box">
      <h3>Share this page</h3>
      <div class="share-qr"></div>
      <input readonly aria-label="Page link">
      <button type="button" class="act copy">Copy link</button>
      <button type="button" class="act close">Close</button>
    </dialog>`);

  const box = document.querySelector(".share-box");
  const qr = box.querySelector(".share-qr");
  const input = box.querySelector("input");
  const copy = box.querySelector(".copy");
  const url = location.href.split("#")[0];
  input.value = url;

  const drawQR = () => {
    if (!qr.childElementCount) new QRCode(qr, { text: url, width: 200, height: 200 });
  };

  nav.querySelector(".share-btn").onclick = () => {
    copy.textContent = "Copy link";
    box.showModal();
    if (window.QRCode) return drawQR();
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
    s.onload = drawQR;
    s.onerror = () => (qr.textContent = "QR code couldn't load. Use the link below.");
    document.head.appendChild(s);
  };

  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(url);
      copy.textContent = "Copied!";
    } catch {
      input.select();
      copy.textContent = "Press Ctrl+C";
    }
  };

  box.querySelector(".close").onclick = () => box.close();
  box.onclick = (e) => { if (e.target === box) box.close(); }; // click outside closes
})();