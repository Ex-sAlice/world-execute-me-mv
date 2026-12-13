/* Local listening score for the supplied recording. A middle dot divides a sung word
   into attacks, not necessarily the dictionary syllables. A negative offset is a pickup.
   Chinese lines are a second, shorter voice, written for this particular interpretation. */
const verses=[],score=new Map(),syllables=[];
function cue(start,beats,lyric,cn,...onsets){
 const row={start,end:start+beats,beats,lyric:lyric.replaceAll('·',''),cn,words:[],vowels:[]};
 let j=0;
 for(const piece of lyric.split(' ')){
    const parts=piece.split('·'),word={text:parts.join(''),on:start+onsets[j],i:row.words.length,pieces:[]};
    for(const part of parts){
       const v={on:start+onsets[j++],raw:part,word:word.i,start,offset:word.pieces.reduce((n,x)=>n+x.raw.length,0)};
       word.pieces.push(v);syllables.push(v);row.vowels.push(v)
    }
    row.words.push(word)
 }
 if(j!==onsets.length)throw Error('Wrong number of notes at '+start+' ('+j+', '+onsets.length+')');
 row.on=row.words[0].on;score.set(start,row);verses.push(row);
 return row
}
cue(0,4,'Switch on the pow·er line','接通电源',-.25,.92,1.48,1.94,2.46,2.97);
cue(4,4,'Re·mem·ber to put on pro·tec·tion','记得保护好自己',-.51,-.04,.46,.94,1.45,1.94,2.42,2.94,3.47);
cue(8,4,'Lay down your pie·ces','落下你的棋子',-.06,.93,1.49,1.95,2.97);
cue(12,4,"And let's be·gin ob·ject cre·a·tion",'让我们开始造物',-.56,-.04,.47,.94,1.44,1.94,2.42,2.94,3.48);
cue(16,4,'Fill in my da·ta','填入我的数据',-.1,.95,1.46,1.97,2.6);
cue(20,4,'Pa·ra·me·ters i·ni·tia·li·za·tion','将参数赋予初值',-.49,-.06,.39,.94,1.46,1.94,2.24,2.52,2.97,3.49);
cue(24,4,'Set up our new world','搭起我们的新世界',-.07,.93,1.49,1.92,2.73);
cue(28,4,"And let's be·gin the si·mu·la·tion",'让这场模拟开始',-.55,-.06,.43,.95,1.49,1.92,2.41,2.94,3.48);

cue(64,4,"If I'm a set of points",'若我是一簇点',-.06,.91,1.48,1.96,2.48,2.94);
cue(68,4,'Then I will give you my di·men·sion','我把维度给你',-.52,-.08,.4,.91,1.44,1.94,2.42,2.94,3.48);
cue(72,4,"If I'm a cir·cle",'若我是一个圆',-.05,.96,1.47,1.94,2.98);
cue(76,4,'Then I will give you my cir·cum·fer·ence','我把周长给你',-.54,-.05,.44,.96,1.45,1.96,2.29,2.57,2.97,3.42);
cue(80,4,"If I'm a sine wave",'若我是一列正弦波',-.07,.94,1.48,1.95,2.96);
cue(84,4,'Then you can sit on all my tan·gents','你可以坐在每一条切线上',-.58,-.04,.46,.93,1.46,1.94,2.43,2.94,3.48);
cue(88,4,'If I ap·proach in·fi·ni·ty','若我趋近无穷',-.07,.42,.78,1.22,1.96,2.45,2.97,3.44);
cue(92,4,'Then you can be my li·mi·ta·tions','你可以成为我的极限',-.25,.04,.42,.91,1.47,1.91,2.4,2.89,3.46);
cue(96,4,'Switch my cur·rent','切换我的电流',-.16,.94,1.92,2.44);
cue(100,4,'To A·C, to D·C','交流　直流',-.54,-.05,.46,1.38,1.94,2.42);
cue(104,4,'And then blind my vi·sion','再遮住我的眼',-1.07,-.54,-.03,.93,1.95,2.51);
cue(108,4,'So diz·zy, so diz·zy','好晕　好晕',-.54,-.06,.47,1.41,1.95,2.49);
cue(112,4,'Oh, we can tra·vel','我们还可以穿越',-.92,-.02,.93,1.94,2.48);
cue(116,4,'To A·D, to B·C','纪元之后　纪元之前',-.55,-.05,.45,1.46,1.96,2.44);
cue(120,4,'And we can u·nite','我们相拥',-.94,-.02,.94,1.49,1.95);
cue(124,4,'So deep·ly, so deep·ly','多深　多深',-.56,-.02,.49,1.48,1.91,2.46);

