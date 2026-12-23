import { useEffect, useState } from "react";
import s from "./studio.module.scss";

function ClockHands() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    let timer: number;
    function sync() {
      window.clearTimeout(timer);
      if (document.hidden) return;
      const now = new Date();
      setTime(now);
      timer = window.setTimeout(sync, 1000 - now.getMilliseconds());
    }
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  if (!time) return null;
  const seconds = time.getSeconds();
  const minutes = time.getMinutes() + seconds / 60;
  const hours = time.getHours() % 12 + minutes / 60;
  return <g transform="translate(488 231)">
    <path d="M0 0V-19" strokeWidth="6" transform={`rotate(${hours * 30})`}/>
    <path d="M0 0V-29" strokeWidth="4" transform={`rotate(${minutes * 6})`}/>
    <path d="M0 6V-33" strokeWidth="2" stroke="#e65739" transform={`rotate(${seconds * 6})`}/>
    <circle r="3" fill="#e65739" stroke="none"/>
  </g>;
}

export function Room() {
  return <>
    <rect x="-2000" y="-2000" width="5500" height="3000" fill="#f7eace" />
    <path fill="#d8ad80" d="M-2000 620H3500V3000H-2000Z"/>
    <path fill="#efcca0" d="M-2000 644H3500V3000H-2000Z"/>
    <g stroke="#b98050" strokeWidth="2" opacity=".62">
      {Array.from({length:21},(_,i)=><path key={i} d={`M${i*146-740} 640l${(i-10)*370} 1200`}/>)}
      <path d="M-2000 697H3500M-2000 784H3500M-2000 900H3500M-2000 1060H3500M-2000 1280H3500"/>
      <path d="M54 746l55 -6m-40 14 24 -4m1260 75 57 7m-67 -19 24 2M268 866l99 -16m-33 13 16 -3"/>
    </g>
    <path fill="#fff6df" d="M-2000 593H3500V633H-2000Z"/>
    <path d="M-2000 604H3500" stroke="#c4a584" strokeWidth="2"/>
    <g className={s.door} filter="url(#lift)">
      <path fill="#fffbeb" d="M106 635V147L422 141V635Z"/>
      <path fill="#7899cf" d="M128 634V169L400 164V634Z"/>
      <path fill="#435784" d="M128 169L222 217V590L128 634Z"/>
      <path fill="#b2c5db" d="M128 634L222 590H401V634Z"/>
      <path fill="#fffae3" d="M259 233l110 -3v135H256Z"/>
      <path fill="#f98952" d="M272 246h84v106h-84z" stroke="none"/>
      <circle cx="313" cy="298" r="29" fill="#ffdb55"/>
      <path id="leaf" fill="#466cda" d="M128 164H400V634H128Z"/>
      <path id="trim" fill="#668bec" d="M143 181H385V617H143Z"/>
      <path id="upper" fill="#466cda" d="M161 201H367V374H161Z"/>
      <path id="lower" fill="#466cda" d="M161 453H367V596H161Z"/>
      <g id="handle" transform="translate(365 415)">
        <circle r="15" fill="#ffc850"/>
        <path d="M0 0h-53" strokeWidth="13"/>
        <path d="M0 0h-53" stroke="#ffc850" strokeWidth="5"/>
      </g>
    </g>
    <g className={s.window}>
      <path fill="#e1cbab" stroke="none" d="M577 177h443v325H577z"/>
      <path fill="#fff9e8" d="M562 157l442 2v316H560Z"/>
      <path fill="#90cdf1" d="M580 176h405v283H580z"/>
      <g clipPath="url(#sky)" stroke="none">
        <circle cx="894" cy="250" r="48" fill="#ffdb5c"/>
        <g className={s.cloud} fill="#fff9e8">
          <path d="M524 274q8 -40 55 -31q25 -73 85 -35q19 13 22 37q46 -8 52 27Z"/>
          <path d="M842 301q5 -18 31 -18q15 -35 49 -18q10 -34 43 -31q33 1 40 44l34 22Z"/>
        </g>
        <path fill="#8daecf" d="M560 345h96v38h40V322h67v56h99v-38h31v-23h63v49h44v112H560Z"/>
        <path fill="#6283ad" d="M570 310h61v44h41v53h44v-29h89v30h33v-47h68v34h24v-57h66v128H570Z"/>
        {[594,619,734,758,853,877,949,972].map(x=><path key={x} stroke="#b7d8eb" strokeWidth="10" d={`M${x} ${x<700?330:x>910?357:395}v15m0 9v15m0 9v15`}/>)}
        <path stroke="#fff" strokeWidth="28" opacity=".24" d="M774 150L544 430M998 150L720 485"/>
      </g>
      <path fill="#fffae7" d="M773 175h17v284h-17ZM577 306h409v13H577ZM544 458h478v22H544Z"/>
      <path d="M697 289q11 -4 19 6q5 -11 16 -9m-21 -25q7 -3 12 4q4 -7 10 -6" fill="none" strokeWidth="3"/>
    </g>
    <g className={s.clock}>
      <circle cx="488" cy="231" r="50" fill="#fa6846"/>
      <circle cx="488" cy="231" r="40" fill="#fffae9"/>
      <path d="M488 200v4m0 55v4m-32 -32h4m56 0h4" fill="none"/>
      <ClockHands/>
    </g>
    <g transform="rotate(5 1260 322)" filter="url(#lift)">
      <path fill="#fff7da" d="M1186 216h158v202h-158z"/>
      <path fill="#ff724c" stroke="none" d="M1197 227h136v180h-136z"/>
      <path fill="#ffdf52" d="M1265 242l14 42 37 -16 -19 39 30 17 -37 9 11 42 -35 -26 -31 32 4 -44 -35 -4 29 -25 -23 -33 39 13Z"/>
      <path d="M1252 308v8m21 -10v8m-24 11q14 19 28 -2" fill="none" strokeWidth="6"/>
      <path fill="#ddbd8b" opacity=".84" stroke="none" d="M1230 209l66 -6 2 24 -66 6Z"/>
    </g>
    <g id="pendant"><g className={s.lamp}>
      <path d="M1100 -1200V176" strokeWidth="6"/>
      <path fill="#ffcf4b" d="M1081 191V165h38v26"/>
      <circle cx="1100" cy="244" r="26" fill="#ffef96"/>
      <path fill="#ffb523" d="M1017 246q6 -65 83 -65t84 65Z"/>
      <path fill="none" stroke="#ffed9a" strokeWidth="7" d="M1043 224q7 -16 24 -22"/>
    </g></g>
    <ellipse cx="801" cy="726" rx="510" ry="76" fill="#7196e9"/>
    <ellipse cx="801" cy="726" rx="480" ry="60" fill="none" stroke="#cfdefd" strokeDasharray="15 11"/>
    <g transform="translate(1348 608)">
      <ellipse cy="90" rx="97" ry="14" fill="#37241a" opacity=".2" stroke="none"/>
      <g fill="#519458">
        <path d="M0 0Q-66 -164 35 -200Q71 -121 0 0"/>
        <path d="M0 0Q-128 -55 -113 -141Q-18 -139 0 0"/>
        <path d="M0 0Q38 -158 122 -133Q125 -40 0 0"/>
        <path fill="#8ab952" d="M0 0Q-67 -100 -151 -61Q-109 9 0 0M0 0Q81 -97 138 -43Q85 14 0 0"/>
      </g>
      <path fill="none" strokeWidth="3" d="M0 0L-84 -106M0 0L23 -161M0 0L91 -105M0 0L-115 -44M0 0L103 -32"/>
      <path fill="#ec633e" d="M-66 -14L-48 82Q0 97 48 82L66 -14Z"/>
      <rect x="-73" y="-23" width="146" height="28" rx="5" fill="#ff865b"/>
    </g>
  </>
}

