const CATEGORIES = {
  "Wedding Photography": [["assets/hero-wedding.jpg","Wedding frame","Concept"],["assets/wedding-2.jpg","Wedding frame","Concept"],["assets/wedding-3.jpg","Wedding frame","Concept"]],
  "Corporate Events": [["assets/corporate.jpg","Corporate frame","Concept"],["assets/corporate-2.jpg","Corporate frame","Concept"]],
  "Home Celebrations": [["assets/interior.jpg","Home celebration","Concept"],["assets/portrait.jpg","Celebration portrait","Concept"]],
  "Pre-Wedding": [["assets/prewedding.jpg","Pre-wedding frame","Concept"],["assets/outdoor-hyderabad.jpg","Hyderabad outdoors","Concept"]],
  "Brand Shoots": [["assets/train-portrait.jpg","Light finds the story","Real"],["assets/foggy-night.jpg","Night mood","Real"],["assets/studio.jpg","Studio frame","Concept"]],
  "Random Frames": [["assets/train-portrait.jpg","Train portrait — Shot on iPhone","Real"],["assets/foggy-night.jpg","Foggy night — Shot on iPhone","Real"],["assets/lake-view.jpg","Lake view — Shot on iPhone","Real"]],
  "Influencers & Celebrities": [["assets/portrait.jpg","Real selects soon","Concept"],["assets/studio.jpg","Real selects soon","Concept"]]
};
const columnsEl = document.getElementById('columns');
const galleryEl = document.getElementById('gallery');
Object.keys(CATEGORIES).forEach((name, i) => {
  const b = document.createElement('button');
  b.className = 'col' + (i === 5 ? ' active' : '');
  b.textContent = name;
  b.onclick = () => {
    document.querySelectorAll('.col').forEach(c => c.classList.remove('active'));
    b.classList.add('active');
    document.getElementById('fService').value = name;
    renderGallery(name); updateLinks();
  };
  columnsEl.appendChild(b);
});
function renderGallery(name) {
  galleryEl.innerHTML = CATEGORIES[name].map(([src, cap, badge]) =>
    `<figure class="card"><img src="${src}" alt="${cap}" loading="lazy" onclick="openLightbox('${src}')"><figcaption><span class="badge">${badge}</span> ${cap}</figcaption></figure>`
  ).join('');
}
renderGallery('Random Frames');

function openLightbox(src) {
  document.getElementById('lbImg').src = src;
  document.getElementById('lightbox').hidden = false;
}
document.getElementById('lbClose').onclick = () => document.getElementById('lightbox').hidden = true;
document.getElementById('lightbox').onclick = e => { if (e.target.id === 'lightbox') e.target.hidden = true; };

document.getElementById('reloadBtn').onclick = () => {
  const u = new URL(location.href);
  u.searchParams.set('refresh', Date.now());
  location.href = u.toString();
};

const ids = ['fName','fPhone','fEmail','fService','fDate','fLocation','fMessage'];
function enquiryText() {
  const v = id => document.getElementById(id).value.trim();
  return `Hi Lakshman Lokesh! I saw F/LOK by Lakshman Lokesh and would like to enquire about a booking.\n\nName: ${v('fName')}\nPhone: ${v('fPhone')}\nEmail: ${v('fEmail')}\nService required: ${v('fService')}\nEvent date: ${v('fDate') || 'Flexible / to confirm'}\nLocation: ${v('fLocation')}\nMessage: ${v('fMessage')}\n\nPlease share availability and a tailored quote. Thank you!`;
}
function updateLinks() {
  const text = encodeURIComponent(enquiryText());
  const subject = encodeURIComponent('FLOK enquiry — ' + document.getElementById('fService').value);
  document.getElementById('sendWhatsApp').href = `https://wa.me/919573397632?text=${text}`;
  document.getElementById('sendEmail').href = `mailto:luckysmart960@gmail.com?subject=${subject}&body=${text}`;
}
ids.forEach(id => document.getElementById(id).addEventListener('input', updateLinks));
updateLinks();
document.getElementById('bookForm').addEventListener('submit', e => e.preventDefault());

/* Seasonal */
const season = document.documentElement.dataset.season;
const greetings = { christmas: '🎄 Merry Christmas', newyear: '✨ Happy New Year', sankranti: '🪁 Happy Sankranti' };
if (season) {
  const pill = document.getElementById('seasonPill');
  pill.textContent = greetings[season]; pill.hidden = false;
  document.getElementById('seasonFooter').textContent = greetings[season] + ' from F/LOK';
  const snow = document.getElementById('snow');
  for (let i = 0; i < 40; i++) {
    const f = document.createElement('span');
    f.className = 'flake';
    f.textContent = season === 'sankranti' ? '🌼' : season === 'newyear' ? '✦' : '❄';
    f.style.left = Math.random() * 100 + '%';
    f.style.animationDuration = 6 + Math.random() * 8 + 's';
    f.style.animationDelay = Math.random() * 6 + 's';
    f.style.fontSize = 10 + Math.random() * 14 + 'px';
    snow.appendChild(f);
  }
}