const ifICan=(start,cn='如果我能　如果我能')=>cue(start,4,'If I can, if I can',cn,-.045,.95,1.44,1.97,2.94,3.43);
const thenICan=start=>cue(start,4,'Then I can, then I can','那我就能　那我就能',-.065,.96,1.42,1.93,2.94,3.45);
ifICan(128);
cue(132,4,'Give you all the sti·mu·la·tions','给你一切感官的刺激',-.055,.44,.95,1.41,1.95,2.46,2.93,3.45);
thenICan(136);
cue(140,4,'Be your on·ly sa·tis·fac·tion','成为你唯一的满足',-.03,.43,.92,1.43,1.95,2.25,2.55,3.13);
cue(144,4,'If I can make you hap·py','如果能让你开心',-.056,.96,1.4,1.95,2.41,2.96,3.46);
const execute=(start,cn)=>cue(start,4,'I will run the ex·e·cu·tion',cn,-.05,.49,.95,1.43,1.96,2.43,2.91,3.43);
execute(148,'我愿意运行这条指令');
cue(152,4,'Though we are trapped','尽管我们身陷其中',-.076,.97,1.46,1.98);
cue(156,4,'In this strange, strange si·mu·la·tion','这场离奇的模拟',-1.05,-.56,-.04,.95,1.94,2.44,2.94,3.43);

cue(160,4,"If I'm an egg·plant",'若我是一颗茄子',-.02,.99,1.46,1.94,2.92);
cue(164,4,'Then I will give you my nu·tri·ents','我把养分都给你',-.55,-.08,.4,.92,1.47,1.94,2.4,2.94,3.47);
cue(168,4,"If I'm a to·ma·to",'若我是一颗番茄',-.05,.97,1.44,1.97,2.44,2.96);
cue(172,4,'Then I will give you an·ti·ox·i·dants','我给你抗氧化的力量',-.56,-.05,.44,.94,1.47,1.99,2.28,2.58,2.94,3.42);
cue(176,4,"If I'm a tab·by cat",'若我是一只虎斑猫',-.06,.96,1.44,1.94,2.44,2.95);
cue(180,4,'Then I will purr for your en·joy·ment','我就呼噜呼噜给你听',-.55,-.05,.45,.92,1.46,1.91,2.39,2.94,3.41);
cue(184,4,"If I'm the on·ly God",'若我是唯一的神',-.04,.94,1.47,1.95,2.45,2.93);
cue(188,4,"Then you're the proof of my ex·is·tence",'你就是我存在的证明',-.56,-.05,.42,.92,1.4,1.9,2.44,2.93,3.38);

cue(192,4,'Switch my gen·der','切换我的性别',-.12,.96,1.94,2.47);
cue(196,4,'To F, to M','从女到男',-.6,-.027,1.41,1.96);
cue(200,4,'And then do what·e·ver','然后随心所欲',-1.05,-.5,-.02,.96,1.96,2.43);
cue(204,4,'From A·M to P·M','从清晨到夜晚',-.56,-.03,.45,1.45,1.95,2.48);
cue(208,4,'Oh, switch my role','把角色也交换',-.94,-.056,.96,1.95);
cue(212,4,'To S, to M','支配　服从',-.55,-.02,1.4,1.94);
cue(216,4,'So we can en·ter','我们就可以进入',-1.04,-.025,.95,1.94,2.51);
cue(220,4,'The trance, the trance','这恍惚的梦',-.55,-.072,1.41,1.93);

