import React from 'react';
import {HistoryLab, AudienceChoices, CollapseTypes, IntegrityLab, ArchiveExample, DetectivePrompt, IdentityToolkit} from './paper-lessons.js';
import {pages, stages, scenarios, timeStages, clues, sources} from './data.js';
const h=React.createElement;
const el=(tag,cls,...children)=>h(tag,{className:cls},...children);
const p=(...c)=>h('p',null,...c);
const button=(label,onClick,cls='retro-button',disabled=false)=>h('button',{type:'button',className:cls,onClick,disabled},label);
const ext=(url,label)=>h('a',{href:url,target:'_blank',rel:'noopener noreferrer'},label+' ↗');
const panel=(title,...body)=>el('section','window',el('div','window-bar',el('span','window-title',title),el('span','window-controls','■ ×')),el('div','window-body',...body));
const note=(title,text)=>el('div','note',h('strong',null,title),p(text));
const ref=(text)=>el('p','source-note',text);
const stars=()=>el('span','stars','✦ ★ ✧');
const newsHeadlines=[
 'Going viral? Find out what happens when your audiences collide!',
 "What's happening on the digital platforms?",
 'How can I manage my online identity?',
 'Are online contexts different from contexts in the offline world?'
];
class NewsTicker extends React.Component{
 constructor(props){super(props);this.state={paused:false};}
 render(){const {paused}=this.state;
  const group=(duplicate)=>h('div',{className:'ticker-group', 'aria-hidden':duplicate?true:undefined},...newsHeadlines.map((headline,i)=>h('span',{className:'ticker-headline',key:i},'✦ '+headline+' ✦')));
  return h('section',{className:'ticker'+(paused?' ticker-paused':''),'aria-label':'Hot news'},
   el('span','ticker-label','HOT NEWS!'),
   el('div','ticker-viewport',el('div','ticker-track',group(false),group(true))),
   h('button',{type:'button',className:'ticker-toggle',onClick:()=>this.setState(prev=>({paused:!prev.paused})),'aria-label':paused?'Resume scrolling news':'Pause scrolling news','aria-pressed':paused,title:paused?'Resume news ticker':'Pause news ticker'},paused?'▶':'Ⅱ'));
 }
}
class MusicPlayer extends React.Component{
 constructor(props){
  super(props);
  this.state={playing:false,volume:20,error:false,pending:false,blocked:false};
  this.audio=null;this.player=null;this.autoWanted=true;this.requestId=0;
  this.firstInteraction=(event)=>{
   if(!this.autoWanted||!event.isTrusted||!this.audio||!this.audio.paused||this.player?.contains(event.target))return;
   this.playMusic(true);
  };
 }
 componentDidMount(){
  if(!this.audio)return;
  this.audio.volume=this.state.volume/100;
  document.addEventListener('click',this.firstInteraction);
  document.addEventListener('keydown',this.firstInteraction);
  this.playMusic(true);
 }
 componentWillUnmount(){this.stopAuto();this.requestId++;}
 stopAuto(){
  this.autoWanted=false;
  document.removeEventListener('click',this.firstInteraction);
  document.removeEventListener('keydown',this.firstInteraction);
 }
 async playMusic(automatic=false){
  const a=this.audio;if(!a)return;
  if(!automatic)this.stopAuto();
  const request=++this.requestId;
  this.setState({pending:true,error:false,blocked:false});
  try{
   a.volume=this.state.volume/100;
   await a.play();
   if(request===this.requestId){this.stopAuto();this.setState({pending:false,blocked:false});}
  }catch(e){
   if(request!==this.requestId)return;
   if(e.name==='NotAllowedError')this.setState({pending:false,blocked:true});
   else{this.stopAuto();this.setState({pending:false,error:true,blocked:false});}
  }
 }
 toggle(){
  const a=this.audio;if(!a)return;
  this.stopAuto();
  if(!a.paused||this.state.pending){this.requestId++;a.pause();this.setState({pending:false,blocked:false});return;}
  this.playMusic(false);
 }
 render(){
 const {playing,volume,error,pending,blocked}=this.state;
 return h('div',{className:'music-player',ref:node=>{this.player=node;}},
  h('audio',{ref:node=>{this.audio=node;},src:'./music/8-bit-surf.mp3',loop:true,preload:'auto',onPlay:()=>{this.stopAuto();this.setState({playing:true,blocked:false,pending:false});},onPause:()=>this.setState({playing:false}),onError:()=>{this.stopAuto();this.requestId++;this.setState({error:true,playing:false,pending:false,blocked:false});}}),
  el('div','music-header',el('span','music-label','♫ JUKEBOX'),el('span','music-led',playing?'● PLAYING':'○ OFF')),
  el('div','music-track',h('strong',null,'8 BIT SURF'),el('span','','David Renda / 02:23')),
  h('button',{type:'button',className:'music-toggle',onClick:()=>this.toggle(),'aria-pressed':playing},playing?'Ⅱ MUSIC OFF':pending?'CANCEL LOADING':'▶ MUSIC ON'),
  h('label',{className:'music-volume'},'VOL ',h('input',{type:'range',min:0,max:100,value:volume,'aria-label':'Music volume',onChange:e=>{const v=Number(e.target.value);this.setState({volume:v});if(this.audio)this.audio.volume=v/100;}}),el('span','',volume+'%')),
  error?h('p',{className:'music-error',role:'status'},'Music unavailable. Check that the MP3 is installed and try reloading.'):blocked?h('p',{className:'music-credit',role:'status'},this.autoWanted?'Music starts after your first click, or select MUSIC ON.':'Select MUSIC ON to start playback.'):null,
  el('div','music-credit',ext('https://www.fesliyanstudios.com/royalty-free-music/download/8-bit-surf/568','8 Bit Surf by David Renda'),h('span',null,'Background music via ',h('a',{href:'https://www.fesliyanstudios.com',target:'_blank',rel:'noopener noreferrer'},'https://www.FesliyanStudios.com')),ext('https://www.fesliyanstudios.com/policy','Non-commercial music license')));
 }
}
function Mascot(){return h('img',{className:'detective-mascot',src:'./images/detective-p.png',alt:'Detective P, a smiling cartoon detective wearing a purple plaid deerstalker hat and holding a magnifying glass',width:720,height:551,decoding:'async'});}
function ContextExplainer(){return el('section','context-explainer',
 h('h2',{id:'context-definition'},'What is context collapse?'),
 p('In our everyday lives, we interact with different groups of people. We might behave differently at school, joke around with friends on Discord, or share personal information in a family WhatsApp group. Each of these social contexts has its own boundaries and expectations.'),
 h('figure',{className:'context-visual','aria-labelledby':'context-diagram-caption'},
  el('div','window-bar',el('span','window-title','CONTEXT_COLLAPSE.EXE'),h('span',{className:'window-controls','aria-hidden':true},'_ □ ×')),
  el('div','context-comparison',
   el('div','context-diagram separate',h('h3',null,'SEPARATE CONTEXTS'),h('img',{src:'./images/contexts-separate.svg',alt:'Three separate desktop windows for school, Discord and family WhatsApp surround a person.',width:300,height:232}),p('Different groups, different expectations.')),
   h('div',{className:'context-arrow','aria-hidden':true},h('svg',{viewBox:'0 0 36 50',width:36,height:50},h('path',{d:'M2 15H20V4L34 25L20 46V35H2Z',fill:'#ffde38',stroke:'#492376',strokeWidth:2,strokeLinejoin:'round'}))),
   el('div','context-diagram collapsed',h('h3',null,'COLLAPSED CONTEXTS'),h('img',{src:'./images/contexts-collapsed.svg',alt:'The same three audience windows overlap around the person, illustrating the convergence of distinct social contexts.',width:300,height:232}),p(h('strong',null,'Everyone sees the same thing!'),' Social boundaries become blurred.'))),
  h('figcaption',{id:'context-diagram-caption'},'From separate social contexts to a shared audience.')),
 p('However, on social media and the internet, these boundaries can become flattened. Information intended for one audience may suddenly become visible to other audiences. This convergence of previously separate social contexts is known as ',h('strong',null,'context collapse'),'.'),
 note('WHY PRIVACY MATTERS','Privacy matters because it helps us maintain these boundaries and express different parts of our identities.'),
 ref('Concept: Goffman (1956); Meyrowitz (1985); boyd (2002); Marwick & boyd (2011).'));
}

