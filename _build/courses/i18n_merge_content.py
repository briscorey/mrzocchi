#!/usr/bin/env python3
"""Merge _build/courses/i18n_content_<lang>.json + EXTRA into static/i18n/<lang>.json (append-only)."""
import json, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
L = ['zh', 'ko', 'ja', 'de', 'it']
EXTRA = [
('One organism lives on or in a host and feeds on it, harming it.','一种生物生活在宿主体表或体内并以其为食，对宿主造成伤害。','한 생물이 숙주의 몸 위나 안에 살며 숙주를 먹고 해를 끼쳐요.','ある生物が宿主の体の表面や内部にすみ、宿主から栄養をとって害を与える関係。','Ein Lebewesen lebt auf oder in einem Wirt, ernährt sich von ihm und schadet ihm.','Un organismo vive sopra o dentro un ospite e se ne nutre, danneggiandolo.'),
('When A exerts a force on B, B exerts an equal and opposite force on A.','当A对B施加一个力时，B也对A施加一个大小相等、方向相反的力。','A가 B에 힘을 가하면, B도 A에 크기가 같고 방향이 반대인 힘을 가해요.','AがBに力を加えると、BもAに同じ大きさで逆向きの力を加える。','Wenn A eine Kraft auf B ausübt, übt B eine gleich große, entgegengesetzte Kraft auf A aus.','Quando A esercita una forza su B, B esercita su A una forza uguale e opposta.'),
('The value of the output when the input is 0, like a starting fee.','输入为0时的输出值，例如起步费。','입력이 0일 때의 출력값, 예를 들어 기본요금.','入力が0のときの出力の値。例：基本料金。','Der Ausgabewert, wenn die Eingabe 0 ist, z. B. eine Grundgebühr.','Il valore dell’uscita quando l’entrata è 0, come una tariffa fissa iniziale.'),
('Unit review test','单元复习测验','단원 복습 테스트','単元まとめテスト','Test zur Einheit','Verifica di fine unità'),
('🏁 Unit review test','🏁 单元复习测验','🏁 단원 복습 테스트','🏁 単元まとめテスト','🏁 Test zur Einheit','🏁 Verifica di fine unità'),
('Printable practice sheet','可打印练习单','인쇄용 연습지','印刷用練習プリント','Übungsblatt zum Ausdrucken','Scheda di esercizi stampabile'),
('🖨️ Printable practice sheet','🖨️ 可打印练习单','🖨️ 인쇄용 연습지','🖨️ 印刷用練習プリント','🖨️ Übungsblatt zum Ausdrucken','🖨️ Scheda di esercizi stampabile'),
('10 fresh questions + answer key on A4. New questions every time.','A4纸上10道新题＋答案。每次都是新题。','A4 용지에 새 문제 10개 + 정답. 매번 새로운 문제.','A4に新しい問題10問＋解答。毎回新しい問題。','10 neue Fragen + Lösungen auf A4. Jedes Mal neue Fragen.','10 domande nuove + soluzioni su A4. Domande nuove ogni volta.'),
('Answer key','答案','정답','解答','Lösungen','Soluzioni'),
('Include answer key','包含答案','정답 포함','解答をつける','Lösungen beifügen','Includi le soluzioni'),
('New questions','新题目','새 문제','新しい問題','Neue Fragen','Nuove domande'),
('Print','打印','인쇄','印刷','Drucken','Stampa'),
('Close','关闭','닫기','閉じる','Schließen','Chiudi'),
('Name','姓名','이름','名前','Name','Nome'),
('Date','日期','날짜','日付','Datum','Data'),
('Class','班级','반','クラス','Klasse','Classe'),
('Score','得分','점수','得点','Punkte','Punteggio'),
('Working','解题过程','풀이','途中式','Rechenweg','Procedimento'),
('Revise','复习','복습','復習','Wiederholen','Ripassa'),
('Solid','掌握了','탄탄해요','バッチリ','Sitzt','Solido'),
('Take a new review test','再做一次新的复习测验','새 복습 테스트 하기','新しいまとめテストに挑戦','Neuen Test machen','Fai una nuova verifica'),
('No hints','无提示','힌트 없음','ヒントなし','Keine Tipps','Nessun aiuto'),
]
for i, lang in enumerate(L, 1):
    p = os.path.join(ROOT, 'static', 'i18n', lang + '.json')
    d = json.load(open(p)); n = 0
    c = json.load(open(os.path.join(ROOT, '_build', 'courses', f'i18n_content_{lang}.json')))
    for k, v in list(c.items()) + [(r[0], r[i]) for r in EXTRA]:
        if k not in d and v:
            d[k] = v; n += 1
    json.dump(d, open(p, 'w'), ensure_ascii=False, separators=(',', ':'))
    print(lang, '+', n, '=', len(d))
