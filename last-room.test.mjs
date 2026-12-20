import {lastRoomFrame,floodCues,floodLine} from './last-room.js';
import assert from 'node:assert/strict';
import test from 'node:test';

test('the reflection clears the threshold before the latch and immersion',()=>{
 const before=lastRoomFrame(6.45);
 assert(!before.closed);
 assert.equal(before.shadeX,11.25);
 assert(before.shadeY<8);
 assert.equal(before.depth,0);
 assert.equal(before.pace,1);
 assert(lastRoomFrame(6.5).closed);
 assert.match(floodLine(lastRoomFrame(7),true),/빗장/);
 const mid=lastRoomFrame(13);
 assert(mid.depth>0&&mid.depth<1&&mid.pace>0&&mid.pace<1);
 assert.equal(lastRoomFrame(18.5).depth,1);
 assert.equal(lastRoomFrame(21).fade,1);
 assert(!lastRoomFrame(21).end);
 assert(lastRoomFrame(22).end);
 assert(floodCues.every(([at],i)=>!i||at>floodCues[i-1][0]));
});
