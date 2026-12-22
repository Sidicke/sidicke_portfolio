"""Browser acceptance checks for the current portfolio.

Run with a local server on port 4173 and Python Playwright installed:
    python3 tests/browser_qa.py
"""
from pathlib import Path
import re
from playwright.sync_api import sync_playwright, expect

BASE = 'http://localhost:4173'
Path('reports').mkdir(exist_ok=True)


def wait_for_video(video, timeout=12000):
    video.evaluate(
        """v => new Promise((resolve, reject) => {
            if (v.readyState >= 1) return resolve();
            v.addEventListener('loadedmetadata', resolve, {once: true});
            v.addEventListener('error', () => reject(new Error('Video failed to decode')), {once: true});
            setTimeout(() => reject(new Error('Video metadata timeout')), %d);
        })""" % timeout
    )


def play_video(video):
    video.evaluate(
        """v => new Promise((resolve, reject) => {
            v.muted = true;
            if (!v.paused) return resolve();
            v.addEventListener('playing', resolve, {once: true});
            v.play().catch(reject);
            setTimeout(() => reject(new Error('Video playback timeout')), 10000);
        })"""
    )


with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={'width': 1440, 'height': 900})
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))

    # Layout at the three required widths.
    for width in [390, 768, 1440]:
        page.set_viewport_size({'width': width, 'height': 950})
        page.goto(BASE, wait_until='networkidle')
        page.evaluate('document.fonts.ready')
        page.wait_for_timeout(700)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), f'Overflow at {width}px'
        assert page.locator('h1').count() == 1
        for section in ['#projets', '#competences', '#laboratoire', '#a-propos', '#contact']:
            page.locator(section).scroll_into_view_if_needed()
            page.wait_for_timeout(350)
        page.screenshot(path=f'reports/home-{width}.png', full_page=True)

    # ZennShop placement, badge, and dead-link checks.
    page.set_viewport_size({'width': 1440, 'height': 900})
    page.goto(BASE, wait_until='networkidle')
    projects = page.locator('#projets article[data-project]').evaluate_all('els => els.map(e => e.dataset.project)')
    assert projects.index('zennshop') > projects.index('tekbot-robotics')
    zenn = page.locator('#projet-zennshop')
    expect(zenn.locator('.status-badge-ok')).to_contain_text('SaaS')
    assert zenn.locator('a[href="#"]').count() == 0
    assert 'localhost' not in zenn.inner_text().lower()
    assert zenn.locator('a[href^="mailto:"]').count() >= 1
    assert zenn.locator('a.btn-accent').inner_text().startswith('Demander une démo')
    assert zenn.bounding_box()['y'] < page.locator('#workflow').bounding_box()['y']

    # Tekbot vertical proof, playback and keyboard close.
    page.goto(BASE, wait_until='networkidle')
    page.locator('#tab-agentic').click()
    tekbot_trigger = page.locator('#panel-agentic [data-proof-open="tekbot-interview"]').first
    tekbot_trigger.scroll_into_view_if_needed()
    tekbot_trigger.click()
    dialog = page.locator('[data-proof-theater]')
    expect(dialog).to_have_attribute('open', '')
    assert dialog.get_attribute('data-aspect') == '9:16'
    tekbot_video = dialog.locator('[data-proof-video]')
    expect(tekbot_video).to_have_class(re.compile('is-vertical'))
    wait_for_video(tekbot_video)
    play_video(tekbot_video)
    assert tekbot_video.evaluate('v => !v.paused')
    page.screenshot(path='reports/modal-tekbot-1440.png')
    page.keyboard.press('Escape')
    expect(dialog).not_to_have_attribute('open', '')
    expect(tekbot_trigger).to_be_focused()

    # ZennShop landscape film opens in the same theater.
    page.locator('#tab-motion_ai').click()
    zenn_trigger = page.locator('#panel-motion_ai [data-proof-open="zennshop-launch-16x9"]').first
    zenn_trigger.scroll_into_view_if_needed()
    zenn_trigger.click()
    expect(dialog).to_have_attribute('open', '')
    assert dialog.get_attribute('data-aspect') == '16:9'
    zenn_video = dialog.locator('[data-proof-video]')
    wait_for_video(zenn_video)
    play_video(zenn_video)
    assert zenn_video.evaluate('v => v.videoWidth > v.videoHeight')
    expect(dialog.locator('[data-proof-time]')).not_to_contain_text('00:00 / 00:00')
    page.screenshot(path='reports/modal-zennshop-1440.png')
    page.keyboard.press('Escape')

    # Atelier Horizon: launch, approve, complete.
    page.locator('#workflow').scroll_into_view_if_needed()
    workflow = page.locator('[data-workflow]')
    page.locator('[data-workflow-launch]').click()
    expect(workflow).to_have_attribute('data-state', 'review')
    approve = page.locator('[data-workflow-approve]')
    expect(approve).to_be_visible()
    approve.click()
    expect(workflow).to_have_attribute('data-state', 'complete')
    expect(page.locator('[data-workflow-status]')).to_contain_text('Aucun message')
    assert page.locator('.workflow-steps li.is-complete').count() == 4
    assert page.locator('.workflow-steps li.is-active').count() == 0
    page.screenshot(path='reports/workflow-complete-1440.png')

    # ZennShop case page keeps the local-only promise.
    page.goto(f'{BASE}/projets/zennshop/', wait_until='networkidle')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    expect(page.get_by_role('heading', name='ZennShop', level=1)).to_be_visible()
    expect(page.locator('.status-badge-ok').filter(has_text='v1 disponible').first).to_contain_text('v1 disponible')
    assert page.locator('a[href^="mailto:"]').count() >= 1
    assert 'localhost' not in page.content().lower()
    page.screenshot(path='reports/zennshop-case-1440.png')

    # English route and language attribute.
    page.goto(f'{BASE}/en/', wait_until='networkidle')
    assert page.locator('html').get_attribute('lang') == 'en'
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    expect(page.get_by_role('heading', name='Aboubakar Adramane', level=1)).to_be_visible()

    # Mobile proof and ZennShop case.
    page.set_viewport_size({'width': 390, 'height': 844})
    page.goto(BASE, wait_until='networkidle')
    page.locator('#tab-agentic').click()
    page.locator('#panel-agentic [data-proof-open="tekbot-interview"]').first.click()
    expect(dialog).to_have_attribute('open', '')
    wait_for_video(dialog.locator('[data-proof-video]'))
    page.screenshot(path='reports/modal-tekbot-390.png')
    page.keyboard.press('Escape')
    page.goto(f'{BASE}/projets/zennshop/', wait_until='networkidle')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.screenshot(path='reports/zennshop-case-390.png')

    # Reduced motion keeps the page readable.
    page.emulate_media(reduced_motion='reduce')
    page.goto(BASE, wait_until='networkidle')
    page.wait_for_timeout(300)
    if page.locator('.name-first').count():
        assert page.locator('.name-first').evaluate("el => getComputedStyle(el).animationName") == 'none'
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')

    assert not errors, errors
    browser.close()
    print('Browser checks passed. Screenshots in reports/.')
