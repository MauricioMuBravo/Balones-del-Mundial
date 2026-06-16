const CDN       = 'https://cdnpublicidad.milenio.com/2026/PublicidadOperaciones/MundialitoMilenio/balonesmundial/img';
const CDN_VIDEO = 'https://cdnpublicidad.milenio.com/2026/PublicidadOperaciones/MundialitoMilenio/balonesmundial/Clips';

const BALLS = [
  { year:'1930', name:'Tiento (Cansado)',    host:'Uruguay 🇺🇾',
    ball:`${CDN}/balones/1930tmodel.png`,    video:`${CDN_VIDEO}/VIDEO%201930.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Tiento.png`,`${CDN}/vemergentes/Vemergente_Tiento_2.png`],
    desc:'El primer Mundial tuvo una disputa de balón' },
  { year:'1934', name:'Federale 102',        host:'Italia 🇮🇹',
    ball:`${CDN}/balones/1934Federale_102.png`, video:`${CDN_VIDEO}/VIDEO%201934.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Federale_102.png`],
    desc:'Fabricado en cuero cosido a mano.' },
  { year:'1938', name:'Allen',               host:'Francia 🇫🇷',
    ball:`${CDN}/balones/1938Allen.png`,     video:`${CDN_VIDEO}/VIDEO%201938.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Allen.png`],
    desc:'Primer balón con cámara de goma interna, mejorando su consistencia.' },
  { year:'1950', name:'Super Duplo T',       host:'Brasil 🇧🇷',
    ball:`${CDN}/balones/1950Superball_Duplo_T.png`, video:`${CDN_VIDEO}/VIDEO%201950.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Superball_Duplo_T.png`],
    desc:'Testigo del histórico "Maracanazo".' },
  { year:'1954', name:'Swiss World Champion',host:'Suiza 🇨🇭',
    ball:`${CDN}/balones/1954SwissWorldChampion.png`, video:`${CDN_VIDEO}/VIDEO%201954.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Swiss_World_Champion.png`],
    desc:'Testigo del "Milagro de Berna"' },
  { year:'1958', name:'Top Star',            host:'Suecia 🇸🇪',
    ball:`${CDN}/balones/1958Top_Star.png`,  video:`${CDN_VIDEO}/VIDEO%201958.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Top_Star.png`],
    desc:'Pelé debutó en un Mundial con solo 17 años.' },
  { year:'1962', name:'Mr. Crack',           host:'Chile 🇨🇱',
    ball:`${CDN}/balones/1962Mr_Crack.png`,  video:`${CDN_VIDEO}/VIDEO%201962.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Mr_Crack.png`],
    desc:'Torneo marcado por la "Batalla de Santiago".' },
  { year:'1966', name:'Challenge 4-Star',    host:'Inglaterra 🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    ball:`${CDN}/balones/1966Challenge4-Star.png`, video:`${CDN_VIDEO}/VIDEO%201966.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Challenge_4-Star.png`],
    desc:'Inglaterra ganó en Wembley su único título.' },
  { year:'1970', name:'Telstar',             host:'México 🇲🇽',
    ball:`${CDN}/balones/1970Telstar.png`,   video:`${CDN_VIDEO}/VIDEO%201970.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Telstar.png`],
    desc:'El primer Mundial en color en TV.' },
  { year:'1974', name:'Telstar Durlast',     host:'Alemania 🇩🇪',
    ball:`${CDN}/balones/1974Telstar_Durlast.png`, video:`${CDN_VIDEO}/VIDEO%201974.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Telstar_Durlast.png`],
    desc:'Cuero Durlast más resistente al agua.' },
  { year:'1978', name:'Tango',               host:'Argentina 🇦🇷',
    ball:`${CDN}/balones/1978Tango.png`,     video:`${CDN_VIDEO}/VIDEO%201978.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Tango.png`],
    desc:'Su diseño de triades curvas redefinió el aspecto del balón para siempre.' },
  { year:'1982', name:'Tango España',        host:'España 🇪🇸',
    ball:`${CDN}/balones/1982Tango_Espa%C3%B1a.png`, video:`${CDN_VIDEO}/VIDEO%201982.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Tango_Espa%C3%B1a.png`],
    desc:'Primer balón completamente sintético e impermeable.' },
  { year:'1986', name:'Azteca',              host:'México 🇲🇽',
    ball:`${CDN}/balones/1986Azteca.png`,    video:`${CDN_VIDEO}/VIDEO%201986.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Azteca.png`],
    desc:'Primer balón sintético de un Mundial.' },
  { year:'1990', name:'Etrusco Unico',       host:'Italia 🇮🇹',
    ball:`${CDN}/balones/1990Etrusco_Unico.png`, video:`${CDN_VIDEO}/VIDEO%201990.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Etrusco_Unico.png`],
    desc:'Diseño inspirado en el arte etrusco.' },
  { year:'1994', name:'Questra',             host:'USA 🇺🇸',
    ball:`${CDN}/balones/1994Questra.png`,   video:`${CDN_VIDEO}/VIDEO%201994.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Questra.png`],
    desc:'El balón más rápido hasta entonces.' },
  { year:'1998', name:'Tricolore',           host:'Francia 🇫🇷',
    ball:`${CDN}/balones/1998Tricolore.png`, video:`${CDN_VIDEO}/VIDEO%201998.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Tricolore.png`],
    desc:'Primer balón multicolor de la historia.' },
  { year:'2002', name:'Fevernova',           host:'Corea/Japón 🇰🇷',
    ball:`${CDN}/balones/2002Fevernova.png`, video:`${CDN_VIDEO}/VIDEO%202002.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Fevernova.png`],
    desc:'Diseño asiático futurista, polémico por su trayectoria.' },
  { year:'2006', name:'+Teamgeist',          host:'Alemania 🇩🇪',
    ball:`${CDN}/balones/2006Teamgeist_Berlin.png`, video:`${CDN_VIDEO}/VIDEO%202006.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Teamgeist.png`,`${CDN}/vemergentes/Vemergente_Teamgeist_2.png`],
    desc:'Solo 14 paneles termosellados.' },
  { year:'2010', name:'Jabulani',            host:'Sudáfrica 🇿🇦',
    ball:`${CDN}/balones/2010Jabulani.png`,  video:`${CDN_VIDEO}/VIDEO%202010.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Jabulani.png`,`${CDN}/vemergentes/Vemergente_Jabulani_2.png`],
    desc:'"Celebrar" en zulú. Odiado por los porteros por su trayectoria.' },
  { year:'2014', name:'Brazuca',             host:'Brasil 🇧🇷',
    ball:`${CDN}/balones/2014Brazuca.png`,   video:`${CDN_VIDEO}/VIDEO%202014.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Brazuca.png`],
    desc:'Solo 6 paneles en forma de estrella de mar.' },
  { year:'2018', name:'Telstar 18',          host:'Rusia 🇷🇺',
    ball:`${CDN}/balones/2018Telstar18.png`, video:`${CDN_VIDEO}/VIDEO%202018.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Telstar_18.png`,`${CDN}/vemergentes/Vemergente_Telstar_18_2.png`],
    desc:'Homenaje al Telstar original, con tecnología NFC.' },
  { year:'2022', name:'Al Rihla',            host:'Qatar 🇶🇦',
    ball:`${CDN}/balones/2022Al_Rihla.png`,  video:`${CDN_VIDEO}/VIDEO%202022.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Al_Rihla.png`,`${CDN}/vemergentes/Vemergente_Al_Rihla_2.png`],
    desc:'"El viaje" en árabe.' },
  { year:'2026', name:'Trionda',             host:'USA/MX/CAN 🇺🇸🇲🇽🇨🇦',
    ball:`${CDN}/balones/2026Trionda.png`,   video:`${CDN_VIDEO}/VIDEO%202026.mp4`,
    emergentes:[`${CDN}/vemergentes/Vemergente_Trionda.png`],
    desc:'El balón del primer Mundial de 48 equipos.' },
];