function GoffmanExe({open,onOpen,onClose}){
 return el('section','goffman-launchpad'+(open?' open':' closed'),
  el('div','goffman-launch-row',
   h('button',{type:'button',className:'goffman-detective',onClick:open?onClose:onOpen,'aria-expanded':open,'aria-controls':'goffman-exe-panel'},
    h('img',{src:'./images/detective-p.png',alt:'Detective P icon',width:72,height:55}),
    h('span',null,'Detective P')
   ),
   h('div',{id:'goffman-exe-panel',className:'goffman-exe'+(open?' open':' minimized'),'aria-label':'Detective P theory window'},
    h('div',{className:'goffman-exe-bar',role:'button',tabIndex:0,onClick:open?onClose:onOpen,onKeyDown:e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();(open?onClose:onOpen)();}}},
     h('div',{className:'goffman-controls','aria-hidden':true},
      h('button',{type:'button',className:'goffman-control',tabIndex:-1,onClick:e=>{e.stopPropagation();onClose();}},'–'),
      h('button',{type:'button',className:'goffman-control',tabIndex:-1,onClick:e=>{e.stopPropagation();onOpen();}},'□')
     ),
     h('span',{className:'goffman-title'},'DETECTIVE_P.EXE'),
     h('button',{type:'button',className:'goffman-drop','aria-label':open?'Minimize theory window':'Expand theory window',onClick:e=>{e.stopPropagation();(open?onClose:onOpen)();}},open?'▾':'▸')
    ),
    open
     ? el('div','goffman-exe-body',
        el('div','goffman-theory-intro',
         h('strong',null,'THEORY FILE 01 / PRESENTATION OF THE SELF'),
         el('div','goffman-book-reference',
          h('figure',{className:'goffman-book-cover'},
           h('img',{src:'./images/goffman-book-cover.webp',alt:'Book cover: The Presentation of Self in Everyday Life by Erving Goffman',width:242,height:410}),
           h('figcaption',null,h('em',null,'The Presentation of Self in Everyday Life'),' — Erving Goffman.')),
          el('div','goffman-book-copy',p('Goffman argued that people present different versions of themselves in different social situations. In his ',h('em',null,'dramaturgical model'),', social life works like a stage: we manage how we appear before different audiences.'),
           p('By keeping audiences separate, we can maintain different social roles. Goffman calls this ',h('strong',null,'audience segregation'),'.'))
         )
        ),
        el('div','goffman-comic-wrap',
         h('img',{className:'goffman-comic',src:'./images/goffman-priest-beach.svg',alt:'A two-panel vector cartoon. In the first panel, a French Canadian priest is speaking inside a church. In the second panel, the same person is at the beach wearing shorts and chatting casually.',width:800,height:370}),
         el('div','goffman-caption-card',
          h('h3',null,'Different stage, different self'),
          p('A French-Canadian priest is expected to act in a certain way with his parishioners. However, the same priest at the beach wishes to be with friends, as he cannot act as the priest at the beach.'),
          p('Online, these contexts can collapse together. A photo or post from one setting may be seen by people from another, making it harder to keep social boundaries separate.')
         )
        ),
        el('div','goffman-footer-note',
         h('span',null,'DOUBLE-CLICK THE TITLE BAR OR USE THE BUTTONS TO MINIMIZE THIS WINDOW.'),
         h('span',null,'Goffman (1956). Illustration is fictional.')
        )
       )
     : el('div','goffman-mini-hint','▸ Detective P has a theory clue about why this happens!')
   )
  )
 );
}

