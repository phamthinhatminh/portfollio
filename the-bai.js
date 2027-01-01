// Thẻ project: dùng cho cả popup và danh sách bên dưới
function theBai(b) {
  return `
    <div class="icon">${b.icon}</div>
    <h3>${an(b.ten)}</h3>
    <p>${an(b.yeuCau)}</p>
    <div class="card-tags"><span class="card-tag">${an(b.chuong)}</span></div>
    <div class="card-actions">
      <a class="btn btn-primary" href="bai.html?so=${b.so}">Chi tiết dự án</a>
    </div>`;
}
