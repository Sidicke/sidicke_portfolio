"""Browser acceptance checks. Requires a running server and Python Playwright."""
from pathlib import Path
import re
from playwright.sync_api import sync_playwright, expect

BASE = 'http://localhost:4173'
Path('reports').mkdir(exist_ok=True)
with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    for width in [320, 390, 768, 1024, 1440]:
        page.set_viewport_size({'width': width, 'height': 950})
        page.goto(BASE)
        page.evaluate('document.fonts.ready')
        page.wait_for_timeout(1200)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), f'Overflow at {width}px'
        assert page.locator('h1').count() == 1
        for section in ['#projets', '#expertises', '#a-propos', '#contact']:
            page.locator(section).scroll_into_view_if_needed()
            page.wait_for_timeout(750)
        page.screenshot(path=f'reports/home-{width}.png', full_page=True)
    page.set_viewport_size({'width': 390, 'height': 844})
    page.goto(BASE)
    menu = page.get_by_role('button', name='Menu')
    menu.click()
    expect(menu).to_have_attribute('aria-expanded', 'true')
    page.keyboard.press('Escape')
    expect(menu).to_be_focused()
    expect(menu).to_have_attribute('aria-expanded', 'false')
    menu.click()
    page.locator('#mobile-menu').get_by_role('link', name='Réalisations').click()
    expect(page.locator('#mobile-menu')).to_be_hidden()
    backend = page.get_by_role('button', name='Backend')
    backend.click()
    expect(backend).to_have_attribute('aria-pressed', 'true')
    expect(page.locator('[data-node-process]')).to_contain_text('API & logique')
    page.get_by_role('button', name='Orchestration IA').click()
    first_project = page.locator('article[data-project="hopitel"]')
    first_project.scroll_into_view_if_needed()
    expect(first_project).to_have_class(re.compile('is-inview'))
    saved_position = page.evaluate('scrollY')
    first_project.locator('.project-copy [data-case-link]').click()
    expect(page.locator('h1')).to_have_text('HOPITEL')
    page.get_by_role('link', name='Retour aux réalisations').click()
    page.wait_for_url('**/#projet-hopitel')
    page.wait_for_timeout(100)
    assert abs(page.evaluate('scrollY') - saved_position) <= 2
    page.get_by_role('button', name='Lancer la simulation').click()
    approve = page.get_by_role('button', name='Valider le contact simulé')
    expect(approve).to_be_visible(timeout=5000)
    expect(page.locator('[data-workflow-status]')).to_contain_text('À vous de décider')
    approve.click()
    expect(page.locator('[data-workflow-status]')).to_contain_text('Aucun message n’a été envoyé')
    service = page.locator('.service').nth(1)
    expect(service).to_have_attribute('open', '')
    service.locator('summary').click()
    expect(service).not_to_have_attribute('open', '')
    service.locator('summary').click()
    expect(page.locator('.service').nth(1)).to_have_attribute('open', '')
    page.evaluate("Object.defineProperty(navigator, 'clipboard', { configurable: true, value: {writeText: async () => {throw new Error('denied')}} })")
    page.get_by_role('button', name='Copier l’adresse e-mail').click()
    expect(page.locator('#notification')).to_contain_text('Copie indisponible')
    page.evaluate("Object.defineProperty(navigator, 'clipboard', { configurable: true, value: {writeText: async text => {window.copied = text}} })")
    page.get_by_role('button', name='Copier l’adresse e-mail').click()
    expect(page.locator('#notification')).to_contain_text('Adresse e-mail copiée')
    assert page.evaluate('window.copied') == 'faouziatoudounna@gmail.com'
    for slug in ['hopitel', 'climate-insight', 'tekbot-robotics']:
        page.goto(f'{BASE}/projets/{slug}/')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        expect(page.get_by_role('link', name='Retour aux réalisations')).to_be_visible()
        page.screenshot(path=f'reports/{slug}-mobile.png', full_page=True)
    # English direct URLs and language switching keep the selected case.
    page.set_viewport_size({'width': 390, 'height': 844})
    page.goto(f'{BASE}/en/projects/hopitel/')
    assert page.locator('html').get_attribute('lang') == 'en'
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    expect(page.get_by_role('heading', name='HOPITEL', level=1)).to_be_visible()
    menu = page.get_by_role('button', name='Menu')
    menu.click()
    page.locator('#mobile-menu').get_by_role('link', name='Français').click()
    page.wait_for_url('**/projets/hopitel/')
    assert page.locator('html').get_attribute('lang') == 'fr'
    expect(page.get_by_role('heading', name='HOPITEL', level=1)).to_be_visible()
    page.set_viewport_size({'width': 1440, 'height': 900})
    page.goto(f'{BASE}/en/')
    assert page.locator('html').get_attribute('lang') == 'en'
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.screenshot(path='reports/home-en-desktop.png', full_page=True)
    # A user gesture opens the player, but playback and sound wait for the native controls.
    page.goto(BASE)
    trigger = page.get_by_role('button', name='Regarder l’interview Tekbot de 43 secondes').first
    trigger.click()
    dialog = page.locator('[data-interview]')
    expect(dialog).to_have_attribute('open', '')
    video = dialog.locator('video')
    assert video.get_attribute('controls') is not None
    assert video.get_attribute('playsinline') is not None
    assert video.get_attribute('preload') == 'none'
    metadata = video.evaluate("v => new Promise((resolve, reject) => { if (v.readyState >= 1) return resolve({duration:v.duration, paused:v.paused}); v.addEventListener('loadedmetadata', () => resolve({duration:v.duration, paused:v.paused}), {once:true}); v.addEventListener('error', () => reject(new Error('Video failed to decode')), {once:true}); setTimeout(() => reject(new Error('Video metadata timeout')), 12000); })")
    assert metadata['duration'] > 42 and metadata['paused'] is True
    video.evaluate("v => new Promise((resolve, reject) => { v.addEventListener('playing', resolve, {once:true}); v.play().catch(reject) })")
    video.evaluate('v => v.pause()')
    assert video.evaluate('v => v.paused') is True
    assert video.evaluate('v => { v.muted = true; const state = v.muted; v.muted = false; return state }') is True
    video.evaluate("v => new Promise((resolve, reject) => { const timeout = setTimeout(() => reject(new Error('Seek timeout')), 8000); v.addEventListener('seeked', () => { clearTimeout(timeout); resolve() }, {once:true}); v.currentTime = 18 })")
    assert video.evaluate('v => v.currentTime >= 17.9')
    dialog.get_by_role('button', name='Fermer l’interview').click()
    expect(dialog).not_to_have_attribute('open', '')
    expect(trigger).to_be_focused()
    page.set_viewport_size({'width': 390, 'height': 844})
    page.goto(f'{BASE}/projets/tekbot-robotics/')
    card = page.locator('.case-intro-media .media-interview')
    box = card.bounding_box()
    assert .58 <= box['width'] / box['height'] <= .67, f'Portrait interview card ratio: {box["width"] / box["height"]}'
    page.get_by_role('button', name='Regarder l’interview Tekbot de 43 secondes').click()
    mobile_dialog = page.locator('[data-interview]')
    mobile_video = mobile_dialog.locator('video')
    mobile_video.evaluate("v => new Promise((resolve, reject) => { if (v.readyState >= 1) return resolve(); v.addEventListener('loadedmetadata', resolve, {once:true}); v.addEventListener('error', () => reject(new Error('Mobile video failed to decode')), {once:true}); })")
    mobile_video.evaluate("v => new Promise((resolve, reject) => { v.addEventListener('playing', resolve, {once:true}); v.play().catch(reject) })")
    mobile_video.evaluate('v => v.pause()')
    mobile_dialog.get_by_role('button', name='Fermer l’interview').click()
    page.emulate_media(reduced_motion='reduce')
    page.goto(BASE)
    assert page.locator('.name-first').evaluate("el => getComputedStyle(el).animationName") == 'none'
    page.keyboard.press('Tab')
    expect(page.get_by_role('link', name='Aller au contenu')).to_be_focused()
    assert not errors, errors
    # A short real-browser scroll capture is saved when the rendering environment permits it.
    motion_context = browser.new_context(record_video_dir='reports/motion', viewport={'width': 1440, 'height': 900})
    motion = motion_context.new_page()
    motion.goto(BASE)
    motion.wait_for_timeout(1250)
    for distance in [650, 900, 850, 950]:
        motion.mouse.wheel(0, distance)
        motion.wait_for_timeout(500)
    motion_context.close()
    browser.close()
    print('Browser checks passed. Screenshots in reports/.')
