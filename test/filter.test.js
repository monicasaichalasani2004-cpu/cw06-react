import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filterItems } from '../src/filter.js';
const items = [{name:'Apple',type:'Fruit'},{name:'Pineapple',type:'Fruit'},{name:'Carrot',type:'Vegetables'}];
test('All shows all items',()=>assert.equal(filterItems(items,'','All').length,3));
test('Fruit and case-insensitive search combine',()=>assert.equal(filterItems(items,' APP ','Fruit').length,2));
test('Vegetables category',()=>assert.deepEqual(filterItems(items,'','Vegetables'),[items[2]]));
test('Combined filters can return no results',()=>assert.deepEqual(filterItems(items,'apple','Vegetables'),[]));
test('Search with All',()=>assert.deepEqual(filterItems(items,'car','All'),[items[2]]));