function PrivacyBigIdeaExe(){
 const [open,setOpen]=React.useState(false);
 const toggle=()=>setOpen(value=>!value);
 const controls={'aria-controls':'privacy-big-idea-panel'};
 return el('section','goffman-launchpad'+(open?' open':' closed'),
  el('div','goffman-launch-row',
   h('button',{type:'button',className:'goffman-detective',onClick:toggle,'aria-expanded':open,...controls},
    h('img',{src:'./images/detective-p.png',alt:'Detective P icon',width:72,height:55}),
    h('span',null,'Detective P')
   ),
   h('div',{id:'privacy-big-idea-panel',className:'goffman-exe'+(open?' open':' minimized'),'aria-label':'Detective P privacy theory window'},
    h('div',{className:'goffman-exe-bar',role:'button',tabIndex:0,'aria-expanded':open,onClick:toggle,onKeyDown:e=>{if(e.target===e.currentTarget&&(e.key==='Enter'||e.key===' ')){e.preventDefault();toggle();}}},
     h('div',{className:'goffman-controls'},
      h('button',{type:'button',className:'goffman-control','aria-label':'Minimize privacy explanation',...controls,onClick:e=>{e.stopPropagation();setOpen(false);}},'–'),
      h('button',{type:'button',className:'goffman-control','aria-label':'Expand privacy explanation',...controls,onClick:e=>{e.stopPropagation();setOpen(true);}},'□')
     ),
     h('span',{className:'goffman-title'},'DETECTIVE_P.EXE'),
     h('button',{type:'button',className:'goffman-drop','aria-label':open?'Minimize privacy explanation':'Expand privacy explanation','aria-expanded':open,...controls,onClick:e=>{e.stopPropagation();toggle();}},open?'▾':'▸')
    ),
    open
     ? el('div','goffman-exe-body',
        el('div','goffman-theory-intro',
         h('strong',null,'THEORY FILE 02 / DETECTIVE P EXPLAINS'),
         h('h3',null,'THE BIG IDEA: WHY PRIVACY MATTERS'),
         p("Hey, detective! Did you notice how the same post can mean different things to your friends, family, teachers and strangers? Goffman explained how we manage different audiences in our social lives. Marwick and boyd showed how social media can bring those audiences together."),
         p('The ',h('b',null,'synopticon'),' describes the many watching the few (Mathiesen). But here is an important clue: a big crowd alone does not mean context collapse. It happens when distinct social contexts come together.'),
         p(h('b',null,'So why does privacy matter?'),' Privacy helps you maintain boundaries between different parts of your life while still participating online. You can share a joke with friends without necessarily wanting your teachers or strangers to see it.'),
         p('Remember: audience settings can help you manage who sees a post, but they do not guarantee that a platform cannot access or redistribute your information.')
        ),
        el('div','goffman-footer-note',
         h('span',null,'CLICK THE TITLE BAR OR USE THE BUTTONS TO MINIMIZE THIS WINDOW.'),
         h('span',null,'Goffman (1956); Marwick & boyd (2011); Mathiesen (1997).')
        )
       )
     : el('div','goffman-mini-hint','▸ THE BIG IDEA: WHY PRIVACY MATTERS')
   )
  )
 );
}

