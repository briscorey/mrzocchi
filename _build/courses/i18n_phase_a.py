#!/usr/bin/env python3
"""Translations for the trail map and reading toolkit (append-only merge)."""
import json, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
L = ['zh','ko','ja','de','it']
T = [
('{0} min read','{0} 分钟阅读','{0}분 읽기','{0}分で読める','{0} Min. Lesezeit','{0} min di lettura'),
('{0} key words','{0} 个关键词','핵심 단어 {0}개','キーワード {0}個','{0} Schlüsselwörter','{0} parole chiave'),
('Figure','图','그림','図','Abbildung','Figura'),
('Key ideas','核心要点','핵심 개념','大事なポイント','Kernideen','Idee chiave'),
('The big idea','核心概念','큰 개념','大きな考え','Die große Idee','La grande idea'),
('Watch out','注意','주의','注意','Achtung','Attenzione'),
('In the margin','页边','여백에','欄外','Am Rand','A margine'),
('Swipe →','滑动 →','밀어서 보기 →','スワイプ →','Wischen →','Scorri →'),
('Try it first, then peek!','先自己试试，再看答案！','먼저 풀어 보고, 그다음 확인!','まず自分で解いてから見よう！','Erst selbst probieren, dann spicken!','Prima provaci, poi sbircia!'),
('Question','问题','문제','問題','Frage','Domanda'),
('Answer','答案','정답','答え','Antwort','Risposta'),
('Reading tools','阅读工具','읽기 도구','読書ツール','Lesewerkzeuge','Strumenti di lettura'),
('Smaller text','缩小文字','글자 작게','文字を小さく','Kleinere Schrift','Testo più piccolo'),
('Bigger text','放大文字','글자 크게','文字を大きく','Größere Schrift','Testo più grande'),
('Text size','文字大小','글자 크기','文字サイズ','Schriftgröße','Dimensione del testo'),
('Read aloud','朗读','소리 내어 읽기','読み上げ','Vorlesen','Leggi ad alta voce'),
('Resume','继续','계속','再開','Weiter','Riprendi'),
('Stop','停止','정지','停止','Stopp','Stop'),
('Bilingual key words','双语关键词','이중 언어 핵심 단어','二か国語キーワード','Zweisprachige Schlüsselwörter','Parole chiave bilingui'),
('Easy-read font','易读字体','읽기 쉬운 글꼴','読みやすいフォント','Leicht lesbare Schrift','Carattere facile da leggere'),
('Focus mode','专注模式','집중 모드','集中モード','Fokusmodus','Modalità concentrazione'),
('Listen','听','듣기','聞く','Anhören','Ascolta'),
('Read aloud is not available in this browser.','此浏览器不支持朗读。','이 브라우저에서는 소리 내어 읽기를 사용할 수 없어요.','このブラウザでは読み上げを使えません。','Vorlesen ist in diesem Browser nicht verfügbar.','La lettura ad alta voce non è disponibile in questo browser.'),
('Sorry — no voice is available on this device.','抱歉——此设备上没有可用的语音。','죄송해요 — 이 기기에서 사용할 수 있는 음성이 없어요.','ごめんなさい — この端末では音声が使えません。','Leider ist auf diesem Gerät keine Stimme verfügbar.','Spiacenti — su questo dispositivo non c’è nessuna voce disponibile.'),
('Your trail map','你的路线图','나의 탐험 지도','あなたのトレイルマップ','Deine Wanderkarte','La tua mappa del sentiero'),
('Every stop is a unit. Master its lessons to light up the trail to the summit.','每一站都是一个单元。掌握其中的课，点亮通往山顶的小路。','각 정류장은 하나의 단원이에요. 수업을 마스터해서 정상까지 길을 밝혀요.','それぞれの停留所が単元です。レッスンをマスターして山頂への道を照らそう。','Jede Station ist eine Einheit. Meistere ihre Lektionen und erleuchte den Weg zum Gipfel.','Ogni tappa è un’unità. Padroneggia le sue lezioni per illuminare il sentiero fino alla vetta.'),
('Map key','图例','지도 범례','凡例','Legende','Legenda'),
('You are here','你在这里','현재 위치','現在地','Du bist hier','Sei qui'),
('Unit mastered','单元已掌握','단원 마스터','単元マスター','Einheit gemeistert','Unità padroneggiata'),
('Review test passed','复习测验已通过','복습 테스트 통과','まとめテスト合格','Test bestanden','Verifica superata'),
('Unit {0}','第{0}单元','{0}단원','単元{0}','Einheit {0}','Unità {0}'),
('Open unit →','打开单元 →','단원 열기 →','単元を開く →','Einheit öffnen →','Apri l’unità →'),
('🏕️ Course complete','🏕️ 课程完成','🏕️ 코스 완료','🏕️ コース修了','🏕️ Kurs geschafft','🏕️ Corso completato'),
('Course complete','课程完成','코스 완료','コース修了','Kurs geschafft','Corso completato'),
('Start','起点','출발','スタート','Start','Partenza'),
('Summit reached!','登顶了！','정상 도착!','山頂に到着！','Gipfel erreicht!','Vetta raggiunta!'),
('Start unit →','开始单元 →','단원 시작 →','単元を始める →','Einheit starten →','Inizia l’unità →'),
('Keep going →','继续前进 →','계속하기 →','続ける →','Weiter so →','Continua →'),
('Revisit unit →','复习单元 →','단원 다시 보기 →','単元を見直す →','Einheit wiederholen →','Rivedi l’unità →'),
]
for i, lang in enumerate(L, 1):
    p = os.path.join(ROOT, 'static', 'i18n', lang + '.json'); d = json.load(open(p)); n = 0
    for row in T:
        if row[0] not in d: d[row[0]] = row[i]; n += 1
    json.dump(d, open(p, 'w'), ensure_ascii=False, separators=(',', ':')); print(lang, '+', n)
