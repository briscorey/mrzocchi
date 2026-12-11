# Grade 8 maths explorers — UI strings for translation

New visible English strings used by `static/js/explorers/m8-*.js` (all passed through `window.T` via `api.T`).
Add these keys to the i18n dictionaries (English text → translation). `{0}`, `{1}`, `{2}` are placeholders filled in
by the script after translation (numbers, names or small bits of HTML) — keep them in the translated text.
Maths notation (equations, coordinates, numbers, units like cm³) is built in code and is not translated.
Strings marked (aria) are read by screen readers only.

## Shared helpers (m8-kit.js)

- Try this:
- Check
- What did you notice?
- Yes! Challenge complete.
- Not yet — keep trying.

## m8-dilation

- Dilation from the origin on a coordinate grid (aria)
- Scale factor
- Drag the slider or the white handle
- Lengths and angles
- Scale factor handle (aria)
- Use arrow keys to change it. (aria)
- k > 1: the image is an enlargement
- 0 < k < 1: the image is a reduction
- k = 1: the image is the same size
- Angle at A
- same!
- Find the scale factor that sends C to the gold star at (1.5, 4.5).
- C′ is at ({0}, {1}). Which k makes 1 × k = 1.5?
- Each image point is k times as far from O, on the same ray. Lengths are multiplied by k, but angles do not change, so the triangles are similar.

## m8-distance

- Two points on a grid joined by a right triangle (aria)
- Distance from P to Q
- Drag P and Q. The legs of the right triangle are the horizontal and vertical differences.
- Use arrow keys to move. (aria)
- units
- across
- up
- Place P and Q exactly 10 units apart, but NOT on the same horizontal or vertical line.
- That is along a grid line. Make a slanted distance of 10!
- The distance is √{0}. You need d² = 100. Which two squares add to 100?
- Distance on a grid is just Pythagoras: the legs are the across and up differences. 6² + 8² = 36 + 64 = 100, so d = 10.

## m8-function

- Points on a grid with a vertical line (aria)
- x (input)
- y (output)
- Vertical line. Use left and right arrows to slide it.
- Function machine
- Mapping diagram
- Mapping diagram from inputs to outputs (aria)
- Sweep the vertical line
- Point (aria)
- Not a function
- Input {0} has {1} outputs: {2}.
- This is a function
- Every input has exactly one output.
- input
- rule
- no output
- Move just ONE point so the relation becomes a function.
- Still not a function: a vertical line hits two points at x = {0}.
- A function never has two points straight above each other, so any vertical line hits the graph at most once.

## m8-linear

- Graph of y = mx + b (aria)
- Table
- Initial value b = {0}. Use up and down arrows. (aria)
- Rate of change m = {0}. Use up and down arrows. (aria)
- Rate of change
- Initial value
- Starts at {0} when x = 0.
- Each time x goes up 1, y goes up {0}.
- Each time x goes up 1, y goes down {0}.
- y does not change.
- Set m and b so your line goes through all three gold stars:
- Good rate! Now work back from x = 1 to x = 0 to find b.
- Look at the table: how much does y go up each time x goes up 1?
- The rate of change m is the jump in y each time x goes up 1 (here +3). The initial value b is y when x = 0: work back one step, 7 − 3 = 4. So y = 3x + 4.

## m8-powers-ten

- Zoom view: circles drawn at true relative size (aria)
- Zoom in: divide by 10 (aria)
- Zoom (aria)
- Zoom out: multiply by 10 (aria)
- In view
- The window is about this wide
- Each circle is as wide as the size or distance it shows.
- = 1 followed by {0} zeros (metres)
- = 1 divided by 10, {0} times (metres)
- = 1 metre
- Zoom until the object in view is about 1.5 × 10¹¹ m. What is it?
- Not yet. You are at 10{0} m. Do you need to zoom in or out?
- Each step multiplies the size by 10. Huge sizes have positive powers of 10, tiny sizes have negative powers, and 10⁰ m = 1 m is about your size.

## m8-pythagoras

- Squares on the sides
- Proof by rearranging
- Right triangle with squares on each side (aria)
- Rearrange the triangles
- Use left and right arrows. (aria)
- Use up and down arrows. (aria)
- Drag the blue and green dots to change the legs a and b.
- Same big square, same 4 triangles. The space left over is a² + b².
- Same big square, same 4 triangles. The space left over is c².
- 3, 4, 5 is a right triangle with whole-number sides. Find ANOTHER one where c is a whole number too.
- c = √{0} is not a whole number. Hint: try doubling!
- That is 3, 4, 5. Find a different one!
- The two smaller squares always fill exactly the same area as the biggest square: a² + b² = c². Doubling 3, 4, 5 gives 6, 8, 10 — it works too!

