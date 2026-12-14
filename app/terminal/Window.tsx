import {useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode} from 'react';

type Box = {x:number; y:number; width:number; height:number};
const edges = ['n','s','e','w','ne','nw','se','sw'];
const clamp = (n:number, min:number, max:number) => Math.max(min, Math.min(max, n));

export function changeBox(box:Box, action:string, dx:number, dy:number, width:number, height:number):Box {
  if (action === 'move') return {...box, x:clamp(box.x+dx,0,width-box.width), y:clamp(box.y+dy,0,height-box.height)};
  const minWidth = Math.min(250,width), minHeight = Math.min(164,height);
  let {x,y} = box;
  let right = x+box.width, bottom = y+box.height;
  if (action.includes('w')) x = clamp(x+dx,0,right-minWidth);
  if (action.includes('e')) right = clamp(right+dx,x+minWidth,width);
  if (action.includes('n')) y = clamp(y+dy,0,bottom-minHeight);
  if (action.includes('s')) bottom = clamp(bottom+dy,y+minHeight,height);
  return {x,y,width:right-x,height:bottom-y};
}

type Props = {name:string; visible:boolean; focused:boolean; focus:()=>void; hide:()=>void; children:ReactNode};
export default function Window({name,visible,focused,focus,hide,children}:Props){
  const frame=useRef<HTMLElement>(null);
  const [box,setBox]=useState<Box|null>(null);
  const drag=useRef<{box:Box; action:string; x:number; y:number; id:number}|null>(null);
  useLayoutEffect(()=>{
    const area=frame.current?.parentElement;
    if(!area)return;
    function fit(){
      if(!area)return;
      const w=area.clientWidth,h=area.clientHeight;
      setBox(previous=>{
        const offset=name==='Files'?28:0;
        const width=clamp(previous?.width??Math.min(820,w*.78),Math.min(w,250),w);
        const height=clamp(previous?.height??Math.max(220,h*.68),Math.min(h,164),h);
        const initialX=w<650?12:Math.max(130,w*.15);
        return {width,height,x:clamp(previous?.x??initialX+offset,0,w-width),y:clamp(previous?.y??(w<650?80:40)+offset,0,h-height)};
      });
    }
    fit();
    const observer=new ResizeObserver(fit);observer.observe(area);
    return ()=>observer.disconnect();
  },[name]);
  function begin(event:PointerEvent<HTMLElement>,action:string){
    if(!box||event.button!==0||!event.isPrimary)return;
    event.preventDefault();focus();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current={box,action,x:event.clientX,y:event.clientY,id:event.pointerId};
  }
  return <section ref={frame} className="window managed" aria-label={name}
    style={{display:visible?'flex':'none',left:box?.x,top:box?.y,width:box?.width,height:box?.height,zIndex:focused?2:1}}
    onPointerDownCapture={focus} onFocusCapture={focus}
    onPointerMove={event=>{
      const start=drag.current,area=frame.current?.parentElement;
      if(start && area && start.id===event.pointerId)setBox(changeBox(start.box,start.action,event.clientX-start.x,event.clientY-start.y,area.clientWidth,area.clientHeight));
    }}
    onLostPointerCapture={()=>{drag.current=null}}>
    <div className="titlebar" onPointerDown={event=>{if(!(event.target as HTMLElement).closest('button'))begin(event,'move')}}>
      <span>●</span><strong>{name}</strong><button onClick={hide} aria-label={'Hide '+name}>—</button>
    </div>
    {children}
    {edges.map(edge=><div key={edge} className={'resize-handle '+edge} aria-hidden="true" onPointerDown={event=>begin(event,edge)}/>)}
  </section>;
}
