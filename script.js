// script.js
let currentPage = 'choose';

const scrunchiePhotos = [
  { src: 'photo1.jpg', alt: 'Scrunchiee 1', caption: 'Cutie Laboon ❤️' },
  { src: 'photo2.jpg', alt: 'Scrunchiee 2', caption: 'Scrunchie babi 🌸' },
  { src: 'photo3.jpg', alt: 'Scrunchiee 3', caption: 'smol babi 💕' },
  { src: 'photo4.jpg', alt: 'Scrunchiee 4', caption: 'yummy babi  ✨' },
  { src: 'photo5.jpg', alt: 'Scrunchiee 5', caption: 'My favorite view 🥰' },
  { src: 'photo6.jpg', alt: 'Scrunchiee 6', caption: 'Nurse Mode  😘' },
  { src: 'photo7.jpg', alt: 'Scrunchiee 7', caption: 'Goober moments  💖' },
  { src: 'photo8.jpg', alt: 'Scrunchiee 8', caption: 'yummy babi part 2 🌟' },
  { src: 'photo9.jpg', alt: 'Scrunchiee 9', caption: 'Hot babi 💕' },
  { src: 'photo10.jpg', alt: 'Scrunchiee 10', caption: 'My little baby 🌸' },
  { src: 'photo11.jpg', alt: 'Scrunchiee 11', caption: 'I love you chealsey Louise Laxamana✨' }
];

const cutiePhotos = [
  { src: 'photocat1.jpg', alt: 'Cutie 1', caption: 'Babi with a little goober ❤️' },
  { src: 'photocat2.jpg', alt: 'Cutie 2', caption: 'Chealsey being cute ft.tres 🌸' },
  { src: 'photocat3.jpg', alt: 'Cutie 3', caption: 'Scrunchie part 2 ft.tres the goober 💕' },
  { src: 'photocat4.jpg', alt: 'Cutie 4', caption: 'A cute labooon  ✨' },
  { src: 'photocat5.jpg', alt: 'Cutie 5', caption: 'sleepy gobber 🥰' },
  { src: 'photocat6.jpg', alt: 'Cutie 6', caption: 'eppy tres 😘' },
  { src: 'photocat7.jpg', alt: 'Cutie 7', caption: 'smol babi part 2 💖' },
  { src: 'photocat8.jpg', alt: 'Cutie 8', caption: 'the signiture babi pose 🌟' },
  { src: 'photocat9.jpg', alt: 'Cutie 9', caption: 'My Mrs.Juele 💕' },
  { src: 'photocat10.jpg', alt: 'Cutie 10', caption: 'You capture my heart in every moment 🥰' },
  { src: 'photocat11.jpg', alt: 'Cutie 11', caption: 'Scrunchieees again cause why not ✨' }
];

const prettyPhotos = [
  { src: 'pretty1.jpg', alt: 'Pretty 1', caption: 'Beautiful Pretty 1 ❤️' },
  { src: 'pretty2.jpg', alt: 'Pretty 2', caption: 'Gorgeous Pretty 2 🌸' },
  { src: 'pretty3.jpg', alt: 'Pretty 3', caption: 'Stunning Pretty 3 💕' },
  { src: 'pretty4.jpg', alt: 'Pretty 4', caption: 'Lovely Pretty 4 ✨' },
  { src: 'pretty5.jpg', alt: 'Pretty 5', caption: 'Radiant Pretty 5 🥰' },
  { src: 'pretty6.jpg', alt: 'Pretty 6', caption: 'Elegant Pretty 6 😘' },
  { src: 'pretty7.jpg', alt: 'Pretty 7', caption: 'Charming Pretty 7 💖' },
  { src: 'pretty8.jpg', alt: 'Pretty 8', caption: 'Graceful Pretty 8 🌟' },
  { src: 'pretty9.jpg', alt: 'Pretty 9', caption: 'Alluring Pretty 9 💕' },
  { src: 'pretty10.jpg', alt: 'Pretty 10', caption: 'Enchanting Pretty 10 🌸' }
];

