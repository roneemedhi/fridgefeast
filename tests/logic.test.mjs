import test from'node:test';import assert from'node:assert';import{parseIngredients,recipes}from'../logic.js';test('recipes',()=>{assert.deepEqual(parseIngredients('Rice, eggs, rice'),['rice','eggs']);assert.equal(recipes(['rice'],'Vegan','15 minutes').length,3)})
import fs from'node:fs';
test('release fixes: inline logic, initial state, no stretched theme pill',()=>{
 const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
 assert.match(html,/#theme\{align-self:flex-start/);
 assert.doesNotMatch(html,/from'\.\/logic\.js'/);
 assert.match(html,/© Ronee Medhi/);
});
