"""Phase E translations: warm-up pre-tests, brain dump, spaced retakes, revision planner, My learning menu,
explorer phrase fixes and a few older unit-test messages. Append-only."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
L = ['zh', 'ko', 'ja', 'de', 'it']
T = {
# menu
"My learning": ["我的学习", "나의 학습", "わたしの学習", "Mein Lernen", "Il mio studio"],
"Five questions a day": ["每天五道题", "하루 다섯 문제", "1日5問", "Fünf Fragen am Tag", "Cinque domande al giorno"],
"A plan to your exam": ["通往考试的计划", "시험까지의 계획", "テストまでの計画", "Ein Plan bis zur Prüfung", "Un piano fino alla verifica"],
"Your collection": ["你的收藏", "나의 컬렉션", "あなたのコレクション", "Deine Sammlung", "La tua collezione"],
"Progress and next steps": ["进度和下一步", "진도와 다음 단계", "進み具合と次のステップ", "Fortschritt und nächste Schritte", "Progressi e prossimi passi"],
"Saved offline": ["离线保存", "오프라인 저장", "オフライン保存", "Offline gespeichert", "Salvati offline"],
"Pages on this device": ["此设备上的页面", "이 기기의 페이지", "この端末のページ", "Seiten auf diesem Gerät", "Pagine su questo dispositivo"],
# warm-up
"Have a go first": ["先试一试", "먼저 도전해 보기", "まずは挑戦", "Probier es zuerst", "Prova prima tu"],
"Three quick questions before you read. Guessing is fine: trying first, even when you are wrong, helps the lesson stick.": ["阅读前先做三道小题。猜也没关系：先尝试，即使答错，也能让你更好地记住这节课。", "읽기 전에 짧은 문제 세 개. 추측해도 괜찮아요: 틀리더라도 먼저 시도하면 수업 내용이 더 잘 기억돼요.", "読む前に3つのミニ問題。当てずっぽうでOK。間違えても、先に挑戦すると授業の内容が身につきやすくなります。", "Drei schnelle Fragen, bevor du liest. Raten ist erlaubt: Wer es zuerst versucht, auch falsch, behält die Lektion besser.", "Tre domande veloci prima di leggere. Puoi tirare a indovinare: provare prima, anche sbagliando, aiuta a ricordare la lezione."],
"Try 3 questions ▸": ["做 3 道题 ▸", "3문제 풀기 ▸", "3問にチャレンジ ▸", "3 Fragen probieren ▸", "Prova 3 domande ▸"],
"Skip": ["跳过", "건너뛰기", "スキップ", "Überspringen", "Salta"],
"Warm-up": ["热身", "워밍업", "ウォームアップ", "Aufwärmen", "Riscaldamento"],
"Nice guess! Now see if the lesson explains why.": ["猜得好！现在看看课文怎么解释原因。", "좋은 추측이에요! 이제 수업에서 이유를 찾아보세요.", "いい推測！授業でその理由を確かめよう。", "Gut geraten! Sieh jetzt nach, ob die Lektion erklärt, warum.", "Bella intuizione! Ora vedi se la lezione spiega perché."],
"No problem. Trying first makes the lesson stick. Look out for this in Learn.": ["没关系。先尝试能帮你记住这节课。在“学习”部分留意这个知识点。", "괜찮아요. 먼저 시도하면 수업이 기억에 남아요. 배우기에서 이 내용을 찾아보세요.", "大丈夫。先に挑戦すると授業が身につきます。学習の中でこれを探してみよう。", "Kein Problem. Wer es zuerst versucht, behält die Lektion besser. Achte im Lernteil darauf.", "Nessun problema. Provare prima aiuta a ricordare. Cercalo nella parte Impara."],
"Finish warm-up": ["完成热身", "워밍업 끝내기", "ウォームアップ終了", "Aufwärmen beenden", "Fine riscaldamento"],
"Warm-up done!": ["热身完成！", "워밍업 완료!", "ウォームアップ完了！", "Aufwärmen geschafft!", "Riscaldamento fatto!"],
"This score does not count. Now read Learn and find the ideas you needed.": ["这个分数不计入成绩。现在读“学习”，找出你需要的知识点。", "이 점수는 반영되지 않아요. 이제 배우기를 읽고 필요했던 개념을 찾아보세요.", "この点数は記録されません。学習を読んで、必要だった考え方を見つけよう。", "Dieses Ergebnis zählt nicht. Lies jetzt den Lernteil und finde die Ideen, die du gebraucht hast.", "Questo punteggio non conta. Ora leggi Impara e trova le idee che ti servivano."],
"Go to Learn": ["去学习", "배우기로 가기", "学習へ", "Zum Lernteil", "Vai a Impara"],
# brain dump
"Brain dump": ["脑力倾倒", "브레인 덤프", "ブレインダンプ", "Gedächtnis-Check", "Svuota la mente"],
"Three minutes. Write down everything you remember about this unit, then see which key words you recalled.": ["三分钟。写下你记得的关于这个单元的一切，然后看看你想起了哪些关键词。", "3분. 이 단원에 대해 기억나는 모든 것을 적고, 어떤 핵심 단어를 떠올렸는지 확인하세요.", "3分間。この単元について覚えていることを全部書いて、どのキーワードを思い出せたか確かめよう。", "Drei Minuten. Schreib alles auf, was du von dieser Einheit noch weißt, und sieh dann, an welche Schlüsselwörter du dich erinnert hast.", "Tre minuti. Scrivi tutto quello che ricordi di questa unità, poi scopri quali parole chiave hai ricordato."],
"Start the 3-minute brain dump ⏱️": ["开始 3 分钟脑力倾倒 ⏱️", "3분 브레인 덤프 시작 ⏱️", "3分間ブレインダンプ開始 ⏱️", "3-Minuten-Check starten ⏱️", "Inizia i 3 minuti ⏱️"],
"Past brain dumps": ["以往的记录", "지난 브레인 덤프", "これまでの記録", "Frühere Checks", "Tentativi precedenti"],
"Your brain dumps": ["你的记录", "나의 브레인 덤프", "あなたの記録", "Deine Checks", "I tuoi tentativi"],
"Write every word, idea, formula or example you remember from this unit. Lists are fine. No peeking!": ["写下你记得的这个单元的每个词、概念、公式或例子。列清单也可以。不许偷看！", "이 단원에서 기억나는 단어, 개념, 공식, 예시를 모두 쓰세요. 목록으로 써도 돼요. 몰래 보기 없기!", "この単元で覚えている言葉・考え方・公式・例をすべて書こう。箇条書きでOK。のぞき見はなし！", "Schreib jedes Wort, jede Idee, Formel oder jedes Beispiel auf, das du noch weißt. Listen sind okay. Nicht spicken!", "Scrivi ogni parola, idea, formula o esempio che ricordi di questa unità. Vanno bene gli elenchi. Niente sbirciate!"],
"Start typing…": ["开始输入……", "입력을 시작하세요…", "入力してね…", "Fang an zu schreiben…", "Inizia a scrivere…"],
"I am done, check it": ["我写完了，检查一下", "다 했어요, 확인하기", "できた、チェックする", "Fertig, prüfen", "Ho finito, controlla"],
"key words": ["个关键词", "개 핵심 단어", "キーワード", "Schlüsselwörter", "parole chiave"],
"Amazing recall! This unit is well stored in your memory.": ["记得真好！这个单元已经牢牢记在你脑子里了。", "놀라운 기억력! 이 단원이 기억에 잘 저장되어 있어요.", "すばらしい！この単元はしっかり記憶に残っています。", "Super erinnert! Diese Einheit sitzt fest in deinem Gedächtnis.", "Memoria fantastica! Questa unità è ben salvata nella tua mente."],
"Good start. The words you missed are the ones to review.": ["好的开始。你漏掉的词就是需要复习的内容。", "좋은 출발이에요. 놓친 단어들을 복습하세요.", "いいスタート。思い出せなかった言葉を復習しよう。", "Guter Anfang. Die Wörter, die dir gefehlt haben, solltest du wiederholen.", "Buon inizio. Le parole che hai dimenticato sono quelle da ripassare."],
"Recalling is hard work, and that is what builds memory. Review the missed words, then try again in a few days.": ["回忆很费力，而这正是建立记忆的方式。复习漏掉的词，几天后再试一次。", "떠올리기는 힘든 일이고, 그게 바로 기억을 만들어요. 놓친 단어를 복습하고 며칠 뒤에 다시 해 보세요.", "思い出すのは大変ですが、それが記憶をつくります。思い出せなかった言葉を復習して、数日後にもう一度。", "Erinnern ist harte Arbeit, und genau das baut Gedächtnis auf. Wiederhole die fehlenden Wörter und versuch es in ein paar Tagen noch einmal.", "Ricordare è faticoso, ed è proprio questo che costruisce la memoria. Ripassa le parole mancanti e riprova tra qualche giorno."],
"You remembered": ["你记住了", "기억한 단어", "思い出せた言葉", "Daran hast du gedacht", "Hai ricordato"],
"Worth reviewing": ["值得复习", "복습할 만한 것", "復習しよう", "Lohnt sich zu wiederholen", "Da ripassare"],
"Nothing! You recalled every key word.": ["没有！你记住了每个关键词。", "없어요! 모든 핵심 단어를 기억했어요.", "なし！キーワードを全部思い出せました。", "Nichts! Du hast dich an jedes Schlüsselwort erinnert.", "Niente! Hai ricordato tutte le parole chiave."],
"Only English key words are counted. Try another brain dump in a few days: spacing it out is what makes it last.": ["只统计英文关键词。几天后再做一次：间隔开来才能记得长久。", "영어 핵심 단어만 세어요. 며칠 뒤에 다시 해 보세요: 간격을 두는 것이 오래 기억하는 비결이에요.", "数えるのは英語のキーワードだけです。数日後にもう一度やってみよう。間をあけることが長く覚えるコツです。", "Nur englische Schlüsselwörter werden gezählt. Mach in ein paar Tagen noch einen Check: Abstände sorgen dafür, dass es hält.", "Contano solo le parole chiave in inglese. Riprova tra qualche giorno: distanziare è ciò che fa durare il ricordo."],
"New brain dump": ["再来一次", "새 브레인 덤프", "もう一度", "Neuer Check", "Nuovo tentativo"],
# retakes + older unit test strings
"3-week retake due now": ["3 周复测现在到期", "3주 재시험을 볼 때예요", "3週間後の再テストの時期です", "Die 3-Wochen-Wiederholung ist jetzt fällig", "È ora del ripasso a 3 settimane"],
"6-week retake due now": ["6 周复测现在到期", "6주 재시험을 볼 때예요", "6週間後の再テストの時期です", "Die 6-Wochen-Wiederholung ist jetzt fällig", "È ora del ripasso a 6 settimane"],
"3-week retake": ["3 周复测", "3주 재시험", "3週間後の再テスト", "3-Wochen-Wiederholung", "Ripasso a 3 settimane"],
"6-week retake": ["6 周复测", "6주 재시험", "6週間後の再テスト", "6-Wochen-Wiederholung", "Ripasso a 6 settimane"],
"3-week retake due": ["3 周复测到期", "3주 재시험 예정", "3週間後の再テスト", "3-Wochen-Wiederholung fällig", "Ripasso a 3 settimane"],
"6-week retake due": ["6 周复测到期", "6주 재시험 예정", "6週間後の再テスト", "6-Wochen-Wiederholung fällig", "Ripasso a 6 settimane"],
"Take a new test to lock this unit into long-term memory.": ["做一次新测试，把这个单元牢牢存进长期记忆。", "새 테스트를 봐서 이 단원을 장기 기억에 단단히 저장하세요.", "新しいテストを受けて、この単元を長期記憶に定着させよう。", "Mach einen neuen Test, um diese Einheit im Langzeitgedächtnis zu verankern.", "Fai una nuova verifica per fissare questa unità nella memoria a lungo termine."],
"Retake due": ["该复测了", "재시험 예정", "再テストの時期", "Wiederholung fällig", "Ripasso da fare"],
"A spaced retake of the unit test is due": ["单元测试的间隔复测到期了", "단원 테스트의 간격 재시험 시기예요", "単元テストの再テストの時期です", "Eine Wiederholung des Einheitstests ist fällig", "È il momento di ripetere la verifica dell'unità"],
"Best unit review score": ["单元复习测试最高分", "단원 복습 최고 점수", "単元復習テストの最高点", "Bestes Ergebnis im Einheitstest", "Miglior punteggio della verifica"],
"Spaced retakes move a whole unit into long-term memory.": ["间隔复测能把整个单元存进长期记忆。", "간격을 둔 재시험은 단원 전체를 장기 기억으로 옮겨 줘요.", "間をあけた再テストで、単元全体が長期記憶に入ります。", "Wiederholungen mit Abstand bringen eine ganze Einheit ins Langzeitgedächtnis.", "Ripassi distanziati portano un'intera unità nella memoria a lungo termine."],
"Retake →": ["复测 →", "재시험 →", "再テスト →", "Wiederholen →", "Ripeti →"],
"Best": ["最佳", "최고", "ベスト", "Bestwert", "Migliore"],
"Review complete": ["复习完成", "복습 완료", "復習完了", "Wiederholung fertig", "Ripasso completato"],
"Review coming soon.": ["复习即将推出。", "복습이 곧 나와요.", "復習は近日公開。", "Wiederholung kommt bald.", "Ripasso in arrivo."],
"Perfect! You have nailed this unit 🏆": ["满分！你完全掌握了这个单元 🏆", "완벽해요! 이 단원을 완전히 정복했어요 🏆", "パーフェクト！この単元は完ぺき 🏆", "Perfekt! Diese Einheit hast du drauf 🏆", "Perfetto! Hai conquistato questa unità 🏆"],
"Brilliant — this unit is in the bag!": ["太棒了——这个单元你已经拿下了！", "훌륭해요 — 이 단원은 완성!", "すばらしい！この単元はばっちり！", "Klasse – diese Einheit sitzt!", "Fantastico: questa unità è fatta!"],
"Good effort! Revise the lessons below, then try again.": ["很努力！复习下面的课，然后再试一次。", "잘했어요! 아래 수업을 복습하고 다시 해 보세요.", "よくがんばった！下の授業を復習して、もう一度挑戦しよう。", "Gut gemacht! Wiederhole die Lektionen unten und versuch es noch einmal.", "Bell'impegno! Ripassa le lezioni qui sotto, poi riprova."],
"Keep going! Revise the lessons below, practise, then retake the test.": ["继续加油！复习下面的课，练习后再重新测试。", "계속해요! 아래 수업을 복습하고 연습한 뒤 다시 테스트를 보세요.", "がんばろう！下の授業を復習して練習してから、もう一度テストを受けよう。", "Weiter so! Wiederhole die Lektionen unten, übe und mach dann den Test noch einmal.", "Continua! Ripassa le lezioni qui sotto, esercitati, poi rifai la verifica."],
"days": ["天", "일", "日", "Tage", "giorni"],
# planner
"Revision planner": ["复习计划", "복습 계획", "復習プランナー", "Lernplaner", "Pianificatore di ripasso"],
"Revision plan": ["复习计划", "복습 계획", "復習プラン", "Lernplan", "Piano di ripasso"],
"Pick your exam date and what is in it. You get a day-by-day plan with more time for the lessons you find hardest, spaced out so they stick.": ["选择考试日期和考试内容。你会得到一份每日计划：最难的课安排更多时间，并且间隔开来，帮你记得牢。", "시험 날짜와 시험 범위를 고르세요. 가장 어려운 수업에 더 많은 시간을 주고, 간격을 두어 잘 기억되도록 하는 날짜별 계획이 만들어져요.", "テストの日と範囲を選ぼう。いちばん難しい授業に多くの時間をあて、間をあけて覚えやすくした毎日の計画ができます。", "Wähle dein Prüfungsdatum und den Stoff. Du bekommst einen Tag-für-Tag-Plan mit mehr Zeit für die schwierigsten Lektionen, mit Abständen, damit es hängen bleibt.", "Scegli la data della verifica e cosa include. Avrai un piano giorno per giorno, con più tempo per le lezioni più difficili e ripassi distanziati per ricordarle."],
"Make my revision plan": ["制定我的复习计划", "나의 복습 계획 만들기", "復習プランを作る", "Meinen Lernplan erstellen", "Crea il mio piano di ripasso"],
"Tell me when your exam is. The plan gives more time to the lessons you find hardest and spaces them out so they stick.": ["告诉我你什么时候考试。计划会给最难的课更多时间，并把它们间隔开来，帮你记牢。", "시험이 언제인지 알려 주세요. 계획은 가장 어려운 수업에 시간을 더 주고 간격을 두어 잘 기억되게 해요.", "テストがいつか教えてね。プランは難しい授業に時間を多くとり、間をあけて定着させます。", "Sag mir, wann deine Prüfung ist. Der Plan gibt den schwierigsten Lektionen mehr Zeit und verteilt sie, damit sie hängen bleiben.", "Dimmi quando hai la verifica. Il piano dà più tempo alle lezioni più difficili e le distanzia per fartele ricordare."],
"Exam date": ["考试日期", "시험 날짜", "テストの日", "Prüfungsdatum", "Data della verifica"],
"Study days per week": ["每周学习天数", "주당 공부하는 날", "1週間の勉強日数", "Lerntage pro Woche", "Giorni di studio a settimana"],
"Minutes per day": ["每天分钟数", "하루 공부 시간 (분)", "1日の分数", "Minuten pro Tag", "Minuti al giorno"],
"What is in the exam?": ["考试考什么？", "시험 범위는?", "テストの範囲は？", "Was kommt in der Prüfung?", "Cosa c'è nella verifica?"],
"Build my plan": ["生成我的计划", "계획 만들기", "プランを作る", "Plan erstellen", "Crea il piano"],
"days to go": ["天后考试", "일 남음", "日後", "Tage noch", "giorni mancanti"],
"Choose at least one unit.": ["至少选择一个单元。", "단원을 하나 이상 고르세요.", "少なくとも1つの単元を選んでね。", "Wähle mindestens eine Einheit.", "Scegli almeno un'unità."],
"Pick an exam date at least two days away.": ["选择至少两天之后的考试日期。", "최소 이틀 뒤의 시험 날짜를 고르세요.", "2日以上先のテストの日を選んでね。", "Wähle ein Prüfungsdatum, das mindestens zwei Tage entfernt ist.", "Scegli una data ad almeno due giorni da oggi."],
"days to your exam": ["天后考试", "시험까지 남은 날", "テストまであと", "Tage bis zur Prüfung", "giorni alla verifica"],
"Exam day! You have prepared well.": ["考试日！你准备得很好。", "시험 날! 준비 잘했어요.", "テストの日！よく準備できました。", "Prüfungstag! Du hast dich gut vorbereitet.", "Giorno della verifica! Ti sei preparato bene."],
"Your exam has passed. Make a new plan for the next one.": ["考试已经结束。为下一次考试制定新计划吧。", "시험이 끝났어요. 다음 시험을 위한 새 계획을 만드세요.", "テストは終わりました。次のテストに向けて新しいプランを作ろう。", "Deine Prüfung ist vorbei. Erstelle einen neuen Plan für die nächste.", "La verifica è passata. Crea un nuovo piano per la prossima."],
"Exam": ["考试", "시험", "テスト", "Prüfung", "Verifica"],
"study days": ["个学习日", "공부하는 날", "勉強日", "Lerntage", "giorni di studio"],
"minutes a day": ["分钟/天", "하루 분", "分/日", "Minuten am Tag", "minuti al giorno"],
"Your plan is full, so some lessons get fewer sessions. Add study days or minutes for more practice.": ["你的计划排满了，所以有些课的练习次数较少。增加学习日或时间可以多练习。", "계획이 꽉 차서 일부 수업은 횟수가 적어요. 더 연습하려면 공부하는 날이나 시간을 늘리세요.", "プランがいっぱいなので、回数が少ない授業があります。勉強日か時間を増やすと、もっと練習できます。", "Dein Plan ist voll, deshalb bekommen manche Lektionen weniger Einheiten. Füge Lerntage oder Minuten hinzu, um mehr zu üben.", "Il piano è pieno, quindi alcune lezioni hanno meno sessioni. Aggiungi giorni o minuti per esercitarti di più."],
"Change the plan": ["修改计划", "계획 바꾸기", "プランを変える", "Plan ändern", "Modifica il piano"],
"Print": ["打印", "인쇄", "印刷", "Drucken", "Stampa"],
"Add to my calendar": ["添加到我的日历", "내 캘린더에 추가", "カレンダーに追加", "Zu meinem Kalender hinzufügen", "Aggiungi al mio calendario"],
"Today": ["今天", "오늘", "今日", "Heute", "Oggi"],
"Next study day": ["下一个学习日", "다음 공부하는 날", "次の勉強日", "Nächster Lerntag", "Prossimo giorno di studio"],
"Learn + Step ladder": ["学习 + 步骤阶梯", "배우기 + 단계 사다리", "学習 + ステップはしご", "Lernen + Stufenleiter", "Impara + Scala a gradini"],
"Practise": ["练习", "연습", "練習", "Üben", "Esercitati"],
"Final mixed review": ["最终混合复习", "최종 섞어서 복습", "最後のミックス復習", "Letzte gemischte Wiederholung", "Ripasso misto finale"],
"Unit review test": ["单元复习测试", "단원 복습 테스트", "単元復習テスト", "Einheitstest", "Verifica di ripasso dell'unità"],
"Done": ["完成", "완료", "完了", "Erledigt", "Fatto"],
"Revision": ["复习", "복습", "復習", "Lernen", "Ripasso"],
"How the plan works": ["计划是怎么安排的", "계획은 이렇게 작동해요", "プランのしくみ", "So funktioniert der Plan", "Come funziona il piano"],
"Hardest first": ["最难的优先", "가장 어려운 것부터", "難しいものから", "Das Schwerste zuerst", "Prima le più difficili"],
"Lessons you have not mastered, low check scores and ideas you mix up get the most sessions.": ["你还没掌握的课、检测分数低的课和你容易搞混的知识点会得到最多的练习次数。", "아직 완성하지 못한 수업, 점검 점수가 낮은 수업, 헷갈리는 개념에 가장 많은 시간이 배정돼요.", "まだマスターしていない授業、チェックの点が低い授業、混同しやすい考え方に、いちばん多く時間をあてます。", "Lektionen, die du noch nicht gemeistert hast, schwache Check-Ergebnisse und Ideen, die du verwechselst, bekommen die meisten Einheiten.", "Le lezioni non ancora padroneggiate, i punteggi bassi e le idee che confondi ricevono più sessioni."],
"Spaced out": ["间隔安排", "간격 두기", "間をあける", "Mit Abständen", "Distanziato"],
"A hard lesson comes back a couple of days later, then about a week later. Gaps make memories last.": ["难的课会在两三天后再出现，然后大约一周后再出现。间隔让记忆更持久。", "어려운 수업은 이틀쯤 뒤에, 그리고 약 일주일 뒤에 다시 나와요. 간격이 기억을 오래가게 해요.", "難しい授業は2〜3日後、そして約1週間後にもう一度出てきます。間があると記憶が長持ちします。", "Eine schwere Lektion kommt nach ein paar Tagen wieder, dann nach etwa einer Woche. Abstände lassen Erinnerungen halten.", "Una lezione difficile torna dopo un paio di giorni, poi dopo circa una settimana. Le pause fanno durare i ricordi."],
"Mixed together": ["混合在一起", "섞어서", "ミックスして", "Gemischt", "Mescolate"],
"Mix it up sessions shuffle the lessons you have revised, so you practise choosing the right method.": ["混合练习会打乱你复习过的课，让你练习选择正确的方法。", "섞어서 연습은 복습한 수업을 섞어서, 알맞은 방법을 고르는 연습을 하게 해요.", "ミックス練習では復習した授業をシャッフルするので、正しい方法を選ぶ練習になります。", "Bunt-gemischt-Einheiten mischen die wiederholten Lektionen, damit du übst, die richtige Methode zu wählen.", "Le sessioni Mescola tutto mescolano le lezioni ripassate, così ti alleni a scegliere il metodo giusto."],
"Test yourself": ["自我测试", "스스로 테스트하기", "自分をテスト", "Teste dich selbst", "Mettiti alla prova"],
"Unit review tests near the end, then a final mixed review and brain dumps the day before.": ["接近考试时做单元复习测试，考试前一天做最终混合复习和脑力倾倒。", "끝 무렵에 단원 복습 테스트, 시험 전날에는 최종 섞어서 복습과 브레인 덤프.", "終わりのほうで単元復習テスト、前日に最後のミックス復習とブレインダンプ。", "Gegen Ende Einheitstests, am Tag davor eine letzte gemischte Wiederholung und Gedächtnis-Checks.", "Verso la fine le verifiche di ripasso, il giorno prima un ripasso misto finale e lo svuota-mente."],
"Today's revision plan": ["今天的复习计划", "오늘의 복습 계획", "今日の復習プラン", "Heutiger Lernplan", "Il piano di ripasso di oggi"],
"task left today": ["个任务今天待完成", "개 오늘 남은 과제", "件 今日の残り", "Aufgabe heute übrig", "attività rimasta oggi"],
"tasks left today": ["个任务今天待完成", "개 오늘 남은 과제", "件 今日の残り", "Aufgaben heute übrig", "attività rimaste oggi"],
"Your plan to your exam on": ["你的考试计划，考试日期：", "시험 날짜:", "テストの日:", "Dein Plan bis zur Prüfung am", "Il tuo piano per la verifica del"],
"Open my plan →": ["打开我的计划 →", "내 계획 열기 →", "プランを開く →", "Meinen Plan öffnen →", "Apri il mio piano →"],
"{0} days to go": ["还有 {0} 天", "{0}일 남음", "あと {0} 日", "noch {0} Tage", "mancano {0} giorni"],
"{0} days to your exam": ["距离考试还有 {0} 天", "시험까지 {0}일", "テストまであと {0} 日", "noch {0} Tage bis zur Prüfung", "{0} giorni alla verifica"],
"{0} task left today": ["今天还剩 {0} 个任务", "오늘 남은 과제 {0}개", "今日の残り {0} 件", "heute noch {0} Aufgabe", "{0} attività rimasta oggi"],
"{0} tasks left today": ["今天还剩 {0} 个任务", "오늘 남은 과제 {0}개", "今日の残り {0} 件", "heute noch {0} Aufgaben", "{0} attività rimaste oggi"],
"{0} days": ["{0} 天", "{0}일", "{0} 日", "{0} Tage", "{0} giorni"],
# explorer phrases (so "units" of length is not read as course units)
"Round {0}/{1}:": ["第 {0}/{1} 关：", "{0}/{1} 라운드:", "ラウンド {0}/{1}：", "Runde {0}/{1}:", "Round {0}/{1}:"],
"{0} units": ["{0} 个单位", "{0} 단위", "{0} 単位", "{0} Einheiten", "{0} unità di misura"],
"{0} more": ["多 {0}", "{0} 더 많음", "{0} 多い", "{0} mehr", "{0} in più"],
"{0} diameters": ["{0} 个直径", "지름 {0}개", "直径 {0} 個分", "{0} Durchmesser", "{0} diametri"],
}

def main():
    added = {}
    for i, l in enumerate(L):
        p = os.path.join(ROOT, 'static/i18n/%s.json' % l)
        d = json.load(open(p, encoding='utf-8'))
        n = 0
        for k, v in T.items():
            assert len(v) == 5, k
            if k not in d:
                d[k] = v[i]; n += 1
        json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        added[l] = n
    print('added', added)

main()
