// 1. Thanh tiến độ khi cuộn trang
const thanh = document.createElement("div");
thanh.className = "tien-do";
document.body.append(thanh);
addEventListener("scroll", () => {
  const tong = document.documentElement.scrollHeight - innerHeight;
  thanh.style.transform = `scaleX(${tong ? scrollY / tong : 0})`;
}, { passive: true });

// 2. Cuộn tới đâu thì nội dung hiện lên tới đó
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const theoDoi = new IntersectionObserver(ds => ds.forEach(d => {
    if (!d.isIntersecting) return;
    d.target.classList.add("da-hien");
    theoDoi.unobserve(d.target);
  }), { threshold: 0.15 });

  document.querySelectorAll(".section-header, .card-3d:not(.popup), .campus, .connect-section > *").forEach((el, i) => {
    el.classList.add("cho-hien");
    el.style.transitionDelay = (i % 3) * 80 + "ms";   // hiện so le
    theoDoi.observe(el);
  });
}

// 3. Tô sáng mục menu của phần đang xem
const mucMenu = [...document.querySelectorAll('.nav-links a[href^="#"]')];
function toSangMenu() {
  let dangXem = null;
  mucMenu.forEach(a => {
    const phan = document.querySelector(a.getAttribute("href"));
    if (phan && phan.getBoundingClientRect().top < innerHeight / 2) dangXem = a;
  });
  mucMenu.forEach(a => a.classList.toggle("dang-xem", a === dangXem));
}
addEventListener("scroll", toSangMenu, { passive: true });
toSangMenu();
