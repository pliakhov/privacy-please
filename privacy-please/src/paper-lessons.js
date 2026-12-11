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
 return panel('AUDIENCE.EXE',p('Erving Goffman compared everyday social life to a theatre. We manage how others see us (impression management) and keep audiences separate (audience segregation). Different roles are normal, not necessarily dishonest.'),
 e('div','paper-tabs',...scenes.map((x,i)=>pick(x[0],stage===i,()=>setStage(i)))),
 e('div','paper-flow',card('DINING ROOM',e('div','paper-symbol','☕'),p('Customers')),e('div','paper-divider',stage===2?'↔':'║'),card('KITCHEN',e('div','paper-symbol','♨'),p('Coworkers'))),live(h('strong',null,scenes[stage][0]),p(scenes[stage][1])),
 p('Joshua Meyrowitz argued that what people can learn about a social situation, not just their physical location, shapes its boundaries. Television can reveal previously hidden behaviour. When audiences merge, people may develop middle region behaviour — a new way of acting for the combined audience.'),
 details('Detective P’s history files: examples from the research',p('Goffman: a waitress firmly but politely establishes authority with a customer; a priest chooses to visit the beach with friends rather than parishioners; a couple stops arguing when a guest arrives. Each example shows why different performances and audiences matter.'),p('Meyrowitz: Televised speeches by civil rights activist Stokely Carmichael, had reached differing audiences, that previously heard different messages. In an adult gathering of adult topics and conversations, the arrival of children changes the topics of conversation. A televised informal exchange between United States President Jimmy Carter and Egyptian President Anwar Sadat. These examples show how access to social information can change types of behaviour from front, back to middle region behaviour.')),
 source('Goffman (1956), pp. 5, 31, 66–85; Meyrowitz (1985), pp. 35–51. The camera scene is an educational adaptation.'));
}
export function AudienceChoices(){
 const [mode,setMode]=React.useState(0);
 const choices=[['IMAGINED AUDIENCE','You picture your close friends when writing a public post. But the actual audience may include people you never expected.'],['SELF-CENSORSHIP','You avoid posting about a personal problem because family, classmates or future employers might see it. This can protect boundaries, but can also limit self-expression.'],['BALANCE','You share a mix of personal interests and school achievements, hoping to connect with different groups while remaining yourself. This may help you appeal to multiple audiences.']];
 return panel('AUDIENCE MANAGEMENT / How do we manage our online identity?',p('Marwick and boyd studied how Twitter users manage their self-presentation when audiences flatten into one. They may imagine who is reading or change what they share.'),e('div','paper-tabs',...choices.map((x,i)=>pick(x[0],mode===i,()=>setMode(i)))),live(h('strong',null,choices[mode][0]),p(choices[mode][1])),p('These strategies can help, but people should not have to give up self-expression to protect their privacy. Platform design also shapes who can access or reuse information.'),source('Marwick & boyd (2011), pp. 122–127. Fictional examples.'));
}
export function IdentityToolkit(){
 const [mode,setMode]=React.useState(0);
 const techniques=[
  ['SEPARATE ACCOUNTS','Keep different audiences apart','For example, you might use one account for your public creative work and a private account for close friends. Some teenagers use secondary Instagram accounts, called Finstas, to share less polished or more personal posts with trusted friends.','Accounts can still be connected through contacts, shared usernames, recommendations or screenshots. Separate accounts are not a guarantee of anonymity.'],
  ['AUDIENCE CONTROLS','Choose who can see each post','Review your account visibility, follower list, close-friends settings, and who can tag or mention you. Share sensitive conversations privately with people you trust instead of posting them publicly.','Even a private post can be copied or forwarded. Privacy settings do not necessarily limit what the platform itself collects.'],
  ['PERSONAL DETAILS','Think before disclosing personal information','Check your captions, photos, videos and profile for details such as your full name, school, home address, live location or identifiable information about other people. Share only what is appropriate for the intended audience.','Small pieces of information can be combined across posts and accounts to reveal more than you intended.'],
  ['REVIEW OLD POSTS','Manage your past and present identities','Periodically review older posts, tags and public profiles. Archive or remove things you no longer want to share, and consider whether old posts still reflect who you are today.','Deleting a post may not remove screenshots, reposts or every stored copy.'],
  ['RESPECT OTHERS','Ask before sharing someone else’s information','Before reposting a private message, photograph or joke, ask the person involved whether they are comfortable with the new audience. Respect their choice if they say no.','A post that seems harmless to you may expose someone else to an audience they did not intend.']
 ];
 const t=techniques[mode];
 const checks=['Who is my intended audience?','Could someone outside that audience see or share it?','Does the post reveal personal information about me or someone else?','Would I want this to be rediscovered in a different context later?'];
 const [checked,setChecked]=React.useState([]);
 return panel('IDENTITY.EXE / DETECTIVE P’S PRACTICAL TOOLBELT',
  h(DetectivePrompt,{tag:'DETECTIVE P / PRIVACY TIPS',question:'How can you keep your social contexts separate?',lead:'Choose a method below to investigate what it can help you do — and what it cannot guarantee.'}),
  e('div','paper-tabs',...techniques.map((x,i)=>pick(x[0],mode===i,()=>setMode(i)))),
  live(h('strong',null,t[1]),p(t[2]),p(h('b',null,'Detective P’s caution: '),t[3])),
  e('div','soft-box',h('h3',null,'BEFORE YOU POST / PRIVACY CHECK'),p('Consider each question before sharing. Check it off when you have thought about it.'),
   ...checks.map((q,i)=>h('label',{key:q,className:'audience-choice'+(checked.includes(i)?' checked':'')},h('input',{type:'checkbox',checked:checked.includes(i),onChange:()=>setChecked(v=>v.includes(i)?v.filter(n=>n!==i):[...v,i])}),h('span',null,q))),
   h('p',{'aria-live':'polite'},checked.length===checks.length?'All four questions considered! You can make a more informed choice, but these steps cannot guarantee privacy.':`${checked.length} / ${checks.length} questions considered.`),
   h('button',{type:'button',className:'retro-button',onClick:()=>setChecked([])},'Reset checklist')),
  p('You should not have to give up your identity or stop participating online to protect your privacy. Platforms also have responsibilities for privacy-protective design and appropriate collection, use and disclosure.'),
  source('Research: Darr & Doss (2022), The Fake One Is the Real One; Marwick & boyd (2011). Practical suggestions informed by the Office of the Privacy Commissioner of Canada.'),
  p(h('a',{href:'https://doi.org/10.1093/jcmc/zmac009',target:'_blank',rel:'noopener noreferrer'},'Read the Finsta study ↗'),' • ',h('a',{href:'https://www.priv.gc.ca/en/privacy-topics/information-and-advice-for-individuals/privacy-and-young-people/resources-teens/',target:'_blank',rel:'noopener noreferrer'},'Canadian privacy resources for teens ↗')));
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
