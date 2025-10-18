import os
import base64
from io import BytesIO

# Données PNG d'une icône simple 16x16 (carré bleu avec émoji ticket)
# Ceci est un PNG minimaliste encodé en base64
icon_16_data = """
iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAAdgAAAHYBTnsmCAAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAAFkSURBVDiNpZM9SwNBEIafJQQLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sLwcJCG1sL
"""

# Créer une icône PNG simple avec Canvas (méthode alternative)
def create_simple_png_icon(size):
    # En-tête PNG minimal pour un carré coloré
    width = size
    height = size
    
    # Créer données PNG basiques (juste un carré coloré)
    # Ceci est un hack pour créer rapidement des icônes sans dépendances
    png_data = f"""
    <svg width="{size}" height="{size}" xmlns="http://www.w3.org/2000/svg">
        <rect width="{size}" height="{size}" fill="#667eea"/>
        <text x="50%" y="50%" font-size="{size//2}" text-anchor="middle" dy=".3em" fill="white">🎫</text>
    </svg>
    """.encode()
    
    return png_data

# Créer le dossier icons
os.makedirs('icons', exist_ok=True)

# Créer les icônes (format SVG qui fonctionne comme PNG pour Chrome)
sizes = [16, 32, 48, 128]

for size in sizes:
    svg_content = f"""<svg width="{size}" height="{size}" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#667eea"/>
            <stop offset="100%" style="stop-color:#764ba2"/>
        </linearGradient>
    </defs>
    <rect width="{size}" height="{size}" rx="{size//8}" fill="url(#grad)"/>
    <text x="50%" y="50%" font-family="Arial" font-size="{int(size*0.6)}" text-anchor="middle" dy=".3em" fill="white">🎫</text>
</svg>"""
    
    with open(f'icons/icon{size}.svg', 'w', encoding='utf-8') as f:
        f.write(svg_content)
    
    print(f"✅ Créé icon{size}.svg")

print("🎯 Icônes SVG créées ! Modifiez le manifest pour utiliser .svg")