let current         = 0;
let currentRotation = 0;
let modalIndex      = 0;
let modalImages     = [];

const kickSound = new Audio('https://cdnpublicidad.milenio.com/2025/PublicidadEditorial/09.Septiembre/Mundial-2026/tiro.mp3');
kickSound.volume = 0.5;

function playKick() {
  const isMobile = window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 768;
  if (isMobile) return;
  kickSound.currentTime = 0;
  kickSound.play().catch(() => {});
}

const BALL_RADIUS_FACTOR = 1.0;

function getScaleRatio() {
  if (window.innerWidth <= 420) return 0.85;
  if (window.innerWidth <= 768) return 0.95;
  return 1;
}

function getBallSizeForDist(dist, containerRadius) {
  let sizes;
  if (window.innerWidth <= 768) {
    sizes = [120, 60, 55, 50, 45, 40, 38, 36];
  } else {
    sizes = [200, 85, 80, 75, 70, 48, 45, 40];
  }
  const size = sizes[Math.min(dist, sizes.length - 1)];
  const ratio = getScaleRatio();
  return Math.round(size * ratio);
}

function isHiddenDist(dist) {
  return dist >= 5;
}

function setVideo(mp4Url) {
  const vid = document.getElementById('centralVideo');
  vid.classList.remove('loaded');
  setTimeout(() => {
    vid.src = mp4Url;
    vid.load();
    vid.play().then(() => vid.classList.add('loaded')).catch(() => {});
  }, 150);
}

