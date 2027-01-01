// Đổi ký tự đặc biệt để chữ bạn nhập không làm hỏng trang
function an(chu) {
  return String(chu).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// Có dữ liệu thì hiện chữ, không thì hiện khung trống
function oTrong(chu, ghiChu) {
  return chu ? `<p class="noi-dung">${an(chu)}</p>`
             : `<div class="trong">Chưa có dữ liệu<small>${an(ghiChu)}</small></div>`;
}

// Điền vào các ô có thuộc tính data-o="tênBiến"
function dienO(duLieu) {
  document.querySelectorAll("[data-o]").forEach(el => {
    el.innerHTML = oTrong(duLieu[el.dataset.o], el.dataset.ghichu);
  });
}

// Nút bật / tắt nhạc nền
const nhac = document.getElementById("bgMusic");
const nutNhac = document.getElementById("musicToggle");
nutNhac.onclick = () => nhac.paused ? nhac.play() : nhac.pause();
nhac.onplay = () => nutNhac.textContent = "🎵 Tắt nhạc nền";
nhac.onpause = () => nutNhac.textContent = "🎵 Bật nhạc nền";
