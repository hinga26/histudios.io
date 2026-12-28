// The globe on the main page. It turns as the visitor scrolls.
// Day and night on the globe are the real ones right now.
// LAND lists which points of a 9,000-point spiral around the globe fall on land,
// stored as the gap from the previous one. Map data: Natural Earth (public domain).
const LAND = "14 3 5 8 5 3 5 5 3 3 2 5 3 5 3 5 8 3 2 8 8 1 1 b 1 3 4 5 5 3 1 c 1 4 3 1 c 1 1 7 4 1 4 1 2 1 1 4 3 1 3 1 3 1 3 1 1 4 3 1 3 1 3 2 1 2 4 1 3 1 3 1 1 1 3 1 2 1 3 2 3 2 1 2 2 1 2 1 2 1 1 1 2 3 2 1 2 1 2 2 1 2 2 1 2 3 2 1 2 1 1 1 2 3 2 1 2 3 2 1 2 2 1 2 3 2 1 2 3 2 1 2 2 1 2 3 2 1 2 3 2 3 2 1 2 1 2 2 1 2 2 1 2 1 1 2 1 2 1 1 3 1 1 1 1 1 1 1 1 1 1 1 1 1 1 2 1 1 3 1 2 2 1 2 1 1 2 1 1 2 2 1 2 1 1 1 2 1 2 2 3 1 1 1 1 1 1 2 1 1 1 1 1 1 2 2 3 1 1 1 2 1 2 1 1 3 1 1 1 1 1 1 2 1 1 1 2 1 2 2 3 1 2 2 1 2 1 1 2 1 1 1 1 2 1 2 1 1 1 2 1 2 2 3 1 1 1 1 1 1 2 1 1 3 1 2 2 3 1 4 3 1 1 3 1 1 1 1 1 1 2 1 1 3 3 2 3 1 1 1 2 3 1 1 3 1 4 3 1 1 3 3 2 3 1 1 2 1 1 2 1 1 3 3 2 3 1 2 1 1 3 1 1 3 1 4 3 1 1 3 2 1 2 3 1 1 2 1 1 2 1 1 3 5 3 1 1 1 1 1 3 1 1 3 1 3 1 1 2 1 1 3 3 2 3 1 2 1 1 3 1 1 3 1 4 3 1 1 3 3 1 1 3 1 3 1 3 1 1 3 4 1 3 1 1 1 1 1 3 1 1 3 1 1 2 1 3 1 1 3 3 1 1 3 1 1 2 1 3 1 1 3 5 3 1 1 2 1 2 1 1 1 3 1 1 2 1 3 1 1 3 2 1 1 1 3 1 1 1 1 1 3 1 1 3 2 2 1 3 1 1 2 1 3 1 1 3 1 1 2 1 3 1 1 3 3 1 1 3 1 1 2 1 3 1 1 3 1 1 2 1 3 1 1 3 2 1 1 1 3 1 1 2 1 3 1 1 3 2 1 1 1 3 1 1 3 3 1 1 3 1 1 2 1 3 1 1 3 2 1 1 1 3 1 1 3 3 1 1 3 2 2 1 3 1 1 2 1 3 1 1 3 1 1 2 1 3 1 1 3 2 2 1 3 1 1 3 3 1 1 3 2 2 1 3 1 1 2 1 2 1 1 1 3 1 1 2 1 3 1 1 3 2 2 1 3 1 1 3 3 1 1 3 1 1 2 1 3 1 1 3 2 2 1 3 1 1 3 3 1 1 3 2 2 1 3 1 1 3 3 1 4 1 1 2 1 3 1 4 2 2 1 3 1 1 2 1 3 1 1 3 2 2 1 3 1 4 2 2 4 1 1 3 3 1 1 3 2 2 1 3 1 1 3 3 1 4 1 1 2 1 3 1 4 2 2 1 3 1 1 3 3 1 1 3 2 2 1 3 1 4 4 4 1 1 3 3 1 4 2 1 1 1 3 1 1 3 2 1 1 1 3 1 1 2 1 3 1 4 2 2 1 3 1 1 3 3 1 4 2 2 1 3 1 4 2 2 4 1 4 3 1 4 4 1 3 1 1 3 2 1 1 1 3 4 1 3 1 4 2 2 4 1 1 3 3 1 4 4 1 3 1 1 3 2 2 1 3 1 1 3 3 1 1 3 4 1 3 1 1 3 3 1 1 3 4 1 3 1 1 3 2 2 4 1 4 3 1 1 3 4 1 3 1 4 2 2 1 3 5 3 1 1 3 4 4 1 4 3 1 1 3 4 1 3 1 1 3 2 2 1 3 1 1 3 4 1 3 3 1 1 3 1 1 3 3 1 1 3 5 3 1 1 3 2 2 4 1 4 4 1 3 4 1 3 1 4 2 2 1 3 5 3 1 1 3 3 1 1 3 1 4 3 1 1 3 2 3 3 1 4 4 1 3 1 4 4 1 3 2 2 1 3 1 4 4 1 3 5 3 1 4 2 1 1 1 3 1 4 4 1 3 2 2 1 3 1 4 2 1 1 1 3 5 4 4 2 2 1 3 1 4 4 1 3 5 3 1 4 2 1 1 1 3 5 4 1 3 2 2 1 3 1 4 2 1 1 1 3 5 3 1 4 2 2 1 3 1 4 4 1 3 2 3 3 1 4 2 2 1 3 5 3 1 1 3 2 2 1 3 1 4 2 2 1 3 2 3 3 1 4 2 2 1 3 5 4 1 3 2 3 3 1 1 3 2 2 1 3 2 3 3 1 1 3 2 2 1 3 1 1 3 4 1 3 2 3 3 1 1 3 2 2 1 3 2 3 4 1 3 2 3 3 1 1 3 2 2 1 3 2 3 3 1 1 3 2 3 3 2 3 4 1 3 2 3 3 1 1 3 2 3 3 2 3 3 1 1 3 2 2 1 3 2 3 2 3 3 2 3 3 1 1 3 2 6 2 3 4 1 3 2 3 3 2 3 2 3 3 2 3 3 1 4 2 3 3 2 3 2 3 3 2 3 3 1 1 3 2 3 3 2 3 4 1 3 2 2 4 2 3 2 3 3 2 3 3 1 1 3 2 6 2 3 2 2 1 3 2 3 3 2 3 2 3 3 2 3 4 4 2 6 2 3 2 3 3 2 6 1 1 3 2 3 3 2 3 2 2 1 3 2 6 2 3 2 3 3 2 6 1 1 3 2 3 3 2 3 2 3 3 2 6 2 3 2 3 3 2 3 3 1 4 2 3 3 2 3 2 3 3 2 6 1 1 3 2 3 3 2 3 2 2 6 3 3 2 3 2 3 3 2 7 1 3 2 3 3 2 3 2 3 3 2 8 3 2 3 3 2 5 2 6 3 5 3 2 3 3 2 7 1 3 2 3 3 2 5 2 1 3 2 2 6 3 2 2 1 3 2 7 1 5 3 5 3 2 3 3 2 8 3 2 3 3 2 5 2 6 8 3 2 3 3 2 2 5 1 5 3 5 3 2 2 6 8 3 2 2 1 3 2 2 3 1 1 1 5 3 5 3 2 2 1 3 2 8 5 3 3 2 5 2 6 8 3 2 2 1 3 2 8 5 3 5 3 2 2 4 2 8 5 3 3 2 5 3 5 8 3 2 2 1 3 2 8 5 2 4 2 5 8 8 5 2 1 3 2 5 1 2 5 6 2 3 2 3 5 8 5 2 4 2 5 3 5 8 3 2 2 1 3 2 8 5 2 4 2 5 3 5 8 5 2 4 2 5 3 5 8 3 2 3 5 8 5 2 4 2 5 3 5 8 3 2 6 2 8 5 6 2 5 3 5 8 5 3 3 2 5 1 2 5 8 3 2 8 2 6 5 2 4 2 5 3 5 8 5 3 5 2 6 5 8 2 1 2 3 5 2 6 5 8 2 3 3 5 8 5 3 5 2 6 5 2 6 2 3 3 5 2 6 5 3 5 2 6 5 2 6 2 1 2 3 5 2 6 5 8 2 3 1 2 5 2 6 3 2 3 3 2 2 6 5 8 2 3 3 5 2 6 5 8 2 6 5 8 2 3 3 5 2 6 5 8 2 6 5 2 6 2 3 6 2 2 6 d 2 3 3 3 2 2 4 2 2 b 2 6 5 8 2 6 5 2 6 d 2 6 5 2 4 2 2 9 2 2 6 d 2 6 3 2 2 6 2 b 2 6 7 4 2 2 b 2 6 d 2 6 5 2 4 2 2 9 2 2 6 7 4 2 2 9 2 2 6 2 b 2 6 7 4 2 2 9 2 2 4 2 b 2 2 b 2 4 2 2 b 2 6 7 4 2 2 9 2 2 6 2 b 2 b 2 4 2 2 9 2 2 6 2 5 4 2 2 b 2 6 2 b 2 6 7 4 2 2 4 5 2 2 4 2 2 b 2 b 2 6 2 4 5 2 2 6 2 5 4 2 2 b 1 1 4 2 2 4 7 2 8 5 4 2 2 4 7 2 4 2 2 4 1 6 2 8 3 2 6 2 4 5 2 2 8 4 1 6 2 8 3 2 6 2 4 7 2 8 4 1 6 2 b 2 6 2 4 1 6 2 8 3 2 6 2 4 5 2 2 8 4 1 6 2 8 3 2 6 2 4 5 2 2 8 5 6 2 b 2 8 5 4 2 2 8 3 2 6 2 b 2 8 4 1 6 2 b 2 6 2 4 7 2 8 3 2 6 2 b 2 8 5 6 2 8 3 2 6 2 b 2 8 5 6 2 b 2 6 2 b 2 8 3 2 6 2 b 2 8 5 6 2 b 2 6 2 4 7 2 8 5 6 2 b 2 6 2 b 2 4 7 2 6 2 b 2 8 5 6 2 4 7 2 6 2 4 7 2 4 4 3 2 6 2 b 2 4 4 b 2 4 2 5 2 6 2 b 2 4 4 5 6 2 b 2 4 2 2 4 7 2 4 2 5 2 6 2 b 2 4 4 b 2 4 7 2 4 2 2 4 7 2 4 2 2 3 8 2 4 7 2 4 3 1 4 7 2 4 2 5 2 6 2 4 7 2 4 4 b 2 4 7 2 4 4 4 7 2 4 2 5 8 2 4 7 2 4 4 4 7 2 4 7 2 4 4 4 7 2 4 2 2 b 2 4 7 2 4 4 4 7 1 1 4 2 5 2 4 2 2 4 7 2 4 4 4 5 2 2 4 7 2 4 4 4 7 2 4 2 b 2 2 4 7 2 4 4 4 7 2 4 7 2 4 4 4 7 2 4 2 6 5 2 2 4 7 2 4 8 7 2 4 2 6 5 2 2 4 7 2 4 8 5 2 2 4 7 2 4 8 7 2 4 8 5 4 4 7 2 4 8 7 2 4 7 1 1 4 4 4 7 2 4 8 5 2 2 4 7 2 4 8 7 2 4 8 5 4 4 7 2 4 8 7 2 4 7 2 4 8 7 2 4 8 5 4 4 7 2 4 8 7 2 4 8 1 4 4 4 7 2 4 8 5 2 2 4 7 2 4 8 7 2 4 8 5 4 4 7 2 4 8 7 2 4 9 4 8 7 2 c 5 4 4 7 2 4 8 7 2 d 4 8 7 2 c 9 d c 9 c 5 8 9 c 9 d c 9 c m c 9 d l c m c 9 d l 7 r l y y x m 7 r l y 7 1c y 7 1c y l y 1j y 1j 24 d 1j";

