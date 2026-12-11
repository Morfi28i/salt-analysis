/* =====================================================================
   [DATA]  كل الكيمياء هنا: الألوان، المجموعات، الشقوق، الكشوف، والمعمل
   All chemistry lives in this file. No page code here, only data.
   Text is written in English; js/text.js translates it to Arabic.
   ===================================================================== */

/* ---------------------------------------------------------------------
   [DATA-COLORS]  ألوان الرواسب والمحاليل واللهب
   key: [hex colour, English name]. Arabic names are in js/text.js → [TEXT-COLORS].
   --------------------------------------------------------------------- */
const C={
 W:['#f8f8f4','white'],YW:['#f3e9b0','yellowish white'],Y:['#ffcf1a','yellow'],LY:['#ffe14d','canary yellow'],PB:['#d4a46a','pale brown'],
 BR:['#8a4f1d','brown'],BF:['#e2bf8a','buff'],RB:['#a2401f','red-brown'],RBr:['#b5531c','reddish brown'],
 BB:['#3a2618','brownish black'],O:['#ff8c1a','orange'],OR:['#ff5a1f','orange-red'],R:['#e8302a','red'],SC:['#ff2d4a','scarlet red'],DR:['#b3122e','deep red'],
 BL:['#a3001b','blood red'],G:['#22b34a','green'],GG:['#7c9a83','grey-green'],DG:['#6e8a2e','dirty green'],LB:['#7fcfff','pale blue'],
 B:['#2f6bff','blue'],DB:['#1f3fd6','deep blue'],PRB:['#1d2f8f','Prussian blue'],V:['#8f3dff','violet'],P:['#9b1fd6','purple'],
 K:['#141414','black'],GR:['#9a9da3','grey'],GW:['#dcded8','greyish white'],MK:['#eef1f3','milky'],
 CL:[null,'colourless'],BRK:['#ff5a1f','brick red flame'],CR:['#e5143f','crimson flame'],AG:['#8fdc3c','apple green flame'],
 GY:['#ffc21a','golden yellow flame'],VF:['#a46bff','violet flame'],BU:['#4f8bff','blue flame']
};

/* ---------------------------------------------------------------------
   [DATA-SHORTHAND]  اختصارات لوصف شكل الأنبوبة
   P('Y')  = yellow precipitate          S('BL') = blood-red solution
   R('BR') = brown ring                  F('AG') = apple-green flame
   L('O')  = coloured bottom (organic) layer
   N       = clear, nothing happens      X(a,b,'cold','heat') = changes from a to b
   G('BR') = solid salt giving brown gas (options: fizz, cloud, ppt, paper:[from,to])
   --------------------------------------------------------------------- */
const P=c=>({t:'ppt',c}), S=c=>({t:'sol',c}), N={t:'none'}, R=c=>({t:'ring',c}), F=c=>({t:'flame',c}), L=c=>({t:'layer',c}),
      X=(a,b,la='',lb='')=>({t:'change',a,b,la,lb}), G=(gas,o={})=>({t:'tube',gas,solid:true,...o});
const ROM=['I','II','III','IV','V','VI'];
const BK='book'; // marks a test that comes from the course book (Chm1103), not the handwritten notes

/* ---------------------------------------------------------------------
   [DATA-ACID]  الشقوق الحامضية — Acidic radicals, group by group
   ion: formula ({2-} = charge)   name / ar: English name   obs: [drawing, observation, tags]
   tests: [reagent, result, drawing, note?, 'book'?]   eq: equations   why (on the group): the idea behind it
   --------------------------------------------------------------------- */
