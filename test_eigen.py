"""Local browser regression checks. Run while serving this folder at 127.0.0.1:4312."""
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/chromium')
    p = b.new_page(viewport={'width':390,'height':844})
    p.set_default_timeout(4500)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.goto('http://127.0.0.1:4312/', wait_until='networkidle')
    p.evaluate("navigator.serviceWorker.ready.then(()=>true)")
    p.context.set_offline(True)

    def reload():
        p.reload(wait_until='networkidle')
        p.wait_for_selector('header .brand')

    def submit(value):
        if p.locator('input[type=text]').count():
            p.fill('form input', value)
        else:
            p.check('input[value="'+value+'"]')
        p.click('form button[type=submit]')

    # Simulate a v1 learner with nonconsecutive successes.
    p.evaluate("""localStorage.eigen1=JSON.stringify({
        cid:0, marks:{'0-0':true},read:{'0-0':true},
        right:{'0-0-0':true,'0-0-2':true},last:{0:0}
    })""")
    reload()
    p.click('.light')
    p.wait_for_selector('form')
    assert p.evaluate("quiz.current.key==='0-0-1'")
    submit('32')
    assert p.locator('.hint').count() == 1
    assert not p.locator('.solution').count()
    reload()
    assert p.input_value('form input') == '32'
    assert not p.locator('.solution').count()
    p.click('[data-do=defer]')
    assert p.evaluate("quiz.current.key==='0-0-3'")
    original_order = p.locator('label').all_inner_texts()
    submit('1')
    assert not p.locator('.solution').count()
    reload()
    assert p.locator('label').all_inner_texts() == original_order
    assert p.locator('input:checked').get_attribute('value') == '1'
    p.click('[data-do=giveup]')
    assert 'Singular' in p.inner_text('form .solution')
    assert not p.evaluate("state.right['0-0-3']")
    reload()
    assert p.evaluate("quiz.current.key==='0-0-4'")
    submit('4/2')
    assert p.evaluate("quiz.current.key==='0-0-5'")
    p.click('nav a.on')
    p.click('.light')
    assert p.evaluate("quiz.current.key==='0-0-5'")
    submit('1/2')
    submit('4/3')
    assert '5 / 7' in p.inner_text('h1')
    reload()
    assert '5 / 7' in p.inner_text('h1')
    assert p.locator('.result').nth(1).locator('.solution').count() == 0
    p.click('[data-do=retry]')
    submit('2')
    submit('0')
    assert '7 / 7' in p.inner_text('h1')
    assert p.evaluate("state.marks['0-0'] && done(l)")
    p.click('[data-do=again]')
    submit('-2')
    reload()
    assert p.evaluate("quiz.current.key==='0-0-1'")
    p.evaluate("location.hash='review/0/0'")
    p.wait_for_selector('text=UNIT REVIEW')
    order = p.evaluate("quiz.run.order")
    submit(p.evaluate("quiz.current.answer"))
    reload()
    assert order == p.evaluate("quiz.run.order")
    assert p.evaluate("quiz.current.key") == order[1]
    print('Passed offline migration, retry, deferred answers, give up, resume and shuffled review.')
    print(p.evaluate("""()=>{
        let total=0,lessons=0,units=0
        for(c of courses){
            for(const unit of c.units){
                page='guide';$('main').innerHTML=guide(unit.id)
                page='review';start(unit.id,true);units++
                if(new Set(quiz.run.order).size!==10)throw Error('review')
            }
            for(l of c.lessons){
                page='lesson';$('main').innerHTML=lesson();lessons++
                if(!$('section.walk')||document.body.scrollWidth>390)throw Error(l.key)
                page='quiz'; start(l.id,true)
                for(const q of l.qs){
                    if(quiz.current!==q)throw Error('order '+q.key)
                    const form=$('form')
                    form.elements.answer.value=q.choices.length?'1':'202020'
                    form.requestSubmit()
                    if(!$('form .hint')||$('.solution'))throw Error('reveal '+q.key)
                    $('form').elements.answer.value=q.answer
                    $('form').requestSubmit()
                    if(quiz.run.records[q.key].status!=='correct')throw Error(q.key)
                    total++
                }
                if(quiz.current)throw Error(l.title)
            }
        }
        return {total,lessons,units}
    }"""))
    assert not errors, errors
    b.close()
