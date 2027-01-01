const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const popup = document.getElementById("popup");

// ---------- 1. Vị trí 6 ngôi nhà (3 cột, 2 hàng) ----------
const nha = BAI_TAP.map((bai, i) => ({ bai, x: 180 + (i % 3) * 300, y: i < 3 ? 170 : 390 }));
const nguoi = { x: 480, y: 280, dichX: 480, dichY: 280 };
let nhaDangMo = null;   // nhà đang hiện popup
let henDong = null;     // hẹn giờ đóng popup

const anhNV = new Image();
anhNV.src = ANH_NHAN_VAT;

// ---------- 2. Đưa chuột / chạm ----------
function xuLyChuot(e) {
  const r = canvas.getBoundingClientRect();
  // đổi toạ độ màn hình sang toạ độ 960x500 của bản đồ
  const x = (e.clientX - r.left) * canvas.width / r.width;
  const y = (e.clientY - r.top) * canvas.height / r.height;
  nguoi.dichX = x;
  nguoi.dichY = y;
  // con trỏ có đang nằm trên ngôi nhà nào không?
  const n = nha.find(n => Math.abs(x - n.x) < 100 && y > n.y - 75 && y < n.y + 65);
  if (n) moPopup(n); else sapDong();
}
canvas.addEventListener("pointermove", xuLyChuot);
canvas.addEventListener("pointerdown", xuLyChuot);
canvas.addEventListener("pointerleave", e => {
  if (e.pointerType !== "mouse") return;
  nguoi.dichX = nguoi.x;   // nhân vật đứng yên
  nguoi.dichY = nguoi.y;
  sapDong();
});

// ---------- 3. Popup bật lên ngay trên ngôi nhà ----------
function moPopup(n) {
  clearTimeout(henDong);
  henDong = null;
  if (nhaDangMo === n) return;
  nhaDangMo = n;

  popup.classList.remove("hien");
  popup.innerHTML = theBai(n.bai);
  datViTri();
  void popup.offsetWidth;           // để trình duyệt chạy lại hiệu ứng
  popup.classList.add("hien");
}
function datViTri() {
  if (!nhaDangMo) return;
  const tiLe = canvas.clientWidth / canvas.width;
  const nua = popup.offsetWidth / 2;
  // không cho popup lòi ra hai bên
  const x = Math.max(nua, Math.min(canvas.clientWidth - nua, nhaDangMo.x * tiLe));
  popup.style.left = x + "px";
  const noc = (nhaDangMo.y - 60) * tiLe;                       // vị trí mái nhà
  const choTren = canvas.getBoundingClientRect().top + noc - 80;  // trừ thanh menu
  const xuongDuoi = choTren < popup.offsetHeight;
  popup.classList.toggle("duoi", xuongDuoi);
  popup.style.top = xuongDuoi ? (nhaDangMo.y + 50) * tiLe + "px" : "auto";
  popup.style.bottom = xuongDuoi ? "auto" : (canvas.offsetHeight - noc) + "px";
}
function dongPopup() {
  popup.classList.remove("hien");
  nhaDangMo = null;
  henDong = null;
}
function sapDong() {                // chờ một chút để kịp đưa chuột lên popup
  if (nhaDangMo && !henDong) henDong = setTimeout(dongPopup, 300);
}
popup.addEventListener("pointerenter", () => { clearTimeout(henDong); henDong = null; });
popup.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") sapDong(); });
addEventListener("keydown", e => { if (e.key === "Escape") dongPopup(); });
addEventListener("resize", datViTri);

// ---------- 4. Danh sách project bên dưới ----------
document.getElementById("danhSach").innerHTML =
  BAI_TAP.map(b => `<article class="card-3d" style="--mai:${b.mai}">${theBai(b)}</article>`).join("");