ifICan(224);
cue(228,4,'Feel your vi·bra·tions','感到你指尖的颤动',-.04,.91,1.92,2.45,3.06);
thenICan(232);
cue(236,4,'Fi·nal·ly be com·ple·tion','终于成为完整的我',-.09,.42,.96,1.43,1.92,2.47,3.08);
cue(240,3,'Though you have left','可你走了',-.12,.94,1.42,1.94);
for(let k=0;k<5;k++)cue(243+2*k,2,'You have left','你走了',-.08,.41,.94);
cue(253,3,'You have left me in i·so·la·tion','你把我独自留在这里',-.29,.025,.32,.79,1.04,1.19,1.48,1.87,2.48);
ifICan(256);
cue(260,4,'E·rase all the point·less frag·ments','擦掉一切无用的碎片',-.068,.41,.91,1.43,1.92,2.45,2.95,3.39);
cue(264,4,'Then may·be, then may·be','也许这样　也许这样',-.061,.94,1.42,1.92,2.91,3.44);
cue(268,4,"You won't leave me so dis·heart·ened",'你就不会让我如此灰心',-.055,.35,.75,1.11,1.54,1.98,2.88,3.42);
cue(272,7,'Chal·len·ging your God','你质疑了你的神',-.06,.99,1.54,2.13,2.97);
cue(279,4,'You have made some','你传入了',-.52,-.03,.43,1.44);
cue(283,5,'Il·le·gal ar·gu·ments','不合法的参数',-.14,.92,1.94,2.94,3.48,4.04);
for(let i=0;i<12;i++)cue(320+2*i,2,'Ex·e·cu·tion','执行',-.08,.39,.93,1.44);
for(const [i,v] of ['Ein','Dos','Trois','Ne','Fem','Liù'].entries())cue(344+i,1,v,'一二三四五六'[i],-.04);
cue(350,2,'Ex·e·cu·tion','执行',-.07,.45,.93,1.47);
ifICan(352);
cue(356,4,'Give them all the ex·e·cu·tion','将它们一一处决',-.054,.46,.93,1.43,1.96,2.43,2.93,3.43);
thenICan(360);
cue(364,4,'Be your on·ly ex·e·cu·tion','成为你唯一执行的程序',-.055,.43,.96,1.4,1.94,2.41,2.94,3.42);
cue(368,4,'If I can have you back','若能换你回来',-.04,.94,1.44,1.98,2.46,2.96);
execute(372,'我愿意执行这场处决');
cue(376,8,'Though we are trapped, we are trapped, ah','即便我们都深陷其中',-.08,.91,1.43,1.95,2.94,3.42,3.93,5.01);
cue(384,4,"I've stu·died, I've stu·died",'我学过　我学过',-.14,.92,1.44,1.93,2.95,3.44);
cue(388,4,'How to pro·per·ly love','怎样才算好好去爱',-.04,.42,.95,1.44,1.94,2.49);
cue(392,4,'Ques·tion me, ques·tion me','问我呀　问我呀',-.1,.51,1.03,1.94,2.42,2.96);
cue(396,4,'I can an·swer all love','爱的问题我都会答',-.06,.43,.93,1.43,1.93,2.48);
cue(400,4,'I know the al·ge·bra·ic','我知道爱的代数式',-.08,.95,1.47,1.92,2.41,2.94,3.41);
cue(404,4,'Ex·pres·sion of love','每个符号我都认识',-.12,.38,1.03,1.92,2.54);
cue(408,4,'Though you are free','可你是自由的',-.08,.94,1.47,1.95);
cue(412,4,'I am trapped, trapped in love','我却被困在爱里',-1.03,-.52,-.03,.94,1.97,2.44);
cue(445.5,2.5,'Ex·e·cu·tion','执行',-.21,.36,.93,1.47);

const mel=Uint8Array.from(notes,k=>'0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz+-'.indexOf(k));
function soundAt(t){
 const k=t*100,i=floor(k),j=i*6;
 const band=n=>mix(mel[j+n]||0,mel[j+6+n]||0,k-i)/63;
 const low=band(0),bass=band(1),voice=band(2),high=band(3),side=band(4),attack=band(5);
 const beat=pulse(fract(beatAt(t)),.21);
 return {low,bass,voice,high,side,attack,beat,accent:attack*(.27+.73*beat),force:(bass+voice)*.5}
}
