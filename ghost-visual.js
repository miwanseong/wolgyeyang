// Background visitors are NPCs, not manifestations. Only one horror actor
// owns the screen; a scripted doorway keeps ownership until its door closes.
export function ghostVisualOwner(scene,enemy={}){
 if(scene.explorationShadow||scene.scriptedDoor)return'scripted';
 if(enemy?.active)return'enemy';
 if(scene.storyVerifier)return'verifier';
 if(scene.thresholdHorror)return'threshold';
 if(scene.echo)return'echo';
 if(scene.omen?.kind==='shadow')return'omen';
 return null;
}
export function clearGhostOverlays(scene){for(const key of['echo','omen','thresholdHorror','explorationShadow','scriptedDoor','storyVerifier'])scene[key]=null;}
