# Science explorers — UI strings for translation

New visible English strings added by the Grade 6–8 science explorers
(`static/js/explorers/s-*.js`, mapped in `_build/courses/explorers_sci.py`).
Every string below is passed through `window.T` (via `api.T`) at runtime. Add these keys to the i18n dictionaries (English text → translation).
Numbers and units are added in code (e.g. `20 N`, `1.5 m/s`), so they are not part of the keys. Month names come from `toLocaleDateString` and are already localised by the browser.

## Shared by all science explorers

- Pause
- Play
- Try this:
- What did you notice?

## s-energy-pyramid

- Energy flows up a food chain. At each step only part of the energy is passed on. The rest leaves as heat.
- An energy pyramid from grass at the bottom to a hawk at the top, drawn to scale.
- Add the hawk (5 levels). With 10% passed on, how much energy must the grass capture so the hawk gets at least 10 kJ?
- Each level kept only about one tenth of the energy from the level below. The other 90% was used for living and lost as heat. So there is much less energy at the top, which is why there are few top predators and food chains are short.
- Grass
- producer
- Grasshopper
- primary consumer
- Frog
- secondary consumer
- Snake
- tertiary consumer
- Hawk
- top predator
- ☀️ energy from sunlight, captured by plants
- kJ heat
- The hawk survives! The grass needs 100 000 kJ — ten thousand times more.
- Energy captured by the grass
- Energy passed on at each step
- Levels in the food chain
- 5 (add hawk)
- Energy reaching the top
- Share of the grass energy
- Lost as heat on the way

## s-fma-cart

- Set the push, the friction and the mass of the cart. Press Go and watch the forces, the speed and the dots on the tape.
- A force diagram above a cart on a 12 metre track with a ticker tape.
- Load the cart to 5 kg. Then set the forces so it speeds up at exactly 2 m/s² and press Go.
- More net force gave more acceleration; more mass gave less (a = F ÷ m). When the forces were balanced the cart did not speed up or slow down: it stayed still or kept the same speed. The dots spread out more and more while it was speeding up.
- Push
- Friction
- Mass of cart
- Stop pushing
- Step 0.2 s
- Reset
- Go
- Net force
- Acceleration
- Speed
- Time
- push
- friction
- Balanced: constant speed
- Balanced: stays still
- Unbalanced: speeding up →
- Unbalanced: slowing down
- 2 m/s²! Net force 10 N ÷ 5 kg = 2 m/s².

## s-heat-flow

- Reset
- Two copper blocks are joined by a bar. Set their sizes and temperatures, choose the bar, then press Start.
- Two blocks joined by a bar, with a graph of both temperatures over time.
- Join a small 90 °C block to a big 20 °C block with a copper bar. Run it until both match. Is the final temperature closer to 90 or to 20?
- Heat always flowed from the hotter block to the colder one, and it stopped when both had the same temperature. The big block changed less because its energy is shared between more particles. Metals carried heat quickly; wood is an insulator and barely let any through.
- Copper
- Aluminium
- Steel
- Wood
- time (minutes)
- Left block starts at
- Right block starts at
- Small 1 kg
- Big 4 kg
- Left block
- Right block
- Bar material
- Start
- Heat flow
- Energy moved
- Equilibrium! The big block changed temperature the least.
- No heat flow: same temperature
- Heat flows →
- ← Heat flows

## s-kinetic-energy

- Speed
- Change the mass and the speed of the car. Pin points on the graph to compare their kinetic energy.
- A car on a road above a graph of kinetic energy.
- Pin the kinetic energy at 10 m/s, then at 20 m/s (same mass). How many times bigger is it?
- Doubling the mass doubled the kinetic energy (a straight line). Doubling the speed made it four times bigger (a curve), because KE = ½ × m × v². That is why a small increase in speed makes crashes much more dangerous.
- kinetic energy
- Mass
- Graph across the bottom
- Pin this point
- Clear pins
- Kinetic energy
- Compared with your first pin
- Yes! Twice the speed gives four times the kinetic energy.
- Not quite. Pin both points and compare the numbers.
- speed (m/s)
- mass fixed at
- mass (kg)
- speed fixed at

## s-mass-balance

