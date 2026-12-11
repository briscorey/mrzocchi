# New visible strings — games + AI study tools polish (Dec 2026)

Add these English keys to /static/i18n/<lang>.json as-is. i18n.js strips a leading emoji/symbol
before looking up, so "← Back to site", "✨ AI study tool", "💬 Your question" and "↻ Retry" only need
the plain keys below. Suggested translations are included to save time (please check them).

Already translated and reused unchanged: "Explain to Me", "🎯 Practice Builder", "📝 Get Instant Feedback",
"Upload your completed revision worksheet and receive feedback on every answer.", "Explain ⚡",
"Building your explanation and diagram…", "Marking your worksheet...", "Creating your personalised practice...",
"Ask any Maths or Science question above.", "Toggle dark mode", "Grade", "Subject", "Topic", "Mode", "Difficulty".

## AI pages (/explain, /practice, /feedback) — these load i18n.js

| String (exact English key) | Where | zh | ko | ja | de | it |
|---|---|---|---|---|---|---|
| Back to site | Top bar link on all three pages ("← Back to site") | 返回网站 | 사이트로 돌아가기 | サイトに戻る | Zurück zur Website | Torna al sito |
| AI study tool | Hero chip on all three pages ("✨ AI study tool") | AI 学习工具 | AI 학습 도구 | AI学習ツール | KI-Lernwerkzeug | Strumento di studio IA |
| Stuck on an idea? Ask Zo. You get a short, clear explanation with a diagram, in the language you choose. | Explain hero text | 有不懂的概念？问问 Zo 吧。你会得到一个简短清晰的讲解和一张图，用你选择的语言。 | 개념이 막혔나요? Zo에게 물어보세요. 선택한 언어로 짧고 명확한 설명과 그림을 받을 수 있어요. | わからないことがある？Zo に聞いてみよう。選んだ言語で、短くわかりやすい説明と図が届きます。 | Hängst du bei einer Idee fest? Frag Zo. Du bekommst eine kurze, klare Erklärung mit Diagramm – in deiner Sprache. | Bloccato su un'idea? Chiedi a Zo. Ricevi una spiegazione breve e chiara con un diagramma, nella lingua che scegli. |
| Your question | Explain: input card heading ("💬 Your question") and textarea aria-label | 你的问题 | 내 질문 | あなたの質問 | Deine Frage | La tua domanda |
| Questions left today | Explain: tooltip on the daily-limit dots | 今天剩余的提问次数 | 오늘 남은 질문 수 | 今日の残り質問数 | Heute übrige Fragen | Domande rimaste oggi |
| Try: | Explain: label before the example prompt chips | 试试： | 예시: | 例： | Probier: | Prova: |
| Zo the fox thinking | Explain hero image alt | 正在思考的狐狸 Zo | 생각하는 여우 Zo | 考えているキツネの Zo | Zo, der Fuchs, denkt nach | Zo la volpe che pensa |
| Zo the fox cheering you on | Practice hero image alt | 为你加油的狐狸 Zo | 응원하는 여우 Zo | 応援しているキツネの Zo | Zo, der Fuchs, feuert dich an | Zo la volpe che fa il tifo per te |
| Zo the fox reading | Feedback hero image alt | 正在读书的狐狸 Zo | 책 읽는 여우 Zo | 本を読んでいるキツネの Zo | Zo, der Fuchs, liest | Zo la volpe che legge |
| Could not connect. Check your internet. | Explain + Feedback error card (existing Explain message; Feedback now uses it for network failures instead of the raw "Failed to fetch") | 无法连接。请检查你的网络。 | 연결할 수 없어요. 인터넷을 확인하세요. | 接続できません。インターネットを確認してください。 | Keine Verbindung. Prüfe dein Internet. | Impossibile connettersi. Controlla la connessione. |
| Retry | Explain error card button ("↻ Retry") | 重试 | 다시 시도 | 再試行 | Erneut versuchen | Riprova |
| Switch to light mode | Theme toggle aria-label (set by /js/games-ai.js) | 切换到浅色模式 | 라이트 모드로 전환 | ライトモードに切り替え | Zum hellen Modus wechseln | Passa alla modalità chiara |
| Switch to dark mode | Theme toggle aria-label (set by /js/games-ai.js) | 切换到深色模式 | 다크 모드로 전환 | ダークモードに切り替え | Zum dunklen Modus wechseln | Passa alla modalità scura |

Pre-existing script messages that were never in the dictionaries (worth adding while you are there):
"Got an invalid response. Please try again.", "Invalid response. Please try again.", "Try again" ("↻ Try again"),
"Feedback service unavailable. Try again later.", "Request timed out (35s). The AI might be busy — try again."

## Games (/games/**) — these pages do not load i18n.js today, listed for completeness

| String | Where |
|---|---|
| Back to site | Top bar link ("← Back to site") on every game |
| Join Dots | Top bar tag ("🎮 Join Dots") on /games/connect4/* (key already translated) |
| Review Quiz | Top bar tag ("🎮 Review Quiz") on /games/review/* |
| Science Game | Top bar tag ("🧪 Science Game") on /games/change-classifier.html |
| Zo the fox cheering / Zo the fox | alt text of the Zo image added to win / summary screens by /js/games-ai.js |

Not for translation: "Mr Zocchi" brand, CSS-generated decoration (confetti, mascot backgrounds, ✓ badges).