export function Desk() {
  return <g filter="url(#lift)">
    <path fill="#ae6949" d="M655 585l-16 158h31l30 -158ZM1175 584l19 159h31l-3 -159Z"/>
    <path fill="#d58757" d="M646 563h590v67H646Z"/>
    <path fill="#edab70" d="M625 565l48 -46h515l68 46Z"/>
    <path fill="#ffc78b" d="M625 565h631v28H625Z"/>
    <path fill="none" stroke="#b36e47" strokeWidth="3" d="M669 576h65m273 7h129m-52 -9h22"/>
    <path fill="#ffdc4f" d="M668 535l16 -25h95v26Z"/>
    <path fill="#fff8df" d="M662 541l9 -21h111v21Z"/>
    <path d="M676 530h64" strokeWidth="2"/>
    <path fill="#fa603a" d="M1155 506q48 -14 29 23q-7 11 -31 6v-11q30 6 24 -8h-22Z"/>
    <path fill="#ff6941" d="M1106 499h59l-5 45q-19 12 -49 1Z"/>
    <path d="M1124 516v4m17 -4v4m-16 8q8 7 15 0" fill="none" strokeWidth="3"/>
    <path className={s.steam} d="M1123 486q-7 -9 0 -16t0 -16m20 34q8 -7 0 -14" stroke="#fff" fill="none"/>
    <path fill="#778599" d="M775 541H1046V554Q1044 559 1034 559H779Q769 558 769 549V542Z"/>
    <path fill="#d9e2ee" d="M770 542L824 512H1057L1045 546H770Z"/>
    <path d="M799 536h58m-45 -7h58m-44 -7h56" strokeWidth="5" strokeDasharray="8 5"/>
    <path fill="#8698b1" d="M833 546L866 402Q869 392 881 392H1080L1046 552H836Z"/>
    <path fill="#bfcbdb" d="M842 541L875 404Q878 392 890 392H1083Q1096 392 1092 406L1060 542Q1057 553 1045 553H852Q839 553 842 541Z"/>
    <path fill="#ffda4f" transform="translate(27 -7)" d="M939 448l10 19 22 4 -15 16 5 23 -22 -11 -19 10 2 -23 -17 -16 23 -3Z" strokeWidth="3"/>
  </g>
}
