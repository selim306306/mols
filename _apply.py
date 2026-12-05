import re

# ---------- kids.html ----------
p = 'kids.html'
s = open(p, encoding='utf-8').read()

s = s.replace('<a class="kg-btn kg-btn--play" href="#kg-games">العب الألعاب</a>',
              '<a class="kg-btn kg-btn--play" href="#kg-games">ابدأ اللعب</a>', 1)
s = s.replace('<p class="kg-lead">كل الألعاب وصفحات التلوين تعمل هنا على الموبايل والكمبيوتر، بدون تسجيل وبدون تحميل.</p>',
              '<p class="kg-lead">الألعاب والتلوين يشتغلوا في الصفحة نفسها على الموبايل والكمبيوتر، بدون تسجيل وبدون تطبيق.</p>', 1)
s = s.replace('<title>ركن الأطفال | مكتبة المدرسة</title>',
              '<title>العب ولوّن | ركن الأطفال — مكتبة المدرسة</title>', 1)
s = s.replace('<meta name="description" content="">',
              '<meta name="description" content="ألعاب تفاعلية وصفحات تلوين تعمل على الموقع مباشرة، وأوراق عمل للطباعة لمن يحب الورق.">', 1)

svg = '<svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'
def gcard(href, title, desc, cta):
    return ('<a class="gm-card gm-card--play" href="%s"><b>%s</b><small>%s</small>'
            '<span class="col-btn col-open">%s %s</span></a>' % (href, title, desc, cta, svg))
games = ('      <section class="col-blk" id="kg-games" aria-labelledby="kgh-games">\n'
         '        <h3 class="col-h" id="kgh-games">ألعاب <span>١٢ لعبة تعليمية + ٤ أدوات دمج، و٦ ألعاب في قسم الدمج</span></h3>\n'
         '        <p class="col-note">المس اللعبة وابدأ. ثلاث مستويات في كل لعبة، وبدون إنترنت بعد ما الصفحة تفتح.</p>\n'
         '        <div class="gm-grid">'
         + gcard('games/game.html?g=lettermatch', 'توصيل الحرف بصورته', 'المس الحرف ثم الصورة اللي تبدأ بيه.', 'العب الآن')
         + gcard('games/game.html?g=count', 'عدّ واختار الرقم', 'عُدّ الصور واختار الرقم الصح.', 'العب الآن')
         + gcard('games/memory.html', 'لعبة الذاكرة', 'اقلب البطاقات ودوّر على الحرفين المتشابهين.', 'العب الآن')
         + gcard('games/index.html', 'كل الألعاب: ١٢ لعبة', 'قراءة ووعي صوتي وعدّ وذاكرة ومتاهة، مع أربع أدوات دمج.', 'افتح كل الألعاب')
         + '</div>\n      </section>')
s = re.sub(r'      <section class="col-blk" id="kg-games"[\s\S]*?</section>', games, s, count=1)

printer = '<svg class="pr-ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4v-6h16v6h-2M6 14h12v7H6z"/></svg> '
s = s.replace('<span class="col-btn col-print">', '<span class="col-btn col-print">' + printer)
s = s.replace('افتح للطباعة', 'اطبع الورقة')

open(p, 'w', encoding='utf-8').write(s)

# ---------- index.html ----------
q = 'index.html'
t = open(q, encoding='utf-8').read()
t = t.replace('<small>١٢ لعبة و٢٨ صفحة تلوين تعمل على الموقع — بدون تسجيل وبدون تحميل</small>',
              '<small>١٢ لعبة و٢٨ صفحة تلوين تعمل في الصفحة نفسها — بدون تسجيل وبدون تطبيق</small>', 1)
t = t.replace('<meta name="description" content="">',
              '<meta name="description" content="بوابة مكتبة المدرسة: الفهرس، الحجز، ألعاب تفاعلية وتلوين للأطفال، ومصادر التعلم.">', 1)
open(q, 'w', encoding='utf-8').write(t)
print('kids print buttons:', s.count('col-print'), '| games cards:', s.count('gm-card--play'))
print('index play card:', t.count('feat-play'))
