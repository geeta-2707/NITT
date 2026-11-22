import test from 'node:test';import assert from 'node:assert/strict';import{gstBreakdown,variancePercent,outstanding,availableStock}from'./domain.js';
test('benchmark intra-state GST uses integer paisa split',()=>assert.deepEqual(gstBreakdown(750000,5,true),{taxablePaisa:750000,cgstPaisa:18750,sgstPaisa:18750,igstPaisa:0,totalPaisa:787500}));
test('inter-state GST uses IGST only',()=>assert.deepEqual(gstBreakdown(750000,5,false),{taxablePaisa:750000,cgstPaisa:0,sgstPaisa:0,igstPaisa:37500,totalPaisa:787500}));
test('benchmark yield and oil variances',()=>{assert.equal(variancePercent(188,200),-6);assert.equal(variancePercent(10.5,10),5)});
test('outstanding receivable respects integer paisa',()=>assert.equal(outstanding(787500,[400000]),387500));
test('ledger movements determine remaining finished stock and shortage',()=>{const closing=availableStock([50,188,-150]);assert.equal(closing,88);assert.equal(120-closing,32)});
test('reject zero planned quantity',()=>assert.throws(()=>variancePercent(2,0)));
