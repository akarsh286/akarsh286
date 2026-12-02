import React,{useRef,useState} from 'react';
import {initialView, renderSculpture} from './sculpture.mjs';
import {Icon} from './Icons.jsx';
export default function Geometry(){
  const canvas=useRef(null), pose=useRef({...initialView}), pointer=useRef(null), frame=useRef(0);
  const [active,setActive]=useState(false);
  function draw(){
    if(frame.current)return;
    frame.current=requestAnimationFrame(()=>{
      frame.current=0;
      const c=canvas.current;if(!c)return;
      const size=Math.max(1,Math.min(760,Math.round(c.clientWidth*(window.devicePixelRatio||1))));
      if(c.width!==size || c.height!==size){c.width=size;c.height=size;}
      const ctx=c.getContext('2d');if(!ctx)return;
      renderSculpture(ctx,size,size,pose.current);setActive(true);
    });
  }
  function rotate(dx,dy){pose.current.yaw+=dx;pose.current.pitch+=dy;draw();}
  function reset(){pose.current={...initialView};setActive(false);if(frame.current)cancelAnimationFrame(frame.current);frame.current=0;}
  return <figure className="geometry"><span className="cross tl"/><span className="cross tr"/><span className="cross bl"/><span className="cross br"/>
    <div className="sculpture-shadow" aria-hidden="true"/>
    <div className="sculpture" tabIndex="0" role="group" aria-label="Interactive orange torus knot. Drag or use the arrow keys to rotate. Home resets the view."
      onPointerDown={e=>{if(e.button!==0)return;pointer.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId);}}
      onPointerMove={e=>{if(!pointer.current)return;const dx=e.clientX-pointer.current.x,dy=e.clientY-pointer.current.y;pointer.current={x:e.clientX,y:e.clientY};rotate(dx*.009,-dy*.009);}}
      onPointerUp={()=>pointer.current=null} onLostPointerCapture={()=>pointer.current=null}
      onKeyDown={e=>{const keys={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,.14],ArrowDown:[0,-.14]};if(keys[e.key]){e.preventDefault();rotate(...keys[e.key]);}else if(e.key==='Home'){e.preventDefault();reset();}}}>
      <img src="./assets/knot.webp" alt="" className={active?'hidden-art':''} width="900" height="900" fetchPriority="high"/>
      <canvas ref={canvas} className={active?'':'hidden-art'} aria-hidden="true"/>
    </div>
    <figcaption><span><Icon name="orbit" size={15}/> Torus knot</span><span className="drag-hint">Drag to rotate</span><button className="reset" title="Reset view" aria-label="Reset sculpture view" onClick={reset}><Icon name="reset" size={15}/></button></figcaption>
  </figure>;
}
