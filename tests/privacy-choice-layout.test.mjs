// Privacy layout and keyboard contract for the JRV portfolio.
// Consent remains opt-in; these checks do not validate external vendor settings,
// legal compliance, actual network tags or real-world lead conversion.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const manager = read('app/components/ConsentManager.tsx');
const layout = read('app/layout.tsx');
const styles = read('app/components/consent-manager.css');
const notice = read('app/privacy/page.tsx');

test('privacy notice and footer settings never form a viewport overlay', () => {
  assert.match(layout, /<ConsentManager\s*\/>\s*\{children\}/);
  assert.match(layout, /\{children\}\s*<div id="jrv-privacy-footer"/);
  assert.match(styles, /\.jrv-consent\{position:relative/);
  assert.match(styles, /\.jrv-consent-settings\{position:static/);
  assert.match(styles, /safe-area-inset-bottom/);
  assert.match(styles, /@media\(max-width:350px\)\{\.jrv-consent-actions\{flex-direction:column\}/);
  assert.match(styles, /min-height:48px/);
  assert.doesNotMatch(styles, /position:\s*(fixed|sticky)/);
  assert.doesNotMatch(styles, /body\{padding-bottom:/);
  assert.match(manager, /createPortal/);
  assert.match(manager, /!manual && panel/);
  assert.match(manager, /manual && panel/);
  assert.match(manager, /setFooterTarget\(document\.getElementById\('jrv-privacy-footer'\)\)/);
  const dock = read('app/components/QuickContactDock.tsx');
  assert.match(dock, /const footerVisible = bounds && bounds\.height > 0 && bounds\.top < window\.innerHeight && bounds\.bottom > 0/);
  assert.match(dock, /setVisible\(previous => previous === !footerVisible \? previous : !footerVisible\)/);
});

test('panel has accessible heading and restores focus only after intentional reopening', () => {
  assert.match(manager, /aria-labelledby="jrv-consent-title"/);
  assert.match(manager, /aria-describedby="jrv-consent-description"/);
  assert.match(manager, /tabIndex=\{-1\}/);
  assert.match(manager, /headingRef\.current\?\.focus\(\)/);
  assert.match(manager, /settingsRef\.current\?\.focus\(\)/);
  assert.match(manager, /aria-controls="jrv-consent-panel"/);
  assert.match(manager, /aria-expanded=\{open && manual\}/);
  assert.match(manager, /if \(event\.key === 'Escape'\)/);
  assert.match(manager, /dismissWithoutConsent\(\)/);
});

test('dismissal never opts visitors in and prior privacy controls remain intact', () => {
  assert.match(manager, /const \[choice, setChoice\] = useState<Choice>\('loading'\)/);
  assert.match(manager, /setOpen\(stored === 'unresolved'\)/);
  assert.match(manager, /if \(choice === 'accepted'\) enableExternalAnalytics\(\)/);
  assert.match(manager, /if \(choice === 'accepted' && value === 'rejected'\)/);
  const start = manager.indexOf('function dismissWithoutConsent()');
  const end = manager.indexOf('function choose(', start);
  const dismiss = manager.slice(start, end);
  assert.match(dismiss, /setOpen\(false\)/);
  assert.doesNotMatch(dismiss, /setChoice|setItem|enableExternalAnalytics|location\.reload/);
  assert.match(manager, /reportPortfolioClick\(link\)/);
  assert.doesNotMatch(manager, /fetch\(|sendBeacon\(/);
  assert.match(notice, /Escape dismisses the panel without consenting/);
});