function buildWheel() {
  const wheel     = document.getElementById('wheel');
  wheel.innerHTML = '';
  const container = document.querySelector('.wheel-container');
  const radius    = container.offsetWidth / 2;
  const total     = BALLS.length;
  const containerRect = container.getBoundingClientRect();

  BALLS.forEach((ball, i) => {
    const isActive   = (i === current);
    const dist       = Math.min(Math.abs(i - current), total - Math.abs(i - current));
    const isNeighbor = dist === 1;
    const bSize      = getBallSizeForDist(dist, radius);

    const item = document.createElement('div');
    item.className     = 'ball-item' + (isActive ? ' active' : '');
    item.dataset.index = i;
    item.tabIndex      = 0; // ¡ACCESIBLE CON TAB!
    item.role          = 'button'; // Accesibilidad
    item.setAttribute('aria-label', `${ball.year} ${ball.name}`);

    const img = document.createElement('img');
    img.className    = 'bi-ball';
    img.src          = ball.ball;
    img.alt          = `${ball.year} ${ball.name}`;
    img.onerror      = () => { img.style.opacity = '.3'; };
    img.style.width  = bSize + 'px';
    img.style.height = bSize + 'px';

    item.appendChild(img);

    const angleDeg = (i / total) * 360 - 90;
    const angleRad = (angleDeg * Math.PI) / 180;
    const cx = radius + Math.cos(angleRad) * radius * BALL_RADIUS_FACTOR;
    const cy = radius + Math.sin(angleRad) * radius * BALL_RADIUS_FACTOR;

    item.style.left   = (cx - bSize / 2) + 'px';
    item.style.top    = (cy - bSize / 2) + 'px';
    item.style.width  = bSize + 'px';
    item.style.zIndex = isActive ? 25 : isNeighbor ? 8 : 10;
    item.style.pointerEvents = 'auto';

    const absX = containerRect.left + cx;
    item.style.visibility = 'visible';

    // ¡CLICK Y TOUCH!
    item.addEventListener('click', () => selectBall(i));
    item.addEventListener('touchend', (e) => {
      e.preventDefault();
      selectBall(i);
    });
    
    // ¡TECLADO! Enter o Space para activar
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectBall(i);
      }
    });
    
    wheel.appendChild(item);
  });

  wheel.style.transition = 'none';
  wheel.style.transform  = `rotate(${currentRotation}deg)`;

  document.querySelectorAll('.ball-item img.bi-ball').forEach(img => {
    img.style.transform = `rotate(${-currentRotation}deg)`;
  });

  placeYears();
}