function VideoArt(){return h('svg',{viewBox:'0 0 320 180',role:'img','aria-label':'Illustration of a fictional comedy sketch, a student panicking about a test'},h('rect',{width:320,height:180,fill:'#7655ae'}),h('rect',{x:12,y:13,width:296,height:116,fill:'#214e47',stroke:'#f6a657',strokeWidth:6}),h('text',{x:160,y:45,textAnchor:'middle',fill:'#f4f6df',fontSize:19,fontFamily:'monospace'},'POP QUIZ!!!'),h('path',{d:'M20 140H300V180H20Z',fill:'#cf8d5b'}),h('path',{d:'M115 140L121 108L200 108L213 140Z',fill:'#ff7da5',stroke:'#29194d',strokeWidth:4}),h('circle',{cx:160,cy:85,r:33,fill:'#ffc481',stroke:'#29194d',strokeWidth:4}),h('path',{d:'M128 77L126 59L137 47L150 56L161 43L172 55L189 49L195 75Z',fill:'#322051'}),h('circle',{cx:148,cy:83,r:4,fill:'#211639'}),h('circle',{cx:173,cy:83,r:4,fill:'#211639'}),h('ellipse',{cx:160,cy:98,rx:8,ry:11,fill:'#211639'}),h('path',{d:'M123 119L91 86M200 119L234 86',stroke:'#29194d',strokeWidth:12,strokeLinecap:'round'}),h('path',{d:'M123 119L91 86M200 119L234 86',stroke:'#ffc481',strokeWidth:7,strokeLinecap:'round'}),h('text',{x:10,y:169,fill:'#fff',fontFamily:'monospace',fontSize:12},'▶ SKETCH_001.MPG'),h('text',{x:309,y:169,textAnchor:'end',fill:'#fff',fontFamily:'monospace',fontSize:12},'00:12'));}
function TimeSymbol({type}){
 const common={stroke:'#31135b',strokeWidth:4,strokeLinejoin:'round',strokeLinecap:'round'};
 if(type==='phone')return h('svg',{viewBox:'0 0 90 90',className:'tm-symbol','aria-hidden':true},h('rect',{x:22,y:10,width:46,height:70,rx:7,fill:'#8e6ae2',...common}),h('rect',{x:28,y:18,width:34,height:44,rx:4,fill:'#fef7cf',stroke:'none'}),...['#ff8bc9','#8e6ae2','#ff8bc9'].flatMap((color,j)=>{const y=23+j*13;return [h('rect',{key:'feed-thumb-'+j,x:32,y,width:7,height:7,rx:1,fill:color}),h('path',{key:'feed-lines-'+j,d:`M43 ${y+1.5}H57M43 ${y+5.5}H53`,stroke:'#31135b',strokeWidth:2.4,strokeLinecap:'round',fill:'none'})]}),h('circle',{cx:45,cy:69,r:4,fill:'#ffe34e',stroke:'#31135b',strokeWidth:3}));
 if(type==='cake')return h('svg',{viewBox:'0 0 90 90',className:'tm-symbol','aria-hidden':true},
  h('ellipse',{cx:45,cy:69,rx:34,ry:8,fill:'#a0e7ff',...common}),
  h('path',{d:'M19 40H71V62C71 73 19 73 19 62Z',fill:'#ffca79',...common}),
  h('path',{d:'M20 57Q45 66 70 57',fill:'none',stroke:'#c07840',strokeWidth:2.5,strokeLinecap:'round'}),
  h('path',{d:'M19 40C19 29 71 29 71 40V48Q67 55 62 48Q56 56 50 49Q44 56 38 49Q32 55 27 48Q22 53 19 48Z',fill:'#ff8bc9',...common}),
  h('ellipse',{cx:45,cy:40,rx:26,ry:9,fill:'#ffe3f1',stroke:'#31135b',strokeWidth:3}),
  ...[29,45,61].map(x=>h('rect',{key:'candle'+x,x:x-2.5,y:23,width:5,height:17,rx:1,fill:'#ffe34e',stroke:'#31135b',strokeWidth:2.5})),
  ...[29,45,61].map(x=>h('path',{key:'flame'+x,d:`M${x} 11Q${x+8} 20 ${x} 22Q${x-7} 20 ${x} 11Z`,fill:'#ff7a41',stroke:'#31135b',strokeWidth:2,strokeLinejoin:'round'})));
 if(type==='cap')return h('svg',{viewBox:'0 0 90 90',className:'tm-symbol','aria-hidden':true},h('path',{d:'M15 36L45 20L75 36L45 52Z',fill:'#7b4bc8',...common}),h('path',{d:'M28 44V58Q45 69 62 58V44',fill:'#5c35a8',...common}),h('path',{d:'M75 36V56',fill:'none',...common}),h('circle',{cx:75,cy:59,r:4,fill:'#ffe34e',stroke:'#31135b',strokeWidth:3}),h('path',{d:'M75 56Q82 65 75 74',fill:'none',...common}));
 return h('svg',{viewBox:'0 0 90 90',className:'tm-symbol','aria-hidden':true},h('rect',{x:16,y:18,width:58,height:38,rx:5,fill:'#8ed8ff',...common}),h('rect',{x:22,y:24,width:46,height:24,rx:3,fill:'#fef7cf',stroke:'none'}),h('path',{d:'M30 60H60',fill:'none',...common}),h('path',{d:'M23 64H67L58 76H32Z',fill:'#7b4bc8',...common}),h('rect',{x:36,y:30,width:18,height:11,rx:2,fill:'#ffe34e',stroke:'#31135b',strokeWidth:3}),h('path',{d:'M39 30V25H51V30',fill:'none',...common}));
}
function AlarmClockArt({index}){
 const positions=[['M60 58V40','M60 58L71 50'],['M60 58V39','M60 58L73 64'],['M60 58V39','M60 58L49 47'],['M60 58V41','M60 58L47 65']];
 const hands=positions[index]||positions[0];
 return h('svg',{viewBox:'0 0 120 130',className:'tm-clock','aria-hidden':true},
  h('path',{d:'M20 20L40 8L46 24L28 32Z',fill:'#ffe34e',stroke:'#31135b',strokeWidth:4,strokeLinejoin:'round'}),
  h('path',{d:'M100 20L80 8L74 24L92 32Z',fill:'#ffe34e',stroke:'#31135b',strokeWidth:4,strokeLinejoin:'round'}),
  h('ellipse',{cx:60,cy:58,rx:38,ry:38,fill:'#8e6ae2',stroke:'#31135b',strokeWidth:5}),
  h('circle',{cx:60,cy:58,r:28,fill:'#fff8da',stroke:'#31135b',strokeWidth:4}),
  h('path',{d:'M60 31V36',stroke:'#31135b',strokeWidth:3,fill:'none',strokeLinecap:'round'}),
  h('path',{d:'M79 58H74',stroke:'#31135b',strokeWidth:3,fill:'none',strokeLinecap:'round'}),
  h('path',{d:'M60 85V80',stroke:'#31135b',strokeWidth:3,fill:'none',strokeLinecap:'round'}),
  h('path',{d:'M41 58H46',stroke:'#31135b',strokeWidth:3,fill:'none',strokeLinecap:'round'}),
  h('path',{d:hands[0],stroke:'#31135b',strokeWidth:4,fill:'none',strokeLinecap:'round'}),
  h('path',{d:hands[1],stroke:'#31135b',strokeWidth:4,fill:'none',strokeLinecap:'round'}),
  h('circle',{cx:60,cy:58,r:4,fill:'#ff8bc9',stroke:'#31135b',strokeWidth:3}),
  h('path',{d:'M35 95L28 112H42L49 95M85 95L92 112H78L71 95',fill:'#ffe34e',stroke:'#31135b',strokeWidth:4,strokeLinejoin:'round'}),
  h('path',{d:'M13 36L4 30M11 48H0M108 36L117 30M109 48H120',stroke:'#ffe34e',strokeWidth:5,strokeLinecap:'round'})
 );
}