const ACID=[
 {id:'a1',gp:'gp I',rg:'Unknown solid + dil. HCl',neg:'−ve ⇒ gp II or gp III',
  why:'Anions of weak acids. A dilute mineral acid frees their gas, so you notice it by colour and smell.',
  mem:['CO3{2-}','HCO3{-}','NO2{-}','S{2-}','SO3{2-}','S2O3{2-}','CH3COO{-}'],
  ions:[
   {ion:'CO3{2-} / HCO3{-}',name:'Carbonate / Bicarbonate',obs:[G('CL',{fizz:true}),'Strong effervescence, CO2↑',['colourless gas']],
    tests:[['Salt soln. + BaCl2 or CaCl2 or AgNO3 or MgSO4','White ppt (MgCO3) ⇒ ∴ CO3{2-} carbonate',P('W')],
           ['Salt soln. + MgSO4','No ppt in cold, white ppt on heating (Mg(HCO3)2 → MgCO3) ⇒ ∴ HCO3{-} bicarbonate',X(N,P('W'),'cold','heat')],
           ['Pass the gas into lime water','Lime water turns milky (CO2)',S('MK'),'',BK]]},
   {ion:'NO2{-}',name:'Nitrite',obs:[G('BR',{paper:['W','B']}),'Brown fumes, NO2↑',['starch-iodide paper turns blue']],
    tests:[['① Salt soln. + FeSO4 + dil. H2SO4','Brown ring',R('BR')],
           ['② Salt soln. + dil. H2SO4 + KI soln.','Pale brown',S('PB')],
           ['② Salt soln. + dil. H2SO4 + KMnO4','Purple colour of permanganate disappears',X(S('P'),S('CL'),'KMnO4','after')],
           ['W.E. + KI + starch + dil. H2SO4','Deep blue colour',S('DB'),'',BK],
           ['W.E. + acetic acid + thiourea + FeCl3','Blood red colour',S('BL'),'',BK]]},
   {ion:'S{2-}',name:'Sulphide',obs:[G('CL',{paper:['W','K']}),'Colourless gas with bad smell, H2S↑',['rotten egg smell','lead acetate paper turns black']],
    tests:[['Salt soln. + Pb(CH3COO)2 or AgNO3','Black ppt (PbS)',P('K')],
           ['S.E. + sodium nitroprusside','Purple or violet colour',S('V'),'',BK]]},
   {ion:'SO3{2-} / S2O3{2-}',name:'Sulphite / Thiosulphate',obs:[G('CL',{ppt:'YW',paper:['O','G']}),'Colourless gas with pungent odour',['pungent','acidified dichromate paper turns green','yellowish white S ppt only with S2O3{2-}']],
    tests:[['Salt soln. + acidified K2Cr2O7','Green ∴ SO3{2-}',X(S('O'),S('G'),'K2Cr2O7','after')],
           ['then salt soln. + purple KMnO4','Colour disappears (confirms SO3{2-})',X(S('P'),S('CL'),'KMnO4','after')],
           ['Salt soln. + acidified K2Cr2O7','Yellowish white ppt ∴ S2O3{2-}',P('YW')],
           ['then salt soln. + Pb(CH3COO)2','White ppt turns black on boiling (PbS)',X(P('W'),P('K'),'cold','boil')],
           ['S.E. + acetic acid + AgNO3','White ppt turns yellow, orange-brown, then black (S2O3{2-})',X(P('W'),P('K'),'first','later'),'',BK]]},
   {ion:'CH3COO{-}',name:'Acetate',src:BK,obs:[G('CL'),'Vapour of acetic acid',['vinegar smell']],
    tests:[['Solid + conc. H2SO4 + ethanol, warm','Fruity smell of ethyl acetate',N,'',BK],
           ['Neutral FeCl3','Deep red colour; brown-red ppt on heating',X(S('DR'),P('RBr'),'cold','heat'),'',BK]]}
  ]},
 {id:'a2',gp:'gp II',rg:'Unknown solid + conc. H2SO4',neg:'−ve ⇒ gp III',
  why:'Anions of stronger acids. Only hot concentrated sulphuric acid can push their acid out as a gas.',
  mem:['Cl{-}','Br{-}','I{-}','NO3{-}','F{-}','C2O4{2-}'],
  ions:[
   {ion:'Cl{-}',name:'Chloride',obs:[G('CL',{cloud:true}),'Colourless gas HCl↑, white clouds with NH3 (→ NH4Cl)'],
    tests:[['Salt soln. + AgNO3','White ppt (AgCl), soluble in ammonia',P('W')]]},
   {ion:'Br{-}',name:'Bromide',obs:[{t:'sol',c:'O',gas:'RB',solid:true},'Reddish fumes; solution turns orange/red'],
    tests:[['Salt soln. + AgNO3','Yellowish white ppt (AgBr)',P('YW')],
           ['S.E. + dil. HCl + CS2 + chlorine water, shake','Orange organic layer',L('O'),'',BK]]},
   {ion:'I{-}',name:'Iodide',obs:[G('V',{ppt:'K'}),'Violet fumes with black or brown ppt'],
    tests:[['Salt soln. + AgNO3','Yellow ppt (AgI), insoluble in ammonia',P('Y')],
           ['S.E. + dil. HCl + CS2 + chlorine water, shake','Violet organic layer',L('V'),'',BK]]},
   {ion:'NO3{-}',name:'Nitrate',obs:[G('PB'),'Pale brown fumes'],
    tests:[['Brown ring test: salt soln. + FeSO4 + conc. H2SO4','Brown ring formed at the interface of the two layers',R('BR')],
           ['Shake the tube','The brown ring disappears on shaking',X(R('BR'),S('CL'),'ring','shaken')]],
    eq:['NO3{-} + 3Fe{2+} + 4H{+} → NO + 3Fe{3+} + 2H2O','Fe{2+} + NO → [Fe(H2O)5NO]{2+} (brown ring)']},
   {ion:'F{-}',name:'Fluoride',src:BK,obs:[G('CL'),'HF gas leaves oily drops on the glass',['etches glass']],tests:[]},
   {ion:'C2O4{2-}',name:'Oxalate',src:BK,obs:[G('CL'),'CO gas that burns with a blue flame'],tests:[['Light the gas','Blue flame (CO)',F('BU'),'',BK]]}
  ]},
 {id:'a3',gp:'gp III',rg:'Unknown solid + H2O → salt soln. + BaCl2',neg:'White ppt; −ve here means no acid radical',
  why:'No gas with any acid. These anions are found by a precipitate with a special reagent.',
  mem:['PO4{3-}','BO3{3-}','SO4{2-}'],
  ions:[
   {ion:'SO4{2-}',name:'Sulphate',obs:[P('W'),'White ppt with BaCl2 (BaSO4)'],
    tests:[['BaCl2 ppt + dil. HCl','ppt stays (insoluble)',X(P('W'),P('W'),'BaCl2','+ HCl')],
           ['S.E. + dil. HCl + BaCl2','White ppt insoluble in conc. HCl and conc. HNO3',P('W'),'',BK]]},
   {ion:'PO4{3-}',name:'Phosphate',obs:[P('W'),'White ppt with BaCl2'],
    tests:[['BaCl2 ppt + dil. HCl','ppt dissolves',X(P('W'),N,'BaCl2','+ HCl')],
           ['S.E. + 6 M HNO3 + ammonium molybdate, warm to 40 °C','Canary yellow ppt',P('LY'),'',BK]]},
   {ion:'BO3{3-}',name:'Borate',obs:[P('W'),'White ppt with BaCl2'],
    tests:[['BaCl2 ppt + dil. HCl','ppt dissolves',X(P('W'),N,'BaCl2','+ HCl')],
           ['Solid + methanol + conc. H2SO4, light the vapour','Green-edged flame (methyl borate)',F('AG'),'',BK]]}
  ]}
];