function placeYears() {
  document.querySelectorAll('.bi-year-fixed').forEach(el => el.remove());

  const container = document.querySelector('.wheel-container');
  const radius    = container.offsetWidth / 2;
  const total     = BALLS.length;
  const containerRect = container.getBoundingClientRect();

  BALLS.forEach((ball, i) => {
    const angleDeg = (i / total) * 360 - 90 + currentRotation;
    const angleRad = (angleDeg * Math.PI) / 180;

    const isAct = (i === current);
    const dist  = Math.min(Math.abs(i - current), total - Math.abs(i - current));
    const bSz   = getBallSizeForDist(dist, radius);

    const cx = radius + Math.cos(angleRad) * radius * BALL_RADIUS_FACTOR;
    const cy = radius + Math.sin(angleRad) * radius * BALL_RADIUS_FACTOR;

    const lbl = document.createElement('span');
    lbl.className   = 'bi-year-fixed' + (isAct ? ' active' : '');
    lbl.textContent = ball.year;
    lbl.style.left  = (cx - bSz / 2) + 'px';
    lbl.style.top   = (cy + bSz * 0.2) + 'px';
    lbl.style.width = bSz + 'px';

    const absX = containerRect.left + cx;
    lbl.style.visibility = 'visible';

    lbl.addEventListener('click', () => selectBall(i));
    container.appendChild(lbl);
  });
}

function rotateWheelTo(targetIndex) {
  const total     = BALLS.length;
  const stepAngle = 360 / total;
  const offset    = 270;
  let target      = offset - targetIndex * stepAngle;
  const start     = currentRotation;

  let diff = target - start;
  while (diff > 180)  diff -= 360;
  while (diff < -180) diff += 360;
  target = start + diff;

  const duration  = 700;
  const startTime = performance.now();
  const wheel     = document.getElementById('wheel');

  function frame(now) {
    const elapsed = now - startTime;
    const t       = Math.min(elapsed / duration, 1);
    const ease    = t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2;
    currentRotation = start + (target - start) * ease;

    wheel.style.transition = 'none';
    wheel.style.transform  = `rotate(${currentRotation}deg)`;

    document.querySelectorAll('.ball-item img.bi-ball').forEach(img => {
      img.style.transform = `rotate(${-currentRotation}deg)`;
    });
    placeYears();

    if (t < 1) requestAnimationFrame(frame);
    else currentRotation = target;
  }
  requestAnimationFrame(frame);
}

function selectBall(index) {
  current = ((index % BALLS.length) + BALLS.length) % BALLS.length;
  playKick();
  rotateWheelTo(current);
  updatePanel();
  updateActiveClass();
  updateBallSizes();
  updateCounter();
}

function updateBallSizes() {
  const container = document.querySelector('.wheel-container');
  const radius = container.offsetWidth / 2;
  const total = BALLS.length;
  const isMobile = window.innerWidth <= 768;

  document.querySelectorAll('.ball-item').forEach((item, i) => {
    const isActive = (i === current);
    const bSize = isActive ? (isMobile ? 120 : 180) : 50;

    const img = item.querySelector('img.bi-ball');
    if (img) {
      img.style.width = bSize + 'px';
      img.style.height = bSize + 'px';
      img.style.transition = 'width 0.4s ease, height 0.4s ease';
    }

    // POSICIÓN: TODOS en su posición normal del carrusel
    // El activo solo cambia de TAMAÑO, no se mueve
    const angleDeg = (i / total) * 360 - 90;
    const angleRad = (angleDeg * Math.PI) / 180;
    const radiusFactor = BALL_RADIUS_FACTOR;
    const cx = radius + Math.cos(angleRad) * radius * radiusFactor;
    const cy = radius + Math.sin(angleRad) * radius * radiusFactor;

    item.style.left = (cx - bSize / 2) + 'px';
    item.style.top = (cy - bSize / 2) + 'px';
    item.style.width = bSize + 'px';
    
    item.style.zIndex = isActive ? 200 : 10;
    item.style.pointerEvents = 'auto'; // ¡TODOS CLICKEABLES!
  });
}

function updatePanel() {
  const b = BALLS[current];
  document.getElementById('panelYear').textContent = b.year;
  document.getElementById('panelName').textContent = b.name;
  document.getElementById('panelHost').textContent = b.host;
  document.getElementById('panelDesc').textContent = b.desc;
  setVideo(b.video);
  document.getElementById('centerCircle').onclick = () => abrirModal(b.emergentes);
}

