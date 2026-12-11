# Zo mascot — UI strings

Every string below is passed through `window.T` (when present) by `static/js/mascot.js`.
Add translations for these keys to the i18n dictionaries. Each string is a complete
key; nothing gets built from pieces.

## Controls
- Close
- Hide Zo
- Show Zo
- I'm back! I'll cheer you on as you go.

## Practice streaks (event `mz:answer`, streak 3 / 5 / 10, then every 5 after 10)
- 3 in a row! You're on a roll.
- 3 in a row! Ready to try the next level up?
- Three correct in a row. Nice and steady!
- 5 in a row! Your brain is warming up.
- 5 in a row! That's what practice looks like.
- High five for 5 in a row!
- 10 in a row! That's real mastery. Try the lesson check.
- 10 in a row! You could teach this one.
- Wow, 10 in a row! Time for Gold or the lesson check?

## After 2 (and 5) wrong in a row
- Mistakes help your brain grow. Try the 💡 Hint, or look back at the worked example.
- Slow down and do one step at a time. Writing it down helps.
- Tricky one! Re-read the question and underline the key numbers or words.
- Not yet, but you're learning. Check the key words, then have another go.
- Try a different strategy: draw it, estimate first, or work backwards.
- Even scientists get it wrong lots before they get it right. Keep going!

## When a hint opens (`.pq-hinttext`)
- Use the hint for the first step, then try the rest yourself.
- Let's think it through. What do you already know?
- Break it into small steps. What is the question really asking?
- Hint spotted! Read it slowly, then have a go.

## Lesson check result (event `mz:check`)
- Perfect score! You've totally got this.
- Lesson mastered! That star is all yours.
- Mastered again. Memory locked in!
- So close! Look back at the worked example, then try again.
- Every expert started here. Re-read Learn, practise a few more, then come back. You've got this.

## Courses hub / course page ("What should I do next?")
- Good morning!
- Good afternoon!
- Good evening!
- Studying late? Short sessions work best.
- I'm Zo. Pick your course and I'll plan your next steps.
- I'm Zo. Your plan is ready. Start with the first card!
- Nothing due right now.
- Zzz… Come back soon for a quick refresh, or try a Go further challenge.

## SVG titles and descriptions (static, English; in static/img/mascot/*.svg)
hello, think, cheer, encourage, read, hike, sleep, trophy, science, maths. Each has a
`<title>` and `<desc>`. Pages that show a pose as decoration should use `alt=""`.
