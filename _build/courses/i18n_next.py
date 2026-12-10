#!/usr/bin/env python3
"""Translations for the 'What should I do next?' panel (append-only merge)."""
import json, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
L = ['zh','ko','ja','de','it']
T = [
('What should I do next?','我接下来该做什么？','다음에 뭘 해야 할까요?','次は何をすればいい？','Was mache ich als Nächstes?','Cosa devo fare adesso?'),
('Your plan, based on your progress on this device.','根据你在这台设备上的进度制定的计划。','이 기기에 저장된 진행 상황을 바탕으로 한 나의 계획.','この端末の進捗にもとづくあなたのプラン。','Dein Plan, basierend auf deinem Fortschritt auf diesem Gerät.','Il tuo piano, in base ai tuoi progressi su questo dispositivo.'),
('Which course are you studying?','你在学习哪门课程？','어떤 코스를 공부하고 있나요?','どのコースを勉強している？','Welchen Kurs machst du?','Quale corso stai studiando?'),
('lessons mastered','课已掌握','수업 마스터','レッスンをマスター','Lektionen gemeistert','lezioni padroneggiate'),
('unit tests passed','单元测验已通过','단원 테스트 통과','単元テスト合格','Einheitstests bestanden','verifiche di unità superate'),
('Switch course','切换课程','코스 바꾸기','コースを変更','Kurs wechseln','Cambia corso'),
('Course complete!','课程完成！','코스 완료!','コース修了！','Kurs geschafft!','Corso completato!'),
('Every lesson mastered and every unit test passed. Try Gold practice or the Go further challenges.','所有课都已掌握，所有单元测验都已通过。试试金牌练习或拓展挑战吧。','모든 수업을 마스터하고 모든 단원 테스트를 통과했어요. 금 레벨 연습이나 더 나아가기 도전을 해 보세요.','すべてのレッスンをマスターし、すべての単元テストに合格！ゴールド練習や「さらに深く」に挑戦しよう。','Alle Lektionen gemeistert und alle Einheitstests bestanden. Probier Gold-Übungen oder die Weiterdenken-Aufgaben.','Tutte le lezioni padroneggiate e tutte le verifiche superate. Prova gli esercizi Oro o le sfide Vai oltre.'),
('Do this first','先做这个','이것부터','まずこれ','Zuerst','Fai prima questo'),
('Lesson','第','수업','レッスン','Lektion','Lezione'),
('Finish what you started','完成你开始的内容','시작한 것 끝내기','始めたことを終わらせよう','Mach fertig, was du angefangen hast','Finisci quello che hai iniziato'),
('Best check score:','检测最高分：','최고 확인 점수:','チェックの最高得点：','Bestes Check-Ergebnis:','Miglior punteggio nella verifica:'),
('you need 4 to master it.','需要4分才能掌握。','4점이 있어야 마스터해요.','4問正解でマスター。','du brauchst 4, um sie zu meistern.','te ne servono 4 per padroneggiarla.'),
('You have practised but not taken the lesson check yet.','你已经练习过，但还没有做课堂检测。','연습은 했지만 아직 수업 확인을 하지 않았어요.','練習はしたけど、まだレッスンチェックをしていない。','Du hast geübt, aber den Lektionscheck noch nicht gemacht.','Ti sei esercitato ma non hai ancora fatto la verifica.'),
('Review and retry →','复习并重试 →','복습하고 다시 하기 →','復習して再挑戦 →','Wiederholen und neu versuchen →','Ripassa e riprova →'),
('Take the check →','去做检测 →','확인하러 가기 →','チェックを受ける →','Zum Check →','Fai la verifica →'),
('Catch up on a missed lesson','补上错过的课','놓친 수업 따라잡기','休んだレッスンを取り戻そう','Verpasste Lektion nachholen','Recupera una lezione persa'),
('You have done later lessons but not this one yet.','你已经学了后面的课，但还没学这一课。','뒤의 수업은 했지만 이 수업은 아직 안 했어요。'.replace('。','.'),'後のレッスンはやったけど、これはまだ。','Du hast spätere Lektionen gemacht, diese aber noch nicht.','Hai fatto lezioni successive ma non ancora questa.'),
('Catch up →','去补课 →','따라잡기 →','取り戻す →','Nachholen →','Recupera →'),
('Take the unit review test','参加单元复习测验','단원 복습 테스트 보기','単元まとめテストを受けよう','Mach den Test zur Einheit','Fai la verifica di fine unità'),
('You have mastered every lesson in this unit. Prove it!','你已经掌握了本单元的每一课。来证明一下吧！','이 단원의 모든 수업을 마스터했어요. 증명해 보세요!','この単元のすべてのレッスンをマスターした。証明しよう！','Du hast jede Lektion dieser Einheit gemeistert. Beweis es!','Hai padroneggiato ogni lezione di questa unità. Dimostralo!'),
('Start the test →','开始测验 →','테스트 시작 →','テスト開始 →','Test starten →','Inizia la verifica →'),
('Retake the unit review test','重做单元复习测验','단원 복습 테스트 다시 보기','単元まとめテストに再挑戦','Wiederhole den Test zur Einheit','Rifai la verifica di fine unità'),
('aim for 70% or more.','争取达到70%以上。','70% 이상을 목표로!','70%以上を目指そう。','Ziel: 70 % oder mehr.','punta al 70% o più.'),
('Try again →','再试一次 →','다시 하기 →','もう一度 →','Nochmal →','Riprova →'),
('Refresh a whole unit','复习整个单元','단원 전체 복습','単元全体を復習','Eine ganze Einheit auffrischen','Ripassa un’intera unità'),
('Last review test','上次复习测验','마지막 복습 테스트','前回のまとめテスト','Letzter Test','Ultima verifica'),
('A new test keeps it fresh.','做一次新测验，让知识保持新鲜。','새 테스트로 기억을 새롭게 해요.','新しいテストで記憶をキープ。','Ein neuer Test hält es frisch.','Una nuova verifica lo mantiene fresco.'),
('Refresh →','去复习 →','복습하기 →','復習する →','Auffrischen →','Ripassa →'),
('Quick refresh','快速复习','빠른 복습','さっと復習','Kurz auffrischen','Ripasso veloce'),
('You mastered this','你掌握这一课是在','이 수업을 마스터한 때:','マスターしたのは','Du hast das gemeistert:','L’hai padroneggiata'),
('One quick check keeps it in your memory.','做一次快速检测，帮助你记住它。','빠른 확인 한 번이면 기억에 남아요.','チェックを1回やれば記憶に残る。','Ein kurzer Check hält es im Gedächtnis.','Una verifica veloce te la fa ricordare.'),
('Next new lesson','下一节新课','다음 새 수업','次の新しいレッスン','Nächste neue Lektion','Prossima lezione nuova'),
('Start here','从这里开始','여기서 시작','ここから始めよう','Starte hier','Inizia qui'),
('The next lesson you have not started yet.','你还没开始的下一节课。','아직 시작하지 않은 다음 수업이에요.','まだ始めていない次のレッスン。','Die nächste Lektion, die du noch nicht angefangen hast.','La prossima lezione che non hai ancora iniziato.'),
('Begin with Learn, then the worked example, then practise.','先看“学习”，再看例题，然后练习。','배우기, 예제, 연습 순서로 시작해요.','「学ぶ」、例題、練習の順に進めよう。','Beginne mit Lernen, dann das Beispiel, dann üben.','Inizia da Impara, poi l’esempio svolto, poi esercitati.'),
('Go →','开始 →','가기 →','進む →','Los →','Vai →'),
('today','今天','오늘','今日','heute','oggi'),('yesterday','昨天','어제','昨日','gestern','ieri'),('days ago','天前','일 전','日前','Tagen','giorni fa'),
('What next?','接下来做什么？','다음은?','次は？','Was jetzt?','E adesso?'),
('🧭 What next?','🧭 接下来做什么？','🧭 다음은?','🧭 次は？','🧭 Was jetzt?','🧭 E adesso?'),
]
for i, lang in enumerate(L, 1):
    p = os.path.join(ROOT, 'static', 'i18n', lang + '.json'); d = json.load(open(p)); n = 0
    for row in T:
        if row[0] not in d: d[row[0]] = row[i]; n += 1
    json.dump(d, open(p, 'w'), ensure_ascii=False, separators=(',', ':')); print(lang, '+', n)