const audienceGroups=[
 {id:'friends',label:'Friends',color:'#caff42',count:4,read:'They might understand your inside joke.'},
 {id:'family',label:'Family',color:'#9de9ff',count:3,read:'They might wonder how you are doing.'},
 {id:'teachers',label:'Teachers',color:'#ffdb67',count:2,read:'They might interpret it in a school context.'},
 {id:'strangers',label:'Strangers',color:'#ff9ed7',count:12,read:'They may not know you or the original context.'}
];
function ViralRisks({groups}){
 const risks=[];
 if(groups.includes('Strangers'))risks.push('Strangers might discover your full name, home address, school or other personal information if it is visible in your video, profile or linked posts.');
 if(groups.includes('Family')||groups.includes('Teachers'))risks.push('Family members and teachers might not understand that the skit is a joke and could take it seriously.');
 if(groups.includes('Strangers'))risks.push('People who do not know you or the original context might judge you unfairly, form negative opinions about you or leave hurtful comments.');
 else if(groups.includes('Schoolmates'))risks.push('Schoolmates outside your friend group might misunderstand the joke, judge you or share it with others without your permission.');
 else risks.push('Even friends might misunderstand, screenshot or share your video with people you did not intend to reach.');
 return el('div','note audience-risk-note',h('strong',null,'⚠ THE RISKS'),h('ul',null,...risks.map((risk,i)=>h('li',{key:i},risk))));
}
function AudienceOutcomes({selected,scenario}){
 const friends=selected.includes('friends'),family=selected.includes('family'),teachers=selected.includes('teachers'),strangers=selected.includes('strangers'),combined=selected.length>1;
 const outside=family||teachers||strangers;
 const good=!selected.length?'Select an audience to explore the possible benefits of sharing.':scenario===0?(outside?'Your skit could make new people laugh, bring recognition or create opportunities to collaborate.':'Friends who understand your joke might laugh, share encouragement and connect with you.'):(outside?'Other people might relate to your experience and offer encouragement or support.':'Trusted friends might understand what happened and offer support.');
 const unexpected=!selected.length?'No audience is watching yet.':combined?'People from different parts of your life can see the same post and interpret it differently from the audience you had in mind.':outside?'Your post is being seen by an audience other than the friends you originally intended.':'Your friends might react differently than you expected, even if they know you.';
 const risks=[];
 if(!selected.length)risks.push('Select an audience to see potential privacy risks.');
 if(strangers)risks.push('Strangers might discover personal information you did not intend to share, such as your full name, school, home address or other identifying details, if these are visible in the post or linked profile.');
 if(teachers||family){const who=teachers&&family?'Teachers and family members':teachers?'Teachers':'Family members';risks.push(who+(scenario===0?' might not understand that your skit is a joke and could take it seriously.':' might misunderstand why you are venting about school or draw conclusions without knowing the situation.'));}
 if(outside)risks.push('People who do not know the original context could judge you unfairly, form negative opinions about you or leave hurtful comments.');
 if(friends&&!outside)risks.push('Even friends could misunderstand, screenshot or redistribute your post to people you did not intend to reach.');
 return h('div',{className:'audience-outcomes','aria-live':'polite'},
  note('★ THE AWESOME STUFF',good),
  note('! THE UNEXPECTED STUFF',unexpected),
  el('div','note audience-risk-note',h('strong',null,'⚠ THE RISKS'),h('ul',null,...risks.map((risk,i)=>h('li',{key:i},risk)))));
}
const posts=[['POP QUIZ PANIC! XD','A silly video about being nervous before a test.'],['Today was rough...','I really needed to vent about school today.']];
const skin=['#ffc285','#9a613e','#eab092','#775039','#f9d8a9'];
const hair=['#38214e','#57321e','#c66c35','#17182c','#e7b23c'];
function Viewer({i,group}){
 const offset=audienceGroups.findIndex(g=>g.id===group)*4+i,face=skin[offset%skin.length],hairColor=hair[(offset*3)%hair.length],shirt=audienceGroups.find(g=>g.id===group).color,look=(group==='friends'||group==='family')?2:-2;
 return h('svg',{viewBox:'0 0 48 52',className:'syn-person','aria-hidden':true},
  h('path',{d:'M3 50V44Q4 33 16 31H32Q44 34 45 44V50Z',fill:shirt,stroke:'#211040',strokeWidth:2.5}),
  h('rect',{x:19,y:28,width:10,height:9,rx:3,fill:face,stroke:'#211040',strokeWidth:2}),
  h('ellipse',{cx:24,cy:20,rx:16,ry:17,fill:face,stroke:'#211040',strokeWidth:2.5}),
  h('path',{d:['M8 20V10Q12 0 25 2Q40 2 41 19L34 12L25 15L16 9Z','M8 21L5 12L12 4L18 6L25 1L33 5L39 4L43 13L39 21L33 12L18 13Z','M7 21V12Q10 0 25 2Q43 2 41 22L35 12L28 14L21 11L14 16Z'][offset%3],fill:hairColor,stroke:'#211040',strokeWidth:2,strokeLinejoin:'round'}),
  h('circle',{cx:18+look,cy:21,r:2.4,fill:'#241238'}),h('circle',{cx:29+look,cy:21,r:2.4,fill:'#241238'}),h('path',{d:'M20 28Q24 31 28 28',stroke:'#392047',strokeWidth:1.5,fill:'none'}),
  (group==='teachers'||offset%7===0)?h('g',{stroke:'#422451',strokeWidth:1.5,fill:'none'},h('rect',{x:10,y:16,width:13,height:10,rx:2}),h('rect',{x:25,y:16,width:13,height:10,rx:2}),h('path',{d:'M23 20H25'})):null);
}
function Synopticon({selected,scenario}){
 const total=audienceGroups.reduce((n,g)=>n+(selected.includes(g.id)?g.count:0),0);
 return h('figure',{className:'syn-figure'},
  el('div','syn-stage',
   el('div','syn-banner',el('span','','★ ONE POST • MANY AUDIENCES ★'),el('span','syn-live',total?'● ON AIR':'○ OFF AIR')),
   h('div',{className:'syn-scene',role:'img','aria-label':`${total} illustrative viewers around one post. Active contexts: ${selected.length?audienceGroups.filter(g=>selected.includes(g.id)).map(g=>g.label).join(', '):'none'}.`},
    h('svg',{className:'syn-rays',viewBox:'0 0 600 400',preserveAspectRatio:'none','aria-hidden':true},h('defs',null,h('marker',{id:'syn-arrow',markerWidth:7,markerHeight:7,refX:6,refY:3.5,orient:'auto'},h('path',{d:'M0 0L7 3.5L0 7Z',fill:'#fff17a'}))),...audienceGroups.map((g,i)=>h('path',{key:g.id,d:['M120 90Q190 120 233 171','M120 310Q190 275 233 229','M480 90Q410 120 367 171','M480 310Q410 275 367 229'][i],stroke:g.color,strokeWidth:3,strokeDasharray:'5 5',fill:'none',markerEnd:'url(#syn-arrow)',className:'syn-ray'+(selected.includes(g.id)?' visible':'')}))),
    ...audienceGroups.map(g=>{const on=selected.includes(g.id);return h('div',{key:g.id,className:`syn-group syn-${g.id}${on?' visible':''}`,style:{'--audience-color':g.color}},el('div','syn-group-title',g.label,el('span','syn-group-count',on?g.count:'0')),h('div',{className:'syn-people','aria-hidden':true},...Array.from({length:g.count},(_,i)=>h('div',{key:i,className:'syn-viewer'+(on?' visible':''),'data-group':g.id,style:{'--delay':i*24+'ms'}},h(Viewer,{i,group:g.id}))),on?null:el('span','syn-empty','NOT WATCHING')));}),
    el('div','syn-post',el('div','syn-post-title','POST_001 • POST PREVIEW'),scenario===0?h(VideoArt):el('div','syn-text-art',el('span','syn-text-icon','!'),el('span','',posts[scenario][0])),el('div','syn-post-copy',h('strong',null,posts[scenario][0]),p(posts[scenario][1])),el('div','syn-post-counter',el('span','',String(total).padStart(2,'0')),el('small','','VIEWERS')))
   ),el('div','syn-status',el('span','','▸ THE MANY WATCHING THE ONE'),el('span','',selected.length+' / 4 CONTEXTS'))
  ),h('figcaption',null,'A synopticon-inspired model: many people watch the same post. Viewer counts are illustrative, not estimates of actual audience sizes.'));
}

