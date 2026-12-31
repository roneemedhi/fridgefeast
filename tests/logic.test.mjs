import test from'node:test';import assert from'node:assert';import{parseIngredients,recipes}from'../logic.js';test('recipes',()=>{assert.deepEqual(parseIngredients('Rice, eggs, rice'),['rice','eggs']);assert.equal(recipes(['rice'],'Vegan','15 minutes').length,3)})
import fs from'node:fs';
test('release fixes: inline logic, initial state, no stretched theme pill',()=>{
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
 assert.match(html,/#theme\{align-self:flex-start/);
 assert.doesNotMatch(html,/from'\.\/logic\.js'/);
 assert.match(html,/© Ronee Medhi/);
});

test('ui audit 2026-12-31: theme, a11y and escaping regressions',()=>{
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8')+fs.readFileSync(new URL('../app.js',import.meta.url),'utf8')+fs.readFileSync(new URL('../theme.js',import.meta.url),'utf8');
 // Pre-paint theme init with OS preference, semantic dark tokens, pressed state
 assert.match(html,/prefers-color-scheme: dark/);
 assert.match(html,/:root\[data-theme="dark"\]/);
 assert.match(html,/--on-secondary:/);
 assert.match(html,/id="theme"[^>]*aria-pressed="false"/);
 // Focus, heading order, live regions, 44px footer targets
 assert.match(html,/:focus-visible\{outline:3px solid var\(--focus\)/);
 assert.ok(html.indexOf('<h1>') < html.indexOf('id="recipes-heading"'));
 assert.ok(html.indexOf('id="recipes-heading"') < html.indexOf('<h3>'));
 assert.match(html,/id="recipeStatus"[^>]*aria-live="polite"/);
 assert.match(html,/footer a\{[^}]*min-height:44px/);
 // User ingredients escaped; export Blob type + object URL revoked
 assert.match(html,/escapeHtml\(i\)/);
 assert.doesNotMatch(html,/<span class="chip">\$\{i\}<\/span>/);
 assert.match(html,/new Blob\(\[[\s\S]*?\], \{ type: 'text\/plain' \}\)/);
 assert.match(html,/URL\.revokeObjectURL\(url\)/);
 // Inline module must parse: no literal newline inside the split regex
 assert.ok(!html.includes('split(/[,'+String.fromCharCode(10)));
});