- Reset
- Choose how many hydrogen (H₂) and oxygen (O₂) molecules go in the flask, then make a spark. Watch the atoms and the scale.
- A flask of hydrogen and oxygen molecules on a digital scale.
- Find amounts where nothing is left over after the reaction. Keep the lid on and check the scale.
- The atoms were rearranged into new molecules, but no atoms were made or destroyed, so the mass stayed the same. With the lid off, gas escaped and the scale went down. The atoms were not gone; they were in the air.
- escaped into the air
- atoms
- start
- flask
- air
- reactions
- Not enough to react
- Nothing left over, and not one atom of mass was lost!
- Hydrogen molecules (H₂)
- Oxygen molecules (O₂)
- Lid
- Lid on (closed)
- Lid off (open)
- Spark!
- Mass at start
- Mass on scale now
- Molecules in the flask
- Atom masses: H = 1 u, O = 16 u (u = atomic mass unit).

## s-moth-selection

- Reset
- You are a hungry bird. Tap the moths you can spot. The survivors have babies that look like them. Change the bark with pollution.
- Light and dark moths resting on tree bark, with a graph of the share of dark moths over generations.
- Make the bark sooty and run generations until more than 80% of the moths are dark.
- No moth changed colour during its life. Birds caught the moths that stood out, so the survivors passed on their colour and it became more common each generation. The population changed, not the individuals. When the air was clean again, the light moths came back.
- generations →
- % dark moths
- Over 80% dark! The sooty bark hid the dark moths, so they survived and passed on their colour.
- Air pollution (soot on the bark)
- Clean
- Sooty
- Birds hunt for you
- Run 5 generations
- Generation
- Dark moths
- Caught this round

## s-particle-heater

- Turn the heater up or down. Watch the particles and the heating curve at the same time.
- A beaker of water particles beside a graph of temperature against energy added.
- Heat the ice until it is all steam. Watch the thermometer while it melts and while it boils.
- The temperature stayed flat at 0 °C and at 100 °C. During a change of state the energy pulls particles apart instead of speeding them up. Boiling needed far more energy than melting.
- Solid (ice)
- Melting
- Liquid (water)
- Boiling
- Gas (steam)
- Energy added →
- melting
- boiling
- Temperature
- State
- Energy added
- Cooling
- Heating
- Off
- Heater (per gram of water)
- Remove energy
- Add energy
- All steam! You saw both flat parts of the curve.

## s-photosynthesis

- A plant needs light, carbon dioxide and water to make glucose. Change each one and watch how fast the plant works.
- A potted plant in sunlight with three gauges for light, carbon dioxide and water.
- The plant is working slowly. Find what is holding it back, then get it to 100% of its top speed.
- The input in shortest supply (the limiting factor) set the speed. Raising an input that was not limiting changed nothing. For every 1 glucose made, the plant used 6 CO₂ and 6 H₂O and released 6 O₂.
- Light
- Water
- % of what it needs
- LIMITING
- CO₂ in
- O₂ out
- Carbon dioxide
- Water in soil
- Rate
- Limiting factor
- Glucose made
- O₂ released
- Normal air has about 420 ppm of CO₂.
- of top speed
- None: all inputs are enough
- Top speed! No input is limiting now.

## s-plate-boundary

- Reset
- Time
- Choose how the plates move and what kind of crust each plate has. Then run time forward and watch the boundary change.
- A cross-section of two tectonic plates meeting at a boundary.
- Build the Himalayas: make tall mountains with no volcanoes at all.
- Plates moving apart made new crust (a ridge or a rift valley). Plates pushing together made trenches and volcanoes when ocean crust sank, or crumpled mountains when two continents met. Plates sliding past made earthquakes but no new crust. Earthquakes happened at every kind of boundary.
- sea level
- mantle
- Seen from above
- road
- Boundary
- What forms
- Real example
- Plates moved
- Rift valley, new crust
- Mid-ocean ridge, new sea floor
- East African Rift
- Mid-Atlantic Ridge, Iceland
- Fold mountains, no volcanoes
- Trench + volcanic islands
- Trench + volcanoes on land
- Himalayas
- Japan, Mariana Trench
- Andes
- Faults, earthquakes, no new crust
- San Andreas Fault
- Divergent
- Convergent
- Transform
- each
- Himalayas built — continents crumple but do not sink, so no volcanoes.
- Plates move
- Apart ← →
- Together → ←
- Sideways ↑↓
- Left plate
- Ocean
- Continent
- Right plate
- million years

## s-predator-prey

