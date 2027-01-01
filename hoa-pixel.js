/* =====================================================
   Nền đồng cỏ xanh mướt & HOA PIXEL phủ khắp toàn trang
   + Hiệu ứng chuyển động kiểu pixel (stepped frames)
   + Hoa dại pixel gắn dọc góc bo tròn (border-radius)
   ===================================================== */
(function () {
  const itDong = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const MAU_HOA = [
    { canh: "#ff4d88", canhSang: "#ff99bb", nhuy: "#ffe066", la: "#2ea843", than: "#1b7a2f", kieu: "bong" },
    { canh: "#ffd43b", canhSang: "#fff3a1", nhuy: "#7f4f24", la: "#35b349", than: "#1f7d32", kieu: "huong-duong" },
    { canh: "#ffffff", canhSang: "#fff8db", nhuy: "#ff922b", la: "#2ea843", than: "#1a752e", kieu: "cuc" },
    { canh: "#a855f7", canhSang: "#e9d5ff", nhuy: "#ffe066", la: "#35b349", than: "#1f7d32", kieu: "bong" },
    { canh: "#ff6b35", canhSang: "#ffc2a6", nhuy: "#fff066", la: "#2ea843", than: "#1b7a2f", kieu: "tulip" },
    { canh: "#38bdf8", canhSang: "#bae6fd", nhuy: "#ffe066", la: "#2ea843", than: "#1a752e", kieu: "cuc" },
    { canh: "#ff75b5", canhSang: "#ffc9e2", nhuy: "#fff07c", la: "#35b349", than: "#1f7d32", kieu: "tulip" }
  ];

  /* =====================================================
     PHẦN 1: CANVAS ĐỒNG CỎ PIXEL PHỦ KÍN TOÀN TRANG
     ===================================================== */
  const PIXEL = 4; // Kích thước 1 ô pixel thật (4x4 px màn hình)
  const bgCanvas = document.createElement("canvas");
  bgCanvas.id = "nenCoPixel";
  bgCanvas.setAttribute("aria-hidden", "true");
  document.body.prepend(bgCanvas);
  const bgCtx = bgCanvas.getContext("2d");

  let w = 0;
  let h = 0;
  let hoaNen = [];
  let buiCoNen = [];
  let phanHoa = [];

  // Bộ sinh số ngẫu nhiên theo seed để cỏ hoa rải đều đẹp mắt
  function rand(seed) {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function khoiTaoDongCo() {
    w = Math.ceil(innerWidth / PIXEL);
    h = Math.ceil(innerHeight / PIXEL);
    bgCanvas.width = w;
    bgCanvas.height = h;
    bgCtx.imageSmoothingEnabled = false;

    hoaNen = [];
    buiCoNen = [];
    phanHoa = [];

    // Dàn hoa pixel đều khắp toàn bộ màn hình theo lưới ô có lệch tự nhiên
    const buocX = 18;
    const buocY = 16;
    let seed = 1;
    for (let gy = 6; gy < h + 6; gy += buocY) {
      for (let gx = 6; gx < w + 6; gx += buocX) {
        const r1 = rand(seed++);
        const r2 = rand(seed++);
        const r3 = rand(seed++);
        const px = Math.floor(gx + (r1 - 0.5) * 11);
        const py = Math.floor(gy + (r2 - 0.5) * 9);
        if (r3 < 0.72) {
          hoaNen.push({
            x: px,
            y: py,
            mau: Math.floor(rand(seed++) * MAU_HOA.length),
            pha: rand(seed++) * 6.28,
            tocDo: 0.9 + rand(seed++) * 0.7,
            cao: rand(seed++) > 0.45 ? 1 : 0 // 1 = hoa cao, 0 = hoa dại thấp
          });
        } else {
          buiCoNen.push({
            x: px,
            y: py,
            pha: rand(seed++) * 6.28
          });
        }
      }
    }

    // Thêm vài đốm phấn hoa / đom đóm nắng pixel bay nhẹ
    const soPhan = Math.min(36, Math.max(16, Math.floor((w * h) / 2200)));
    for (let i = 0; i < soPhan; i++) {
      phanHoa.push({
        x: Math.floor(rand(seed++) * w),
        y: Math.floor(rand(seed++) * h),
        v: 0.08 + rand(seed++) * 0.14,
        pha: rand(seed++) * 6.28,
        mau: i % 2 === 0 ? "#fff9a6" : "#ffffff"
      });
    }
  }

  function veNenCo() {
    // Nền cỏ xanh mướt chia ô caro pixel kiểu game retro
    const tile = 8;
    for (let ty = 0; ty < h; ty += tile) {
      const ratio = ty / Math.max(1, h);
      const sang = ratio < 0.35;
      const giua = ratio >= 0.35 && ratio < 0.72;
      for (let tx = 0; tx < w; tx += tile) {
        const chan = ((tx / tile) + (ty / tile)) % 2 === 0;
        if (sang) bgCtx.fillStyle = chan ? "#66d15a" : "#58c44e";
        else if (giua) bgCtx.fillStyle = chan ? "#52be4e" : "#47b145";
        else bgCtx.fillStyle = chan ? "#43ab43" : "#3a9e3b";
        bgCtx.fillRect(tx, ty, tile, tile);
      }
    }

    // Chấm nắng pixel lấp lánh trên mặt cỏ
    bgCtx.fillStyle = "rgba(255, 252, 170, 0.32)";
    for (let ty = 4; ty < h; ty += 16) {
      for (let tx = 4; tx < w; tx += 16) {
        if ((tx + ty) % 32 === 0) bgCtx.fillRect(tx, ty, 1, 1);
      }
    }
  }

  function veBuiCoPixel(x, y, frame) {
    // frame = -1, 0, hoặc 1 (nhảy pixel từng bước rõ nét)
    bgCtx.fillStyle = "#2b8a36";
    bgCtx.fillRect(x, y - 1, 1, 2);
    bgCtx.fillRect(x + 2, y - 2, 1, 3);
    bgCtx.fillRect(x + 4, y - 1, 1, 2);
    bgCtx.fillStyle = "#85e86f";
    bgCtx.fillRect(x + frame, y - 2, 1, 1);
    bgCtx.fillRect(x + 2 + frame, y - 3, 1, 1);
    bgCtx.fillRect(x + 4 + frame, y - 2, 1, 1);
  }

  function veHoaNenPixel(f, frame) {
    const m = MAU_HOA[f.mau];
    const x = f.x;
    const y = f.y;
    const hx = x + frame; // đầu hoa lệch -1, 0, +1 pixel -> hiệu ứng pixel đung đưa

    // Bóng cỏ nhỏ dưới gốc
    bgCtx.fillStyle = "rgba(22, 82, 28, 0.32)";
    bgCtx.fillRect(x - 1, y + 1, 3, 1);

    // Thân & lá
    bgCtx.fillStyle = m.than;
    if (f.cao) {
      bgCtx.fillRect(x, y - 2, 1, 3);
      bgCtx.fillStyle = m.la;
      bgCtx.fillRect(x - 1, y - 1, 1, 1);
      bgCtx.fillRect(x + 1, y, 1, 1);
    } else {
      bgCtx.fillRect(x, y - 1, 1, 2);
      bgCtx.fillStyle = m.la;
      bgCtx.fillRect(x - 1, y, 1, 1);
    }

    const hy = f.cao ? y - 4 : y - 3;

    // Cánh hoa pixel
    bgCtx.fillStyle = m.canh;
    if (m.kieu === "tulip") {
      bgCtx.fillRect(hx - 1, hy - 1, 1, 1);
      bgCtx.fillRect(hx + 1, hy - 1, 1, 1);
      bgCtx.fillRect(hx - 1, hy, 3, 2);
      bgCtx.fillStyle = m.canhSang;
      bgCtx.fillRect(hx, hy - 1, 1, 1);
      bgCtx.fillStyle = m.nhuy;
      bgCtx.fillRect(hx, hy, 1, 1);
    } else if (m.kieu === "huong-duong") {
      bgCtx.fillRect(hx - 1, hy - 1, 3, 1);
      bgCtx.fillRect(hx - 2, hy, 5, 1);
      bgCtx.fillRect(hx - 1, hy + 1, 3, 1);
      bgCtx.fillStyle = m.nhuy;
      bgCtx.fillRect(hx, hy, 1, 1);
    } else {
      bgCtx.fillRect(hx, hy - 1, 1, 1);
      bgCtx.fillRect(hx - 1, hy, 3, 1);
      bgCtx.fillRect(hx, hy + 1, 1, 1);
      bgCtx.fillStyle = m.nhuy;
      bgCtx.fillRect(hx, hy, 1, 1);
    }
  }

  let lastFrame = 0;
  function lapNen(now) {
    // Khóa ~8 FPS cho chuyển động kiểu pixel game retro thật sự
    if (!itDong && now - lastFrame < 120) {
      requestAnimationFrame(lapNen);
      return;
    }
    lastFrame = now;
    const t = itDong ? 0 : now / 520;

    veNenCo();

    for (let i = 0; i < buiCoNen.length; i++) {
      const b = buiCoNen[i];
      const frame = itDong ? 0 : Math.round(Math.sin(t + b.pha));
      veBuiCoPixel(b.x, b.y, frame);
    }

    for (let i = 0; i < hoaNen.length; i++) {
      const f = hoaNen[i];
      const frame = itDong ? 0 : Math.round(Math.sin(t * f.tocDo + f.pha));
      veHoaNenPixel(f, frame);
    }

    // Phấn hoa pixel bay lơ lửng
    if (!itDong) {
      for (let i = 0; i < phanHoa.length; i++) {
        const p = phanHoa[i];
        p.y -= p.v;
        if (p.y < 0) p.y = h;
        const px = Math.floor(p.x + Math.sin(t + p.pha) * 2);
        const py = Math.floor(p.y);
        bgCtx.fillStyle = p.mau;
        bgCtx.fillRect(px, py, 1, 1);
      }
      requestAnimationFrame(lapNen);
    }
  }

  khoiTaoDongCo();
  requestAnimationFrame(lapNen);
  addEventListener("resize", () => {
    khoiTaoDongCo();
    if (itDong) lapNen(0);
  });

  /* =====================================================
     PHẦN 2: HOA PIXEL & HOA DẠI GẮN DỌC BORDER-RADIUS
     ===================================================== */
  function pxSvg(x, y, fill, wPx = 1, hPx = 1) {
    return `<rect x="${x}" y="${y}" width="${wPx}" height="${hPx}" fill="${fill}"/>`;
  }

  function taoHoaPixel(loai, kichThuoc = 28) {
    const m = MAU_HOA[loai % MAU_HOA.length];
    let head = "";
    if (m.kieu === "tulip") {
      head = [
        pxSvg(3, 1, m.canh), pxSvg(5, 1, m.canhSang), pxSvg(7, 1, m.canh),
        pxSvg(3, 2, m.canh, 5, 1),
        pxSvg(4, 2, m.canhSang, 1, 1), pxSvg(6, 2, m.canhSang, 1, 1),
        pxSvg(3, 3, m.canh, 5, 2),
        pxSvg(4, 3, m.nhuy, 3, 1),
        pxSvg(4, 5, m.canh, 3, 1)
      ].join("");
    } else if (m.kieu === "huong-duong") {
      head = [
        pxSvg(4, 0, m.canh, 3, 1),
        pxSvg(2, 1, m.canh, 7, 1),
        pxSvg(1, 2, m.canh, 9, 3),
        pxSvg(2, 5, m.canh, 7, 1),
        pxSvg(4, 6, m.canh, 3, 1),
        pxSvg(4, 1, m.canhSang, 1, 1), pxSvg(6, 1, m.canhSang, 1, 1),
        pxSvg(2, 3, m.canhSang, 1, 1), pxSvg(8, 3, m.canhSang, 1, 1),
        pxSvg(3, 2, m.nhuy, 5, 3),
        pxSvg(4, 3, "#a06834", 2, 1)
      ].join("");
    } else if (m.kieu === "cuc") {
      head = [
        pxSvg(4, 1, m.canh, 3, 1),
        pxSvg(2, 2, m.canh, 2, 1), pxSvg(7, 2, m.canh, 2, 1),
        pxSvg(1, 3, m.canh, 9, 1),
        pxSvg(2, 4, m.canh, 2, 1), pxSvg(7, 4, m.canh, 2, 1),
        pxSvg(4, 5, m.canh, 3, 1),
        pxSvg(4, 2, m.nhuy, 3, 3),
        pxSvg(5, 3, m.canhSang, 1, 1)
      ].join("");
    } else {
      head = [
        pxSvg(4, 0, m.canh, 3, 1),
        pxSvg(2, 1, m.canh, 2, 2), pxSvg(7, 1, m.canh, 2, 2),
        pxSvg(3, 1, m.canhSang, 1, 1), pxSvg(7, 1, m.canhSang, 1, 1),
        pxSvg(1, 2, m.canh, 9, 2),
        pxSvg(2, 4, m.canh, 7, 2),
        pxSvg(4, 5, m.canhSang, 3, 1),
        pxSvg(4, 2, m.nhuy, 3, 2),
        pxSvg(5, 2, "#ffffff", 1, 1)
      ].join("");
    }

    const stem = [
      pxSvg(5, 6, m.than, 1, 7),
      pxSvg(3, 9, m.la, 2, 1), pxSvg(2, 8, m.la, 2, 1),
      pxSvg(6, 10, m.la, 2, 1), pxSvg(7, 9, m.la, 2, 1)
    ].join("");

    return `<svg class="svg-hoa-pixel" width="${kichThuoc}" height="${Math.round(kichThuoc * 1.18)}" viewBox="0 0 11 13" shape-rendering="crispEdges" aria-hidden="true">${stem}${head}</svg>`;
  }

  function taoBongHoaDai(loai, kichThuoc = 18) {
    const m = MAU_HOA[loai % MAU_HOA.length];
    return `<svg class="svg-hoa-pixel" width="${kichThuoc}" height="${kichThuoc}" viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true">
      ${pxSvg(3, 0, m.canh, 3, 2)}
      ${pxSvg(0, 3, m.canh, 2, 3)}
      ${pxSvg(7, 3, m.canh, 2, 3)}
      ${pxSvg(3, 7, m.canh, 3, 2)}
      ${pxSvg(2, 2, m.canhSang, 5, 5)}
      ${pxSvg(3, 3, m.nhuy, 3, 3)}
      ${pxSvg(4, 3, "#fff", 1, 1)}
    </svg>`;
  }

  function ganHoaVaoKhung(el, cauHinh) {
    if (!el || el.dataset.coHoa === "1") return;
    el.dataset.coHoa = "1";
    const wrap = document.createElement("div");
    wrap.className = "vien-hoa-dai";
    wrap.setAttribute("aria-hidden", "true");

    cauHinh.forEach((h, i) => {
      const span = document.createElement("span");
      span.className = `hoa-khung ${h.pos} ${h.loaiHoa === "dai" ? "hoa-dai-nho" : "hoa-dung-dua"}`;
      span.style.setProperty("--tre", `${((i * 0.35 + (h.tre || 0)) % 2.4).toFixed(2)}s`);
      span.style.setProperty("--tg", `${(1.8 + (i % 3) * 0.45).toFixed(2)}s`);
      if (h.xoay) span.style.setProperty("--xoay", `${h.xoay}deg`);
      span.innerHTML = h.loaiHoa === "dai"
        ? taoBongHoaDai(h.mau, h.co || 18)
        : taoHoaPixel(h.mau, h.co || 28);
      wrap.appendChild(span);
    });

    el.appendChild(wrap);
  }

  document.querySelectorAll(".card-3d:not(.popup)").forEach((card, idx) => {
    const a = (idx * 2) % MAU_HOA.length;
    ganHoaVaoKhung(card, [
      { pos: "goc-tren-trai", loaiHoa: "pixel", mau: a, co: 30, tre: idx * 0.2 },
      { pos: "goc-tren-phai", loaiHoa: "dai", mau: (a + 1) % MAU_HOA.length, co: 22, xoay: 10, tre: idx * 0.15 },
      { pos: "goc-duoi-phai", loaiHoa: "pixel", mau: (a + 3) % MAU_HOA.length, co: 28, tre: idx * 0.3 },
      { pos: "goc-duoi-trai", loaiHoa: "dai", mau: (a + 4) % MAU_HOA.length, co: 18, xoay: -12, tre: idx * 0.4 },
      { pos: "canh-tren-giua", loaiHoa: "dai", mau: (a + 2) % MAU_HOA.length, co: 16, tre: idx * 0.5 }
    ]);
  });

  const campus = document.querySelector(".campus");
  if (campus) {
    ganHoaVaoKhung(campus, [
      { pos: "goc-tren-trai", loaiHoa: "pixel", mau: 1, co: 38, tre: 0.1 },
      { pos: "goc-tren-phai", loaiHoa: "pixel", mau: 0, co: 36, tre: 0.5 },
      { pos: "goc-duoi-trai", loaiHoa: "pixel", mau: 3, co: 38, tre: 0.9 },
      { pos: "goc-duoi-phai", loaiHoa: "pixel", mau: 4, co: 38, tre: 1.3 },
      { pos: "canh-tren-1", loaiHoa: "dai", mau: 2, co: 22, tre: 0.2 },
      { pos: "canh-tren-2", loaiHoa: "dai", mau: 5, co: 22, tre: 0.7 },
      { pos: "canh-duoi-1", loaiHoa: "pixel", mau: 2, co: 30, tre: 0.3 },
      { pos: "canh-duoi-2", loaiHoa: "pixel", mau: 0, co: 32, tre: 0.8 },
      { pos: "canh-duoi-3", loaiHoa: "pixel", mau: 1, co: 30, tre: 1.2 },
      { pos: "canh-duoi-4", loaiHoa: "pixel", mau: 5, co: 28, tre: 1.6 }
    ]);
  }

  const connect = document.querySelector(".connect-section");
  if (connect) {
    ganHoaVaoKhung(connect, [
      { pos: "goc-tren-trai", loaiHoa: "pixel", mau: 1, co: 36, tre: 0.2 },
      { pos: "goc-tren-phai", loaiHoa: "pixel", mau: 0, co: 36, tre: 0.8 },
      { pos: "goc-duoi-trai", loaiHoa: "dai", mau: 2, co: 24, tre: 0.4 },
      { pos: "goc-duoi-phai", loaiHoa: "dai", mau: 3, co: 24, tre: 1.0 },
      { pos: "canh-tren-giua", loaiHoa: "pixel", mau: 4, co: 28, tre: 0.6 }
    ]);
  }

  const anh = document.querySelector(".anh-ca-nhan");
  if (anh) {
    ganHoaVaoKhung(anh, [
      { pos: "goc-tren-phai", loaiHoa: "pixel", mau: 0, co: 36, tre: 0.3 },
      { pos: "goc-duoi-trai", loaiHoa: "pixel", mau: 1, co: 34, tre: 0.9 },
      { pos: "goc-duoi-phai", loaiHoa: "dai", mau: 2, co: 22, tre: 0.5 }
    ]);
  }

  const nav = document.querySelector("nav");
  if (nav) {
    ganHoaVaoKhung(nav, [
      { pos: "goc-tren-trai-nav", loaiHoa: "dai", mau: 0, co: 20, tre: 0.1 },
      { pos: "goc-duoi-phai-nav", loaiHoa: "dai", mau: 1, co: 20, tre: 0.7 }
    ]);
  }

  if (itDong) {
    document.body.classList.add("it-chuyen-dong");
  }
})();