/* ---------------------------------------------------------------------
   [DATA-BASE]  الشقوق القاعدية — Basic radicals, group by group
   --------------------------------------------------------------------- */
const BASE=[
 {id:'b1',gp:'gp I',rg:'Salt soln. + dil. HCl',neg:'+ve white ppt · −ve ⇒ gp II–V',mem:['Ag{+}','Pb{2+}','Hg2{2+}'],
  why:'Their chlorides have the smallest solubility products, so cold dilute HCl precipitates only these three.',
  ions:[
   {ion:'Pb{2+}',name:'Lead',obs:[P('W'),'PbCl2 ↓ white ppt (dissolves in hot water)'],
    tests:[['① Salt soln. + K2CrO4','Yellow ppt',P('Y')],['② Salt soln. + conc. H2SO4','White ppt',P('W')],
           ['Salt soln. + KI','Yellow ppt (PbI2), dissolves in boiling water',P('Y'),'',BK],
           ['Salt soln. + NaOH','White ppt, soluble in excess (plumbite)',X(P('W'),N,'NaOH','excess'),'',BK]],
    eq:['Pb(NO3)2 + 2HCl → PbCl2↓ + 2HNO3','Pb(NO3)2 + K2CrO4 → PbCrO4↓ + 2KNO3','Pb(NO3)2 + 2KI → PbI2↓ + 2KNO3']},
   {ion:'Ag{+}',name:'Silver',obs:[P('W'),'AgCl ↓ white ppt'],
    tests:[['① Salt soln. + K2CrO4','Red brown ppt',P('RB')],['② Salt soln. + KI','Yellow ppt',P('Y')],
           ['AgCl + NH4OH, then + HNO3','Dissolves, then white AgCl comes back',X(N,P('W'),'NH3','HNO3'),'',BK]]},
   {ion:'Hg2{2+}',name:'Mercurous',obs:[P('W'),'Hg2Cl2 ↓ white ppt'],
    tests:[['① Salt soln. + NH4OH','Black ppt',P('K')],['② Salt soln. + Na2CO3','Yellow turns to grey ppt',X(P('Y'),P('GR'),'first','later')]]}
  ]},
 {id:'b2',gp:'gp II',rg:'Salt soln. + dil. HCl + H2S',neg:'+ve coloured sulphide · −ve ⇒ gp III–V',mem:['Pb{2+}','Bi{3+}','Cu{2+}','Cd{2+}','Hg{2+}','Sn{2+}','Sn{4+}','Sb{3+}','As{3+}'],
  why:'HCl adds H+ (common ion effect), so H2S gives very little S2−. Only the least soluble sulphides (Ksp below 10⁻³⁰) precipitate. IIA: Cu, Bi, Cd, Hg. IIB: As, Sb, Sn.',
  ions:[
   {ion:'Cu{2+}',name:'Copper / Cupric',sub:'IIA',obs:[P('K'),'Black ppt, CuS ↓'],
    tests:[['① Salt soln. + NH4OH','Pale blue ppt',P('LB')],['② Salt soln. + KI','White ppt',P('W')],
           ['Salt soln. + excess NH4OH','Deep blue solution [Cu(NH3)4]{2+}',S('DB'),'',BK],
           ['Acetic acid + K4[Fe(CN)6]','Reddish brown ppt',P('RB'),'',BK]],
    eq:['Cu{2+} + 4NH3 → [Cu(NH3)4]{2+} (deep blue)']},
   {ion:'Hg{2+}',name:'Mercuric',sub:'IIA',obs:[X(P('W'),P('K'),'first','later'),'HgS ↓ white ppt turns to black'],
    tests:[['① Salt soln. + KI','Red ppt',P('R')],['② Salt soln. + Na2CO3','Red-brown ppt',P('RB')],
           ['Salt soln. + SnCl2','White silky ppt, turns black with more SnCl2',X(P('W'),P('K'),'first','more'),'',BK],
           ['Salt soln. + NaOH','Brownish red, then yellow ppt (HgO)',X(P('RB'),P('Y'),'first','more'),'',BK]],
    eq:['2Hg{2+} + Sn{2+} + 2Cl{-} → Hg2Cl2↓ + Sn{4+}','Hg{2+} + 2I{-} → HgI2↓ (red)']},
   {ion:'Bi{3+}',name:'Bismuth',sub:'IIA',obs:[P('BB'),'Brownish black ppt, Bi2S3 ↓'],
    tests:[['① Salt soln. + NH4OH','White ppt',P('W')],['② Salt soln. + H2O','White ppt',P('W')],['③ Salt soln. + KI','Black ppt',P('K')],
           ['Bi(OH)3 + sodium stannite','Jet black ppt (bismuth metal)',X(P('W'),P('K'),'Bi(OH)3','stannite'),'',BK]],
    eq:['2Bi(OH)3 + 3[Sn(OH)4]{2-} → 2Bi↓ + 3[Sn(OH)6]{2-}']},
   {ion:'Cd{2+}',name:'Cadmium',sub:'IIA',obs:[P('Y'),'Yellow ppt (or orange-red), CdS ↓'],
    tests:[['① Salt soln. + NH4OH or NaOH','White ppt',P('W')],
           ['Salt soln. + KCN until colourless, then H2S','Yellow ppt (CdS)',P('Y'),'',BK]]},
   {ion:'Sn{2+}',name:'Stannous',sub:'IIB',obs:[P('BR'),'Brown ppt, SnS ↓'],tests:[['① Salt soln. + HgCl2','White ppt turns grey with more Sn{2+}',X(P('W'),P('GR'),'first','more Sn²⁺')]]},
   {ion:'Sn{4+}',name:'Stannic',sub:'IIB',obs:[P('Y'),'Yellow ppt, SnS2 ↓'],tests:[['① Salt soln. + HgCl2','No ppt',N],['② Salt soln. + NaOH','White gelatinous ppt',P('W')]]},
   {ion:'Sb{3+}',name:'Antimony',sub:'IIB',obs:[P('O'),'Orange ppt, Sb2S3 ↓'],tests:[['① Salt soln. + NaOH','White ppt',P('W')],['② Salt soln. + H2O','White ppt',P('W')]]},
   {ion:'As{3+}',name:'Arsenic',sub:'IIB',obs:[P('Y'),'Yellow ppt, As2S3 ↓'],tests:[],note:'No confirmatory test in the notes or the book.'}
  ]},
 {id:'b3',gp:'gp III',rg:'Salt soln. + NH4Cl + NH4OH',neg:'+ve hydroxide ppt · −ve ⇒ gp IV–V',mem:['Al{3+}','Cr{3+}','Fe{2+}','Fe{3+}'],
  why:'NH4Cl buffers the ammonia, so OH− stays low: only the least soluble hydroxides precipitate, not Mg(OH)2.',
  ions:[
   {ion:'Al{3+}',name:'Aluminium',obs:[P('W'),'White gelatinous ppt, Al(OH)3'],
    tests:[['① Salt soln. + NaOH','White gelatinous ppt',P('W')],['② Salt soln. + Na2CO3','White ppt',P('W')],
           ['Salt soln. + NaOH (excess)','White ppt dissolves (sodium aluminate)',X(P('W'),N,'NaOH','excess'),'',BK],
           ['Al(OH)3 in HCl + blue litmus + NH4OH drop by drop','Floating blue layer (lake)',R('B'),'',BK]],
    eq:['Al2(SO4)3 + 6NH4OH → 2Al(OH)3↓ + 3(NH4)2SO4']},
   {ion:'Cr{3+}',name:'Chromium',obs:[P('GG'),'Grey-green ppt, Cr(OH)3'],
    tests:[['① Salt soln. + NaOH','Green ppt',P('G')],['② Salt soln. + Na2CO3','Green ppt',P('G')],
           ['Salt soln. + NaOH (excess)','Green ppt dissolves',X(P('GG'),S('G'),'NaOH','excess'),'',BK]],
    eq:['CrCl3 + 3NH4OH → Cr(OH)3↓ + 3NH4Cl']},
   {ion:'Fe{2+}',name:'Ferrous',obs:[P('DG'),'Dirty green ppt, Fe(OH)2 ↓'],
    tests:[['① Salt soln. + NaOH','Dirty green ppt',P('DG')],['② Salt soln. + acidified KMnO4','Permanganate colour disappears',X(S('P'),S('CL'),'KMnO4','after')],
           ['Salt soln. + K4[Fe(CN)6]','Pale blue ppt',P('LB'),'',BK],['Salt soln. + NH4SCN','No colour (tells Fe{2+} from Fe{3+})',N,'',BK]],
    eq:['10FeSO4 + 2KMnO4 + 8H2SO4 → 5Fe2(SO4)3 + K2SO4 + 2MnSO4 + 8H2O']},
   {ion:'Fe{3+}',name:'Ferric',obs:[P('RBr'),'Reddish brown ppt, Fe(OH)3 ↓'],
    tests:[['① Salt soln. + NaOH','Reddish brown ppt',P('RBr')],['② Salt soln. + NH4SCN or KSCN (thiocyanate)','Blood red colouration',S('BL')],
           ['Salt soln. + K4[Fe(CN)6]','Dark blue ppt (Prussian blue)',P('PRB'),'',BK]],
    eq:['3K4[Fe(CN)6] + 4FeCl3 → Fe4[Fe(CN)6]3↓ + 12KCl','FeCl3 + 3NH4OH → Fe(OH)3↓ + 3NH4Cl']}
  ]},
 {id:'b4',gp:'gp IV',rg:'Salt soln. + NH4OH + H2S or (NH4)2S or Na2S',neg:'+ve sulphide ppt · −ve ⇒ gp V',note:'written "gp VI" in the original',mem:['Zn{2+}','Mn{2+}','Ni{2+}','Co{2+}'],
  why:'NH4OH removes H+, so H2S gives much more S2−. Now the more soluble sulphides precipitate too.',
  ions:[
   {ion:'Zn{2+}',name:'Zinc',obs:[P('GW'),'Greyish white ppt (ZnS)'],
    tests:[['① Salt soln. + NaOH','White ppt',P('W')],['② Salt soln. + NH4OH','White ppt',P('W')],
           ['ZnS ppt + NaOH (excess)','White ppt dissolves',X(P('W'),N,'NaOH','excess'),'',BK],
           ['Salt soln. + K4[Fe(CN)6]','Grey-white ppt',P('GW'),'',BK]]},
   {ion:'Mn{2+}',name:'Manganese',obs:[P('BF'),'Buff (skin-coloured) ppt'],
    tests:[['① Salt soln. + NaOH','White ppt turns brown in air',X(P('W'),P('BR'),'first','in air')],['② Salt soln. + PbO2 + HNO3','Violet permanganate colour appears',S('V')],
           ['Salt soln. + NaBiO3','Purple solution (MnO4{-})',S('P'),'',BK]],
    eq:['2Mn{2+} + 5NaBiO3 + 14H{+} → 2MnO4{-} + 5Bi{3+} + 5Na{+} + 7H2O']},
   {ion:'Co{2+}',name:'Cobalt',obs:[P('K'),'Black ppt'],
    tests:[['① Salt soln. + NaOH','Blue colour',S('B')],['② Salt soln. + KNO2 or NaNO2','Yellow ppt',P('Y')],
           ['Salt soln. + conc. NH4SCN','Blue colour [Co(NCS)4]{2-}',S('B'),'',BK]],
    eq:['Co{2+} + 4NCS{-} → [Co(NCS)4]{2-}']},
   {ion:'Ni{2+}',name:'Nickel',obs:[P('K'),'Black ppt'],
    tests:[['① Salt soln. + NaOH','Green',P('G')],
           ['Salt soln. + NH4Cl + NH3 + dimethylglyoxime','Scarlet red ppt',P('SC'),'the notes were unclear here; this is the book test',BK]],
    eq:['Ni{2+} + 2C4H8O2N2 → Ni(C4H7O2N2)2↓ + 2H{+}']}
  ]},
 {id:'b5',gp:'gp V',rg:'Salt soln. + NH4Cl + NH4OH + (NH4)2CO3',neg:'+ve white ppt',mem:['Ca{2+}','Sr{2+}','Ba{2+}'],
  why:'With groups I–IV gone, carbonate at pH about 9 precipitates the alkaline earth carbonates.',
  ions:[
   {ion:'Ca{2+}',name:'Calcium',obs:[P('W'),'White carbonate ppt'],
    tests:[['① Salt soln. + CaSO4','No ppt',N],['② Salt soln. + K2CrO4','Yellow ppt, soluble in acetic acid',P('Y')],['③ Flame test','Brick red',F('BRK')],
           ['Salt soln. + ammonium oxalate','White ppt (calcium oxalate)',P('W'),'',BK]],
    eq:['CaCl2 + (NH4)2CO3 → CaCO3↓ + 2NH4Cl']},
   {ion:'Sr{2+}',name:'Strontium',obs:[P('W'),'White carbonate ppt'],
    tests:[['① Salt soln. + CaSO4','White ppt',P('W')],['② Salt soln. + K2CrO4','Yellow ppt, soluble in acetic acid',P('Y')],['③ Flame test','Crimson red',F('CR')],
           ['Salt soln. + (NH4)2SO4','White ppt',P('W'),'',BK]]},
   {ion:'Ba{2+}',name:'Barium',obs:[P('W'),'White carbonate ppt'],
    tests:[['① Salt soln. + CaSO4','White ppt',P('W')],['② Salt soln. + K2CrO4','Yellow ppt, insoluble in acetic acid',P('Y')],['③ Flame test','Apple green',F('AG')]],
    eq:['BaCl2 + CaSO4 → BaSO4↓ + CaCl2']}
  ]},
 {id:'b6',gp:'gp VI',rg:'What is left',neg:'No group reagent',mem:['Mg{2+}','Na{+}','K{+}','NH4{+}'],
  why:'These do not precipitate with any group reagent, so each is found by its own test.',
  ions:[
   {ion:'Mg{2+}',name:'Magnesium',src:BK,obs:[N,'No group reagent'],
    tests:[['Salt soln. + NH4Cl + NH4OH + Na2HPO4','White ppt (MgNH4PO4)',P('W'),'',BK],
           ['Salt soln. + NaOH','White ppt, soluble in NH4Cl',P('W'),'',BK]],
    eq:['MgCl2 + NH4OH + Na2HPO4 → MgNH4PO4↓ + 2NaCl + H2O']},
   {ion:'Na{+}',name:'Sodium',src:BK,obs:[N,'No group reagent'],
    tests:[['Flame test','Golden yellow',F('GY'),'',BK],['Salt soln. + KH2SbO4','White ppt',P('W'),'',BK]]},
   {ion:'K{+}',name:'Potassium',src:BK,obs:[N,'No group reagent'],
    tests:[['Flame test','Violet',F('VF'),'',BK],['Salt soln. + sodium cobaltinitrite','Yellow ppt, insoluble in acetic acid',P('Y'),'ammonium salts give the same ppt',BK]]},
   {ion:'NH4{+}',name:'Ammonium',src:BK,obs:[N,'No group reagent'],
    tests:[['Salt + NaOH, warm','Ammonia gas (smell)',G('CL'),'identified by a gas test (course mind map)',BK]]}
  ]}
];

