"use client";

import { useEffect, useRef, useState } from "react";
import { Room, Desk } from "./Office";
import { gsap } from "gsap";
import { swingDoor } from "./door";
import Link from "next/link";
import { contactEmail, emailLink, githubUrl } from "../contact";
import Ink from "./Ink";
import Mascot from "./Mascot";
import s from "./studio.module.scss";

// Commissioner Black at 74px: 20 SVG units between visible glyph edges.
const studioCenters = [-158.45, -94.45, -28.17, 39.12, 93.64, 151.16];
const inkStarts = [.218,.267,.316,.527];
const stops = [0, .38, .606, 1];
const labels = ["Вход", "Вопрос", "Ответ", "Студия"];
function ease(x:number,a:number,b:number) {
  const t = Math.min(1,Math.max(0,(x-a)/(b-a)));
  return t*t*(3-2*t);
}
function blend(a:number,b:number,t:number) {
  return a+(b-a)*t;
}

function MascotLink({bird, active}:{bird:boolean; active:boolean}) {
  const label = bird ? "PROJECTS" : "CODE";
  const top = bird ? -190 : -150;
  return <g transform={`translate(${bird ? -131 : 131} 0)`}>
    <a data-mascot={bird?"tet":"pic"} className={s.choice} href={active ? (bird ? "/projects" : "/packages") : undefined}
    tabIndex={active ? 0 : -1} aria-label={label}>
    <rect x="-126" y={top} width="252" height={87-top} rx="48" fill="transparent" stroke="none"/>
    <g transform={`translate(${bird ? -35 : 38} ${top})`}>
      <rect className={s.bridge} x="-78" y="-35" width="156" height="65" fill="transparent" stroke="none"/>
      <g className={s.bubble} filter="url(#lift)">
        <path fill="#fffcf1" strokeWidth="3.5" d={bird
          ? "M-12 -11Q-113 -8 -112 -43Q-113 -78 0 -78Q111 -79 112 -45Q114 -13 42 -12L58 17L7 -11Z"
          : "M14 -11Q83 -8 82 -43Q83 -78 0 -78Q-82 -79 -82 -45Q-84 -13 -43 -12L-58 17L-8 -11Z"}/>
        <text y="-34" textAnchor="middle" fontFamily="Comissioner" fontSize="32" fontWeight="900" stroke="none" fill="#201c20">{label}</text>
      </g>
    </g>
    </a>
  </g>;
}

// Exclude the stage and the viewport reserved for the About overlay.
function storyDistance(main:HTMLElement,height:number) {
  return Math.max(1, (main.offsetHeight-2*height)*.87);
}