- Reset
- Rabbits eat grass and foxes eat rabbits. Press Play and watch both populations change over the years.
- A meadow with rabbits and foxes above a graph of both populations over time.
- Run the model and watch the graph. Wait for a rabbit peak followed by a fox peak.
- Fox numbers rose after rabbit numbers (more food), then rabbits fell (more were eaten), then foxes fell (less food). The cycle repeated, with the fox peaks lagging behind the rabbit peaks. More grass made the swings bigger.
- years
- rabbits (left)
- foxes (right)
- Spotted it! The fox peak came after the rabbit peak.
- Rabbits at start
- Foxes at start
- Grass (rabbits it can feed)
- Disease: half the foxes die
- Year
- Rabbits
- Foxes
- In the meadow: 1 rabbit picture = 10 rabbits, 1 fox picture = 2 foxes.

## s-punnett

- Click a parent's letters to change its alleles. The Punnett square shows every possible offspring. Then breed some real (random) offspring.
- A Punnett square with pea plant offspring and a tally of random offspring.
- Choose parents that give a 50% chance of the recessive look (white flowers or wrinkled seeds).
- Each box in the square is one equally likely combination, so the square gives probabilities. With only a few offspring the real counts wobbled away from the expected ratio, but with 100 offspring they came close.
- purple flowers
- white flowers
- round seeds
- wrinkled seeds
- Parent 1
- Parent 2
- each box = 25% chance
- Expected
- Your offspring
- Press a Breed button
- Trait (pea plants)
- Flower colour: P purple, p white
- Seed shape: R round, r wrinkled
- Breed
- Clear
- Genotypes
- Looks (phenotypes)
- allele
- 50%! A hybrid crossed with a recessive parent gives a 1 : 1 ratio.

## s-seasons

- Drag Earth around its orbit or use the date slider. Pick a latitude and see how high the noon Sun climbs and how long the day lasts.
- Earth orbiting the Sun with a tilted axis, beside a view of the noon Sun from the ground.
- Move to 35° S (like Sydney or Cape Town). Find the date when the noon Sun is highest there.
- In summer the noon Sun is higher, so sunlight is concentrated on a smaller area, and the days are longer. The two hemispheres have opposite seasons. With 0° tilt every date looked the same, so the tilt causes the seasons, not the distance. Earth is actually closest to the Sun in early January.
- Earth position in its orbit
- N
- S
- No seasons
- Spring
- Summer
- Autumn
- Winter
- Noon at
- daylight
- night
- The Sun stays below the horizon
- sunlight spread
- below horizon
- million km
- December! When it is summer in the south, the noon Sun is highest there.
- Date
- Latitude
- Tilt of Earth's axis
- Noon Sun height
- Day length
- Season here
- Distance from Sun

## s-water-cycle

- Ocean
- Press a process to move water. Each one is powered by the Sun ☀️ or by gravity ⬇️. Follow Drip, the droplet with a face.
- A landscape with the sea, a mountain, a tree, a cloud and groundwater. Water moves between them.
- Take Drip on a full trip: from the ocean, up into a cloud, down onto the land, and back to the ocean.
- The Sun powered the steps that lifted water up (evaporation and transpiration). Gravity powered the steps that brought it down (precipitation, runoff and groundwater flow). The total amount of water never changed — it just moved between stores.
- Water vapour
- Cloud
- Land
- Groundwater
- Evaporation
- Transpiration
- Condensation
- Precipitation
- Runoff
- Infiltration
- Groundwater flow
- the Sun
- cooling (air rises and cools)
- gravity
- Drip is in
- Powered by
- Total water
- Drip made it all the way round!
- drops (never changes)

## s-wave-builder

- Shake the end of a rope to send a wave along it. Change the amplitude and the frequency. Watch the red bead.
- A wave travelling along a 3 metre rope made of beads.
- On the light rope, make waves with a wavelength of exactly 0.5 m.
- A higher frequency squeezed the waves closer together (shorter wavelength), but the speed stayed the same, because speed = frequency × wavelength. The red bead only moved up and down: the wave carried energy along the rope, not the rope itself.
- Amplitude
- Frequency
- Rope
- Light rope: 2 m/s
- Heavy rope: 1 m/s
- Step
- Wavelength
- Wave speed
- wave front →
- waves per second
- λ = 0.5 m! 4 Hz × 0.5 m = 2 m/s.
