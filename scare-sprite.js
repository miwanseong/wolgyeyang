export const SCARE_TILE_WIDTH=72;
export const SCARE_TILE_HEIGHT=96;
export const SCARE_SHEET='assets/hallway-scream-sprites.png?v=794972b1f25e';

export function drawScareSprite(ctx,image,frame,x,y,height){
 const width=height*SCARE_TILE_WIDTH/SCARE_TILE_HEIGHT;
 ctx.imageSmoothingEnabled=false;
 ctx.drawImage(image,frame*SCARE_TILE_WIDTH,0,SCARE_TILE_WIDTH,SCARE_TILE_HEIGHT,x-width/2,y-height,width,height);
}
