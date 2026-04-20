// Initialize Lucide Icons
lucide.createIcons();

// Tab Switching Logic
function switchTab(tabName) {
  const homeScreen = document.getElementById('home-screen');
  const selectScreen = document.getElementById('select-screen');
  const subScreen = document.getElementById('sub-screen');
  const header = document.querySelector('header');
  const tabBarItems = document.querySelectorAll('.tab-item');

  // Reset active classes and display
  tabBarItems.forEach(item => item.classList.remove('active'));
  homeScreen.style.display = 'none';
  selectScreen.style.display = 'none';
  subScreen.style.display = 'none';

  // UI state based on tab
  if (tabName === 'home') {
    homeScreen.style.display = 'block';
    document.body.style.backgroundColor = '#FFFFFF';
    header.style.backgroundColor = '#FFFFFF';
    header.style.color = '#0E0E0E';
    tabBarItems[0].classList.add('active');
  } else if (tabName === 'select') {
    selectScreen.style.display = 'block';
    document.body.style.backgroundColor = '#0A0A0A';
    header.style.backgroundColor = '#0A0A0A';
    header.style.color = '#FFFFFF';
    tabBarItems[1].classList.add('active');
  } else if (tabName === 'sub') {
    subScreen.style.display = 'block';
    document.body.style.backgroundColor = '#FFFFFF';
    header.style.backgroundColor = '#FFFFFF';
    header.style.color = '#0E0E0E';
    tabBarItems[3].classList.add('active');
  } else if (tabName === 'my') {
    alert('마이페이지는 준비 중입니다.');
    homeScreen.style.display = 'block'; // Fallback
    tabBarItems[0].classList.add('active');
  }
}

// AI Scan FAB Click Interaction
const fabScan = document.querySelector('.fab-scan');
fabScan.addEventListener('click', () => {
  fabScan.style.transform = 'scale(0.9) translateX(-50%)';
  setTimeout(() => {
    fabScan.style.transform = 'scale(1) translateX(-50%)';
    location.href = 'scan-result.html';
  }, 100);
});

// Mood Chip Click Interaction
const moodChips = document.querySelectorAll('.mood-chip');
moodChips.forEach(chip => {
  chip.addEventListener('click', () => {
    moodChips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
  });
});

// Horizontal Scroll Enhancement for Mouse Users
const scrolls = document.querySelectorAll('.mood-chip-container, .recommend-scroll');
scrolls.forEach(el => {
  el.addEventListener('wheel', (evt) => {
    evt.preventDefault();
    el.scrollLeft += evt.deltaY;
  });
});
