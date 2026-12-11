// Clear only neutral dark matte connected to the crop's exterior. Enclosed
// black recesses and all surviving RGB pixels retain their original values.
export function clearExteriorMatte(rgba,width,height,limit=64){
 const count=width*height,seen=new Uint8Array(count),queue=new Int32Array(count);let head=0,tail=0;
 const push=i=>{if(i<0||i>=count||seen[i])return;seen[i]=1;const p=i*4,max=Math.max(rgba[p],rgba[p+1],rgba[p+2]),min=Math.min(rgba[p],rgba[p+1],rgba[p+2]);if(rgba[p+3]<=12||max<=limit&&max-min<=24)queue[tail++]=i;};
 for(let x=0;x<width;x++){push(x);push((height-1)*width+x);}for(let y=0;y<height;y++){push(y*width);push(y*width+width-1);}
 while(head<tail){const i=queue[head++],x=i%width;rgba[i*4+3]=0;if(x)push(i-1);if(x+1<width)push(i+1);push(i-width);push(i+width);}return tail;
}
export function transparentFixture(tile){const c=tile.getContext('2d',{willReadFrequently:true}),p=c.getImageData(0,0,tile.width,tile.height);clearExteriorMatte(p.data,tile.width,tile.height);c.putImageData(p,0,0);return tile;}

export function showerGeometry(map,o){
 const room=map.rooms.find(r=>/욕실/.test(r.name)&&o.x>=r.x*32&&o.x<(r.x+r.w)*32&&o.y>=r.y*32&&o.y<(r.y+r.h)*32);
 if(!room)throw Error('샤워부스에 연결된 욕실이 없습니다: '+o.id);
 const w=48,h=w*511/322,edge=room.y*32,col=Math.floor(o.x/32);let depth=0;
 while(depth<72&&map.grid[Math.floor((edge-depth-1)/32)]?.[col]===2)depth++;
 const y=edge-Math.min(depth-2,h-16);return{x:room.x*32+4,y,w,h,edge,wallRow:room.y-1,room};
}
export function placeBathroomFixtures(M){
 for(const map of Object.values(M))for(const o of map.objects.filter(o=>o.kind==='shower')){
  const r=map.rooms.find(r=>/욕실/.test(r.name)&&o.x>=r.x*32&&o.x<(r.x+r.w)*32&&o.y>=r.y*32&&o.y<(r.y+r.h)*32);if(!r)continue;
  Object.assign(o,{x:r.x*32+28,y:r.y*32+8,wallBacked:true,facing:'north',w:24,back:8,front:8,routeArt:2,solid:true});delete o.technical;
  const sink=map.objects.find(p=>p.id==='bath-sink'||p.id===map.id+'-basin'),toilet=map.objects.find(p=>p.id==='bath-toilet'||p.id===map.id+'-toilet');
  if(sink)Object.assign(sink,{x:(r.x+3.4)*32,y:r.y*32+8,basinWall:true,mount:true,facing:'north',solid:true,w:15,back:8,front:8});if(toilet)Object.assign(toilet,{x:(r.x+5)*32,y:(r.y+1)*32});
 }
}