export default class App extends React.Component{
 constructor(props){super(props);this.state={page:this.getPage(),viral:0,scenario:0,selected:['friends'],time:0,clue:0,answer:null,done:false,viralTheoryOpen:false};this.onHash=()=>this.setState({page:this.getPage()},()=>{const heading=document.getElementById('page-heading');if(heading)heading.focus();});}
 getPage(){const id=window.location.hash.slice(1);return pages.some(x=>x[0]===id)?id:'home';}
 componentDidMount(){window.addEventListener('hashchange',this.onHash);}
 componentWillUnmount(){window.removeEventListener('hashchange',this.onHash);}
 go(id){if(this.state.page===id)return;window.location.hash=id;}
 next(id,label){return button(label,()=>this.go(id),'retro-button primary');}
 header(kicker,title,desc,subtitle){return el('div','page-intro',el('div','eyebrow',kicker),h('h1',{id:'page-heading',tabIndex:-1},title),...(subtitle?[p(h('strong',null,subtitle))]:[]),p(desc));}
 home(){return el('div','page',this.header('','Maintaining privacy is not a secret.','It is about being able to share different parts of your life with different people.'),h(ContextExplainer),el('div','hero',el('div','hero-copy',el('span','sticker','NEW! • INTERACTIVE'),h('h2',null,'OMG! I went viral!'),p('You posted a joke for your friends. One hour later, a million people have seen it. Is that a dream come true, a nightmare… or both?'),this.next('viral','▶ PLAY THE SIMULATOR'),el('small','tiny','No real posts. No account. Just a fictional adventure.')),el('div','hero-art',h(VideoArt),el('div','hero-counter','001,204,892 VIEWS'),el('span','burst','WOW!'))),el('div','two-col',panel('A message from Detective P',el('div','mascot-row',h(Mascot),el('div','',p("Hey! I'm Detective P, and I'm on the case."),p("Let's investigate what happens when your friends, family, teachers and strangers all become one big audience.")))),panel('What is inside?',el('div','mission-list',...pages.filter(([id])=>!['home','viral','links'].includes(id)).map(([id,icon,label])=>h('a',{key:id,href:'#'+id},icon+' '+label+' »'))))),el('div','bottom-banner',stars(),' YOUR LIFE • YOUR AUDIENCE • YOUR PRIVACY ',stars()));}
 goffman(){const {viralTheoryOpen}=this.state;return el('div','page',this.header('THEORY / GOFFMAN.EXE','Erving Goffman and Audience Segregation','We present ourselves differently depending on who we interact with. Explore how we manage our audiences, both online and offline, and what happens when the boundaries between them disappear.','How do we manage different parts of our identity?'),h(GoffmanExe,{open:viralTheoryOpen,onOpen:()=>this.setState({viralTheoryOpen:true}),onClose:()=>this.setState({viralTheoryOpen:false})}),h(HistoryLab),this.next('viral','Next: OMG! I went viral! »'));}
 viral(){const {viral:i}=this.state,s=stages[i];return el('div','page',this.header('MISSION 01 / VIRAL.EXE','OMG! I went viral!','What happens if your school-comedy skit went viral? An analysis through the lens of Context collapse.','A case study of Context Collusion and Context Collision'),el('div','viral-layout',panel('coolDude55 • video page',h(VideoArt),el('div','stat-row',el('span','time-label',s.time),el('span','counter',s.views.toLocaleString('en-US'))),el('div','tiny','SIMULATED VIEWS • not live data'),el('div','button-row',button(i===3?'Replay from upload':'FAST FORWARD »',()=>this.setState({viral:i===3?0:i+1}),'retro-button primary'),button('Reset',()=>this.setState({viral:0})))),panel('INBOX / '+s.messages.length+' messages',h('div',{'aria-live':'polite',className:'messages'},...s.messages.map(([user,msg])=>el('div','message',h('strong',null,user+': '),msg))),h('h3',null,'Who is watching?'),el('div','audience-grid',...s.groups.map(x=>el('span','audience-chip','☺ '+x))))),h('div',{'aria-live':'polite',className:'audience-outcomes'},note('★ THE AWESOME STUFF',s.opportunity),note('! THE UNEXPECTED STUFF',s.risk),h(ViralRisks,{groups:s.groups})),i===3?el('div','collapse-alert',h('h2',null,'⚠ CONTEXT COLLAPSE DETECTED!'),p('Your video did not change, but its audiences did. People from different social contexts now interpret it at the same time. Going viral can be great — and you can still want boundaries.'),p('A large audience is not automatically context collapse; it happens here because distinct social groups converge.'),this.next('faces','Why do we need separate audiences? »')):el('div','soft-box',p('Each click simulates how reposts and recommendations can spread a video in minutes.')),h(CollapseTypes),ref('Concept: Marwick & boyd (2011); Davis & Jurgenson (2014); Goffman (1956). Scenario and view counts are fictional.'));}
 faces(){const {scenario,selected}=this.state,all=selected.length===audienceGroups.length,combined=selected.length>1,total=audienceGroups.reduce((n,g)=>n+(selected.includes(g.id)?g.count:0),0);
 return el('div','page',this.header('MISSION 02 / AUDIENCE SELECT','Context collapse in action','One post. Many audiences. Different expectations. Explore what happens when different parts of your life become one audience.'),
 panel('VIRAL_CONTEXT_COLLAPSE.EXE',
 el('div','button-row scenario-controls',...scenarios.map((_,i)=>h('button',{key:i,type:'button',className:'retro-button'+(i===scenario?' active':''),'aria-pressed':i===scenario,onClick:()=>this.setState({scenario:i,selected:['friends']})},'Scenario '+(i+1)))),
 h('h2',null,scenarios[scenario][0]),p('Imagine you share this post with friends. Turn different social contexts on or off to simulate who else might see it. Watch the crowd grow or shrink.'),
 el('div','pan-controls',...audienceGroups.map(g=>h('button',{key:g.id,type:'button',className:'retro-button pan-toggle'+(selected.includes(g.id)?' active':''),'aria-pressed':selected.includes(g.id),style:{'--audience-color':g.color},onClick:()=>this.setState(prev=>({selected:prev.selected.includes(g.id)?prev.selected.filter(x=>x!==g.id):[...prev.selected,g.id]}))},h('span',{'aria-hidden':true,className:'pan-indicator'},selected.includes(g.id)?'✓':'○'),g.label))),
 h(Synopticon,{selected,scenario}),
 el('div','pan-actions',h('span',{className:'pan-count','aria-live':'polite'},total+' VIEWERS / '+selected.length+' CONTEXTS'),button('Go viral! »',()=>this.setState({selected:audienceGroups.map(g=>g.id)}),'retro-button primary',all),button('Clear all',()=>this.setState({selected:[]}),'retro-button',!selected.length)),
 h('div',{className:combined?'collapse-alert pan-feedback':'soft-box pan-feedback','aria-live':'polite'},h('strong',null,all?'⚠ CONTEXT COLLAPSE! EVERYONE IS WATCHING!':combined?'⚠ CONTEXTS ARE CONVERGING!':selected.length?'ONE SOCIAL CONTEXT':'NO SOCIAL AUDIENCE'),p(all?'Your post went viral! You might gain recognition, opportunities and new connections. At the same time, previously separate audiences now see and interpret the same post.':combined?'Different social groups are now seeing the same post, potentially with different expectations. This is how context collapse can happen, even without a million views.':selected.length?'Only '+audienceGroups.find(g=>g.id===selected[0]).label.toLowerCase()+' are watching in this simulation. With one social context, it may be easier to anticipate how your post will be understood.':'The post remains, but no social audiences are watching in this model.'),p(combined?'Your message has not changed. Your audience has.':'Try adding another context. A large audience alone is not necessarily context collapse.')),
 selected.length?el('div','syn-reactions',h('h3',null,'How might they see it?'),...audienceGroups.filter(g=>selected.includes(g.id)).map(g=>h('div',{key:g.id,className:'syn-reaction',style:{'--audience-color':g.color}},h('strong',null,g.label+': '),scenario===0?g.read:({friends:'They may know what happened and offer support.',family:'They may worry about your wellbeing.',teachers:'They may see it as feedback about school.',strangers:'They may jump to conclusions without knowing the situation.'})[g.id]))):null),
 h(AudienceOutcomes,{selected,scenario}),h(PrivacyBigIdeaExe),ref('Goffman (1956); Meyrowitz (1985); Marwick & boyd (2011); Mathiesen (1997). Fictional scenario and viewer counts.'),this.next('identity','Next: Managing your online identity! »'));}

