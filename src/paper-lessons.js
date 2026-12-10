import React from 'react';
const h=React.createElement;
const e=(tag,cls,...children)=>h(tag,{className:cls},...children);
const p=(...children)=>h('p',null,...children);
const source=t=>e('p','source-note',t);
const panel=(title,...children)=>e('section','window paper-lesson',e('div','window-bar',title,h('span',{'aria-hidden':true},'_ □ ×')),e('div','window-body',...children));
const pick=(text,active,fn)=>h('button',{type:'button',className:'retro-button'+(active?' active':''),'aria-pressed':active,onClick:fn},text);
const details=(title,...body)=>h('details',{className:'paper-detail'},h('summary',null,title),...body);
const card=(title,...body)=>e('div','paper-card',h('h3',null,title),...body);
const live=(...body)=>h('div',{className:'paper-result','aria-live':'polite'},...body);
export function HistoryLab(){
 const [stage,setStage]=React.useState(0);
 const scenes=[['FRONT REGION','At the restaurant table, the waiter is polite and composed. The customers see a professional performance.'],['BACK REGION','In the kitchen, away from customers, the waiter can drop that performance and express frustration.'],['MIDDLE REGION','Imagine a live camera showing the kitchen to the dining room. The waiter may adapt to the combined audience, blending public and private behaviour.']];
 return panel('HISTORY.EXE / LIFE IS A STAGE',p('Erving Goffman compared everyday social life to a theatre. We manage how others see us (impression management) and keep audiences separate (audience segregation). Different roles are normal, not necessarily dishonest.'),
 e('div','paper-tabs',...scenes.map((x,i)=>pick(x[0],stage===i,()=>setStage(i)))),
 e('div','paper-flow',card('DINING ROOM',e('div','paper-symbol','☕'),p('Customers')),e('div','paper-divider',stage===2?'↔':'║'),card('KITCHEN',e('div','paper-symbol','♨'),p('Coworkers'))),live(h('strong',null,scenes[stage][0]),p(scenes[stage][1])),
 p('Joshua Meyrowitz argued that what people can learn about a social situation, not just their physical location, shapes its boundaries. Television can reveal previously hidden behaviour. When audiences merge, people may develop middle region behaviour — a new way of acting for the combined audience.'),
 details('Detective P’s history files: examples from the research',p('Goffman: a waitress firmly but politely establishes authority with a customer; a priest chooses to visit the beach with friends rather than parishioners; a couple stops arguing when a guest arrives. Each example shows why different performances and audiences matter.'),p('Meyrowitz: televised speeches by Stokely Carmichael reached audiences that had previously heard different messages. At an adult gathering, the arrival of children changes the conversation. Television also revealed informal exchanges between Presidents Carter and Sadat. These illustrate how a change in access to social information can change behaviour.')),
 source('Goffman (1956), pp. 5, 31, 66–85; Meyrowitz (1985), pp. 35–51. The camera scene is an educational adaptation.'));
}
export function AudienceChoices(){
 const [mode,setMode]=React.useState(0);
 const choices=[['IMAGINED AUDIENCE','You picture your close friends when writing a public post. But the actual audience may include people you never expected.'],['SELF-CENSORSHIP','You avoid posting about a personal problem because family, classmates or future employers might see it. This can protect boundaries, but can also limit self-expression.'],['BALANCE','You share a mix of personal interests and school achievements, hoping to connect with different groups while remaining yourself. This may help you appeal to multiple audiences.']];
 return panel('AUDIENCE SETTINGS / HOW DO WE ADAPT?',p('Marwick and boyd studied how Twitter users manage their self-presentation when audiences flatten into one. They may imagine who is reading or change what they share.'),e('div','paper-tabs',...choices.map((x,i)=>pick(x[0],mode===i,()=>setMode(i)))),live(h('strong',null,choices[mode][0]),p(choices[mode][1])),p('These strategies can help, but people should not have to give up self-expression to protect their privacy. Platform design also shapes who can access or reuse information.'),source('Marwick & boyd (2011), pp. 122–127. Fictional examples.'));
}
export function CollapseTypes(){
 const [mode,setMode]=React.useState(0);
 const cases=[['CONTEXT COLLUSION','You deliberately invite school friends, online friends and family to your birthday party. You wanted these groups to meet.'],['CONTEXT COLLISION','A friend screenshots a private gaming joke and sends it to classmates without your knowledge. You did not choose to combine those audiences.']];
 return panel('TWO WAYS CONTEXTS CAN COLLAPSE',e('div','paper-tabs',pick('On purpose',mode===0,()=>setMode(0)),pick('By accident',mode===1,()=>setMode(1))),e('div','paper-flow',card('School',e('div','paper-symbol','☺')),card('Online friends',e('div','paper-symbol','☺')),mode===0?card('Family',e('div','paper-symbol','☺')):null),live(h('strong',null,cases[mode][0]),p(cases[mode][1])),p('The difference is intention, not whether the outcome is good or bad. Even an unexpected collision can lead to new connections, useful information or recognition.'),details('Real examples from Davis & Jurgenson',p('A wedding deliberately brings friends and relatives together. In contrast, Google Buzz exposed some users’ frequent email contacts to unintended audiences.')),source('Davis & Jurgenson (2014). Birthday and gaming scenarios are fictional.'));
}
export function ArchiveExample(){
 const [open,setOpen]=React.useState(false);
 const toggle=()=>setOpen(value=>!value);
 const controls={'aria-controls':'web-archive-panel'};
 return e('section','goffman-launchpad'+(open?' open':' closed'),
  e('div','goffman-launch-row',
   h('button',{type:'button',className:'goffman-detective',onClick:toggle,'aria-expanded':open,...controls},
    h('img',{src:'./images/detective-p.png',alt:'Detective P icon',width:72,height:55}),
    h('span',null,'Detective P')
   ),
   h('div',{id:'web-archive-panel',className:'goffman-exe'+(open?' open':' minimized'),'aria-label':'Detective P web archive theory window'},
    h('div',{className:'goffman-exe-bar',role:'button',tabIndex:0,'aria-expanded':open,onClick:toggle,onKeyDown:e=>{if(e.target===e.currentTarget&&(e.key==='Enter'||e.key===' ')){e.preventDefault();toggle();}}},
     h('div',{className:'goffman-controls'},
      h('button',{type:'button',className:'goffman-control','aria-label':'Minimize web archive explanation',...controls,onClick:e=>{e.stopPropagation();setOpen(false);}},'–'),
      h('button',{type:'button',className:'goffman-control','aria-label':'Expand web archive explanation',...controls,onClick:e=>{e.stopPropagation();setOpen(true);}},'□')
     ),
     h('span',{className:'goffman-title'},'DETECTIVE_P.EXE'),
     h('button',{type:'button',className:'goffman-drop','aria-label':open?'Minimize web archive explanation':'Expand web archive explanation','aria-expanded':open,...controls,onClick:e=>{e.stopPropagation();toggle();}},open?'▾':'▸')
    ),
    open
     ? e('div','goffman-exe-body',
        e('div','goffman-theory-intro',
         h('strong',null,'THEORY FILE 03 / DETECTIVE P EXPLAINS'),
         h('h3',null,'WEB ARCHIVE / THE INTERNET REMEMBERS'),
         p('In 2002, danah boyd examined Usenet, an early discussion system. Archived discussions became searchable beyond the communities where they were originally written, making it harder to manage different facets of identity.'),
         e('div','paper-flow',card('THEN',p('A message in a discussion group.')),e('div','paper-divider','→'),card('NOW',p('An old message found through a search.'))),
         p('Brandtzaeg and Lüders later examined Facebook Timeline: chronological access to old posts, as well as likes, comments and shares, can bring the past into the present. Time collapse occurs when past and present contexts converge — not merely because information is stored.')
        ),
        e('div','goffman-footer-note',
         h('span',null,'CLICK THE TITLE BAR OR USE THE BUTTONS TO MINIMIZE THIS WINDOW.'),
         h('span',null,'boyd (2002), pp. 28–36; Brandtzaeg & Lüders (2018).')
        )
       )
     : e('div','goffman-mini-hint','▸ WEB ARCHIVE / THE INTERNET REMEMBERS')
   )
  )
 );
}
export function AIContextLab(){
 const [task,setTask]=React.useState(0);const [mix,setMix]=React.useState(false);const [old,setOld]=React.useState(false);
 const tasks=[['School project','Prepare a robotics club announcement.','Robotics meeting: Friday.','Family message: a relative’s private appointment.'],['Work project','Draft a message for Client A.','Client A: meeting on Tuesday.','Client B: confidential budget details.']]; const t=tasks[task];
 return panel('AI.EXE / KEEP YOUR CONTEXTS SEPARATE',p('To a developer, context might mean more documents and chat history. To a person, context may mean a particular class, project or client. More information does not always help an AI understand which information belongs where.'),e('div','paper-tabs',...tasks.map((x,i)=>pick(x[0],task===i,()=>{setTask(i);setMix(false);setOld(false);}))),p(h('strong',null,'Your request: '),t[1]),e('div','paper-flow',card('RELEVANT FILE',p(t[2])),card('OTHER CONTEXT',p(t[3]))),e('div','paper-tabs',pick(mix?'✓ Include unrelated file':'Include unrelated file',mix,()=>setMix(v=>!v)),pick(old?'✓ Include outdated chat':'Include outdated chat',old,()=>setOld(v=>!v))),live(h('strong',null,'SIMULATED AI OUTPUT'),p(t[2]+(mix?' '+t[3]:'')+(old?' Reminder: use the old schedule from last year.':'')),p(mix?'Context collapse: the AI mixed information from separate contexts.':'The other context is excluded.'),old?p('Context rot: the old schedule is no longer relevant, but the system still uses it.'):null),p('A lawyer must keep client information separate even when cases are similar. Mixing it into another client’s output could expose confidential material. Not every context error is a privacy violation, but inappropriate collection, use or disclosure can cause one.'),details('Detective P’s AI safety tips',p('The research also describes old ads or earlier chat details resurfacing when they are no longer relevant. Keep different projects or clients in separate workspaces where possible, use only the information needed, and review outputs before sharing. These are practical suggestions, not guarantees.' )),p('This is a scripted simulation, not a real AI tool. All information is fictional.'),source('Moss et al. (2026), sections 2.2, 5.3.1 and 5.3.2 (preprint). School and output examples are adaptations.'));
}
// Shared host for the Privacy Detective activities.
export function DetectivePrompt({question,lead,tag='PRIVACY CHECK'}){
 return e('div','detective-prompt',
  e('div','detective-prompt-mascot',h('img',{src:'./images/detective-p.png',alt:'',width:720,height:551,decoding:'async'}),e('span','detective-prompt-name','DETECTIVE P')),
  e('div','detective-prompt-bubble',e('div','detective-prompt-tag',tag),h('h3',null,question),lead?p(lead):null));
}
export function IntegrityLab(){
 const [recipient,setRecipient]=React.useState(0);
 return panel('PRIVACY CHECK / CONTEXTUAL INTEGRITY',h(DetectivePrompt,{question:'Who should receive your medical information?',lead:'Hey, detective! Imagine your doctor has your medical information. Should it go to a medical specialist for treatment, or to an advertiser for marketing? Try both options and see what happens!'}),p('Helen Nissenbaum explains that privacy is not simply secrecy or individual control. It concerns whether information flows in ways appropriate to a particular context.'),e('div','paper-flow',card('DOCTOR',p('Medical information')),e('div','paper-divider','→'),card(recipient===0?'MEDICAL SPECIALIST':'ADVERTISER',p(recipient===0?'Treatment':'Marketing'))),e('div','paper-tabs',pick('Send to specialist',recipient===0,()=>setRecipient(0)),pick('Sell to advertiser',recipient===1,()=>setRecipient(1))),live(h('strong',null,recipient===0?'APPROPRIATE':'INAPPROPRIATE IN THIS EXAMPLE'),p(recipient===0?'Sharing relevant information for care can be consistent with medical expectations and applicable confidentiality requirements.':'Selling the same information for advertising changes the recipient, purpose and conditions of sharing. It conflicts with the original medical context.')),p('Ask who sends information, who receives it, whose information it is, what type it is and under what conditions it is shared. Appropriate flows depend on these contextual norms.'),p('Privacy is also a design issue: platforms can make sharing, recommendations, retention and reuse easier across contexts. Audience controls help, but organizations also need to protect appropriate information flows.'),source('Nissenbaum (2011), p. 33. Educational example, not legal advice.'));
}