let currentScrunchie = 0;
let currentCutie = 0;
let currentPretty = 0;

function updatePhotoViewer(category) {
  let photos, currentIndex, displayId, captionId, indexId;
  if (category === 'scrunchiees') {
    photos = scrunchiePhotos;
    currentIndex = currentScrunchie;
    displayId = 'photo-display';
    captionId = 'photo-caption';
    indexId = 'photo-index';
  } else if (category === 'cutie') {
    photos = cutiePhotos;
    currentIndex = currentCutie;
    displayId = 'cutie-photo-display';
    captionId = 'cutie-photo-caption';
    indexId = 'cutie-photo-index';
  } else if (category === 'pretty') {
    photos = prettyPhotos;
    currentIndex = currentPretty;
    displayId = 'pretty-photo-display';
    captionId = 'pretty-photo-caption';
    indexId = 'pretty-photo-index';
  }
  const photo = photos[currentIndex];
  document.getElementById(displayId).src = photo.src;
  document.getElementById(displayId).alt = photo.alt;
  document.getElementById(captionId).textContent = photo.caption;
  document.getElementById(indexId).textContent = `${currentIndex + 1} / ${photos.length}`;
}

function changePhoto(category, direction) {
  if (category === 'scrunchiees') {
    currentScrunchie = (currentScrunchie + direction + scrunchiePhotos.length) % scrunchiePhotos.length;
  } else if (category === 'cutie') {
    currentCutie = (currentCutie + direction + cutiePhotos.length) % cutiePhotos.length;
  } else if (category === 'pretty') {
    currentPretty = (currentPretty + direction + prettyPhotos.length) % prettyPhotos.length;
  }
  updatePhotoViewer(category);
}

function login() {
  const name = document.getElementById('name').value.trim();
  const pass = document.getElementById('password').value;

  if (name !== 'Chealsey Louise Laxamana') {
    alert('Please enter your full name.');
    return;
  }

  if (pass !== 'october182005') {
    alert('Wrong password! Try her birthday.');
    return;
  }

  document.getElementById('login').classList.add('hidden');
  showPage('choose');
  const music = document.getElementById('background-music');
  music.volume = 0.3; // Set to 30% volume
  music.play().catch(e => console.log('Audio play failed:', e));
}

function choosePage(page) {
  document.getElementById('auth-overlay').classList.add('hidden');
  document.getElementById('choose').classList.add('hidden');
  document.getElementById('nav').classList.remove('hidden');
  showPage(page);
}

function selectCategory(category, element) {
  element.classList.add('selected');
  setTimeout(() => {
    element.classList.remove('selected');
    showPage(category);
  }, 220);
}

function showChoose() {
  if (['scrunchiees', 'cutie', 'pretty'].includes(currentPage)) {
    showPage('gallery');
    return;
  }

  document.getElementById('auth-overlay').classList.remove('hidden');
  document.getElementById('nav').classList.add('hidden');
  showPage('choose');
}

function showPage(page) {
  const pages = ['choose', 'gallery', 'scrunchiees', 'cutie', 'pretty', 'letter', 'hearts'];
  pages.forEach((p) => {
    document.getElementById(p).classList.add('hidden');
  });

  document.getElementById(page).classList.remove('hidden');
  currentPage = page;

  if (page === 'scrunchiees') {
    currentScrunchie = 0;
    setTimeout(() => updatePhotoViewer('scrunchiees'), 0);
  } else if (page === 'cutie') {
    currentCutie = 0;
    setTimeout(() => updatePhotoViewer('cutie'), 0);
  } else if (page === 'pretty') {
    currentPretty = 0;
    setTimeout(() => updatePhotoViewer('pretty'), 0);
  }
}

const messages = [
  "I can't wait for us to meet someday to do the adventures and other activities with you ❤️",
  "I want to travel with you someday, and visit the world while also enjoying the peace that you bring and radiate every day 🌍",
  "I want to marry you so bad cheals, so wait for me hmmm? I love you 💍"
];

function reveal(i) {
  document.getElementById('message').textContent = messages[i];
}