(() => {
  const section = document.querySelector('.world');
  const canvas = section && section.querySelector('canvas');
  const ctx = canvas && canvas.getContext('2d');
  if (!ctx) return;

  const RAD = Math.PI / 180;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const point = (lat, lon) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];

  let index = 0;
  const land = LAND.split(' ').map(gap => {
    index += parseInt(gap, 36);
    return point(Math.asin(1 - 2 * (index + .5) / 9000) / RAD, (index * 137.50776405) % 360 - 180);
  });

  // Where the sun is right now, so one side of the globe is always awake
  const now = new Date();
  const day = (now - Date.UTC(now.getUTCFullYear(), 0, 0)) / 864e5;
  const sun = point(-23.44 * Math.cos((day + 10) * 2 * Math.PI / 365), (12 - now.getUTCHours() - now.getUTCMinutes() / 60) * 15);
  const lit = spot => spot[0] * sun[0] + spot[1] * sun[1] + spot[2] * sun[2];
  const cities = [[40.7, -74], [34, -118], [41.9, -87.6], [19.4, -99], [25.8, -80], [43.7, -79], [-23.5, -46.6], [-34.6, -58], [4.7, -74], [51.5, 0], [48.9, 2], [50, 14], [40.4, -4], [41, 29], [31.9, 35.9], [30, 31], [6.5, 3], [-26, 28], [-1.3, 37], [25, 55], [19, 73], [28.6, 77], [13.7, 100], [1.3, 104], [-6, 107], [14.6, 121], [22.3, 114], [31, 121], [37.5, 127], [35.7, 140], [-34, 151], [-37.8, 145]].map(([lat, lon]) => point(lat, lon)).filter(spot => lit(spot) < 0);

  // One light on each of the six continents, joined to London
  const home = point(51.5, 0);
  const lights = [[40, -90], [-15, -55], [2, 25], [28, 90], [-28, 140], [47, 25]].map(([lat, lon]) => point(lat, lon));
  const arcs = lights.map(end => {
    const angle = Math.acos(home[0] * end[0] + home[1] * end[1] + home[2] * end[2]);
    return Array.from({ length: 49 }, (_, i) => {
      const t = i / 48, a = Math.sin((1 - t) * angle) / Math.sin(angle), b = Math.sin(t * angle) / Math.sin(angle);
      const lift = 1 + Math.sin(t * Math.PI) * angle * .09;
      return [0, 1, 2].map(k => (home[k] * a + end[k] * b) * lift);
    });
  });

  let width, height, radius, seen = false, turn = null;

  const size = () => {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    radius = Math.min(width, height) * .41;
  };

  const progress = () => {
    const box = section.getBoundingClientRect();
    return Math.min(1, Math.max(0, (innerHeight - box.top) / box.height));
  };

  const draw = time => {
    const p = still ? .6 : progress();
    const target = -130 + p * 260;
    turn = turn === null || still ? target : turn + (target - turn) * .09;
    const spin = -(turn + (still ? 0 : time / 700 % 360)) * RAD, tilt = 16 * RAD;
    const cs = Math.cos(spin), ss = Math.sin(spin), ct = Math.cos(tilt), st = Math.sin(tilt);
    const r = radius * (.82 + .18 * Math.min(1, p * 2));
    const place = ([x, y, z]) => {
      const a = x * cs + z * ss, b = z * cs - x * ss;
      return [width / 2 + a * r, height / 2 - (y * ct - b * st) * r, y * st + b * ct];
    };

    ctx.clearRect(0, 0, width, height);
    const noon = place(sun), away = noon[2] > 0 ? 1 : 1 / Math.max(.2, Math.hypot(noon[0] - width / 2, noon[1] - height / 2) / r);
    const gx = width / 2 + (noon[0] - width / 2) * away, gy = height / 2 + (noon[1] - height / 2) * away;
    const glow = ctx.createRadialGradient(gx, gy, r * .05, gx, gy, r * 1.7);
    glow.addColorStop(0, noon[2] > 0 ? '#2b4576' : '#1c3059');
    glow.addColorStop(1, '#0a142b');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(width / 2, height / 2, r, 0, 7);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(239,230,210,.28)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#efe6d2';
    const dot = Math.max(1, r / 210);
    for (const spot of land) {
      const [x, y, z] = place(spot);
      if (z < 0) continue;
      ctx.globalAlpha = (.25 + z * .75) * (.26 + .74 * Math.min(1, Math.max(0, lit(spot) * 2.5 + .4)));
      ctx.fillRect(x - dot, y - dot, dot * 2, dot * 2);
    }

    // Cities with their lights on, wherever it's night
    for (const city of cities) {
      const [x, y, z] = place(city);
      if (z < .05) continue;
      ctx.globalAlpha = z * .22;
      ctx.beginPath();
      ctx.arc(x, y, dot * 5, 0, 7);
      ctx.fill();
      ctx.globalAlpha = Math.min(1, z * 1.6);
      ctx.beginPath();
      ctx.arc(x, y, dot * 1.5, 0, 7);
      ctx.fill();
    }

    // The lines reach out as you scroll, then a candle or a play button travels along each
    const reach = Math.min(1, Math.max(0, (p - .2) / .35));
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = 'rgba(239,230,210,.6)';
    arcs.forEach((arc, n) => {
      const path = arc.map(place);
      const last = Math.round(48 * Math.min(1, Math.max(0, reach * 1.6 - n * .1)));
      for (let i = 1; i <= last; i++) {
        const z = Math.min(path[i][2], path[i - 1][2]);
        if (z < -.1) continue;
        ctx.globalAlpha = Math.min(1, (z + .1) * 3);
        ctx.beginPath();
        ctx.moveTo(path[i - 1][0], path[i - 1][1]);
        ctx.lineTo(path[i][0], path[i][1]);
        ctx.stroke();
      }
      if (last < 48) return;
      const go = still ? .55 : (time / 5200 + n * .37) % 1;
      const spot = path[Math.round(go * 48)];
      if (spot[2] < 0) return;
      const [x, y] = spot, s = Math.max(5, r / 48);
      ctx.globalAlpha = Math.min(1, Math.sin(go * Math.PI) * 3) * Math.min(1, spot[2] * 5);
      ctx.beginPath();
      if (n % 2) {
        ctx.moveTo(x - s * .7, y - s);
        ctx.lineTo(x + s, y);
        ctx.lineTo(x - s * .7, y + s);
      } else {
        ctx.rect(x - s * .5, y - s * .8, s, s * 1.6);
        ctx.rect(x - .75, y - s * 1.6, 1.5, s * 3.2);
      }
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (seen && !still) requestAnimationFrame(draw);
  };

  size();
  addEventListener('resize', () => { size(); if (still || !seen) draw(0); });
  if (still) return draw(0);
  new IntersectionObserver(([entry]) => {
    const was = seen;
    seen = entry.isIntersecting;
    if (seen && !was) requestAnimationFrame(draw);
  }).observe(section);
})();
