const fs = require('fs');
const path = require('path');

// Créer le dossier icons s'il n'existe pas
const iconsDir = path.join(__dirname, 'icons');
if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir);
}

// Fonction pour créer une icône SVG simple
function createIconSVG(size, emoji = '🎫') {
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${size/8}" fill="url(#grad1)" />
  <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="${size * 0.6}" text-anchor="middle" dominant-baseline="central" fill="white">🎫</text>
</svg>`;
}

// Créer les icônes de différentes tailles
const sizes = [16, 32, 48, 128];

sizes.forEach(size => {
    const svgContent = createIconSVG(size);
    const svgPath = path.join(iconsDir, `icon${size}.svg`);
    fs.writeFileSync(svgPath, svgContent);
    console.log(`✅ Créé icon${size}.svg`);
});

console.log('🎯 Toutes les icônes SVG ont été créées !');
console.log('📝 Modifiez le manifest.json pour utiliser les fichiers .svg au lieu de .png');