## m8-scatter-fit

- Scatter plot of hours studied and test score with a line of fit (aria)
- hours studied
- test score
- Your line of fit
- How close is it?
- Prediction
- Left end of the line. Use up and down arrows. (aria)
- Right end of the line. Use up and down arrows. (aria)
- points above
- points below
- Hours studied
- About {0} points for {1} hours
- Careful: this is outside the data, so the prediction is less reliable.
- Drag the two gold handles to make a good line of fit: close to the dots, with about the same number of points above and below. Then predict the score for 8 hours.
- Close, but the line could follow the dots better. Watch the green bar.
- Balance it: aim for about the same number of points above and below.
- A good line follows the trend with points balanced on both sides. Here the score rises about 5 points per hour studied (the slope), starting from about 45 (the intercept). The dashed green line is the best-fit line.

## m8-slope-triangles

- A line through two points with slope triangles (aria)
- run
- rise
- Slope
- Drag P and Q. Slide the small green square along the line.
- undefined
- Vertical line: the run is 0, and we cannot divide by 0.
- Zero slope: a flat line.
- Positive: the line goes up to the right.
- Negative: the line goes down to the right.
- Big triangle
- Small triangle
- Small slope triangle. Use arrow keys to slide it along the line. (aria)
- Move P and Q to make a line with slope −3/2.
- Your slope is {0}. Try a rise of −3 for a run of 2.
- Every slope triangle on a line has the same angles (they are similar), so rise ÷ run is the same everywhere: the slope of a line is constant.

## m8-systems

- Two lines on a coordinate grid (aria)
- The system
- Solution
- Drag the white points to move each line.
- Line {0} point (aria)
- One solution
- The lines cross off the grid.
- The lines cross at exactly one point. It makes both equations true.
- Infinitely many solutions
- No solution
- Both equations describe the same line, so every point on it works.
- The lines are parallel: same slope, different intercept. They never meet.
- Great — (2, 3) solves both! Part 2: now make the lines parallel.
- Not yet: the lines must cross exactly at (2, 3).
- Not parallel yet. Parallel lines have the same slope.
- The solution of a system is where the lines cross, because that point is on both lines. Parallel lines (same slope) never cross: no solution.
- Part 2: Move the lines so the system has NO solution.
- Part 1: Move the lines so the solution of the system is (2, 3).

## m8-transform

- Drag the orange triangle onto the dashed target. Watch the rule change as you slide.
- Every point moved 4 left and 5 up: (x, y) → (x − 4, y + 5). Same size, same shape, still facing the same way.
- Find the ONE reflection that lands the triangle on the dashed target.
- Reflecting in y = x swaps the coordinates: (x, y) → (y, x). The image is flipped, but every length and angle is the same.
- Find the ONE rotation about the origin that lands the triangle on the dashed target.
- A 90° anticlockwise turn about the origin: (x, y) → (−y, x). Each point stays the same distance from the origin.
- Use a SEQUENCE of moves to land the triangle on the dashed target. Then say your sequence out loud.
- Reflect in the x-axis, then translate 3 right (other sequences work too!). Rigid moves never change size or shape, so the two triangles are congruent.
- Coordinate grid with a triangle you can move (aria)
- No moves yet
- Image triangle (aria)
- Use arrow keys to translate. (aria)
- translate
- Translate: drag the triangle (or use arrow keys)
- Reflect in
- x-axis
- y-axis
- reflect in
- Rotate about the origin
- rotate 90° anticlockwise
- rotate 90° clockwise
- rotate 180°
- Start again
- Rule of the last move
- Moves
- Coordinates
- Not on the target yet — check each vertex: A′ must land on the A corner of the target.
- You landed it! Now can you do it in just ONE move? Press Start again.

## m8-volume

- Cone and cylinder
- Sphere and cylinder
- A cone, a cylinder and a sphere with water (aria)
- Empty the cylinder
- cylinder
- Same radius, same height.
- The cylinder just fits around the sphere: h = 2r.
- cone
- sphere
- Radius
- Height
- Pour one cone in
- Pour the sphere in
- Overflow! Too much water.
- The cylinder is {0} full.
- completely
- The cylinder is empty.
- Cones poured: {0}
- Cylinder
- Cone
- Sphere
- Pour cones into the cylinder until it is exactly full. How many cones does it take?
- Switch to “Cone and cylinder” for this challenge.
- Too much! Empty it and count again.
- Not full yet. Keep pouring.
- Three cones fill the cylinder, so a cone is ⅓ of the cylinder: V = ⅓πr²h. A sphere fills ⅔ of the cylinder that fits around it (h = 2r): ⅔ × πr² × 2r = ⁴⁄₃πr³.
