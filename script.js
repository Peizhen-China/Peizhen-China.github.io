// 移动端菜单展开/收起
const mbtn = document.querySelector('.mbtn');
const nav = document.querySelector('.nav-list');
if (mbtn) {
  mbtn.addEventListener('click', function () {
    if (nav.style.display === 'flex') {
      nav.style.display = 'none';
    } else {
      nav.style.display = 'flex';
    }
  });
}