// Tắt chuyển động trang trí nếu máy đang bật "giảm chuyển động"
const itDong = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Lá cây bay nhẹ trên bản đồ
const la = Array.from({ length: 18 }, () => ({
  x: Math.random() * 960, y: Math.random() * 500, v: 0.3 + Math.random() * 0.5, g: Math.random() * 6
}));
function veLa() {
  if (itDong) return;
  la.forEach(l => {
    l.y += l.v;
    l.g += 0.02;
    l.x += Math.sin(l.g) * 0.6;
    if (l.y > 510) { l.y = -10; l.x = Math.random() * 960; }
    ctx.beginPath();
    ctx.ellipse(l.x, l.y, 7, 3.5, l.g, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(213, 236, 194, .85)";
    ctx.fill();
  });
}

// ---------- 5. Vẽ (cùng kiểu với trang mẫu) ----------
function hop(x, y, w, h, bo, mau, vien) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, bo);
  ctx.fillStyle = mau;
  ctx.fill();
  if (vien) { ctx.strokeStyle = vien; ctx.lineWidth = 3; ctx.stroke(); }
}
function chu(noiDung, x, y, mau, co) {
  ctx.fillStyle = mau;
  ctx.font = "bold " + co + "px Nunito, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(noiDung, x, y);
}
const NAU = "#5D4E37";
const MAU_NHA = ["#ffeaec", "#fff3b0", "#eadcfb", "#d2efff", "#e8d5b7", "#d2f7f4"];

function veNha(n, i) {
  // nhà đang được chọn thì nhô lên từ từ
  n.nang = (n.nang || 0) + ((nhaDangMo === n && !itDong ? 8 : 0) - (n.nang || 0)) * 0.2;
  ctx.save();
  ctx.translate(0, -n.nang);
  const x = n.x - 85, y = n.y - 50;
  hop(x + 8, y + 8, 170, 110, 12, "rgba(0,0,0,.15)");
  hop(x, y, 170, 110, 12, MAU_NHA[i], NAU);              // thân nhà
  hop(x - 10, y - 22, 190, 28, 10, n.bai.mai, NAU);      // mái
  ctx.fillStyle = NAU;
  ctx.fillRect(n.x - 16, y + 78, 32, 32);                // cửa
  hop(x + 15, y + 25, 140, 28, 8, "#fff", NAU);          // bảng tên
  chu(n.bai.so + ". " + n.bai.tenNha.toUpperCase(), n.x, y + 44, NAU, 13);
  ctx.restore();
}

function veNguoi() {
  ctx.save();
  // đang đi thì nhún nhảy
  const dangDi = Math.hypot(nguoi.dichX - nguoi.x, nguoi.dichY - nguoi.y) > 4;
  if (dangDi && !itDong) ctx.translate(0, -Math.abs(Math.sin(Date.now() / 90)) * 7);
  ctx.shadowColor = "rgba(0,0,0,.3)";
  ctx.shadowBlur = 10;
  if (anhNV.complete && anhNV.naturalWidth) ctx.drawImage(anhNV, nguoi.x - 30, nguoi.y - 33, 60, 66);
  else hop(nguoi.x - 20, nguoi.y - 20, 40, 40, 20, "#FF8FAB", NAU);
  ctx.restore();
}

