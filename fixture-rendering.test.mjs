import test from 'node:test';
import assert from 'node:assert/strict';
import {clearExteriorMatte,showerGeometry} from './fixture-rendering.js';
import {ghostVisualOwner,clearGhostOverlays} from './ghost-visual.js';
import {MAPS} from './world.js';
test('exterior matte becomes transparent without erasing enclosed dark details',()=>{const p=new Uint8ClampedArray(7*7*4);for(let i=0;i<49;i++)p.set([20,20,20,255],i*4);for(let y=1;y<6;y++)for(let x=1;x<6;x++)if(x===1||x===5||y===1||y===5)p.set([150,140,130,255],(y*7+x)*4);const rgb=p.filter((_,i)=>i%4!==3);clearExteriorMatte(p,7,7);assert.equal(p[3],0);assert.equal(p[(3*7+3)*4+3],255);assert.deepEqual(p.filter((_,i)=>i%4!==3),rgb);});
test('all three shower booths attach to bathroom wall and retain their aspect ratio',()=>{let count=0;for(const m of Object.values(MAPS))for(const o of m.objects.filter(o=>o.kind==='shower')){count++;const g=showerGeometry(m,o);assert(o.wallBacked&&o.solid);assert(g.y<g.edge);assert(g.y+g.h<=g.edge+17);assert.equal(g.x,g.room.x*32+4);assert.equal(g.w/g.h,322/511);assert.equal(m.grid[g.wallRow][Math.floor(o.x/32)],2);}assert.equal(count,3);});
test('scripted shadow reserves the single manifestation channel through door closing',()=>{const s={explorationShadow:{},scriptedDoor:{},storyVerifier:{},thresholdHorror:{},echo:{},omen:{kind:'shadow'}};assert.equal(ghostVisualOwner(s,{active:true}),'scripted');s.explorationShadow=null;assert.equal(ghostVisualOwner(s,{active:true}),'scripted');s.scriptedDoor=null;assert.equal(ghostVisualOwner(s,{active:true}),'enemy');assert.equal(ghostVisualOwner(s),'verifier');s.scriptedDoor={};clearGhostOverlays(s);assert.equal(ghostVisualOwner(s),null);});

test('case props use the main flashlight beam without a separate surface wash',async()=>{
 const {torchHitsSurface}=await import('./scene.js');
 const tile=Array(12).fill(1);
 const map={grid:Array.from({length:12},()=>tile),objects:[]};
 const player={x:96,y:160,facing:0,flashlight:true,bag:['flashlight'],flags:{}};
 const mounted={x:165,y:160,mount:true};
 assert(torchHitsSurface(map,player,mounted));
 assert.equal(torchHitsSurface(map,player,{...mounted,caseArt:2}),false);
});
