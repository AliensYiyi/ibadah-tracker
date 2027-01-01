import { useId } from 'react';
import './sky.css';

function Stars({ night }) {
  return (
    <g fill="#fff2cb">
      <path d="M54 36q.6 4.5 4 5-3.4.5-4 5-.6-4.5-4-5 3.4-.5 4-5ZM153 16q.8 5 4 5.5-3.2.5-4 5.5-.8-5-4-5.5 3.2-.5 4-5.5Z" />
      <circle cx="75" cy="13" r="1.1" /><circle cx="42" cy="27" r=".9" />
      <circle cx="136" cy="33" r="1.2" /><circle cx="158" cy="45" r=".85" />
      <circle cx="177" cy="12" r="1" /><circle cx="26" cy="51" r=".85" />
      {night && <>
        <path d="M113 22q.6 4 3.5 4.5-2.9.5-3.5 4.5-.6-4-3.5-4.5 2.9-.5 3.5-4.5ZM194 45l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z" />
        <circle cx="128" cy="12" r=".9" /><circle cx="87" cy="58" r="1.2" />
        <circle cx="43" cy="71" r="1" /><circle cx="151" cy="72" r="1" />
        <circle cx="165" cy="60" r=".8" /><circle cx="100" cy="76" r="1" />
      </>}
    </g>
  );
}

