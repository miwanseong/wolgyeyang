import {drawScareSprite,SCARE_SHEET} from './scare-sprite.js?v=0065f489acdc';

const WIDTH=564,HEIGHT=1024,EDGE=40;
export const MIRROR_REACTION='흐읏… 내 뒤에 누가 있었어. 방금, 분명히 봤어.';

export function mirrorGeometry(w,h){
 const height=h*.95,width=height*WIDTH/HEIGHT;
 return{x:(w-width)/2,y:(h-height)/2,w:width,h:height};
}

export function mirrorBeat(time,haunted){
 if(!haunted)return {closable:time>=.4};
 const visible=time>=.9&&time<3.5;
 const frame=time<1.32?0:time<1.62?1:time<2.95?2:3;
 const alpha=visible?Math.min(.98,(time-.9)*4,(3.5-time)*2.4):0;
 return {visible,frame,alpha,recoil:time>=1.32,finished:time>=3.7,closable:false};
}

export class MirrorView{
 constructor(canvas,portrait){
  this.canvas=canvas;
  this.ctx=canvas.getContext('2d');
  this.portrait=portrait;
  this.frame=new Image();
  this.frame.src='assets/mirror-pair.png?v=0065f489acdc';
  this.ghost=new Image();
  this.ghost.src=SCARE_SHEET;
  this.active=false;
 }
 open(haunted){
  this.time=0;
  this.haunted=haunted;
  this.played=false;
  this.active=true;
 }
 draw(dt,reduced=false){
  const ready=this.portrait.complete&&this.frame.complete&&(!this.haunted||this.ghost.complete);
  if(ready)this.time+=dt;
  const beat=mirrorBeat(this.time,this.haunted),c=this.ctx;
  const {width,height}=this.canvas;
  const g=mirrorGeometry(width,height),scale=g.w/WIDTH;
  c.fillStyle='#030304';
  c.fillRect(0,0,width,height);
  c.save();
  c.translate(g.x,g.y);
  c.scale(scale,scale);
  c.save();
  c.beginPath();
  c.rect(EDGE,EDGE,WIDTH-2*EDGE,HEIGHT-2*EDGE);
  c.clip();
  if(this.portrait.naturalWidth){
   const recoil=beat.recoil&&!reduced?Math.min(1,(this.time-1.32)*14):0;
   const imageHeight=HEIGHT*.99;
   const imageWidth=imageHeight*this.portrait.naturalWidth/this.portrait.naturalHeight;
   c.imageSmoothingEnabled=true;
   c.drawImage(this.portrait,WIDTH*.5-imageWidth/2-65-recoil*46,24+recoil*30,imageWidth,imageHeight);
  }
  const shade=c.createLinearGradient(0,0,WIDTH,0);
  shade.addColorStop(0,'#090a0a07');
  shade.addColorStop(.57,'#090a0a28');
  shade.addColorStop(1,'#080909d9');
  c.fillStyle=shade;
  c.fillRect(EDGE,EDGE,WIDTH-2*EDGE,HEIGHT-2*EDGE);
  if(beat.visible&&this.ghost.naturalWidth){
   c.globalAlpha=beat.alpha;
   drawScareSprite(c,this.ghost,beat.frame,WIDTH*.79,HEIGHT*.72,HEIGHT*.55);
   c.globalAlpha=1;
  }
  c.restore();
  if(this.frame.naturalWidth){
   for(const [x,y,w,h] of [[0,0,WIDTH,EDGE],[0,HEIGHT-EDGE,WIDTH,EDGE],[0,EDGE,EDGE,HEIGHT-2*EDGE],[WIDTH-EDGE,EDGE,EDGE,HEIGHT-2*EDGE]]){
    c.drawImage(this.frame,106+x,y,w,h,x,y,w,h);
   }
  }
  c.restore();
  const scream=beat.recoil&&!this.played;
  if(scream)this.played=true;
  return {...beat,scream};
 }
}