// Hoa pixel đung đưa trên bãi cỏ của bản đồ
const hoaCanvas = [
  { x: 52, y: 120, mau: "#ff5c8a", nhuy: "#ffe066", pha: 0.2 },
  { x: 64, y: 215, mau: "#ffd43b", nhuy: "#7f4f24", pha: 1.1 },
  { x: 46, y: 340, mau: "#ffffff", nhuy: "#ffa94d", pha: 2.0 },
  { x: 70, y: 440, mau: "#a78bfa", nhuy: "#ffe066", pha: 0.7 },
  { x: 325, y: 115, mau: "#ff7a45", nhuy: "#fff066", pha: 1.5 },
  { x: 335, y: 235, mau: "#5cd6ff", nhuy: "#ffe066", pha: 2.4 },
  { x: 320, y: 345, mau: "#ff5c8a", nhuy: "#ffe066", pha: 0.5 },
  { x: 345, y: 455, mau: "#ffd43b", nhuy: "#7f4f24", pha: 1.8 },
  { x: 625, y: 120, mau: "#ffffff", nhuy: "#ffa94d", pha: 0.9 },
  { x: 640, y: 230, mau: "#a78bfa", nhuy: "#ffe066", pha: 2.7 },
  { x: 620, y: 350, mau: "#ffd43b", nhuy: "#7f4f24", pha: 1.2 },
  { x: 645, y: 455, mau: "#ff5c8a", nhuy: "#ffe066", pha: 0.4 },
  { x: 905, y: 115, mau: "#5cd6ff", nhuy: "#ffe066", pha: 1.9 },
  { x: 895, y: 225, mau: "#ff7a45", nhuy: "#fff066", pha: 0.8 },
  { x: 912, y: 350, mau: "#ffd43b", nhuy: "#7f4f24", pha: 2.2 },
  { x: 898, y: 448, mau: "#ffffff", nhuy: "#ffa94d", pha: 1.4 }
];
const buiCo = [
  [35, 85], [115, 455], [275, 95], [290, 420], [415, 80], [440, 468],
  [540, 75], [560, 465], [705, 85], [725, 462], [855, 92], [870, 468],
  [90, 290], [900, 285], [240, 240], [520, 325], [740, 240]
];
function veHoaCanvas() {
  const t = itDong ? 0 : Date.now() / 650;
  // Bụi cỏ pixel nhỏ
  ctx.fillStyle = "#3e9b47";
  buiCo.forEach(([x, y]) => {
    ctx.fillRect(x, y, 4, 8);
    ctx.fillRect(x + 6, y - 3, 4, 11);
    ctx.fillRect(x + 12, y + 1, 4, 7);
  });
  // Hoa pixel đung đưa theo gió
  hoaCanvas.forEach(f => {
    const nghieng = Math.sin(t + f.pha) * 0.18;
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(nghieng);
    // thân & lá
    ctx.fillStyle = "#227a34";
    ctx.fillRect(-2, -14, 4, 14);
    ctx.fillStyle = "#39a84a";
    ctx.fillRect(-7, -7, 5, 3);
    ctx.fillRect(2, -9, 5, 3);
    // cánh hoa pixel
    ctx.fillStyle = f.mau;
    ctx.fillRect(-4, -22, 8, 4);
    ctx.fillRect(-8, -18, 16, 4);
    ctx.fillRect(-4, -14, 8, 4);
    // nhụy
    ctx.fillStyle = f.nhuy;
    ctx.fillRect(-3, -18, 6, 4);
    ctx.restore();
  });
}

function ve() {
  ctx.fillStyle = "#56be59";                             // nền cỏ xanh mướt
  ctx.fillRect(0, 0, 960, 500);
  // ô caro cỏ pixel nhẹ
  ctx.fillStyle = "rgba(42, 138, 52, .22)";
  for (let y = 0; y < 500; y += 40) {
    for (let x = ((y / 40) % 2) * 40; x < 960; x += 80) {
      ctx.fillRect(x, y, 40, 40);
    }
  }
  ctx.fillStyle = "#e5d5b5";                             // đường cát
  ctx.fillRect(100, 255, 760, 50);
  nha.forEach(n => ctx.fillRect(n.x - 25, Math.min(n.y, 280), 50, Math.abs(n.y - 280)));
  veHoaCanvas();
  nha.forEach(veNha);
  veNguoi();
  veLa();
  hop(130, 14, 700, 44, 16, "rgba(255,255,255,.92)", "#7BC9A0");   // bảng thông tin
  chu(nhaDangMo ? "[Bài " + nhaDangMo.bai.so + "] " + nhaDangMo.bai.tenNha : "Chào mừng đến Campus của Minh! Hãy khám phá 6 ngôi nhà nhé!", 480, 42, NAU, 16);
}

function lap() {
  nguoi.x += (nguoi.dichX - nguoi.x) * 0.1;   // đi từ từ về phía con trỏ
  nguoi.y += (nguoi.dichY - nguoi.y) * 0.1;
  ve();
  requestAnimationFrame(lap);
}
lap();