function Clouds({ transform }) {
  return (
    <g transform={transform} fill="currentColor">
      <path d="M0 0q1-6 8-6 3-7 10-5c5-14 24-11 27 1 7-2 11 1 13 5q9-1 11 5Z" />
      <path d="M14 4h35m4 0h6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function Sky({ sky, glow }) {
  if (sky === 'malam') {
    return (
      <>
        <Stars night />
        <circle cx="98" cy="31" r="54" fill={glow} />
        <path d="M103 15a16 16 0 1 0 10 24A17.5 17.5 0 0 1 103 15Z" fill="#ffe7a3" />
      </>
    );
  }
  if (sky === 'fajar' || sky === 'senja') {
    const dawn = sky === 'fajar';
    return (
      <>
        <Stars />
        <ellipse cx={dawn ? 78 : 134} cy="92" rx="99" ry="51" fill={glow} />
        <g color={dawn ? '#ffe0c4' : '#ffbd89'} opacity=".56">
          <Clouds transform={dawn ? 'translate(116 53) scale(.65 .35)' : 'translate(27 70) scale(1 .48)'} />
          <Clouds transform={dawn ? 'translate(20 78) scale(1 .55)' : 'translate(149 61) scale(.9 .32)'} />
        </g>
        <path d="M31 87h82m-18-8h41m15-6h46" stroke="#fff0b7" strokeWidth="1.5" strokeLinecap="round" opacity=".72" />
      </>
    );
  }

  const morning = sky === 'pagi';
  const noon = sky === 'tengah-hari';
  const x = morning ? 100 : noon ? 109 : 89;
  const y = morning ? 48 : noon ? 30 : 64;
  const r = morning ? 18 : noon ? 14 : 23;
  return (
    <>
      <g transform={`translate(${x} ${y})`}>
        <circle r={r * 3} fill={glow} />
        <circle r={r + 6} fill="#fff6bd" opacity=".24" />
        <circle r={r} fill={noon ? '#fffef1' : '#fff3b4'} />
        {noon && <path d="M0-21v-4M0 21v4M21 0h4M-21 0h-4M15 15l3 3M-15 15l-3 3M15-15l3-3M-15-15l-3-3"
          stroke="#fffce1" strokeLinecap="round" strokeWidth="2" />}
      </g>
      <g color={noon ? 'white' : '#fff9e3'} opacity={noon ? '.92' : '.75'}>
        <Clouds transform={morning ? 'translate(105 59) scale(.95 .73)' : noon ? 'translate(20 49) scale(.84 .8)' : 'translate(22 81) scale(1.2 .42)'} />
        <Clouds transform={morning ? 'translate(22 73) scale(.95 .6)' : noon ? 'translate(145 64) scale(1.2 .94)' : 'translate(124 43) scale(.85 .35)'} />
      </g>
      {!noon && <path transform={morning ? 'translate(42 32)' : 'translate(92 25)'}
        d="M0 5q4-2 8 2 1-4 7-5M17 0q3-1 6 2 2-4 6-4M19 13q3-1 6 2 1-3 5-4"
        fill="none" stroke="var(--ridge)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
    </>
  );
}

function Minaret({ transform, dome }) {
  return (
    <g transform={transform}>
      <path d="M-4 105-3 20H3L4 105" fill="var(--stone)" />
      <path d="M0 105V20H3L4 105" fill="var(--ridge)" />
      <path d="M-4 20Q-5.5 16 0 6q5.5 10 4 14Z" fill={dome} />
      <path d="M0 2v5m-4 13h8" stroke="var(--trim)" strokeWidth="1.2" />
      <path d="M-6 30H6l-3 5h-6zM-6 55H6l-3 5h-6z" fill="var(--ridge)" />
      <path d="M-6 30H6M-6 55H6" stroke="var(--trim)" strokeWidth="1.4" />
      <path d="M-1 28v-5l1-1 1 1v5Zm0 22v-9l1-1 1 1v9Z" fill="var(--window)" />
    </g>
  );
}

export default function Skyline({ sky }) {
  const id = useId();
  const dome = `url(#${id}-dome)`;
  return (
    <svg className="time-art" viewBox="0 0 204 140" preserveAspectRatio="xMaxYMax meet" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={id + '-glow'}>
          <stop stopColor="#fff0a8" stopOpacity=".8" />
          <stop offset="1" stopColor="#ffeb99" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + '-dome'} x1="0" x2="1" y1=".4" y2=".7">
          <stop stopColor="var(--dome)" />
          <stop offset="1" stopColor="var(--ridge)" />
        </linearGradient>
      </defs>
      <Sky sky={sky} glow={`url(#${id}-glow)`} />
      <path d="M0 140Q38 85 98 94t106-28v74Z" fill="var(--ridge)" opacity=".37" />
      <path d="M15 140Q64 87 130 99t74-11v52Z" fill="var(--ridge)" opacity=".78" />
      <Minaret transform="translate(180 18) scale(1.15)" dome={dome} />
      <Minaret transform="translate(69 51) scale(.84)" dome={dome} />
      <path d="M85 118v-8q-9-13 12-23 21 10 12 23v8m38 0v-8q-9-13 12-23 21 10 12 23v8" fill={dome} />
      <path d="M97 81v7m62-7v7" stroke="var(--trim)" />
      <path d="M104 102c-13-21 14-29 24-42 10 13 37 21 24 42Z" fill={dome} />
      <path d="M108 101c-10-18 11-27 20-41-4 16-17 23-10 41Z" fill="#fff" opacity=".21" />
      <path d="M128 53v9" stroke="var(--trim)" strokeWidth="1.5" />
      <circle cx="128" cy="53" r="1.7" fill="var(--trim)" />
      <path d="M102 100h52v10h24v30H78v-30h24z" fill="var(--stone)" />
      <path d="M102 101h52m-75 10h24m50 0h24" stroke="var(--trim)" strokeWidth="2" />
      <path d="M110 140v-20q0-9 18-17 18 8 18 17v20Z" fill="var(--ridge)" />
      <path d="M117 139v-16q0-6 11-12 11 6 11 12v16Z" stroke="var(--dome)" strokeWidth="1.5" />
      {[88, 99, 128, 157, 168].map(x => (
        <path key={x} transform={x === 128 ? 'translate(128 139) scale(1.55)' : `translate(${x} 131)`}
          d="M-3 0v-10q0-2 3-4 3 2 3 4V0Z" fill="var(--window)" />
      ))}
      <path d="M0 140c24-3 23-19 44-14 9-15 21-12 29-3 13-5 19 11 29 10 16-2 42 9 60-4 10-8 14-7 21-7 6-14 14-17 21-18v36Z" fill="var(--shade)" />
    </svg>
  );
}
