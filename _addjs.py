p = '/tmp/mols/kids.html'
s = open(p, encoding='utf-8').read()
js = (
 '<script>(function(){'
 'function jump(){'
 'var h=location.hash.slice(1); if(!h) return;'
 'var el=document.getElementById(h); if(!el) return;'
 'var y=el.getBoundingClientRect().top+window.pageYOffset-84;'
 'var de=document.documentElement, prev=de.style.scrollBehavior;'
 'de.style.scrollBehavior="auto"; window.scrollTo(0,y); de.style.scrollBehavior=prev;'
 '}'
 'if(location.hash) setTimeout(jump,80);'
 'window.addEventListener("hashchange",jump);'
 '})();</script>\n'
)
assert 'hashchange' not in s
assert '</body>' in s
s = s.replace('</body>', js + '</body>', 1)
open(p, 'w', encoding='utf-8').write(s)
print('added', s.count('hashchange'))
