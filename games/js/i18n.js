/* Kiji games i18n — every visible string in games/ goes through Kiji.t(key).
   Order of languages: ar, en, fr, de, es (Arabic is the source of truth). */
(function () {
  var LANGS = ['ar', 'en', 'fr', 'de', 'es'];
  var LB = { ar: 'ع', en: 'EN', fr: 'FR', de: 'DE', es: 'ES' };
  var S = {
    /* ---- interface ---- */
    ui_round: ['جولة', 'Round', 'Tour', 'Runde', 'Ronda'],
    ui_easy: ['سهل', 'Easy', 'Facile', 'Leicht', 'Fácil'],
    ui_mid: ['متوسط', 'Medium', 'Moyen', 'Mittel', 'Medio'],
    ui_hard: ['صعب', 'Hard', 'Difficile', 'Schwer', 'Difícil'],
    ui_locked: ['المستوى ده بيتفتح بعد ٣ جلسات في المستوى اللي قبله ({a}/٣)، أو المعلم يفتحه.', 'This level opens after 3 sessions in the level before it ({a}/3), or a teacher can open it.', 'Ce niveau s ouvre après 3 séances dans le niveau précédent ({a}/3), ou un enseignant peut l ouvrir.', 'Diese Stufe öffnet nach 3 Runden in der Stufe davor ({a}/3), oder eine Lehrkraft öffnet sie.', 'Este nivel se abre tras 3 sesiones en el nivel anterior ({a}/3), o un docente puede abrirlo.'],
    ui_teacher: ['🔑 المعلم', '🔑 Teacher', '🔑 Enseignant', '🔑 Lehrkraft', '🔑 Docente'],
    ui_teacher_on: ['🔓 المعلم: مفتوح', '🔓 Teacher: open', '🔓 Enseignant : ouvert', '🔓 Lehrkraft: offen', '🔓 Docente: abierto'],
    ui_teacher_q: ['للمعلم أو ولي الأمر:', 'For the teacher or parent:', 'Pour l enseignant ou le parent :', 'Für Lehrkraft oder Eltern:', 'Para el docente o la familia:'],
    ui_win: ['برافو عليك!', 'Well done!', 'Bravo !', 'Super gemacht!', '¡Muy bien!'],
    ui_score: ['جمعت {n} نجوم من {m}', 'You got {n} stars out of {m}', 'Tu as {n} étoiles sur {m}', 'Du hast {n} von {m} Sternen', 'Tienes {n} estrellas de {m}'],
    ui_again: ['العب تاني', 'Play again', 'Rejouer', 'Nochmal spielen', 'Jugar otra vez'],
    ui_back: ['رجوع', 'Back', 'Retour', 'Zurück', 'Volver'],
    ui_sound_na: ['الصوت مش متاح على الجهاز ده', 'Sound is not available on this device', 'Le son n est pas disponible sur cet appareil', 'Ton ist auf diesem Gerät nicht verfügbar', 'El sonido no está disponible en este dispositivo'],
    ui_notfound: ['اللعبة مش موجودة', 'This game was not found', 'Ce jeu est introuvable', 'Dieses Spiel gibt es nicht', 'Este juego no existe'],
    ui_lang: ['لغة المحتوى', 'Content language', 'Langue du contenu', 'Inhaltssprache', 'Idioma del contenido'],
    ui_mem_prompt: ['دوّر على الصورتين المتشابهتين', 'Find the two matching pictures', 'Trouve les deux images identiques', 'Finde die zwei gleichen Bilder', 'Encuentra las dos imágenes iguales'],
    ui_maze_prompt: ['حرّك صباعك من الأرنب للجزرة', 'Slide your finger from the rabbit to the carrot', 'Glisse ton doigt du lapin à la carotte', 'Ziehe den Finger vom Hasen zur Möhre', 'Desliza el dedo del conejo a la zanahoria'],
    ui_speak: ['🔊 اسمعها', '🔊 Listen', '🔊 Écouter', '🔊 Anhören', '🔊 Escuchar'],
    ui_listen: ['اسمع الحرف واختار', 'Listen and choose the letter', 'Écoute et choisis la lettre', 'Höre und wähle den Buchstaben', 'Escucha y elige la letra'],
    ui_speech_off: ['الحرف اللي في أول كلمة: {a} {b}', 'The letter that starts the word: {a} {b}', 'La lettre qui commence le mot : {a} {b}', 'Der Buchstabe am Wortanfang: {a} {b}', 'La letra con la que empieza la palabra: {a} {b}'],
    ui_say_letter: ['حرف {a} مثل {b}', 'Letter {a} for {b}', 'La lettre {a} de {b}', 'Buchstabe {a} wie {b}', 'Letra {a} de {b}'],
    ui_watch: ['بص كويس…', 'Watch closely…', 'Regarde bien…', 'Schau gut hin…', 'Mira bien…'],
    ui_your_turn: ['دورك دلوقتي', 'Your turn', 'À toi', 'Du bist dran', 'Tu turno'],
    ui_tap_ready: ['دوس على الكروت بالترتيب اللي شفته', 'Tap the cards in the order you saw', 'Touche les cartes dans l ordre vu', 'Tippe die Karten in der gesehenen Reihenfolge', 'Toca las tarjetas en el orden que viste'],
    ui_tap_all: ['دوس على كل', 'Tap every', 'Touche chaque', 'Tippe auf alle', 'Toca todos los'],
    ui_tap_done: ['خلصت', 'Done', 'Terminé', 'Fertig', 'Listo'],
    ui_ready_title: ['جاهز للتغيير؟', 'Ready for a change?', 'Prêt à changer ?', 'Bereit für den Wechsel?', '¿Listo para cambiar?'],
    ui_now: ['الآن', 'Now', 'Maintenant', 'Jetzt', 'Ahora'],
    ui_next: ['بعد كده', 'Next', 'Ensuite', 'Danach', 'Después'],
    ui_end: ['خلاص', 'All done', 'Terminé', 'Fertig', 'Fin'],
    ui_finish: ['انتهيت ✓', 'Finished ✓', 'Terminé ✓', 'Fertig ✓', 'Terminado ✓'],
    ui_restart: ['من الأول', 'Start over', 'Recommencer', 'Von vorn', 'Desde el principio'],
    ui_tap_hint: ['دوس على الكارت عشان تبدأ النشاط', 'Tap the card to start the activity', 'Touche la carte pour commencer', 'Tippe auf die Karte, um zu starten', 'Toca la tarjeta para empezar'],
    ui_open: ['افتح', 'Open', 'Ouvrir', 'Öffnen', 'Abrir'],
    ui_reading: ['نص للقراءة', 'Reading text', 'Texte à lire', 'Lesetext', 'Texto para leer'],
    ui_break: ['وقت راحة', 'Break time', 'Pause', 'Pausenzeit', 'Hora de descanso'],
    ui_break_start: ['ابدأ الراحة', 'Start the break', 'Commencer la pause', 'Pause starten', 'Empezar la pausa'],
    ui_break_stop: ['وقّف', 'Stop', 'Arrêter', 'Stopp', 'Parar'],
    ui_break_done: ['الراحة خلصت، نكمل؟', 'Break is over. Ready?', 'La pause est finie. On continue ?', 'Pause vorbei. Weiter?', 'La pausa terminó. ¿Seguimos?'],
    ui_q_right: ['إجابة صح ✓', 'Correct ✓', 'Bonne réponse ✓', 'Richtig ✓', 'Correcto ✓'],
    ui_q_wrong: ['مش دي، جرّب تاني', 'Not that one, try again', 'Pas celle-là, réessaie', 'Nicht diese, versuch es nochmal', 'Esa no, inténtalo otra vez'],
    ui_q_of: ['سؤال {a} من {b}', 'Question {a} of {b}', 'Question {a} sur {b}', 'Frage {a} von {b}', 'Pregunta {a} de {b}'],
    ui_score_short: ['نتيجتك: {n}', 'Your score: {n}', 'Ton score : {n}', 'Dein Ergebnis: {n}', 'Tu puntuación: {n}'],
    ui_teacher_note: ['الأداة مساعدة للانتقال بين الأنشطة، مش تشخيص ولا علاج.', 'A helper for moving between activities, not a diagnosis or a treatment.', 'Une aide pour passer d une activité à l autre, pas un diagnostic.', 'Eine Hilfe für den Wechsel zwischen Aktivitäten, keine Diagnose.', 'Una ayuda para cambiar de actividad, no un diagnóstico.']
  };

  /* ---- game prompts ---- */
  var P = {
    p_lettermatch: ['وصّل الحرف بصورته: المس الحرف ثم الصورة', 'Match the letter with its picture: tap the letter then the picture', 'Relie la lettre à son image : touche la lettre puis l image', 'Verbinde den Buchstaben mit dem Bild: erst Buchstabe, dann Bild', 'Une la letra con su imagen: toca la letra y luego la imagen'],
    p_lettergrab: ['المس الحرف:', 'Tap the letter:', 'Touche la lettre :', 'Tippe den Buchstaben:', 'Toca la letra:'],
    p_samesound: ['مين بيبدأ بنفس الصوت؟', 'Which one starts with the same sound?', 'Lequel commence par le même son ?', 'Welches beginnt mit dem gleichen Laut?', '¿Cuál empieza con el mismo sonido?'],
    p_sameletter: ['مين بيبدأ بنفس الحرف؟', 'Which one starts with the same letter?', 'Lequel commence par la même lettre ?', 'Welches beginnt mit dem gleichen Buchstaben?', '¿Cuál empieza con la misma letra?'],
    p_listen: ['اسمع واختار', 'Listen and choose', 'Écoute et choisis', 'Höre und wähle', 'Escucha y elige'],
    p_missing: ['إيه الحرف الناقص؟', 'Which letter is missing?', 'Quelle lettre manque ?', 'Welcher Buchstabe fehlt?', '¿Qué letra falta?'],
    p_count: ['عدّ واختار الرقم', 'Count and choose the number', 'Compte et choisis le nombre', 'Zähle und wähle die Zahl', 'Cuenta y elige el número'],
    p_nummatch: ['وصّل الرقم بعدد الأشياء', 'Match the number with the count', 'Relie le nombre à la quantité', 'Verbinde die Zahl mit der Menge', 'Une el número con la cantidad'],
    p_colors: ['اختار اللون: {a}', 'Choose the colour: {a}', 'Choisis la couleur : {a}', 'Wähle die Farbe: {a}', 'Elige el color: {a}'],
    p_shadow: ['وصّل الصورة بظلها', 'Match the picture with its shadow', 'Relie l image à son ombre', 'Verbinde das Bild mit seinem Schatten', 'Une la imagen con su sombra'],
    p_odd: ['مين الدخيل؟ (مش من نفس النوع)', 'Which one does not belong?', 'Lequel n appartient pas au groupe ?', 'Was passt nicht dazu?', '¿Cuál no pertenece al grupo?'],
    p_order: ['رتّب الصور: إيه اللي حصل الأول؟', 'Put the pictures in order', 'Mets les images dans l ordre', 'Bringe die Bilder in die richtige Reihenfolge', 'Ordena las imágenes'],
    p_firstsound: ['إيه أول حرف في الكلمة؟', 'Which letter does the word start with?', 'Par quelle lettre commence le mot ?', 'Mit welchem Buchstaben beginnt das Wort?', '¿Con qué letra empieza la palabra?'],
    p_letterchain: ['رتّب الحروف وكوّن الكلمة', 'Put the letters in order to make the word', 'Range les lettres pour former le mot', 'Ordne die Buchstaben zum Wort', 'Ordena las letras para formar la palabra'],
    p_rhyme: ['إيه الكلمة اللي على نفس القافية؟', 'Which word rhymes with it?', 'Quel mot rime avec lui ?', 'Welches Wort reimt sich darauf?', '¿Qué palabra rima con ella?'],
    p_sumpic: ['كام واحد في الكل؟', 'How many altogether?', 'Combien en tout ?', 'Wie viele zusammen?', '¿Cuántos en total?'],
    p_numline: ['إيه الرقم الناقص؟', 'Which number is missing?', 'Quel nombre manque ?', 'Welche Zahl fehlt?', '¿Qué número falta?'],
    p_shapes: ['اختار الشكل: {a}', 'Choose the shape: {a}', 'Choisis la forme : {a}', 'Wähle die Form: {a}', 'Elige la forma: {a}'],
    p_pattern: ['إيه اللي يجي بعد كده؟', 'What comes next?', 'Qu est-ce qui vient ensuite ?', 'Was kommt als Nächstes?', '¿Qué viene después?'],
    p_shapehunt: ['دوس على كل {a}', 'Tap every {a}', 'Touche chaque {a}', 'Tippe auf alle {a}', 'Toca todos los {a}'],
    p_simon: ['بص على الأضواء وكررها', 'Watch the lights and repeat them', 'Regarde les lumières et répète', 'Schau auf die Lichter und wiederhole', 'Mira las luces y repítelas'],
    p_tidytoy: ['وصّل كل حاجة بمكانها', 'Match each thing with its place', 'Relie chaque objet à sa place', 'Verbinde jedes Ding mit seinem Platz', 'Une cada cosa con su lugar'],
    p_goodchoice: ['إيه أحسن تصرف؟', 'What is the best thing to do?', 'Que faire de mieux ?', 'Was ist am besten?', '¿Qué es lo mejor que puedes hacer?'],
    p_handsteps: ['رتّب خطوات غسل اليدين', 'Put the hand-washing steps in order', 'Range les étapes du lavage des mains', 'Ordne die Schritte zum Händewaschen', 'Ordena los pasos para lavarte las manos'],
    p_enword: ['إنجليزي: اختار الكلمة الصح للصورة', 'English: choose the right word for the picture', 'Anglais : choisis le bon mot pour l image', 'Englisch: wähle das richtige Wort zum Bild', 'Inglés: elige la palabra correcta para la imagen'],
    p_encolors: ['إنجليزي: اختار اللون {a}', 'English: choose the colour {a}', 'Anglais : choisis la couleur {a}', 'Englisch: wähle die Farbe {a}', 'Inglés: elige el color {a}'],
    p_ennumbers: ['إنجليزي: وصّل الرقم بكلمته', 'English: match the number with its word', 'Anglais : relie le nombre à son mot', 'Englisch: verbinde die Zahl mit dem Wort', 'Inglés: une el número con su palabra'],
    p_numword: ['إنجليزي: اختار الرقم الصح', 'English: choose the right number', 'Anglais : choisis le bon nombre', 'Englisch: wähle die richtige Zahl', 'Inglés: elige el número correcto']
  };

  /* ---- game names, sections, notes ---- */
  var N = {
    lettermatch: ['توصيل الحرف بصورته', 'Letter and picture', 'Lettre et image', 'Buchstabe und Bild', 'Letra e imagen'],
    lettergrab: ['صيد الحرف', 'Letter hunt', 'Chasse aux lettres', 'Buchstabenjagd', 'Caza de letras'],
    samesound: ['مين يبدأ بنفس الصوت؟', 'Same first sound?', 'Même son initial ?', 'Gleicher Anfangslaut?', '¿Mismo sonido inicial?'],
    listen: ['اسمع واختار', 'Listen and choose', 'Écoute et choisis', 'Höre und wähle', 'Escucha y elige'],
    missing: ['كلمة ناقصة بالصورة', 'Missing letter', 'Lettre manquante', 'Fehlender Buchstabe', 'Letra que falta'],
    firstsound: ['أول صوت في الكلمة', 'First sound', 'Premier son', 'Erster Laut', 'Primer sonido'],
    letterchain: ['كوّن الكلمة', 'Build the word', 'Forme le mot', 'Wort bauen', 'Forma la palabra'],
    rhyme: ['نفس القافية', 'Rhyming words', 'Rimes', 'Reimwörter', 'Rimas'],
    count: ['عدّ واختار الرقم', 'Count and choose', 'Compte et choisis', 'Zählen und wählen', 'Cuenta y elige'],
    nummatch: ['الرقم والكمية', 'Number and amount', 'Nombre et quantité', 'Zahl und Menge', 'Número y cantidad'],
    sumpic: ['اجمع بالصور', 'Add the pictures', 'Addition en images', 'Bilder addieren', 'Suma con imágenes'],
    numline: ['الرقم الناقص', 'Missing number', 'Nombre manquant', 'Fehlende Zahl', 'Número que falta'],
    colors: ['الألوان', 'Colours', 'Couleurs', 'Farben', 'Colores'],
    shapes: ['الأشكال الهندسية', 'Shapes', 'Formes', 'Formen', 'Formas'],
    pattern: ['كمّل النمط', 'Finish the pattern', 'Continue le motif', 'Muster fortsetzen', 'Completa el patrón'],
    shadow: ['الأشكال والظلال', 'Shapes and shadows', 'Formes et ombres', 'Formen und Schatten', 'Formas y sombras'],
    odd: ['مين الدخيل؟', 'Odd one out', 'L intrus', 'Was passt nicht?', 'El intruso'],
    memory: ['لعبة الذاكرة', 'Memory game', 'Jeu de mémoire', 'Memory-Spiel', 'Juego de memoria'],
    simon: ['تذكّر الأضواء', 'Remember the lights', 'Retiens les lumières', 'Lichter merken', 'Recuerda las luces'],
    shapehunt: ['دوس على الشكل', 'Shape hunt', 'Chasse aux formes', 'Formenjagd', 'Caza de formas'],
    order: ['إيه اللي حصل الأول؟', 'What came first?', 'Que s est-il passé d abord ?', 'Was war zuerst?', '¿Qué pasó primero?'],
    maze: ['متاهة بالإصبع', 'Finger maze', 'Labyrinthe au doigt', 'Finger-Maze', 'Laberinto con el dedo'],
    tidytoy: ['كل حاجة مكانها', 'Everything in its place', 'Chaque chose à sa place', 'Alles an seinem Platz', 'Cada cosa en su sitio'],
    goodchoice: ['إيه أحسن تصرف؟', 'Best choice', 'Le bon choix', 'Die beste Wahl', 'La mejor elección'],
    handsteps: ['خطوات غسل اليدين', 'Hand-washing steps', 'Lavage des mains', 'Händewaschen', 'Lavarse las manos'],
    enword: ['إنجليزي: الكلمة الصح', 'English: right word', 'Anglais : le bon mot', 'Englisch: richtiges Wort', 'Inglés: palabra correcta'],
    encolors: ['إنجليزي: الألوان', 'English: colours', 'Anglais : couleurs', 'Englisch: Farben', 'Inglés: colores'],
    ennumbers: ['إنجليزي: الأرقام', 'English: numbers', 'Anglais : nombres', 'Englisch: Zahlen', 'Inglés: números'],
    schedule: ['جدول الصور اليومي', 'Daily picture schedule', 'Planning en images', 'Bild-Tagesplan', 'Horario con imágenes'],
    iwant: ['أنا عايز', 'I want', 'Je veux', 'Ich möchte', 'Quiero'],
    ready: ['جاهز للتغيير', 'Ready for a change', 'Prêt à changer', 'Bereit für den Wechsel', 'Listo para cambiar'],
    feelings: ['بطاقات المشاعر', 'Feeling cards', 'Cartes des émotions', 'Gefühlskarten', 'Tarjetas de emociones']
  };
  var C = {
    c_reading: ['قراءة', 'Reading', 'Lecture', 'Lesen', 'Lectura'],
    c_phonics: ['وعي صوتي', 'Sound awareness', 'Sons', 'Lautbewusstsein', 'Sonidos'],
    c_hearing: ['تمييز سمعي', 'Listening', 'Écoute', 'Hören', 'Escucha'],
    c_preread: ['استعداد قرائي', 'Pre-reading', 'Pré-lecture', 'Vor dem Lesen', 'Prelectura'],
    c_count: ['العد', 'Counting', 'Compter', 'Zählen', 'Contar'],
    c_numlink: ['ربط عددي', 'Number sense', 'Nombres', 'Zahlverständnis', 'Números'],
    c_math: ['حساب', 'Sums', 'Calcul', 'Rechnen', 'Cálculo'],
    c_colors: ['ألوان', 'Colours', 'Couleurs', 'Farben', 'Colores'],
    c_shapes: ['أشكال', 'Shapes', 'Formes', 'Formen', 'Formas'],
    c_visual: ['إدراك بصري', 'Visual skills', 'Perception', 'Sehen', 'Percepción'],
    c_sort: ['تصنيف', 'Sorting', 'Trier', 'Sortieren', 'Clasificar'],
    c_memory: ['ذاكرة', 'Memory', 'Mémoire', 'Gedächtnis', 'Memoria'],
    c_attention: ['انتباه', 'Attention', 'Attention', 'Aufmerksamkeit', 'Atención'],
    c_seq: ['تسلسل', 'Sequencing', 'Séquences', 'Reihenfolge', 'Secuencias'],
    c_motor: ['تآزر بصري حركي', 'Hand and eye', 'Main et œil', 'Auge und Hand', 'Mano y ojo'],
    c_behavior: ['سلوك', 'Behaviour', 'Comportement', 'Verhalten', 'Comportamiento'],
    c_life: ['مهارات حياتية', 'Life skills', 'Vie quotidienne', 'Alltag', 'Vida diaria'],
    c_english: ['إنجليزي', 'English', 'Anglais', 'Englisch', 'Inglés'],
    c_inclusion: ['أدوات الدمج', 'Inclusion tools', 'Outils d inclusion', 'Inklusion', 'Inclusión']
  };
  var NT = {
    n_listen: ['الصوت بيشتغل لو الجهاز فيه صوت عربي. لو مفيش، بتظهر كلمة معاها الحرف.', 'Sound plays when the device has an Arabic voice. If not, the word is shown with its letter.', 'Le son marche si l appareil a une voix arabe. Sinon le mot s affiche avec sa lettre.', 'Ton kommt, wenn das Gerät eine arabische Stimme hat. Sonst steht das Wort dabei.', 'El sonido suena si el aparato tiene voz árabe. Si no, se muestra la palabra con su letra.'],
    n_simon: ['لعبة انتباه وذاكرة. مفيش صوت عالي، الأضواء هي الإشارة.', 'An attention and memory game. No loud sound: the lights are the signal.', 'Jeu d attention et de mémoire. Pas de son fort : les lumières suffisent.', 'Ein Aufmerksamkeits- und Memoryspiel. Kein lauter Ton: die Lichter zeigen es.', 'Juego de atención y memoria. Sin sonido fuerte: las luces son la señal.'],
    n_schedule: ['أداة مساعدة للمعلم وولي الأمر، مش تشخيص ولا علاج. تتعدل حسب كل طفل. بدون أي بيانات شخصية.', 'A helper for the teacher and parent, not a diagnosis or a treatment. Adapt it per child. No personal data.', 'Une aide pour l enseignant et le parent, pas un diagnostic. À adapter à chaque enfant. Aucune donnée personnelle.', 'Eine Hilfe für Lehrkraft und Eltern, keine Diagnose. Für jedes Kind anpassbar. Keine persönlichen Daten.', 'Una ayuda para el docente y la familia, no un diagnóstico. Se adapta a cada niño. Sin datos personales.'],
    n_iwant: ['أداة مساعدة للتواصل، مش تشخيص ولا علاج. اللي عايز يضيف بطاقات يرجع للمعلم أو الأخصائي.', 'A communication helper, not a diagnosis or a treatment. Ask the teacher or specialist to add cards.', 'Une aide à la communication, pas un diagnostic. Pour ajouter des cartes, voir l enseignant.', 'Eine Kommunikationshilfe, keine Diagnose. Weitere Karten über die Lehrkraft ergänzen.', 'Una ayuda para comunicarse, no un diagnóstico. Para añadir tarjetas, consulta al docente.'],
    n_feelings: ['أداة مساعدة، مش تشخيص ولا علاج. بطاقات الصور تتغير حسب الطفل.', 'A helper tool, not a diagnosis or a treatment. The cards change with each child.', 'Une aide, pas un diagnostic. Les cartes changent selon l enfant.', 'Ein Hilfsmittel, keine Diagnose. Die Karten richten sich nach dem Kind.', 'Una ayuda, no un diagnóstico. Las tarjetas cambian según el niño.']
  };

  /* ---- shapes, reading card, inclusion tools, behaviour scenarios ---- */
  var X = {
    ui_wrong_seq: ['رجعنا من الأول، بص تاني', 'Back to the start, watch again', 'On reprend, regarde encore', 'Nochmal von vorn, schau zu', 'Volvemos al inicio, mira otra vez'],
    p_endsound: ['إيه الكلمة اللي بتنتهي بنفس الحرف؟', 'Which word ends with the same letter?', 'Quel mot finit par la même lettre ?', 'Welches Wort endet mit dem gleichen Buchstaben?', '¿Qué palabra termina con la misma letra?'],
    endsound: ['نفس الحرف في الآخر', 'Same last letter', 'Même lettre finale', 'Gleicher Endbuchstabe', 'Misma letra final'],
    sh_circle: ['دايرة', 'circle', 'cercle', 'Kreis', 'círculo'],
    sh_square: ['مربع', 'square', 'carré', 'Quadrat', 'cuadrado'],
    sh_triangle: ['مثلث', 'triangle', 'triangle', 'Dreieck', 'triángulo'],
    sh_star: ['نجمة', 'star', 'étoile', 'Stern', 'estrella'],
    sh_diamond: ['معيّن', 'diamond', 'losange', 'Raute', 'rombo'],
    rd_reading: ['قراءة', 'Reading', 'Lecture', 'Lesen', 'Lectura'],
    rd_coloring: ['تلوين', 'Colouring', 'Coloriage', 'Malen', 'Colorear'],
    rd_play: ['لعب', 'Play', 'Jeu', 'Spielen', 'Jugar'],
    rd_break: ['فسحة', 'Break', 'Pause', 'Pause', 'Descanso'],
    rd_home: ['رجوع للرئيسية', 'Home', 'Accueil', 'Startseite', 'Inicio'],
    rd_title: ['سامي والمكتبة', 'Sami and the library', 'Sami et la bibliothèque', 'Sami und die Bücherei', 'Sami y la biblioteca'],
    rd_text: ['في الصباح ذهب سامي إلى المكتبة. اختار كتابًا عن الفضاء. قرأ مع صديقه عشر دقائق، ثم أعاد الكتاب إلى مكانه.', 'In the morning Sami went to the library. He chose a book about space. He read with his friend for ten minutes, then put the book back in its place.', 'Le matin, Sami est allé à la bibliothèque. Il a choisi un livre sur l espace. Il a lu dix minutes avec son ami, puis il a rangé le livre.', 'Am Morgen ging Sami in die Bücherei. Er wählte ein Buch über den Weltraum. Er las zehn Minuten mit seinem Freund und stellte das Buch zurück.', 'Por la mañana Sami fue a la biblioteca. Eligió un libro sobre el espacio. Leyó diez minutos con su amigo y devolvió el libro a su sitio.'],
    rd_q1: ['فين ذهب سامي؟', 'Where did Sami go?', 'Où est allé Sami ?', 'Wohin ging Sami?', '¿Adónde fue Sami?'],
    rd_q1a: ['المكتبة', 'the library', 'la bibliothèque', 'die Bücherei', 'la biblioteca'],
    rd_q1b: ['الملعب', 'the playground', 'le terrain de jeu', 'der Spielplatz', 'el patio'],
    rd_q2: ['عن إيه كان الكتاب؟', 'What was the book about?', 'Le livre parlait de quoi ?', 'Worum ging es im Buch?', '¿De qué era el libro?'],
    rd_q2a: ['الفضاء', 'space', 'l espace', 'den Weltraum', 'el espacio'],
    rd_q2b: ['الأكل', 'food', 'la nourriture', 'das Essen', 'la comida'],
    n_ready: ['الأداة مساعدة للانتقال بين الأنشطة، مش تشخيص ولا علاج. الكارت الكبير بيفتح النشاط، و«انتهيت» بينقل للي بعده.', 'A helper for moving between activities, not a diagnosis. The big card opens the activity, and Finished moves to the next one.', 'Une aide pour passer d une activité à l autre, pas un diagnostic. La grande carte ouvre l activité, Terminé passe à la suivante.', 'Eine Hilfe für den Wechsel zwischen Aktivitäten, keine Diagnose. Die große Karte öffnet die Aktivität, Fertig geht weiter.', 'Una ayuda para cambiar de actividad, no un diagnóstico. La tarjeta grande abre la actividad y Terminado pasa a la siguiente.']
  };

  var Y = {
    sc_prompt: ['جدول يومي بالصور. اختار النشاط بالترتيب', 'A picture schedule. Pick activities in order', 'Un planning en images. Choisis les activités dans l ordre', 'Ein Bild-Tagesplan. Wähle die Aktivitäten der Reihe nach', 'Un horario con imágenes. Elige las actividades en orden'],
    sc_mine: ['جدولنا', 'Our schedule', 'Notre planning', 'Unser Plan', 'Nuestro horario'],
    sc_clear: ['امسح الجدول', 'Clear the schedule', 'Effacer le planning', 'Plan löschen', 'Borrar el horario'],
    sc_arrive: ['وصلنا', 'Arrived', 'Arrivée', 'Ankommen', 'Llegada'],
    sc_lesson: ['حصة', 'Lesson', 'Cours', 'Unterricht', 'Clase'],
    sc_break: ['فسحة', 'Break', 'Pause', 'Pause', 'Recreo'],
    sc_art: ['نشاط', 'Activity', 'Activité', 'Aktivität', 'Actividad'],
    sc_lib: ['مكتبة', 'Library', 'Bibliothèque', 'Bücherei', 'Biblioteca'],
    sc_home: ['رجوع', 'Going home', 'Retour', 'Nach Hause', 'A casa'],
    iw_prompt: ['أنا عايز…', 'I want…', 'Je veux…', 'Ich möchte…', 'Quiero…'],
    iw_water: ['ماء', 'water', 'de l eau', 'Wasser', 'agua'],
    iw_toilet: ['حمام', 'toilet', 'les toilettes', 'Toilette', 'el baño'],
    iw_food: ['أكل', 'food', 'à manger', 'Essen', 'comida'],
    iw_rest: ['راحة', 'rest', 'du repos', 'Ruhe', 'descanso'],
    iw_help: ['مساعدة', 'help', 'de l aide', 'Hilfe', 'ayuda'],
    iw_yes: ['أيوه', 'yes', 'oui', 'ja', 'sí'],
    iw_no: ['لأ', 'no', 'non', 'nein', 'no'],
    iw_play: ['ألعب', 'play', 'jouer', 'spielen', 'jugar'],
    fe_prompt: ['إيه شعورك دلوقتي؟', 'How do you feel now?', 'Comment te sens-tu ?', 'Wie fühlst du dich?', '¿Cómo te sientes?'],
    fe_i_am: ['أنا', 'I am', 'Je suis', 'Ich bin', 'Estoy'],
    fe_happy: ['فرحان', 'happy', 'content', 'fröhlich', 'contento'],
    fe_happy_a: ['أقول لحد إني فرحان', 'tell someone I am happy', 'je dis que je suis content', 'ich sage jemandem, dass ich fröhlich bin', 'digo a alguien que estoy contento'],
    fe_sad: ['زعلان', 'sad', 'triste', 'traurig', 'triste'],
    fe_sad_a: ['أطلب حضن أو مكان هادي', 'ask for a hug or a quiet place', 'je demande un câlin ou un coin calme', 'ich bitte um eine Umarmung oder einen ruhigen Ort', 'pido un abrazo o un lugar tranquilo'],
    fe_angry: ['متضايق', 'upset', 'contrarié', 'verärgert', 'molesto'],
    fe_angry_a: ['آخد نفس عميق وأعدّ لحد ٥', 'take a deep breath and count to 5', 'je respire et je compte jusqu à 5', 'tief einatmen und bis 5 zählen', 'respiro hondo y cuento hasta 5'],
    fe_afraid: ['خايف', 'scared', 'effrayé', 'ängstlich', 'asustado'],
    fe_afraid_a: ['أقف جنب حد أعرفه', 'stand next to someone I know', 'je reste près de quelqu un que je connais', 'ich stelle mich neben jemanden, den ich kenne', 'me quedo junto a alguien que conozco'],
    fe_tired: ['تعبان', 'tired', 'fatigué', 'müde', 'cansado'],
    fe_tired_a: ['أطلب راحة', 'ask for a rest', 'je demande une pause', 'ich bitte um eine Pause', 'pido un descanso'],
    fe_excited: ['متحمس', 'excited', 'excité', 'aufgeregt', 'emocionado'],
    fe_excited_a: ['أستنى دوري', 'wait for my turn', 'j attends mon tour', 'ich warte, bis ich dran bin', 'espero mi turno'],
    gc1: ['حد بيقرأ جنبك وإنت عايز تلعب', 'Someone is reading next to you and you want to play', 'Quelqu un lit à côté de toi et tu veux jouer', 'Jemand liest neben dir und du willst spielen', 'Alguien lee a tu lado y quieres jugar'],
    gc1_a: ['تستأذن بهدوء', 'ask quietly', 'demander calmement', 'ruhig fragen', 'pedir con calma'],
    gc1_b: ['تزعق', 'shout', 'crier', 'schreien', 'gritar'],
    gc1_c: ['تاخد الكتاب', 'take the book', 'prendre le livre', 'das Buch nehmen', 'quitar el libro'],
    gc2: ['كسرت كوباية بالغلط', 'You broke a glass by mistake', 'Tu as cassé un verre par erreur', 'Du hast aus Versehen ein Glas zerbrochen', 'Rompiste un vaso sin querer'],
    gc2_a: ['تقول للمعلم', 'tell the teacher', 'le dire à l enseignant', 'es der Lehrkraft sagen', 'decírselo al docente'],
    gc2_b: ['تخبيها', 'hide it', 'le cacher', 'es verstecken', 'esconderlo'],
    gc2_c: ['تخرج من غير ما تقول', 'walk away without saying', 'partir sans rien dire', 'einfach weggehen', 'irse sin decir nada'],
    gc3: ['زميلك واقف لوحده', 'A classmate is standing alone', 'Un camarade est seul', 'Ein Mitschüler steht allein', 'Un compañero está solo'],
    gc3_a: ['تعزمه يلعب معاك', 'invite them to play', 'l inviter à jouer', 'ihn zum Spielen einladen', 'invitarlo a jugar'],
    gc3_b: ['تسيبه', 'leave them', 'le laisser', 'ihn stehen lassen', 'dejarlo'],
    gc3_c: ['تضحك عليه', 'laugh at them', 'te moquer de lui', 'ihn auslachen', 'reírte de él'],
    gc4: ['حد واقف في الطابور قبلك', 'Someone is ahead of you in the queue', 'Quelqu un est devant toi dans la file', 'Jemand steht vor dir in der Reihe', 'Alguien está delante de ti en la fila'],
    gc4_a: ['تستنى دورك', 'wait for your turn', 'attendre ton tour', 'warten, bis du dran bist', 'esperar tu turno'],
    gc4_b: ['تزق', 'push', 'pousser', 'schubsen', 'empujar'],
    gc4_c: ['تزعق', 'shout', 'crier', 'schreien', 'gritar'],
    gc5: ['لاقيت حاجة مش بتاعتك', 'You found something that is not yours', 'Tu as trouvé quelque chose qui n est pas à toi', 'Du hast etwas gefunden, das dir nicht gehört', 'Encontraste algo que no es tuyo'],
    gc5_a: ['تسلمها للمعلم', 'hand it to the teacher', 'le donner à l enseignant', 'es der Lehrkraft geben', 'dárselo al docente'],
    gc5_b: ['تاخدها لنفسك', 'keep it', 'le garder', 'es behalten', 'quedártelo'],
    gc5_c: ['ترميها', 'throw it away', 'le jeter', 'es wegwerfen', 'tirarlo'],
  };

  var Z = {
    bk_from: ['من كتاب: {a}', 'From the book: {a}', 'Du livre : {a}', 'Aus dem Buch: {a}', 'Del libro: {a}'],
    pg_note4: ['نصوص القراءة وكلمات ألعاب الحروف من كتب مكتبة مكة المكرمة اللي على الموقع (الفهرس).', 'The reading texts and the letter-game words come from the Makkah library books on this site (the catalogue).', 'Les textes de lecture et les mots des jeux de lettres viennent des livres de la bibliothèque de La Mecque présents sur le site (le catalogue).', 'Die Lesetexte und die Wörter der Buchstabenspiele stammen aus den Büchern der Mekka-Bücherei auf dieser Seite (Katalog).', 'Los textos de lectura y las palabras de los juegos de letras vienen de los libros de la biblioteca de La Meca que están en el sitio (el catálogo).'],
    rd1_title: ['حكايات كامل كيلاني — كامل كيلاني', 'Tales of Kamel Kilani — Kamel Kilani', 'Contes de Kamel Kilani — Kamel Kilani', 'Geschichten von Kamel Kilani — Kamel Kilani', 'Cuentos de Kamel Kilani — Kamel Kilani'],
    rd1_text: ['في مكتبتنا كتاب «حكايات كامل كيلاني». فيه حكايات وأساطير قديمة أعاد كامل كيلاني صياغتها للأطفال بلغة سهلة.', 'In our library there is a book called Tales of Kamel Kilani. It holds old tales and legends that Kamel Kilani rewrote for children in simple language.', 'Dans notre bibliothèque, il y a le livre Contes de Kamel Kilani. Il rassemble des contes et des légendes anciens que Kamel Kilani a réécrits pour les enfants dans une langue simple.', 'In unserer Bücherei steht das Buch Geschichten von Kamel Kilani. Es enthält alte Märchen und Sagen, die Kamel Kilani für Kinder in einfacher Sprache neu erzählt hat.', 'En nuestra biblioteca está el libro Cuentos de Kamel Kilani. Reúne cuentos y leyendas antiguos que Kamel Kilani reescribió para los niños en un lenguaje sencillo.'],
    rd1_q: ['مين اللي أعاد صياغة الحكايات للأطفال؟', 'Who rewrote the tales for children?', 'Qui a réécrit les contes pour les enfants ?', 'Wer hat die Märchen für Kinder neu erzählt?', '¿Quién reescribió los cuentos para los niños?'],
    rd1_a: ['كامل كيلاني', 'Kamel Kilani', 'Kamel Kilani', 'Kamel Kilani', 'Kamel Kilani'],
    rd1_b: ['نجيب محفوظ', 'Naguib Mahfouz', 'Naguib Mahfouz', 'Naguib Mahfouz', 'Naguib Mahfouz'],
    rd2_title: ['الأيام — طه حسين', 'The Days — Taha Hussein', 'Les Jours — Taha Hussein', 'Die Tage — Taha Hussein', 'Los días — Taha Hussein'],
    rd2_text: ['كتاب «الأيام» سيرة ذاتية كتبها طه حسين. يحكي طفولته في الريف، ثم رحلته إلى الأزهر، ثم دراسته في السوربون بفرنسا.', 'The Days is an autobiography by Taha Hussein. It tells of his childhood in the countryside, then his years at Al-Azhar, then his study at the Sorbonne in France.', 'Les Jours est une autobiographie de Taha Hussein. Il raconte son enfance à la campagne, puis ses années à Al-Azhar, puis ses études à la Sorbonne en France.', 'Die Tage ist eine Autobiografie von Taha Hussein. Er erzählt von seiner Kindheit auf dem Land, dann von den Jahren in Al-Azhar und vom Studium an der Sorbonne in Frankreich.', 'Los días es una autobiografía de Taha Hussein. Cuenta su infancia en el campo, luego sus años en Al-Azhar y sus estudios en la Sorbona, en Francia.'],
    rd2_q: ['إيه نوع كتاب «الأيام»؟', 'What kind of book is The Days?', 'Quel genre de livre est Les Jours ?', 'Was für ein Buch sind Die Tage?', '¿Qué tipo de libro es Los días?'],
    rd2_a: ['سيرة ذاتية', 'an autobiography', 'une autobiographie', 'eine Autobiografie', 'una autobiografía'],
    rd2_b: ['ديوان شعر', 'a poetry collection', 'un recueil de poèmes', 'ein Gedichtband', 'un libro de poesía'],
    rd3_title: ['أهل الكهف — توفيق الحكيم', 'The Cave People — Tawfiq al-Hakim', 'Les Gens de la caverne — Tawfiq al-Hakim', 'Die Höhlenmenschen — Taufiq al-Hakim', 'La gente de la cueva — Tawfiq al-Hakim'],
    rd3_text: ['مسرحية «أهل الكهف» كتبها توفيق الحكيم. تحكي عن ثلاثة عادوا من الكهف بعد ثلاثمئة سنة، فوجدوا الناس والزمن قد تغيّروا.', 'The play The Cave People was written by Tawfiq al-Hakim. It tells of three people who come back from the cave after three hundred years and find the people and the times changed.', 'La pièce Les Gens de la caverne a été écrite par Tawfiq al-Hakim. Trois personnes reviennent de la caverne après trois cents ans et trouvent les gens et le temps changés.', 'Das Stück Die Höhlenmenschen stammt von Taufiq al-Hakim. Drei Menschen kehren nach dreihundert Jahren aus der Höhle zurück und finden die Menschen und die Zeit verändert.', 'La obra La gente de la cueva la escribió Tawfiq al-Hakim. Tres personas vuelven de la cueva tras trescientos años y encuentran cambiados a la gente y al tiempo.'],
    rd3_q: ['مين كتب مسرحية «أهل الكهف»؟', 'Who wrote The Cave People?', 'Qui a écrit Les Gens de la caverne ?', 'Wer schrieb Die Höhlenmenschen?', '¿Quién escribió La gente de la cueva?'],
    rd3_a: ['توفيق الحكيم', 'Tawfiq al-Hakim', 'Tawfiq al-Hakim', 'Taufiq al-Hakim', 'Tawfiq al-Hakim'],
    rd3_b: ['يوسف السباعي', 'Youssef El-Sebai', 'Youssef El-Sebai', 'Youssef El-Sebai', 'Youssef El-Sebai'],
  };

  /* ---- lookup and language state ---- */
  var ALL = [S, P, N, C, NT, X, Y, Z];
  var PAGE = {
    pg_title: ['عالم الطفل', 'Kids world', 'Le monde de l enfant', 'Kinderwelt', 'El mundo del niño'],
    pg_games: ['ألعاب', 'Games', 'Jeux', 'Spiele', 'Juegos'],
    pg_tools: ['أصحاب الهمم: أدوات مساعدة', 'Inclusion: helper tools', 'Inclusion : outils d aide', 'Inklusion: Hilfsmittel', 'Inclusión: herramientas de apoyo'],
    pg_note1: ['الأصوات بتعتمد على صوت الجهاز العربي. بعض الأجهزة ممكن تعرض الكلمة بدل الصوت.', 'Sound uses the device Arabic voice. Some devices show the word instead of playing it.', 'Le son utilise la voix arabe de l appareil. Certains appareils affichent le mot.', 'Der Ton nutzt die arabische Stimme des Geräts. Manche Geräte zeigen das Wort.', 'El sonido usa la voz árabe del aparato. Algunos muestran la palabra.'],
    pg_note2: ['المستويات: المتوسط والصعب بيتفتحوا بعد ٣ جلسات في المستوى اللي قبله، أو المعلم يفتحهم من زر «المعلم» جوه أي لعبة.', 'Levels: medium and hard open after 3 sessions in the level before, or a teacher opens them with the teacher button inside any game.', 'Niveaux : moyen et difficile s ouvrent après 3 séances dans le niveau précédent, ou via le bouton enseignant.', 'Stufen: Mittel und Schwer öffnen nach 3 Runden in der Stufe davor, oder über die Lehrkraft-Taste.', 'Niveles: medio y difícil se abren tras 3 sesiones en el nivel anterior, o con el botón docente.'],
    pg_note3: ['الرسومات: Twemoji (حقوق Twitter/X وبرخصة CC-BY 4.0، twemoji.twitter.com). اللعب كله على جهازك، بدون إنترنت وبدون حسابات وبدون أسماء أطفال.', 'Art: Twemoji (Twitter/X, CC-BY 4.0, twemoji.twitter.com). Everything runs on your device, with no internet, no accounts and no children names.', 'Images : Twemoji (Twitter/X, CC-BY 4.0). Tout se passe sur votre appareil, sans internet, sans compte, sans nom d enfant.', 'Bilder: Twemoji (Twitter/X, CC-BY 4.0). Alles läuft auf dem Gerät, ohne Internet, ohne Konto, ohne Kindernamen.', 'Dibujos: Twemoji (Twitter/X, CC-BY 4.0). Todo funciona en tu aparato, sin internet, sin cuentas, sin nombres.']
  };
  ALL.push(PAGE);

  function idx(l) { var i = LANGS.indexOf(l); return i < 0 ? 0 : i; }
  function siteLang() { var l = (document.documentElement.getAttribute('lang') || 'ar').slice(0, 2); return LANGS.indexOf(l) < 0 ? 'ar' : l; }
  function read(k) { try { var v = localStorage.getItem('kiji.' + k); return v === null ? null : JSON.parse(v); } catch (e) { return null; } }
  function write(k, v) { try { if (v == null) localStorage.removeItem('kiji.' + k); else localStorage.setItem('kiji.' + k, JSON.stringify(v)); } catch (e) {} }
  function lang() { var o = read('lang'); return (o && LANGS.indexOf(o) >= 0) ? o : siteLang(); }
  function setLang(v) { write('lang', LANGS.indexOf(v) >= 0 ? v : null); fire(v); }
  function fire(v) { try { document.dispatchEvent(new CustomEvent('kiji:lang', { detail: v || lang() })); } catch (e) {} }
  function find(k) { for (var i = 0; i < ALL.length; i++) if (ALL[i][k]) return ALL[i][k]; return null; }
  function T(k, vars) {
    var row = find(k); if (!row) { try { console.warn('kiji i18n missing key:', k); } catch (e) {} return k; }
    var v = row[idx(lang())] || row[1] || row[0];
    if (vars) Object.keys(vars).forEach(function (n) { v = v.split('{' + n + '}').join(String(vars[n])); });
    return v;
  }
  function contentLang() { var l = lang(); return l === 'es' ? 'en' : l; }
  function dir() { return lang() === 'ar' ? 'rtl' : 'ltr'; }
  function name(id) { return T(id) === id ? id : T(id); }
  function applyPage(root) {
    (root || document).querySelectorAll('[data-kiji]').forEach(function (el) {
      var v = T(el.getAttribute('data-kiji')); if (v && v !== el.textContent) el.textContent = v;
    });
  }
  /* follow the site language pill: its apply() is wrapped so games re-render too */
  var watching = false;
  function watchHtml() {
    if (watching || !window.MutationObserver) return;
    watching = true;
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        if (list[i].attributeName === 'lang') { write('lang', null); fire(); return; }
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  function hook() {
    watchHtml();
    var m = window.molsI18n;
    if (m && m.apply && !m.__kijiHooked) {
      m.__kijiHooked = 1;
      var orig = m.apply;
      m.apply = function (l) { orig.call(m, l); write('lang', null); fire(l); };
      if (lang() !== siteLang()) fire(lang());
      return;
    }
    setTimeout(hook, 120);
  }
  window.KijiI18n = { T: T, t: T, name: name, lang: lang, setLang: setLang, contentLang: contentLang, dir: dir, LANGS: LANGS, LB: LB, applyPage: applyPage, page: function (k) { return T(k); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hook); else hook();
  applyPage();
})();
