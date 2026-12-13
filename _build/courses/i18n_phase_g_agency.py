"""Phase G translations: Driver's Seat (/learn/agency-driver.html), a short game about New Metrics
and Agency in Learning. Append-only: adds keys that are missing, never changes existing ones."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
L = ['zh', 'ko', 'ja', 'de', 'it']
T = {
# page
"Driver's Seat": ["驾驶座", "운전석", "運転席", "Fahrersitz", "Al volante"],
"Driver's Seat (New Metrics)": ["驾驶座（New Metrics）", "운전석 (New Metrics)", "運転席（New Metrics）", "Fahrersitz (New Metrics)", "Al volante (New Metrics)"],
"Driver's Seat: Agency in Learning": ["驾驶座：学习自主力", "운전석: 학습 주도성", "運転席：学びの主体性", "Fahrersitz: Selbststeuerung beim Lernen", "Al volante: autonomia nell'apprendimento"],
"What is New Metrics? Learn it in one minute, then play three quick levels.": ["什么是 New Metrics？用一分钟了解，然后玩三个小关卡。", "New Metrics가 뭘까요? 1분 만에 알아보고, 짧은 단계 3개를 플레이해요.", "New Metrics って何？1分で学んで、3つの短いレベルに挑戦しよう。", "Was ist New Metrics? Lerne es in einer Minute und spiele dann drei kurze Level.", "Che cos'è New Metrics? Scoprilo in un minuto, poi gioca tre livelli veloci."],
"Read the four steps to learn what New Metrics and Agency in Learning mean.": ["阅读四个步骤，了解 New Metrics 和学习自主力是什么意思。", "네 단계를 읽고 New Metrics와 학습 주도성이 무슨 뜻인지 알아봐요.", "4つのステップを読んで、New Metrics と学びの主体性の意味を知ろう。", "Lies die vier Schritte, um zu verstehen, was New Metrics und Selbststeuerung beim Lernen bedeuten.", "Leggi i quattro passi per capire che cosa significano New Metrics e autonomia nell'apprendimento."],
"Press Start the game. Answer each question by pressing a button.": ["点击“开始游戏”。点击按钮回答每个问题。", "'게임 시작'을 눌러요. 버튼을 눌러 질문에 답해요.", "「ゲームを始める」を押そう。ボタンを押して質問に答えよう。", "Drücke auf „Spiel starten“. Beantworte jede Frage mit einem Knopf.", "Premi \"Inizia il gioco\". Rispondi a ogni domanda premendo un pulsante."],
"Every right answer is a piece of evidence. Your car drives forward and your rocket climbs.": ["每个正确答案都是一条证据。你的车会向前开，你的火箭会上升。", "정답 하나하나가 증거예요. 자동차가 앞으로 가고 로켓이 올라가요.", "正解のたびに証拠が1つ増えるよ。車が前に進み、ロケットが上がる。", "Jede richtige Antwort ist ein Beleg. Dein Auto fährt weiter und deine Rakete steigt.", "Ogni risposta giusta è una prova. La tua auto avanza e il tuo razzo sale."],
"Wrong answer? Read the tip, then keep going. You can play again as many times as you like.": ["答错了？看看提示，然后继续。你可以想玩几次就玩几次。", "틀렸나요? 팁을 읽고 계속해요. 원하는 만큼 다시 할 수 있어요.", "まちがえた？ヒントを読んで、そのまま続けよう。何回でもやり直せるよ。", "Falsche Antwort? Lies den Tipp und mach weiter. Du kannst so oft spielen, wie du willst.", "Risposta sbagliata? Leggi il suggerimento e vai avanti. Puoi rigiocare tutte le volte che vuoi."],
"New Metrics in four steps": ["四步了解 New Metrics", "네 단계로 보는 New Metrics", "4ステップでわかる New Metrics", "New Metrics in vier Schritten", "New Metrics in quattro passi"],
"Grades show what you know.": ["成绩显示你知道什么。", "성적은 내가 아는 것을 보여 줘요.", "成績は、あなたが何を知っているかを示す。", "Noten zeigen, was du weißt.", "I voti mostrano che cosa sai."],
"Your test and task grades show what you know and can do in each subject.": ["你的考试和任务成绩显示你在每个科目里知道什么、会做什么。", "시험과 과제 성적은 각 과목에서 내가 알고 할 수 있는 것을 보여 줘요.", "テストや課題の成績は、各教科で何を知っていて何ができるかを示す。", "Deine Noten für Tests und Aufgaben zeigen, was du in jedem Fach weißt und kannst.", "I voti di verifiche e compiti mostrano che cosa sai e sai fare in ogni materia."],
"New Metrics shows how you learn.": ["New Metrics 显示你怎样学习。", "New Metrics는 내가 어떻게 배우는지 보여 줘요.", "New Metrics は、あなたがどう学ぶかを示す。", "New Metrics zeigt, wie du lernst.", "New Metrics mostra come impari."],
"It is a new way, made by the University of Melbourne, to see big skills that grades can miss. It is extra. Your grades stay the same.": ["这是墨尔本大学设计的一种新方法，用来看到成绩可能看不到的重要能力。它是额外的，你的成绩不变。", "멜버른 대학교가 만든 새로운 방법으로, 성적이 놓칠 수 있는 큰 능력을 보여 줘요. 추가되는 것이고, 성적은 그대로예요.", "メルボルン大学が作った新しい方法で、成績では見えにくい大切な力を見るものだよ。追加のもので、成績は変わらない。", "Es ist ein neuer Weg der Universität Melbourne, um große Fähigkeiten zu sehen, die Noten übersehen können. Er kommt dazu. Deine Noten bleiben gleich.", "È un nuovo modo, creato dall'Università di Melbourne, per vedere grandi abilità che i voti possono non mostrare. È in più. I tuoi voti restano uguali."],
"Be the driver of your learning.": ["做自己学习的司机。", "내 배움의 운전자가 되어요.", "自分の学びの運転手になろう。", "Sei der Fahrer deines Lernens.", "Sii tu alla guida del tuo apprendimento."],
"A passenger waits to be told. A driver chooses, asks, tries and checks.": ["乘客等着别人告诉他做什么。司机会选择、提问、尝试和检查。", "승객은 누가 말해 주기를 기다려요. 운전자는 고르고, 묻고, 시도하고, 확인해요.", "乗客は言われるのを待つ。運転手は選び、質問し、試し、確かめる。", "Ein Beifahrer wartet, bis man es ihm sagt. Ein Fahrer wählt, fragt, probiert und prüft.", "Un passeggero aspetta che gli dicano cosa fare. Chi guida sceglie, chiede, prova e controlla."],
"This big skill is called Agency in Learning.": ["这项重要能力叫作“学习自主力”（Agency in Learning）。", "이 큰 능력을 '학습 주도성'(Agency in Learning)이라고 해요.", "この大切な力を「学びの主体性」（Agency in Learning）と呼ぶよ。", "Diese große Fähigkeit heißt Selbststeuerung beim Lernen (Agency in Learning).", "Questa grande abilità si chiama autonomia nell'apprendimento (Agency in Learning)."],
"Teachers notice evidence.": ["老师会注意到证据。", "선생님은 증거를 알아봐요.", "先生は証拠に気づく。", "Lehrkräfte bemerken Belege.", "Gli insegnanti notano le prove."],
"There is no test. Teachers notice what you do, say or change.": ["没有考试。老师会注意你做了什么、说了什么或改变了什么。", "시험은 없어요. 선생님은 내가 하는 것, 말하는 것, 바꾸는 것을 알아봐요.", "テストはないよ。先生は、あなたがすること・言うこと・変えることに気づく。", "Es gibt keinen Test. Lehrkräfte bemerken, was du tust, sagst oder änderst.", "Non c'è nessuna verifica. Gli insegnanti notano che cosa fai, dici o cambi."],
"Rocket report: one skill, during the year.": ["火箭报告：一项能力，在学年中。", "로켓 리포트: 한 가지 능력, 학년 중에.", "ロケットレポート：1つの力、学年の途中で。", "Raketenbericht: eine Fähigkeit, während des Jahres.", "Report a razzo: un'abilità, durante l'anno."],
"Fan report: your skills together, later.": ["扇形报告：你的各项能力放在一起，稍后发放。", "부채 리포트: 여러 능력을 함께, 나중에.", "扇レポート：あなたの力をまとめて、あとで。", "Fächerbericht: deine Fähigkeiten zusammen, später.", "Report a ventaglio: le tue abilità insieme, più avanti."],
"The four driving skills": ["四项驾驶技能", "네 가지 운전 기술", "4つの運転スキル", "Die vier Fahrkünste", "Le quattro abilità di guida"],
"Start on my own": ["自己开始", "스스로 시작하기", "自分から始める", "Selbst anfangen", "Inizio da solo"],
"Acting with autonomy": ["自主行动", "자율적으로 행동하기", "自律的に行動する", "Selbstständig handeln", "Agire in autonomia"],
"Talk to learn": ["通过交流学习", "말하며 배우기", "話して学ぶ", "Durch Reden lernen", "Parlo per imparare"],
"Engaging in dialogue": ["参与对话", "대화에 참여하기", "対話に参加する", "Sich auf Gespräche einlassen", "Partecipare al dialogo"],
"Try new ways": ["尝试新方法", "새로운 방법 시도하기", "新しいやり方を試す", "Neue Wege ausprobieren", "Provo strade nuove"],
"Being open to the new": ["对新事物保持开放", "새로운 것에 열려 있기", "新しいことに心を開く", "Offen für Neues sein", "Essere aperti al nuovo"],
"Check and fix": ["检查并改正", "확인하고 고치기", "確かめて直す", "Prüfen und verbessern", "Controllo e correggo"],
"Being reflective": ["善于反思", "성찰하기", "振り返る", "Nachdenken und reflektieren", "Essere riflessivi"],
"Start the game →": ["开始游戏 →", "게임 시작 →", "ゲームを始める →", "Spiel starten →", "Inizia il gioco →"],
"Level {0}: Driver or passenger?": ["第 {0} 关：司机还是乘客？", "{0}단계: 운전자일까, 승객일까?", "レベル{0}：運転手？それとも乗客？", "Level {0}: Fahrer oder Beifahrer?", "Livello {0}: chi guida o passeggero?"],
"Level {0}: Which skill?": ["第 {0} 关：哪项技能？", "{0}단계: 어떤 기술일까?", "レベル{0}：どのスキル？", "Level {0}: Welche Fähigkeit?", "Livello {0}: quale abilità?"],
"Level {0}: Is it evidence?": ["第 {0} 关：这是证据吗？", "{0}단계: 이건 증거일까?", "レベル{0}：これは証拠？", "Level {0}: Ist das ein Beleg?", "Livello {0}: è una prova?"],
"EVIDENCE": ["证据", "증거", "証拠", "BELEGE", "PROVE"],
"Evidence dots": ["证据点", "증거 점", "証拠ポイント", "Beleg-Punkte", "Punti prova"],
"Evidence dots:": ["证据点：", "증거 점:", "証拠ポイント：", "Beleg-Punkte:", "Punti prova:"],
"Is this a driver or a passenger?": ["这是司机还是乘客？", "이건 운전자일까요, 승객일까요?", "これは運転手？それとも乗客？", "Ist das ein Fahrer oder ein Beifahrer?", "È chi guida o un passeggero?"],
"Which driving skill is this?": ["这是哪项驾驶技能？", "이건 어떤 운전 기술일까요?", "これはどの運転スキル？", "Welche Fahrkunst ist das?", "Quale abilità di guida è questa?"],
"Could a teacher see or hear this?": ["老师能看到或听到这个吗？", "선생님이 이걸 보거나 들을 수 있을까요?", "先生はこれを見たり聞いたりできる？", "Könnte eine Lehrkraft das sehen oder hören?", "Un insegnante potrebbe vederlo o sentirlo?"],
"Driver": ["司机", "운전자", "運転手", "Fahrer", "Alla guida"],
"Passenger": ["乘客", "승객", "乗客", "Beifahrer", "Passeggero"],
"Yes, it is evidence": ["是，这是证据", "네, 증거예요", "はい、証拠です", "Ja, das ist ein Beleg", "Sì, è una prova"],
"No, it is a guess or opinion": ["不是，这是猜测或看法", "아니요, 추측이나 의견이에요", "いいえ、推測か意見です", "Nein, das ist eine Vermutung oder Meinung", "No, è un'ipotesi o un'opinione"],
"Correct! +{0} evidence dot.": ["答对了！+{0} 个证据点。", "정답! 증거 점 +{0}.", "正解！証拠ポイント +{0}。", "Richtig! +{0} Beleg-Punkt.", "Giusto! +{0} punto prova."],
"Not quite.": ["还差一点。", "아쉬워요.", "おしい。", "Nicht ganz.", "Non proprio."],
"The answer is": ["答案是", "정답은", "答えは", "Die Antwort ist", "La risposta è"],
# level 1
"I choose a method and start.": ["我选择一种方法，然后开始。", "나는 방법을 골라서 시작해요.", "やり方を選んで、始める。", "Ich wähle eine Methode und fange an.", "Scelgo un metodo e comincio."],
"A driver chooses and starts without waiting.": ["司机会选择，不等待就开始。", "운전자는 기다리지 않고 골라서 시작해요.", "運転手は待たずに選んで始める。", "Ein Fahrer wählt und fängt an, ohne zu warten.", "Chi guida sceglie e comincia senza aspettare."],
"I wait for the teacher to tell me what to do.": ["我等老师告诉我做什么。", "나는 선생님이 할 일을 말해 줄 때까지 기다려요.", "先生に何をするか言われるまで待つ。", "Ich warte, bis die Lehrkraft mir sagt, was ich tun soll.", "Aspetto che l'insegnante mi dica cosa fare."],
"Waiting to be told is being a passenger.": ["等着别人告诉你，就是当乘客。", "누가 말해 주길 기다리는 건 승객이에요.", "言われるのを待つのは乗客だよ。", "Warten, bis man es gesagt bekommt, heißt Beifahrer sein.", "Aspettare che te lo dicano è fare il passeggero."],
"I ask my group: “Why did you choose that?”": ["我问小组：“你们为什么选这个？”", "나는 모둠에게 물어요: \"왜 그걸 골랐어?\"", "グループに聞く：「どうしてそれを選んだの？」", "Ich frage meine Gruppe: „Warum habt ihr das gewählt?“", "Chiedo al mio gruppo: “Perché avete scelto questo?”"],
"Asking good questions is driving your learning.": ["提出好问题，就是在驾驶你的学习。", "좋은 질문을 하는 건 배움을 운전하는 거예요.", "よい質問をするのは、学びを運転することだよ。", "Gute Fragen stellen heißt, dein Lernen zu steuern.", "Fare buone domande è guidare il tuo apprendimento."],
"I copy my friend's answer.": ["我抄朋友的答案。", "나는 친구의 답을 베껴요.", "友だちの答えを写す。", "Ich schreibe die Antwort meines Freundes ab.", "Copio la risposta del mio amico."],
"Copying is riding along. A driver thinks for themselves.": ["抄答案就是坐车跟着走。司机会自己思考。", "베끼는 건 그냥 타고 가는 거예요. 운전자는 스스로 생각해요.", "写すのは乗っているだけ。運転手は自分で考える。", "Abschreiben heißt nur mitfahren. Ein Fahrer denkt selbst.", "Copiare è farsi portare. Chi guida pensa con la propria testa."],
"The first way does not work, so I try a new way.": ["第一种方法不行，所以我试一种新方法。", "첫 번째 방법이 안 돼서 새로운 방법을 시도해요.", "最初のやり方がうまくいかないので、新しいやり方を試す。", "Der erste Weg klappt nicht, also probiere ich einen neuen.", "Il primo modo non funziona, quindi ne provo uno nuovo."],
"Trying again in a new way is driving.": ["用新方法再试一次，就是在驾驶。", "새로운 방법으로 다시 해 보는 건 운전이에요.", "新しいやり方でもう一度試すのは運転だよ。", "Es auf neue Art nochmal versuchen heißt fahren.", "Riprovare in un modo nuovo è guidare."],
"I say “I'm finished” and stop working.": ["我说“我做完了”，然后停下来。", "나는 \"다 했어요\"라고 말하고 멈춰요.", "「終わった」と言って、やめてしまう。", "Ich sage „Ich bin fertig“ und höre auf zu arbeiten.", "Dico “Ho finito” e smetto di lavorare."],
"Stopping early is being a passenger. A driver checks and improves.": ["过早停下就是当乘客。司机会检查并改进。", "일찍 멈추는 건 승객이에요. 운전자는 확인하고 더 좋게 만들어요.", "早くやめるのは乗客。運転手は確かめて、よりよくする。", "Zu früh aufhören heißt Beifahrer sein. Ein Fahrer prüft und verbessert.", "Fermarsi presto è fare il passeggero. Chi guida controlla e migliora."],
"I check my answer and fix a mistake.": ["我检查答案并改正一个错误。", "나는 답을 확인하고 실수를 고쳐요.", "答えを確かめて、まちがいを直す。", "Ich prüfe meine Antwort und verbessere einen Fehler.", "Controllo la mia risposta e correggo un errore."],
"Checking and fixing is driving.": ["检查和改正就是在驾驶。", "확인하고 고치는 건 운전이에요.", "確かめて直すのは運転だよ。", "Prüfen und verbessern heißt fahren.", "Controllare e correggere è guidare."],
"I say “I don't know” and wait.": ["我说“我不知道”，然后等着。", "나는 \"모르겠어요\"라고 말하고 기다려요.", "「わからない」と言って、待つ。", "Ich sage „Ich weiß nicht“ und warte.", "Dico “Non lo so” e aspetto."],
"Waiting is being a passenger. A driver tries something or asks a clear question.": ["等待就是当乘客。司机会试一试，或者提一个清楚的问题。", "기다리는 건 승객이에요. 운전자는 뭔가 시도하거나 분명한 질문을 해요.", "待つのは乗客。運転手は何か試すか、はっきりした質問をする。", "Warten heißt Beifahrer sein. Ein Fahrer probiert etwas oder stellt eine klare Frage.", "Aspettare è fare il passeggero. Chi guida prova qualcosa o fa una domanda chiara."],
"I am stuck, so I ask the teacher a clear question about step {0}.": ["我卡住了，所以我就第 {0} 步向老师提一个清楚的问题。", "막혀서 선생님께 {0}단계에 대해 분명한 질문을 해요.", "行きづまったので、ステップ{0}について先生にはっきり質問する。", "Ich komme nicht weiter, also stelle ich der Lehrkraft eine klare Frage zu Schritt {0}.", "Sono bloccato, quindi faccio all'insegnante una domanda chiara sul passo {0}."],
"Asking for help can be driving when you choose what to ask.": ["当你自己决定问什么时，求助也可以是在驾驶。", "무엇을 물을지 내가 고르면, 도움을 청하는 것도 운전이 될 수 있어요.", "何を聞くかを自分で選べば、助けを求めるのも運転になるよ。", "Um Hilfe bitten kann Fahren sein, wenn du selbst wählst, was du fragst.", "Chiedere aiuto può essere guidare, quando scegli tu che cosa chiedere."],
# level 2
"I pick a shape and drop it. I don't wait for instructions.": ["我选一个形状然后让它落下。我不等指示。", "나는 모양을 골라서 떨어뜨려요. 지시를 기다리지 않아요.", "形を選んで落とす。指示を待たない。", "Ich wähle eine Form und lasse sie fallen. Ich warte nicht auf Anweisungen.", "Scelgo una forma e la lascio cadere. Non aspetto istruzioni."],
"You started on your own.": ["你自己开始了。", "스스로 시작했어요.", "自分から始めたね。", "Du hast selbst angefangen.", "Hai cominciato da solo."],
"I decide where to start my homework.": ["我决定从哪里开始写作业。", "나는 숙제를 어디서부터 시작할지 정해요.", "宿題をどこから始めるか自分で決める。", "Ich entscheide, wo ich mit meinen Hausaufgaben anfange.", "Decido da dove cominciare i compiti."],
"You chose where to begin, on your own.": ["你自己决定了从哪里开始。", "어디서 시작할지 스스로 골랐어요.", "どこから始めるか、自分で選んだね。", "Du hast selbst gewählt, wo du anfängst.", "Hai scelto da solo da dove cominciare."],
"I get my equipment ready by myself.": ["我自己把用具准备好。", "나는 준비물을 스스로 챙겨요.", "道具を自分で用意する。", "Ich mache meine Sachen selbst bereit.", "Preparo da solo il materiale."],
"You got ready without being told.": ["没人提醒你就准备好了。", "누가 말하지 않아도 준비했어요.", "言われなくても準備できたね。", "Du hast dich bereit gemacht, ohne dass es dir jemand gesagt hat.", "Ti sei preparato senza che nessuno te lo dicesse."],
"I explain why my method should work.": ["我解释为什么我的方法应该有效。", "나는 내 방법이 왜 될지 설명해요.", "自分のやり方がなぜうまくいくはずか説明する。", "Ich erkläre, warum meine Methode funktionieren sollte.", "Spiego perché il mio metodo dovrebbe funzionare."],
"Explaining your thinking is talking to learn.": ["解释你的想法，就是通过交流学习。", "내 생각을 설명하는 건 말하며 배우기예요.", "考えを説明するのは、話して学ぶことだよ。", "Dein Denken erklären heißt durch Reden lernen.", "Spiegare il tuo ragionamento è parlare per imparare."],
"I ask my partner a question about their idea.": ["我就同伴的想法问一个问题。", "나는 짝의 생각에 대해 질문해요.", "ペアの考えについて質問する。", "Ich stelle meinem Partner eine Frage zu seiner Idee.", "Faccio una domanda al mio compagno sulla sua idea."],
"Asking about an idea is talking to learn.": ["就一个想法提问，就是通过交流学习。", "생각에 대해 묻는 건 말하며 배우기예요.", "考えについて質問するのは、話して学ぶことだよ。", "Nach einer Idee fragen heißt durch Reden lernen.", "Fare domande su un'idea è parlare per imparare."],
"I add to my friend's idea: “Yes, and…”": ["我补充朋友的想法：“对，而且……”", "나는 친구의 생각에 더해요: \"맞아, 그리고…\"", "友だちの考えに付け足す：「そうだね、それに…」", "Ich ergänze die Idee meines Freundes: „Ja, und …“", "Aggiungo qualcosa all'idea del mio amico: “Sì, e…”"],
"Building on an idea is talking to learn.": ["在别人的想法上继续发展，就是通过交流学习。", "생각을 이어서 발전시키는 건 말하며 배우기예요.", "考えを広げるのは、話して学ぶことだよ。", "Auf einer Idee aufbauen heißt durch Reden lernen.", "Costruire su un'idea è parlare per imparare."],
"I try a graph instead of a table.": ["我试着用图表代替表格。", "나는 표 대신 그래프를 시도해요.", "表のかわりにグラフを試す。", "Ich probiere ein Diagramm statt einer Tabelle.", "Provo un grafico invece di una tabella."],
"A different way to show it means trying new ways.": ["用不同的方式来展示，就是尝试新方法。", "다른 방식으로 보여 주는 건 새로운 방법 시도하기예요.", "ちがう見せ方をするのは、新しいやり方を試すことだよ。", "Es anders darzustellen heißt neue Wege ausprobieren.", "Mostrarlo in un modo diverso è provare strade nuove."],
"I test a design that nobody else is using.": ["我测试一个别人都没用的设计。", "나는 아무도 쓰지 않는 디자인을 시험해요.", "だれも使っていないデザインを試す。", "Ich teste ein Design, das sonst niemand benutzt.", "Provo un progetto che nessun altro sta usando."],
"A design nobody else tried means trying new ways.": ["没人试过的设计，就是尝试新方法。", "아무도 안 해 본 디자인은 새로운 방법 시도하기예요.", "だれも試していないデザインは、新しいやり方を試すことだよ。", "Ein Design, das noch niemand probiert hat, heißt neue Wege ausprobieren.", "Un progetto che nessuno ha provato è provare strade nuove."],
"I solve the equation a second, different way.": ["我用第二种不同的方法解方程。", "나는 방정식을 두 번째, 다른 방법으로 풀어요.", "方程式を2つ目の、ちがうやり方で解く。", "Ich löse die Gleichung auf eine zweite, andere Art.", "Risolvo l'equazione in un secondo modo, diverso."],
"A second method means trying new ways.": ["第二种方法，就是尝试新方法。", "두 번째 방법은 새로운 방법 시도하기예요.", "2つ目のやり方は、新しいやり方を試すことだよ。", "Eine zweite Methode heißt neue Wege ausprobieren.", "Un secondo metodo è provare strade nuove."],
"I put my answer back into the equation to check it.": ["我把答案代回方程里检查。", "나는 답을 방정식에 다시 넣어서 확인해요.", "答えを方程式にもどして確かめる。", "Ich setze meine Antwort in die Gleichung ein, um sie zu prüfen.", "Rimetto la mia risposta nell'equazione per controllarla."],
"Testing your answer means checking.": ["检验你的答案，就是检查。", "답을 시험해 보는 건 확인하기예요.", "答えをためすのは、確かめることだよ。", "Deine Antwort testen heißt prüfen.", "Verificare la risposta è controllare."],
"I look at my results and fix a mistake.": ["我看自己的结果，并改正一个错误。", "나는 결과를 보고 실수를 고쳐요.", "結果を見て、まちがいを直す。", "Ich schaue mir meine Ergebnisse an und verbessere einen Fehler.", "Guardo i miei risultati e correggo un errore."],
"Finding and fixing a mistake is check and fix.": ["找到并改正错误，就是检查并改正。", "실수를 찾아 고치는 건 확인하고 고치기예요.", "まちがいを見つけて直すのは、確かめて直すことだよ。", "Einen Fehler finden und verbessern heißt prüfen und verbessern.", "Trovare e correggere un errore è controllare e correggere."],
"I compare Round {0} and Round {1} to see what got better.": ["我比较第 {0} 轮和第 {1} 轮，看看哪里变好了。", "나는 {0}라운드와 {1}라운드를 비교해서 무엇이 나아졌는지 봐요.", "ラウンド{0}とラウンド{1}をくらべて、何がよくなったか見る。", "Ich vergleiche Runde {0} und Runde {1}, um zu sehen, was besser wurde.", "Confronto il turno {0} e il turno {1} per vedere che cosa è migliorato."],
"Looking back to improve is check and fix.": ["回头看并改进，就是检查并改正。", "돌아보며 더 좋게 만드는 건 확인하고 고치기예요.", "ふり返ってよくするのは、確かめて直すことだよ。", "Zurückschauen, um besser zu werden, heißt prüfen und verbessern.", "Guardare indietro per migliorare è controllare e correggere."],
# level 3
"Mei folds her paper and drops it first.": ["Mei 把纸折好，第一个让它落下。", "Mei는 종이를 접어서 제일 먼저 떨어뜨려요.", "Mei は紙を折って、最初に落とす。", "Mei faltet ihr Papier und lässt es als Erste fallen.", "Mei piega il suo foglio e lo lascia cadere per prima."],
"Yes. You can see it. That is evidence.": ["是的。你能看到。这就是证据。", "네. 눈으로 볼 수 있어요. 그게 증거예요.", "そう。見ることができる。それが証拠だよ。", "Ja. Man kann es sehen. Das ist ein Beleg.", "Sì. Si può vedere. Questa è una prova."],
"Jun says: “I think mine is slow because it is wide.”": ["Jun 说：“我觉得我的落得慢，因为它很宽。”", "Jun이 말해요: \"내 건 넓어서 느린 것 같아.\"", "Jun が言う：「ぼくのは幅が広いから遅いと思う。」", "Jun sagt: „Ich glaube, meins ist langsam, weil es breit ist.“", "Jun dice: “Secondo me il mio è lento perché è largo.”"],
"Yes. You can hear it. That is evidence.": ["是的。你能听到。这就是证据。", "네. 귀로 들을 수 있어요. 그게 증거예요.", "そう。聞くことができる。それが証拠だよ。", "Ja. Man kann es hören. Das ist ein Beleg.", "Sì. Si può sentire. Questa è una prova."],
"Ali changes his design after he hears an idea.": ["Ali 听到一个想法后改了他的设计。", "Ali는 아이디어를 듣고 나서 디자인을 바꿔요.", "Ali はアイデアを聞いたあと、デザインを変える。", "Ali ändert sein Design, nachdem er eine Idee gehört hat.", "Ali cambia il suo progetto dopo aver sentito un'idea."],
"Yes. You can see the change. That is evidence.": ["是的。你能看到这个改变。这就是证据。", "네. 바뀐 걸 볼 수 있어요. 그게 증거예요.", "そう。変化が見える。それが証拠だよ。", "Ja. Man kann die Änderung sehen. Das ist ein Beleg.", "Sì. Si vede il cambiamento. Questa è una prova."],
"Sara writes a second way to solve the problem.": ["Sara 写出了解决问题的第二种方法。", "Sara는 문제를 푸는 두 번째 방법을 써요.", "Sara は問題の2つ目の解き方を書く。", "Sara schreibt einen zweiten Weg auf, die Aufgabe zu lösen.", "Sara scrive un secondo modo per risolvere il problema."],
"Yes. You can see her work. That is evidence.": ["是的。你能看到她的作业。这就是证据。", "네. 그녀의 풀이를 볼 수 있어요. 그게 증거예요.", "そう。彼女の作業が見える。それが証拠だよ。", "Ja. Man kann ihre Arbeit sehen. Das ist ein Beleg.", "Sì. Si vede il suo lavoro. Questa è una prova."],
"Tom is clever.": ["Tom 很聪明。", "Tom은 똑똑해요.", "Tom はかしこい。", "Tom ist schlau.", "Tom è intelligente."],
"No. That is an opinion. Evidence is something you see or hear.": ["不是。这是一个看法。证据是你能看到或听到的东西。", "아니요. 그건 의견이에요. 증거는 보거나 들을 수 있는 거예요.", "ちがう。それは意見。証拠は見たり聞いたりできるものだよ。", "Nein. Das ist eine Meinung. Ein Beleg ist etwas, das man sieht oder hört.", "No. Questa è un'opinione. Una prova è qualcosa che si vede o si sente."],
"Lina probably likes science.": ["Lina 可能喜欢科学。", "Lina는 아마 과학을 좋아할 거예요.", "Lina はたぶん理科が好き。", "Lina mag wahrscheinlich Naturwissenschaften.", "Probabilmente a Lina piacciono le scienze."],
"No. That is a guess. Evidence is something you see or hear.": ["不是。这是一个猜测。证据是你能看到或听到的东西。", "아니요. 그건 추측이에요. 증거는 보거나 들을 수 있는 거예요.", "ちがう。それは推測。証拠は見たり聞いたりできるものだよ。", "Nein. Das ist eine Vermutung. Ein Beleg ist etwas, das man sieht oder hört.", "No. Questa è un'ipotesi. Una prova è qualcosa che si vede o si sente."],
"Ben looks like he wants to talk.": ["Ben 看起来想说话。", "Ben은 말하고 싶은 것처럼 보여요.", "Ben は話したそうに見える。", "Ben sieht aus, als wollte er etwas sagen.", "Ben sembra voler parlare."],
"No. That is a guess. Did he say anything? Evidence is what you see or hear.": ["不是。这是一个猜测。他说了什么吗？证据是你看到或听到的东西。", "아니요. 그건 추측이에요. 그가 뭐라고 말했나요? 증거는 보거나 듣는 거예요.", "ちがう。それは推測。彼は何か言った？証拠は見たり聞いたりしたことだよ。", "Nein. Das ist eine Vermutung. Hat er etwas gesagt? Ein Beleg ist, was man sieht oder hört.", "No. Questa è un'ipotesi. Ha detto qualcosa? Una prova è ciò che si vede o si sente."],
"I think Ana is a good learner.": ["我觉得 Ana 是个好学习者。", "Ana는 잘 배우는 학생 같아요.", "Ana はよく学ぶ人だと思う。", "Ich glaube, Ana lernt gut.", "Secondo me Ana impara bene."],
"No. That is an opinion. What did Ana do or say?": ["不是。这是一个看法。Ana 做了什么或说了什么？", "아니요. 그건 의견이에요. Ana가 무엇을 하거나 말했나요?", "ちがう。それは意見。Ana は何をした？何を言った？", "Nein. Das ist eine Meinung. Was hat Ana getan oder gesagt?", "No. Questa è un'opinione. Che cosa ha fatto o detto Ana?"],
# end screen
"You reached the finish!": ["你到达终点了！", "결승선에 도착했어요!", "ゴールに着いた！", "Du hast das Ziel erreicht!", "Sei arrivato al traguardo!"],
"Your practice fan: one slice for each skill": ["你的练习扇形图：每项技能一片", "연습 부채: 기술마다 한 조각", "練習用の扇：スキルごとに1つ", "Dein Übungsfächer: ein Stück für jede Fähigkeit", "Il tuo ventaglio di prova: una fetta per ogni abilità"],
"Practice fan: a longer slice means you found that skill more often in Level {0}. This is a game, not a real report.": ["练习扇形图：哪一片越长，说明你在第 {0} 关里越常找对这项技能。这是游戏，不是真正的报告。", "연습 부채: 조각이 길수록 {0}단계에서 그 기술을 더 자주 찾았다는 뜻이에요. 게임일 뿐, 진짜 리포트가 아니에요.", "練習用の扇：長い部分ほど、レベル{0}でそのスキルをよく見つけたということ。これはゲームで、本物のレポートではないよ。", "Übungsfächer: Ein längeres Stück heißt, dass du diese Fähigkeit in Level {0} öfter gefunden hast. Das ist ein Spiel, kein echter Bericht.", "Ventaglio di prova: una fetta più lunga significa che hai trovato quell'abilità più spesso nel livello {0}. È un gioco, non un vero report."],
"Remember:": ["记住：", "기억해요:", "おぼえておこう：", "Denk daran:", "Ricorda:"],
"a driver chooses, asks, tries and checks. Asking for help can be driving too, when you choose what to ask.": ["司机会选择、提问、尝试和检查。当你自己决定问什么时，求助也可以是在驾驶。", "운전자는 고르고, 묻고, 시도하고, 확인해요. 무엇을 물을지 내가 고르면 도움을 청하는 것도 운전이에요.", "運転手は選び、質問し、試し、確かめる。何を聞くかを自分で選べば、助けを求めるのも運転だよ。", "Ein Fahrer wählt, fragt, probiert und prüft. Um Hilfe bitten kann auch Fahren sein, wenn du wählst, was du fragst.", "chi guida sceglie, chiede, prova e controlla. Anche chiedere aiuto può essere guidare, quando scegli tu che cosa chiedere."],
"Your turn in class:": ["课堂上轮到你了：", "수업에서 내 차례:", "授業でやってみよう：", "Du bist dran, im Unterricht:", "Tocca a te in classe:"],
"pick one skill and try it in your next lesson.": ["选一项技能，在下一节课试一试。", "기술 하나를 골라서 다음 수업에서 해 봐요.", "スキルを1つ選んで、次の授業で試そう。", "Wähle eine Fähigkeit und probiere sie in deiner nächsten Stunde aus.", "scegli un'abilità e provala nella prossima lezione."],
"Play again ↻": ["再玩一次 ↻", "다시 하기 ↻", "もう一度遊ぶ ↻", "Nochmal spielen ↻", "Gioca ancora ↻"],
"Read the four steps again": ["再读一遍四个步骤", "네 단계를 다시 읽기", "4つのステップをもう一度読む", "Die vier Schritte nochmal lesen", "Rileggi i quattro passi"],
"Amazing driving! You really understand Agency in Learning.": ["开得太棒了！你真的理解了学习自主力。", "멋진 운전이에요! 학습 주도성을 정말 잘 이해했어요.", "すばらしい運転！学びの主体性がよくわかっているね。", "Super gefahren! Du verstehst Selbststeuerung beim Lernen wirklich.", "Guida fantastica! Hai davvero capito l'autonomia nell'apprendimento."],
"Good driving! Play again to find even more evidence.": ["开得不错！再玩一次，找到更多证据。", "잘 운전했어요! 다시 해서 증거를 더 찾아봐요.", "いい運転！もう一度遊んで、もっと証拠を見つけよう。", "Gut gefahren! Spiel nochmal und finde noch mehr Belege.", "Bella guida! Gioca ancora per trovare ancora più prove."],
"Good start! Read the four steps again, then play one more time.": ["好的开始！再读一遍四个步骤，然后再玩一次。", "좋은 출발이에요! 네 단계를 다시 읽고 한 번 더 해 봐요.", "いいスタート！4つのステップをもう一度読んで、もう1回遊ぼう。", "Guter Anfang! Lies die vier Schritte nochmal und spiele dann noch einmal.", "Buon inizio! Rileggi i quattro passi, poi gioca un'altra volta."],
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