function updateActiveClass() {
  document.querySelectorAll('.ball-item').forEach((el, i) => {
    el.classList.toggle('active', i === current);
  });
}

function updateCounter() {
  const el = document.getElementById('arrowCount');
  if (el) el.textContent = `${current + 1} / ${BALLS.length}`;
}

function abrirModal(imgs) {
  modalImages = imgs; modalIndex = 0;
  const container = document.getElementById('modalImgs');
  container.innerHTML = '';
  imgs.forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src;
    if (i === 0) img.classList.add('visible');
    container.appendChild(img);
  });
  const nav = document.getElementById('modalNav');
  nav.innerHTML = '';
  if (imgs.length > 1) {
    const btn = document.createElement('button');
    btn.textContent = 'SIGUIENTE'; btn.onclick = siguienteImagen;
    nav.appendChild(btn);
  }
  const close = document.createElement('button');
  close.textContent = 'CERRAR'; close.onclick = cerrarModal;
  nav.appendChild(close);
  document.getElementById('modal').classList.add('open');
}

function siguienteImagen() {
  const imgs = document.querySelectorAll('#modalImgs img');
  imgs[modalIndex].classList.remove('visible');
  modalIndex = (modalIndex + 1) % imgs.length;
  imgs[modalIndex].classList.add('visible');
}

function cerrarModal() { document.getElementById('modal').classList.remove('open'); }

let isDragging = false;
let startAngle = 0;
let startRotation = 0;

function getCenter() {
    const rect = document.querySelector('.wheel-container').getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

function initTouchEvents() {
    const container = document.querySelector('.wheel-container');
    const wheel = document.getElementById('wheel');
    let startX, startY;

    container.addEventListener('touchstart', (e) => {
        isDragging = false;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        
        const center = getCenter();
        const touch = e.touches[0];
        startAngle = Math.atan2(touch.clientY - center.y, touch.clientX - center.x) * (180 / Math.PI);
        startRotation = currentRotation;
    }, { passive: false });

    container.addEventListener('touchmove', (e) => {
        const touch = e.touches[0];
        
        if (Math.abs(touch.clientX - startX) > 5 || Math.abs(touch.clientY - startY) > 5) {
            isDragging = true;
            container.classList.add('is-dragging');
        }

        if (!isDragging) return;
        
        e.preventDefault();
        
        const center = getCenter();
        const currentAngle = Math.atan2(touch.clientY - center.y, touch.clientX - center.x) * (180 / Math.PI);
        const delta = currentAngle - startAngle;
        currentRotation = startRotation + delta;
        
        wheel.style.transform = `rotate(${currentRotation}deg)`;
        document.querySelectorAll('.ball-item img.bi-ball').forEach(img => {
            img.style.transform = `rotate(${-currentRotation}deg)`;
        });
        placeYears();
    }, { passive: false });

    container.addEventListener('touchend', (e) => {
        if (isDragging) {
            isDragging = false;
            container.classList.remove('is-dragging');
            
            const total = BALLS.length;
            const step = 360 / total;
            let normalized = ((currentRotation % 360) + 360) % 360;
            let targetIndex = Math.round((270 - normalized) / step) % total;
            if (targetIndex < 0) targetIndex += total;
            
            selectBall(targetIndex);
        }
    });
}

function init() {
  buildWheel();
  rotateWheelTo(current);
  updatePanel();
  updateCounter();
  initTouchEvents();

  document.getElementById('prevBtn') && document.getElementById('prevBtn').addEventListener('click', () => selectBall(current - 1));
  document.getElementById('nextBtn') && document.getElementById('nextBtn').addEventListener('click', () => selectBall(current + 1));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  selectBall(current - 1);
    if (e.key === 'ArrowRight') selectBall(current + 1);
  });

  document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal')) cerrarModal();
  });

  window.addEventListener('resize', () => {
    buildWheel();
    updateActiveClass();
    placeYears();
  });
}

document.addEventListener('DOMContentLoaded', init);