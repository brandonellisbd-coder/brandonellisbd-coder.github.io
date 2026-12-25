// The help chat in the corner of every page. It picks its answers from the list
// below, inside the visitor's browser: nothing typed here is sent or stored.
{
// words that lead to the answer (a word matches its beginning: "sav" finds save, saved, saving), short name, answer
const HELP=[
 ['sound audio hear silent mute volume quiet loud speaker music','No sound',
  'On an iPhone, check the switch or button on the side: silent mode turns the game’s sound off too. On any device, turn the volume up, then look in the game’s Settings for the Music and Sound Effects sliders.'],
 ['sav lost lose gone disappear missing hero progress continue delet another switch','My saved hero',
  'The game saves by itself as you play. Pick Continue on the title screen to go on. Your hero lives in one browser on one device, so use the same browser each time. Private windows and clearing browsing data can erase heroes. The 2D and 3D versions keep separate heroes, and so does an iPhone Home Screen icon.'],
 ['load loading stuck black blank white freez frozen crash start open slow lag laggy choppy blocked broken','It won’t load, or it’s slow',
  'The first load can take a few minutes on slow internet, so give it time. If it’s still stuck, reload the page, close other tabs, and try the newest version of your browser. The 2D version is lighter than the 3D one. On a school device, the school’s web filter may be blocking the game, so ask your teacher.'],
 ['control controls move walk key keys keyboard button talk touch joystick stick mouse bag inventory','How to play',
  'On a keyboard, walk with the arrow keys or W, A, S and D. Press Space or E to talk or look, and I to open your bag. On a touchscreen, use the thumb stick to walk and the round button to talk or act. Every attack is a music question: a right answer lands the hit.'],
 ['rhythm tap timing late early sync delay microphone mic clap','Rhythm games feel off',
  'Open the gear menu, then Settings, and run the Sync test. It measures the delay on your device so your taps line up with the beat. You can also switch the rhythm games between tapping and the microphone there. The game only measures how loud you are, and it doesn’t record or send any sound.'],
 ['small tiny big size screen text read full fullscreen address bar color colour blind sideways','Screen size and colors',
  'Open the gear menu, then Settings. Screen size makes everything larger, and Color-blind mode shows right answers in blue. On phones, the gear menu can also help you hide the address bar.'],
 ['ipad iphone phone tablet chromebook android computer laptop mac windows device browser internet','What can I play on?',
  'Any computer, Chromebook, tablet or phone with an up-to-date web browser. You need the internet to open the game. If your device is older, pick the 2D version.'],
 ['2d 3d version versions difference which better','2D or 3D?',
  'They’re the same adventure. 2D is pixel art seen from above, and it runs well on most devices. 3D puts the camera behind your hero and runs best on a newer phone or computer.'],
 ['free cost price pay buy money ads account sign login password download install','Is it free?',
  'Yes. The game is free, with no ads and nothing to install. You play it in your web browser.'],
 ['instrument instruments trumpet flute clarinet sax trombone tuba percussion drum violin viola cello bass choir voice sing singer','Which instruments?',
  'There are 18 band instruments, four strings and four voice parts. You choose one when you make your hero, and some of the questions are about that instrument. To try another, start a new hero.'],
 ['teacher teachers class classroom student students grade grades school report assign director','For teachers',
  'Students can play in a browser on school computers, Chromebooks, tablets and phones. The questions cover music reading, terms, scales and modes, and each student’s own instrument. If you’d like to use it with a class, send us a message and tell us about your group.'],
 ['fast travel map ride train','Getting around faster',
  'Fast travel opens after you finish Chapter 5. Then use the Map button, or press M, to go back to places you’ve already reached.'],
 ['wrong mistake incorrect error typo answer question bug glitch','A question or bug to report',
  'Thank you for spotting it! Send us a message with what you saw, the chapter you were in, and whether you were playing in 2D or 3D. If it was a music question, copy as much of it as you can.']];
const START=[0,1,2,3,4];
// for a visitor who sounds like they are in trouble: people first, not game help
const CARE=/suicid|kill(ing)? (my ?self|me)\b|hurt(ing)? (my ?self|me)\b|self.?harm|want(ed)? to die|end my life|abus(ed?|ing) me|(hits|hitting|touch(es|ing)) me\b/i;
const CARE_SAYS='I’m only an automatic helper, but this matters more than the game. Please tell an adult you trust right now, like a parent, teacher or school counselor. In the US you can call or text 988 at any hour to talk with someone. If you’re in danger, call 911 or your local emergency number.';

const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
const ICON='<svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path d="M5 5h22a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H15l-7 6v-6H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" fill="currentColor"/></svg>';

const open=el('button','chat-open');open.type='button';open.innerHTML=ICON;open.append(el('span','','Help'));
open.setAttribute('aria-expanded','false');open.setAttribute('aria-controls','chat');
const box=el('section','chat');box.id='chat';box.hidden=true;box.setAttribute('aria-label','Help chat');
const head=el('div','chat-head'),title=el('div'),shut=el('button','','Close');
title.append(el('b','','Help'),el('small','','Automatic answers, not a person'));
shut.type='button';head.append(title,shut);
const log=el('div','chat-log');log.setAttribute('role','log');log.tabIndex=0;log.setAttribute('aria-label','Conversation');
const form=el('form','chat-ask'),input=el('input'),go=el('button','','Ask');
input.type='text';input.maxLength=300;input.autocomplete='off';input.placeholder='Type a question';input.setAttribute('aria-label','Type a question');
form.append(input,go);box.append(head,log,form);document.body.append(open,box);

let last='';                                   // what the visitor typed, to carry over to the message form
function say(text,mine){
  const p=el('p',mine?'mine':'',text);log.append(p);return p;
}
function choices(list,message){
  const row=el('div','chat-pick');
  for(const i of list){const b=el('button','',HELP[i][1]);b.type='button';b.onclick=()=>{say(HELP[i][1],true);answer(i)};row.append(b)}
  if(message){
    const a=el('a','','Send us a message');a.href='contact.html';
    a.onclick=e=>{
      const f=document.getElementById('contact');
      if(f){e.preventDefault();close();if(last&&!f.message.value)f.message.value=last;f.message.focus();return}
      try{sessionStorage.setItem('bmr-question',last)}catch{}
    };
    row.append(a);
  }
  log.append(row);
}
const down=p=>{log.scrollTop=p.offsetTop-log.offsetTop-12};
function answer(i){const p=say(HELP[i][2]);choices([],true);down(p)}
function find(text){
  const words=text.toLowerCase().replace(/[’']/g,'').match(/[a-z0-9]+/g)||[];
  const scores=HELP.map(([keys],i)=>{
    const ks=keys.split(' ');let n=0;
    for(const w of new Set(words))if(ks.some(k=>w===k||(k.length>2&&w.startsWith(k)&&w.length-k.length<4)))n++;
    return[n,i]}).filter(s=>s[0]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]);
  return scores;
}
form.onsubmit=e=>{
  e.preventDefault();
  const text=input.value.trim();if(!text)return;
  input.value='';say(text,true);
  if(CARE.test(text)){down(say(CARE_SAYS));return}
  last=text;
  const s=find(text);
  if(!s.length){const p=say('I don’t have an answer for that one. Send us a message and a person will read it.');choices([],true);down(p)}
  else if(s.length>1&&s[1][0]===s[0][0]){const p=say('Which of these is closest?');choices(s.filter(x=>x[0]===s[0][0]).slice(0,4).map(x=>x[1]),true);down(p)}
  else answer(s[0][1]);
};
function show(){
  box.hidden=false;open.hidden=true;open.setAttribute('aria-expanded','true');
  if(!log.children.length){say('Hi! What do you need help with? Pick one, or type a question.');choices(START,true)}
  shut.focus({preventScroll:true});
}
function close(){box.hidden=true;open.hidden=false;open.setAttribute('aria-expanded','false');open.focus({preventScroll:true})}
open.onclick=show;shut.onclick=close;
box.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
}
