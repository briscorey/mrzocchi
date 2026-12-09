# Virtual labs per unit: LearnLattice slugs, plus Mr Zocchi's own labs (path starting with /learn/)
LL = {
 "G6_U1": ["heart-rate", "microscope"],
 "G6_U2": ["separating-mixtures", "chromatography", "density", "dissolving", "water-filter"],
 "G6_U3": ["friction", "ramp", "newtons-second-law", "planet-weight", "spring"],
 "G6_U4": ["moon-phases", "planet-weight"],
 "G7_U1": ["natural-selection", "quadrats"],
 "G7_U2": ["conservation-of-mass", "crystals", "exo-endo", "rusting", "flame-tests"],
 "G7_U3": ["circuits", "electromagnet", "resistance"],
 "G7_U4": ["fuels", "insulation"],
 "G8_U1": ["microscope", "photosynthesis", "yeast", "osmosis", "diffusion", "enzymes"],
 "G8_U2": ["heating-curve", "diffusion", "gas-pressure", "dissolving"],
 "G8_U3": ["refraction", "sound-waves"],
 "G8_U4": [],
}
# own labs: (unit, path, emoji, title, question) — filled in as they are built
import sys
sys.path.insert(0, __import__('os').path.dirname(__file__))
from gen_labs import build_all
OWN = build_all()