export default function Studio({children}:{children:React.ReactNode}) {
  const root = useRef<HTMLDivElement>(null);
  const [step,setStep] = useState(0);
  const [finished,setFinished] = useState(false);
  const [contact,setContact] = useState(false);

  const [playing,setPlaying] = useState(false);
  const film = useRef<gsap.core.Timeline | null>(null);

  function stop() {
    film.current?.kill();
    film.current = null;
    setPlaying(false);
  }

  function play() {
    if (playing) return stop();
    const main = root.current!;
    const duration = 12;
    const cursor = {progress: 0};
    const track = gsap.timeline({
      onUpdate() {
        const distance = storyDistance(main,main.querySelector("section")!.clientHeight);
        window.scrollTo(0,main.offsetTop+cursor.progress*distance);
      },
      onComplete: stop
    });
    film.current = track;
    const position = -main.getBoundingClientRect().top/storyDistance(main,main.querySelector("section")!.clientHeight);
    track.to(cursor,{progress:1,duration,ease:"none"});
    track.progress(finished ? 0 : Math.max(0,Math.min(.975,position)));
    setPlaying(true);
  }

  useEffect(()=>{
    const events = ["wheel","touchstart","keydown","pointerdown"];
    function interrupt(event:Event) {
      if (event.target instanceof Element && event.target.closest("button")) return;
      stop();
    }
    events.forEach(name=>window.addEventListener(name,interrupt,{passive:true}));
    return ()=>{
      film.current?.kill();
      events.forEach(name=>window.removeEventListener(name,interrupt));
    };
  },[]);

  useEffect(()=>{
    const main = root.current!;
    const stage = main.querySelector("section")!;
    const svg = main.querySelector("svg")!;
    const acting = gsap.context(()=>{
      gsap.timeline({repeat:-1, repeatDelay:.5})
        .to("#scan",{x:6,duration:.14,delay:.54})
        .to("#scan",{x:-4,y:2,duration:.11,delay:.64})
        .to("#scan",{x:0,y:0,duration:.2,delay:.38});
      gsap.timeline({repeat:-1,repeatDelay:.85})
        .to("#curious",{rotation:-2,y:-1,svgOrigin:"0 0",duration:.44,ease:"sine.inOut"})
        .to("#curious",{rotation:.5,y:0,duration:.55,delay:.3,ease:"back.out(2)"})
        .to("#curious",{rotation:0,y:0,duration:.26});
    },main);
    const parts = new Map(Array.from(svg.querySelectorAll("[id]"),e=>[e.id,e]));
    function move(id:string,value:string) {
      parts.get(id)!.setAttribute("transform",value);
    }
    function show(id:string,value:number) {
      parts.get(id)!.setAttribute("opacity",String(value));
    }

    // Speech has its own rhythm even when the viewer pauses the scroll.
    let speaking = 0;
    let lastOpening = -1;
    function poseBeak(open: number) {
      if (lastOpening === open) return;
      lastOpening = open;
      const tip = 24-2*open;
      parts.get("upperBeak")!.setAttribute("d",
        `M-12 0L-12 ${-18-14*open}Q8 ${-15-12*open} ${tip} ${-20*open}L-9 ${-9*open}Z`);
      parts.get("lowerBeak")!.setAttribute("d",
        `M-12 0L-9 ${8*open}L${tip} ${17*open}Q8 ${15+13*open} -12 ${18+15*open}Z`);
      const tongue = ease(open,.12,.83);
      move("tongue",`translate(-10 0) scale(${tongue} ${open}) translate(10 0)`);
    }
    function articulate(time: number) {
      const rhythm = .5+.5*Math.sin(time*23+1.35*Math.sin(time*9));
      poseBeak(speaking*(.08+.92*rhythm)*(.91+.15*Math.sin(time*13)));
    }
    function updateSpeech(p: number) {
      const voice = ease(p,.194,.23)*(1-ease(p,.385,.439));
      if (voice && !speaking) gsap.ticker.add(articulate);
      if (!voice && speaking) gsap.ticker.remove(articulate);
      speaking = voice;
      if (speaking) articulate(gsap.ticker.time);
      else poseBeak(ease(p,.861,.958));
    }

    let w = 1440, h = 900, narrow = 0;
    let distance = 1, progress = 0, target = 0;
    let raf = 0, lastTime = 0, velocity = 0;

    let doorWasMoving = true;
    function draw(pos:number) {
      const frame = pos<.24?0:pos<.49?1:pos<.72?2:3;
      setStep(frame);
      setFinished(pos>=.977);
      const p = pos;
      const opening = ease(p,.025,.115);
      const recoil = Math.sin(Math.PI*ease(p,.094,.15));
      const angle = 2.04*opening+.13*recoil;
      const handle = ease(p,0,.025)*(1-ease(p,.03,.069));
      if (p<.16 || doorWasMoving) swingDoor(parts,angle,handle);
      doorWasMoving = p<.16;
      // Reveal Tet from behind the moving edge before accelerating into the room.
      const enter = ease(p,.087,.203);
      const settle = Math.sin(Math.PI*ease(p,.169,.247));
      const turn = ease(p,.365,.505);
      const exit = ease(p,.615,.865);
      const lock = ease(p,.695,.962);
      const listen = ease(p,.19,.415)*(1-ease(p,.415,.61));
      const reply = ease(p,.365,.59)*(1-ease(p,.59,.84));
      const wide = 1-narrow;
      const size = Math.min(w/585,h/620,2.48);

      // Track the speaker across the set, then pull both faces into the wordmark.
      const pan = wide*(92*listen-129*reply);
      const depth = .12*enter+.19*listen+.29*reply;
      const x = blend(blend(249+204*narrow,515+26*narrow,enter)+27*settle+pan,720-131*size,lock);
      const y = blend(524+8*enter-11*turn+5*listen-5*settle,428,lock);
      const px = blend(934-47*narrow+pan,720+131*size,lock);
      const py = blend(335+50*reply+69*exit,428,lock)-Math.sin(exit*Math.PI)*28;
      const birdScale = blend(.77+.35*enter+.22*listen-.11*reply,size,lock);
      const picScale = blend(1-.04*listen+.38*reply,size,lock);
      const tilt = -9*Math.sin(Math.PI*enter)+5*settle+listen*6-4*reply;
      const edge = 128+272*Math.max(0,Math.cos(angle))/(1-.19*Math.sin(angle));
      const maskX = blend(edge+204*narrow, -1000, ease(p,.092,.143));
      parts.get("threshold")!.setAttribute("x",String(maskX));
      move("tet",`translate(${x} ${y}) rotate(${tilt}) scale(${birdScale})`);
      move("pic",`translate(${px} ${py}) scale(${picScale})`);

      // Near and distant layers travel at different speeds along the same arc.
      const portrait = ease(h,1090,1550);
      const lens = 1+.68*depth+.87*exit;
      move("office",`translate(${720+narrow*204+pan*.63} ${450+50*exit}) rotate(${2*listen-2*reply}) scale(${lens}) translate(-720 -450)`);
      move("pendant",`translate(${-404*portrait} ${-252*portrait})`);
      const deskScale = (1-narrow*.22)*(1+.31*reply+.82*exit);
      move("table",`translate(${px+pan*.18+220*exit} ${540-22*narrow+15*listen+139*reply+exit*(h*.63+265)}) rotate(${2*listen-3*reply+14*exit}) scale(${deskScale}) translate(-934 -540)`);
      show("shade",.22*ease(p,.085,.147)*(1-exit));
      move("shadow",`translate(${x} ${628+60*enter+60*depth}) scale(${birdScale})`);

      // The glance leads the turn of the hat. The nod trails the ink.
      const glance = ease(p,.315,.415)*(1-exit);
      move("tetLook",`translate(${(22-6*listen)*(1-exit)} ${-8*enter*(1-exit)})`);
      move("picLook",`translate(${-19*turn*(1-exit)} ${(16-12*turn)*(1-exit)})`);
      move("pupils",`translate(${-10*glance} ${7*(1-exit)})`);
      move("hatHead",`rotate(${-7*turn*(1-exit)+12*Math.sin(ease(p,.55,.655)*Math.PI)})`);
      const ask = ease(p,.171,.249)*(1-ease(p,.399,.485));
      const answer = ease(p,.46,.535)*(1-ease(p,.63,.716));
      updateSpeech(p);
      move("question",`translate(${x+26} ${Math.max(675-h/2,y-191*birdScale-45)}) rotate(${-6+9*listen}) scale(${ask*(.91+.11*wide*listen)})`);
      move("answer",`translate(${px-115*picScale} ${Math.max(604-h/2,py-159*picScale)}) rotate(${-15+21*reply}) scale(${answer*(.86+.24*reply)})`);
      inkStarts.forEach((start,i)=>{
        const ink = ease(p,start,start+(i===3 ? .068 : .049));
        parts.get(`ink${i}`)!.setAttribute("stroke-dashoffset",String(1-ink));
      });

      // A paper circle grows behind the pair and covers the set edge to edge.
      const reveal = ease(p,.703,.928);
      move("paper",`translate(720 428) scale(${reveal*(Math.hypot(w,h)/2+30)})`);
      const title = ease(p,.861,.993);
      move("choices",`translate(720 428) scale(${size})`);
      move("studio",`translate(720 ${428+size*(170+54*(1-title))}) scale(${size})`);
      show("studio",title);
      for(let i=0;i<studioCenters.length;i++) {
        const lift = ease(p,.85+i*.014,.926+i*.014);
        move(`letter${i}`,`translate(${studioCenters[i]} ${58*(1-lift)}) rotate(${(1-lift)*(i%2?15:-15)})`);
        show(`letter${i}`,lift);
      }
    }

    // Critically damped spring. Native scroll stays in charge of the destination.
    function tick(now:number) {
      const dt = Math.min(.05, Math.max(0, (now-lastTime)/1000));
      lastTime = now;
      const rate = 17;
      const decay = Math.exp(-rate*dt);
      const delta = progress-target;
      const drift = velocity+rate*delta;
      progress = target+(delta+drift*dt)*decay;
      velocity = (velocity-rate*drift*dt)*decay;
      if (Math.abs(progress-target)<.0001 && Math.abs(velocity)<.002) {
        progress = target;
        velocity = raf = 0;
      } else {
        raf = requestAnimationFrame(tick);
      }
      draw(progress);
    }

    function scroll() {
      target = Math.max(0,Math.min(1,-main.getBoundingClientRect().top/distance));
      if (!raf) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    }

    function resize() {
      const width = stage.clientWidth, height = stage.clientHeight;
      if (!width || !height) return;
      const unit = Math.max(810/width, 815/height, Math.min(1440/width,1050/height));
      w = width*unit;
      h = height*unit;
      narrow = 1-ease(w,810,1410);
      svg.setAttribute("viewBox",`${720-w/2} ${450-h/2} ${w} ${h}`);
      distance = storyDistance(main,height);
      draw(progress);
      scroll();
    }

    target = Math.max(0,Math.min(1,-main.getBoundingClientRect().top/storyDistance(main,stage.clientHeight)));
    progress = target;
    resize();
    window.addEventListener("scroll",scroll,{passive:true});
    window.addEventListener("resize",resize);

    return ()=>{
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll",scroll);
      window.removeEventListener("resize",resize);
      gsap.ticker.remove(articulate);
      acting.revert();
    };
  },[]);

  function jump(i:number){
    stop();
    const main = root.current!;
    window.scrollTo({top:main.offsetTop+stops[i]*storyDistance(main,main.querySelector("section")!.clientHeight),
      behavior:"smooth"});
  }

  return <main lang="ru">
    <div id="intro" className={s.main} ref={root} onKeyDown={e=>{if(e.key==="Escape")setContact(false)}}>
    <section className={s.stage}>
      <svg className={s.scene} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" stroke="#201c20" strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round" role="group" aria-label="Дверь распахивается, птица Тет влетает в офис и задаёт длинный вопрос. Пик в синей шапке отвечает коротким росчерком и вместе они образуют логотип TETPIC Studio.">
        <defs>
          <clipPath id="entry"><rect id="threshold" x="400" y="-500" width="4000" height="2000"/></clipPath>
          <clipPath id="sky"><rect x="582" y="178" width="401" height="279"/></clipPath>
          <filter id="lift" x="-25%" y="-25%" width="150%" height="160%" colorInterpolationFilters="sRGB">
            <feDropShadow dx="5" dy="7" stdDeviation="2" floodOpacity=".22"/>
          </filter>
        </defs>
        <g id="room">
          <g id="office"><Room/></g>
          <g id="shade" stroke="none" fill="#40242a" opacity="0">
            <ellipse id="shadow" transform="translate(295 645)" rx="118" ry="14"/>
          </g>
        </g>
        <circle id="paper" r="1" transform="scale(0)" fill="#f7eace" stroke="none"/>
        <Mascot/>
        <g id="table"><Desk/></g>
        <g clipPath="url(#entry)"><Mascot bird/></g>
        <g filter="url(#lift)">
          <g id="question" transform="scale(0)">
            <path fill="#fffcf1" d="M-78 -1Q-244 4 -242 -100Q-246 -199 2 -195Q245 -197 241 -98Q243 10 65 -2L11 51L14 -1Z"/>
            <Ink/>
          </g>
          <g id="answer" transform="scale(0)">
            <path fill="#fffdf0" d="M-4 0Q-91 0 -86 -53Q-80 -114 12 -110Q105 -104 85 -45Q80 -17 49 -9L60 27Z"/>
            <Ink short/>
          </g>
        </g>
        <g id="studio" transform="scale(0)">
          <g textAnchor="middle" stroke="none" fontFamily="Comissioner" fontWeight="900" fontSize="74" fill="#201c20" aria-label="STUDIO">
            {Array.from("STUDIO",(letter,i)=><text key={letter} id={`letter${i}`}>{letter}</text>)}
          </g>
        </g>
        <g id="choices" role="group" aria-label="Разделы студии" aria-hidden={!finished}
          display={finished?"inline":"none"} onClick={stop}>
          <MascotLink bird active={finished}/>
          <MascotLink bird={false} active={finished}/>
        </g>
      </svg>
      <div className={s.grain}/>
      <header>
        <h1><a href="/" aria-label="TETPIC Studio" onClick={e=>{e.preventDefault();jump(0)}}>TETPIC</a></h1>
        <Link href="/projects">Проекты</Link>
        <Link href="/packages">Пакеты npm</Link>
        <button className={s.contact} aria-expanded={contact} onClick={()=>setContact(!contact)}>Связаться {contact?"×":"↗"}</button>
        {contact && <div className={s.menu}>
          <a href="https://t.me/rabustes">Telegram ↗</a>
          <a href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          <a href={emailLink()}>{contactEmail} ↗</a>
        </div>}
      </header>
      <footer>
        <nav aria-label="Сцены">
          {stops.map((_,i)=><button key={i} aria-current={step===i?"step":undefined} aria-label={labels[i]} onClick={()=>jump(i)}/>)}
        </nav>
        {finished ? <a href="#about" className={s.next}><span>↓</span>О студии</a>
          : <button className={s.next} onClick={()=>jump(Math.min(3,step+1))}>
            <span>↓</span>Листайте вниз
          </button>}
        <button className={s.skip} onClick={play}>{playing?"Ⅱ Пауза":"▶ Смотреть"}</button>
      </footer>
    </section>
    </div>
    {children}
  </main>
}
