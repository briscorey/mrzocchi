# Home page — new visible strings (need adding to static/i18n/<lang>.json)

Everything else on the home page reuses strings that are already translated
(hero headline/lead/badge, grade labels and topic chips, course + unit titles,
Learn/Example/Practice/Check/Go further, Explain to Me, Practice Builder,
How to Revise, the lab names, the "three habits" lines, Open courses →, lessons mastered, Lesson ...).

Keys are written exactly as i18n.js looks them up (whitespace-normalised text node).
Numbers are templated by i18n.js, so the two marked keys use {0}.

## Hero / Zo (layouts/partials/home/hero.html)
- Hi! I'm Zo.
- Let's explore together!
- Zo the fox, waving hello            (img alt)

## Welcome-back card (static/js/home.js, translated via window.T)
- Welcome back!
- Pick up where you left off
- Ready for your next step?
- stars earned
- Continue →
- See your full plan
- Zo the fox, cheering                (img alt, swapped in when progress exists)

## Explore by topic (layouts/partials/home/topics.html)
- Explore by                          (heading is split: "Explore by" + "topic")
- topic
- Every unit has its own little world. Tap one to open the course.
- All
- Scroll left                         (aria-label)
- Scroll right                        (aria-label)
- Filter topics                       (aria-label)
- Unit topics                         (aria-label)

## Grades (layouts/partials/home/grades.html)
- Your classes
- Unit plans, worksheets, slides and games for your class this year.

## Learning path (layouts/partials/home/loop.html)
- How learning works here
- Every lesson is a                   (heading split: "Every lesson is a" + "little climb")
- little climb
- Five steps, the same every time. Go at your own speed.
- Short notes with pictures and key words.
- See a worked example, one step at a time.
- As many questions as you need. Mistakes help you learn.
- Five quick questions. Get {0} right to earn a ⭐.      (renders "Get 4 right")
- A challenge for when you want more.
- Then the next lesson — and the climb goes on. Your stars are saved on this device.

## Feature tiles (layouts/partials/home/features.html)
- Every day
- Daily 5
- Five quick questions from things you have already learned. Ten minutes a day keeps it in your memory.
- Start today's 5 →
- Sticker book
- Master a lesson, win a sticker. How many can you collect?
- My strengths
- See what you are great at — and what to practise next.

## Labs (layouts/partials/home/labs.html)
- Click, drag, discover
- Show all {0} labs ↓                                   (renders "Show all 24 labs ↓")

## Finale (layouts/partials/home/finale.html)
- A little every day, not everything at once.
- Zo the fox, ready for a hike         (img alt)