/* ---------------------------------------------------------------------
   [DATA-LAB]  المعمل: كل كاشف بيعمل إيه مع كل شق
   reag: the bottles on the shelf (g = group reagent number, hz = hazard tag, see [TEXT-HAZARDS])
   ions: what each reagent shows for that radical. Anything not listed
         shows "No visible change" (we never invent results).
   --------------------------------------------------------------------- */
const W_=P('W'), FADE=X(S('P'),S('CL'),'KMnO4','after'), FIZZ=G('CL',{fizz:true});
const SIM={
 acid:{order:['hcl','h2so4','bacl2'],
  reag:{hcl:{l:'dil. HCl',solid:1,g:1,hz:'cor'},h2so4:{l:'conc. H2SO4',solid:1,g:2,hz:'cor'},bacl2:{l:'BaCl2',g:3,hz:'tox'},hclppt:{l:'dil. HCl on the BaCl2 ppt',hz:'cor'},
   cacl2:{l:'CaCl2'},agno3:{l:'AgNO3',hz:'cor'},mgso4:{l:'MgSO4'},pbac:{l:'Pb(CH3COO)2',hz:'tox'},feso4d:{l:'FeSO4 + dil. H2SO4',hz:'cor'},feso4c:{l:'FeSO4 + conc. H2SO4',hz:'cor'},
   ki:{l:'KI + dil. H2SO4',hz:'cor'},kmno4:{l:'KMnO4 + dil. H2SO4',hz:'oxi'},k2cr2o7:{l:'acidified K2Cr2O7',hz:'tox'},
   nitro:{l:'sodium nitroprusside',hz:'tox'},starch:{l:'KI + starch + dil. H2SO4'},fecl3:{l:'neutral FeCl3',hz:'cor'},
   cs2:{l:'CS2 + chlorine water',hz:'fla'},moly:{l:'HNO3 + ammonium molybdate',hz:'cor'},meoh:{l:'methanol + conc. H2SO4, light it',hz:'fla'}},
  ions:{
   CO3:{f:'CO3{2-}',n:'Carbonate',g:1,r:{hcl:[FIZZ,'Strong effervescence, CO2↑'],bacl2:[W_,'White ppt'],cacl2:[W_,'White ppt'],agno3:[W_,'White ppt'],mgso4:[W_,'White ppt']}},
   HCO3:{f:'HCO3{-}',n:'Bicarbonate',g:1,r:{hcl:[FIZZ,'Strong effervescence, CO2↑'],mgso4:[X(N,P('W'),'cold','heat'),'No ppt in cold, white ppt on heating']}},
   NO2:{f:'NO2{-}',n:'Nitrite',g:1,r:{hcl:[G('BR'),'Brown fumes, NO2↑'],feso4d:[R('BR'),'Brown ring'],ki:[S('PB'),'Pale brown'],kmno4:[FADE,'Purple colour of permanganate disappears'],starch:[S('DB'),'Deep blue colour']}},
   S:{f:'S{2-}',n:'Sulphide',g:1,r:{hcl:[G('CL'),'Colourless gas with bad smell, H2S↑'],pbac:[P('K'),'Black ppt (PbS)'],agno3:[P('K'),'Black ppt'],nitro:[S('V'),'Purple or violet colour']}},
   SO3:{f:'SO3{2-}',n:'Sulphite',g:1,r:{hcl:[G('CL'),'Colourless gas with pungent odour'],k2cr2o7:[X(S('O'),S('G'),'K2Cr2O7','after'),'Green'],kmno4:[FADE,'Colour disappears'],bacl2:[W_,'White ppt']}},
   S2O3:{f:'S2O3{2-}',n:'Thiosulphate',g:1,r:{hcl:[G('CL',{ppt:'YW'}),'Colourless gas with pungent odour with yellowish white ppt of S'],k2cr2o7:[P('YW'),'Yellowish white ppt'],pbac:[X(P('W'),P('K'),'cold','boil'),'White ppt turns black on boiling'],agno3:[X(P('W'),P('K'),'first','later'),'White ppt turns yellow, orange-brown, then black (S2O3{2-})']}},
   AC:{f:'CH3COO{-}',n:'Acetate',g:1,r:{hcl:[G('CL'),'Vapour of acetic acid (vinegar smell)'],fecl3:[X(S('DR'),P('RBr'),'cold','heat'),'Deep red colour; brown-red ppt on heating']}},
   Cl:{f:'Cl{-}',n:'Chloride',g:2,r:{h2so4:[G('CL',{cloud:true}),'Colourless gas HCl↑, white clouds with NH3 (→ NH4Cl)'],agno3:[W_,'White ppt (AgCl), soluble in ammonia']}},
   Br:{f:'Br{-}',n:'Bromide',g:2,r:{h2so4:[{t:'sol',c:'O',gas:'RB',solid:true},'Reddish fumes; solution turns orange/red'],agno3:[P('YW'),'Yellowish white ppt (AgBr)'],cs2:[L('O'),'Orange organic layer']}},
   I:{f:'I{-}',n:'Iodide',g:2,r:{h2so4:[G('V',{ppt:'K'}),'Violet fumes with black or brown ppt'],agno3:[P('Y'),'Yellow ppt (AgI), insoluble in ammonia'],cs2:[L('V'),'Violet organic layer']}},
   NO3:{f:'NO3{-}',n:'Nitrate',g:2,r:{h2so4:[G('PB'),'Pale brown fumes'],feso4c:[R('BR'),'Brown ring formed at the interface of the two layers']}},
   F:{f:'F{-}',n:'Fluoride',g:2,r:{h2so4:[G('CL'),'HF gas leaves oily drops on the glass']}},
   OX:{f:'C2O4{2-}',n:'Oxalate',g:2,r:{h2so4:[G('CL'),'CO gas that burns with a blue flame']}},
   PO4:{f:'PO4{3-}',n:'Phosphate',g:3,r:{bacl2:[W_,'White ppt'],hclppt:[X(P('W'),N,'BaCl2','+ HCl'),'ppt dissolves'],moly:[P('LY'),'Canary yellow ppt']}},
   BO3:{f:'BO3{3-}',n:'Borate',g:3,r:{bacl2:[W_,'White ppt'],hclppt:[X(P('W'),N,'BaCl2','+ HCl'),'ppt dissolves'],meoh:[F('AG'),'Green-edged flame (methyl borate)']}},
   SO4:{f:'SO4{2-}',n:'Sulphate',g:3,r:{bacl2:[W_,'White ppt'],hclppt:[X(P('W'),P('W'),'BaCl2','+ HCl'),'ppt stays (insoluble)']}}
  }},
 base:{order:['g1','g2','g3','g4','g5'],
  reag:{g1:{l:'dil. HCl',g:1,hz:'cor'},g2:{l:'dil. HCl + H2S',g:2,hz:'tox'},g3:{l:'NH4Cl + NH4OH',g:3,hz:'irr'},g4:{l:'NH4OH + H2S',g:4,hz:'tox'},g5:{l:'NH4Cl + NH4OH + (NH4)2CO3',g:5,hz:'irr'},
   naoh:{l:'NaOH',hz:'cor'},nh4oh:{l:'NH4OH',hz:'irr'},ki:{l:'KI'},k2cro4:{l:'K2CrO4',hz:'tox'},na2co3:{l:'Na2CO3'},h2so4:{l:'conc. H2SO4',hz:'cor'},h2o:{l:'H2O'},hgcl2:{l:'HgCl2',hz:'tox'},
   kmno4:{l:'acidified KMnO4',hz:'oxi'},kscn:{l:'KSCN / NH4SCN'},pbo2:{l:'PbO2 + HNO3',hz:'oxi'},kno2:{l:'KNO2'},caso4:{l:'CaSO4'},flame:{l:'Flame test',hz:'fla'},
   ferro:{l:'K4[Fe(CN)6]'},dmg:{l:'dimethylglyoxime + NH3'},bism:{l:'NaBiO3',hz:'oxi'},oxal:{l:'ammonium oxalate',hz:'tox'},phos:{l:'NH4Cl + NH4OH + Na2HPO4'},cobalt:{l:'sodium cobaltinitrite'},naohw:{l:'NaOH, warm',hz:'cor'}},
  ions:{
   Ag:{f:'Ag{+}',n:'Silver',g:1,r:{g1:[W_,'White ppt, AgCl'],k2cro4:[P('RB'),'Red brown ppt'],ki:[P('Y'),'Yellow ppt']}},
   Pb:{f:'Pb{2+}',n:'Lead',g:1,r:{g1:[W_,'White ppt, PbCl2'],k2cro4:[P('Y'),'Yellow ppt'],h2so4:[W_,'White ppt'],ki:[P('Y'),'Yellow ppt (PbI2), dissolves in boiling water'],naoh:[X(P('W'),N,'NaOH','excess'),'White ppt, soluble in excess (plumbite)']}},
   Hg2:{f:'Hg2{2+}',n:'Mercurous',g:1,r:{g1:[W_,'White ppt, Hg2Cl2'],nh4oh:[P('K'),'Black ppt'],na2co3:[X(P('Y'),P('GR'),'first','later'),'Yellow turns to grey ppt']}},
   Cu:{f:'Cu{2+}',n:'Copper / Cupric',g:2,r:{g2:[P('K'),'Black ppt, CuS'],nh4oh:[X(P('LB'),S('DB'),'first','excess'),'Pale blue ppt, deep blue solution in excess'],ki:[W_,'White ppt'],ferro:[P('RB'),'Reddish brown ppt']}},
   Hg:{f:'Hg{2+}',n:'Mercuric',g:2,r:{g2:[X(P('W'),P('K'),'first','later'),'HgS: white ppt turns to black'],ki:[P('R'),'Red ppt'],na2co3:[P('RB'),'Red-brown ppt'],naoh:[X(P('RB'),P('Y'),'first','more'),'Brownish red, then yellow ppt (HgO)']}},
   Bi:{f:'Bi{3+}',n:'Bismuth',g:2,r:{g2:[P('BB'),'Brownish black ppt, Bi2S3'],nh4oh:[W_,'White ppt'],h2o:[W_,'White ppt'],ki:[P('K'),'Black ppt']}},
   Cd:{f:'Cd{2+}',n:'Cadmium',g:2,r:{g2:[P('Y'),'Yellow ppt (or orange-red), CdS'],nh4oh:[W_,'White ppt'],naoh:[W_,'White ppt']}},
   Sn2:{f:'Sn{2+}',n:'Stannous',g:2,r:{g2:[P('BR'),'Brown ppt, SnS'],hgcl2:[X(P('W'),P('GR'),'first','more Sn²⁺'),'White ppt turns grey with more Sn{2+}']}},
   Sn4:{f:'Sn{4+}',n:'Stannic',g:2,r:{g2:[P('Y'),'Yellow ppt, SnS2'],hgcl2:[N,'No ppt'],naoh:[W_,'White gelatinous ppt']}},
   Sb:{f:'Sb{3+}',n:'Antimony',g:2,r:{g2:[P('O'),'Orange ppt, Sb2S3'],naoh:[W_,'White ppt'],h2o:[W_,'White ppt']}},
   Al:{f:'Al{3+}',n:'Aluminium',g:3,r:{g3:[W_,'White gelatinous ppt, Al(OH)3'],naoh:[X(P('W'),N,'NaOH','excess'),'White gelatinous ppt, dissolves in excess'],na2co3:[W_,'White ppt']}},
   Cr:{f:'Cr{3+}',n:'Chromium',g:3,r:{g3:[P('GG'),'Grey-green ppt, Cr(OH)3'],naoh:[X(P('G'),S('G'),'NaOH','excess'),'Green ppt, dissolves in excess'],na2co3:[P('G'),'Green ppt']}},
   Fe2:{f:'Fe{2+}',n:'Ferrous',g:3,r:{g3:[P('DG'),'Dirty green ppt, Fe(OH)2'],naoh:[P('DG'),'Dirty green ppt'],kmno4:[FADE,'Permanganate colour disappears'],ferro:[P('LB'),'Pale blue ppt']}},
   Fe3:{f:'Fe{3+}',n:'Ferric',g:3,r:{g3:[P('RBr'),'Reddish brown ppt, Fe(OH)3'],naoh:[P('RBr'),'Reddish brown ppt'],kscn:[S('BL'),'Blood red colouration'],ferro:[P('PRB'),'Dark blue ppt (Prussian blue)']}},
   Zn:{f:'Zn{2+}',n:'Zinc',g:4,r:{g4:[P('GW'),'Greyish white ppt (ZnS)'],naoh:[X(P('W'),N,'NaOH','excess'),'White ppt, dissolves in excess'],nh4oh:[W_,'White ppt'],ferro:[P('GW'),'Grey-white ppt']}},
   Mn:{f:'Mn{2+}',n:'Manganese',g:4,r:{g4:[P('BF'),'Buff (skin-coloured) ppt'],naoh:[X(P('W'),P('BR'),'first','in air'),'White ppt turns brown in air'],pbo2:[S('V'),'Violet permanganate colour appears'],bism:[S('P'),'Purple solution (MnO4{-})']}},
   Co:{f:'Co{2+}',n:'Cobalt',g:4,r:{g4:[P('K'),'Black ppt'],naoh:[S('B'),'Blue colour'],kno2:[P('Y'),'Yellow ppt'],kscn:[S('B'),'Blue colour [Co(NCS)4]{2-}']}},
   Ni:{f:'Ni{2+}',n:'Nickel',g:4,r:{g4:[P('K'),'Black ppt'],naoh:[P('G'),'Green'],dmg:[P('SC'),'Scarlet red ppt']}},
   Ca:{f:'Ca{2+}',n:'Calcium',g:5,r:{g5:[W_,'White ppt'],caso4:[N,'No ppt'],k2cro4:[P('Y'),'Yellow ppt, soluble in acetic acid'],flame:[F('BRK'),'Brick red'],oxal:[W_,'White ppt (calcium oxalate)']}},
   Sr:{f:'Sr{2+}',n:'Strontium',g:5,r:{g5:[W_,'White ppt'],caso4:[W_,'White ppt'],k2cro4:[P('Y'),'Yellow ppt, soluble in acetic acid'],flame:[F('CR'),'Crimson red']}},
   Ba:{f:'Ba{2+}',n:'Barium',g:5,r:{g5:[W_,'White ppt'],caso4:[W_,'White ppt'],k2cro4:[P('Y'),'Yellow ppt, insoluble in acetic acid'],flame:[F('AG'),'Apple green']}},
   Mg:{f:'Mg{2+}',n:'Magnesium',g:6,r:{phos:[W_,'White ppt (MgNH4PO4)'],naoh:[W_,'White ppt, soluble in NH4Cl']}},
   Na:{f:'Na{+}',n:'Sodium',g:6,r:{flame:[F('GY'),'Golden yellow']}},
   K:{f:'K{+}',n:'Potassium',g:6,r:{flame:[F('VF'),'Violet'],cobalt:[P('Y'),'Yellow ppt, insoluble in acetic acid']}},
   NH4:{f:'NH4{+}',n:'Ammonium',g:6,r:{naohw:[G('CL'),'Ammonia gas (smell)'],cobalt:[P('Y'),'Yellow ppt, insoluble in acetic acid']}}
  }}
};
// group I acidic radicals react the same way with conc. H2SO4
Object.values(SIM.acid.ions).forEach(i=>{if(i.g===1) i.r.h2so4=i.r.hcl});