 identity(){return el('div','page',this.header('BONUS MISSION / IDENTITY.EXE','Managing Your Online Identity!','Explore ways to express yourself online while maintaining boundaries between your friends, family, school and other audiences.'),h(DetectivePrompt,{tag:'DETECTIVE P / IDENTITY MANAGEMENT',question:'Who do you want to see your next post?',lead:'Hey! Different people know different parts of you, and that is completely normal. Let’s investigate how you can manage your online identity without having to stop expressing yourself.'}),h(AudienceChoices),h(IdentityToolkit),this.next('time','Next: the internet time machine »'));}

 time(){const i=this.state.time,t=timeStages[i],milestones=[{age:'13',icon:'phone',label:'Getting online'},{age:'16',icon:'cake',label:'New friends'},{age:'18',icon:'cap',label:'A new chapter'},{age:'23',icon:'laptop',label:'A different you'}];return el('div','page',this.header('MISSION 03 / TIME.EXE','The internet time machine','Your past can show up in your present.'),panel('TIME MACHINE.EXE',el('div','tm-web-scene',el('div','tm-top',el('div','tm-console',h(AlarmClockArt,{index:i})),el('div','tm-message',h('h2',null,'Click a point on the timeline!'),p('See how what you share at different ages can stick around and reappear later.'))),el('div','tm-timeline-wrap',el('div','tm-progress',h('div',{className:'tm-progress-fill',style:{width:(i/(milestones.length-1))*100+'%'}})),el('div','tm-stops',...milestones.map((m,j)=>h('button',{key:m.age,type:'button',className:'tm-stop'+(j===i?' active':''),onClick:()=>this.setState({time:j}),'aria-pressed':j===i,'aria-label':'Age '+m.age+': '+m.label},el('span','tm-stop-bubble',h(TimeSymbol,{type:m.icon})),el('span','tm-age-chip','AGE '+m.age),el('span','tm-stop-title',m.label))))),el('div','tm-detail-card',el('div','tm-detail-side',el('div','tm-age-plate','AGE '+t[0]),h(TimeSymbol,{type:milestones[i].icon})),el('div','tm-detail-copy',h('h3',null,t[1]),p(t[2]),el('div','tm-actions',button('« Previous',()=>this.setState({time:i===0?timeStages.length-1:i-1}),'retro-button',false),button(i===timeStages.length-1?'Back to the beginning':'Next age »',()=>this.setState({time:(i+1)%timeStages.length}),'retro-button primary')))),el('div','tm-stash',h('strong',null,'YOUR TIME STASH:'),...milestones.map((m,j)=>el('span','tm-stash-dot'+(j<=i?' filled':''),j===i?'●':'○'))))),note('TIME COLLAPSE','An old post can be rediscovered without the circumstances that originally made it meaningful. Privacy gives people room to learn and change.'),h(ArchiveExample),p('Reflection: Should an old joke define a person forever? What might an audience need to know before judging it?'),ref('Brandtzaeg & Lüders (2018). Fictional example.'),this.next('detective','Next: investigate a privacy policy »'));}
 detective(){const {clue:i,answer,done}=this.state,c=clues[i];return el('div','page',this.header('MISSION 04 / CASE FILE','Privacy detective','Investigate a fictional video platform called ClipZone. What happens to your information behind the scenes?'),h(IntegrityLab),panel('CASE FILE '+(i+1)+' / '+clues.length,done?el('div','completion',h('h2',null,'★ CASE CLOSED! ★'),p('You have investigated collection, disclosure, retention and consent.'),button('Investigate again',()=>this.setState({clue:0,answer:null,done:false})),this.next('links','Explore real-world resources »')):el('div','',el('blockquote','policy-quote',c.quote),el('p','tiny','Fictional policy excerpt — not a real service.'),h(DetectivePrompt,{tag:'CASE FILE '+(i+1)+' / DETECTIVE P ASKS',question:c.question}),el('div','quiz-choices',...c.options.map((v,j)=>button(v,()=>this.setState({answer:j}),answer===j?'retro-button active':'retro-button'))),answer!==null?el('div',answer===c.correct?'feedback correct':'feedback retry',h('strong',null,answer===c.correct?'Detective P: Correct, detective!':'Detective P: Try again.'),p(answer===c.correct?c.why:'Read the policy excerpt again and look for the specific information it gives.')):null,button(i===clues.length-1?'Finish investigation »':'Next clue »',()=>this.setState(i===clues.length-1?{done:true}:{clue:i+1,answer:null}),'retro-button primary',answer!==c.correct))),panel('YOUR PRIVACY TOOLBELT',h('ul',null,...['What data is collected?','Why is it needed?','Who receives it?','How long is it kept?','Can I make a meaningful choice?'].map(x=>h('li',{key:x},x))),p('Organizations have responsibilities too. Where Canadian privacy laws apply, organizations must handle personal information appropriately and obtain meaningful consent when required. A privacy policy is not a guarantee of privacy.'),ext('https://www.priv.gc.ca/childrensprivacycode','Explore the OPC Children’s Privacy Code')),note('NEED HELP?','Review your settings, report unwanted sharing or harassment, and talk to a trusted adult. You can also contact the Office of the Privacy Commissioner of Canada about privacy concerns involving organizations.'),ref('Office of the Privacy Commissioner of Canada (2018; 2026); Nissenbaum (2011).'));}
 links(){return el('div','page',this.header('LIBRARY / BOOKMARKS','Cool links & stuff','The research behind the games, plus places to learn more.'),panel('ABOUT THIS TOOLKIT',p('This is a educational website for teenagers aged 13–17. It explores context collapse, time collapse, appropriate information flows and privacy policy literacy.')), ...['Scholarly','Policy','Research','Help'].map(cat=>panel(cat.toUpperCase(),...sources.filter(s=>s[0]===cat).map(s=>el('div','resource',h('strong',null,s[1]),p(s[2]),s[3]?ext(s[3],'Open resource'):null)))),panel('MUSIC CREDITS',p(ext('https://www.fesliyanstudios.com/royalty-free-music/download/8-bit-surf/568','“8 Bit Surf” by David Renda')),p('Background music via ',ext('https://www.fesliyanstudios.com','https://www.FesliyanStudios.com'),'. Used for this non-commercial educational project under the ',ext('https://www.fesliyanstudios.com/policy','Fesliyan Studios music policy'),'. The music remains the property of its rights holder.')),panel('OUR OWN PRIVACY NOTICE',p('The toolkit code does not use accounts, analytics, cookies, local storage, remote fonts or external embeds. Game choices remain in page memory and disappear on reload. The example posts, messages and data are fictional.'),p('Your hosting provider may keep normal server access logs; external links open third-party websites with their own policies.')));}
 render(){const page=this.state.page;return el('div','site',h('a',{href:'#main',className:'skip',onClick:e=>{e.preventDefault();document.getElementById('main').focus();}},'Skip to content'),el('div','top-strip',el('span','',''),el('span','','')),el('header','masthead',el('div','mast-logo',el('div','logo-shadow','WHAT IS'),el('div','logo-second',h('span',null,'CONTEXT'),' ',h('span',null,'COLLAPSE?')),el('div','tagline','WHY PRIVACY MATTERS WHEN YOUR AUDIENCES COLLIDE.')),el('div','mast-mascot',h(Mascot),el('span','mascot-caption','DETECTIVE P IS ON THE CASE!'))),h(NewsTicker),el('div','layout',el('aside','sidebar',el('div','nav-header','SITE MAP / CLICK HERE'),h('nav',{'aria-label':'Main navigation'},...pages.map(([id,ico,label])=>h('a',{key:id,href:'#'+id,className:'nav-link '+(page===id?'current':''),'aria-current':page===id?'page':undefined},el('span','nav-icon',ico),el('span','nav-text',label),el('span','nav-arrow','»')))),h(MusicPlayer),el('div','web-badges',el('span','web-badge','MADE WITH ♥'),el('span','web-badge alt','HTML • CSS • JS'),el('span','web-badge dark',''))),h('main',{id:'main',tabIndex:-1,className:'main'},this[page]())),el('footer','footer',el('div','footer-identity',el('span','','★ STUDENT PRIVACY LITERACY PROJECT'),el('span','','')),el('div','footer-copyright',el('span','','© 2026 Paul Liakhov — Original materials only.'),h('strong',null,'This website is for educational purposes only.'),el('span','','Third-party materials remain the property of their respective copyright holders.'))));}
}
