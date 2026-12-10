/* SavageCell product catalog — shared by index.html and admin.html.
   Edit products/prices HERE, then upload this file. */
const ITEMS=[
  {id:"bpc157",name:"BPC-157",cat:"all",variants:[{strength:"10mg",price:40}]},
  {id:"tb500",name:"TB-500",cat:"all",variants:[{strength:"10mg",price:55}]},
  {id:"bpctb",name:"BPC/TB",cat:"all",variants:[{strength:"5mg/5mg",price:55},{strength:"10mg/10mg",price:75}]},
  {id:"klow50101010",name:"KLOW",cat:"all",variants:[{strength:"50/10/10/10",price:100}]},
  {id:"glow501010",name:"GLOW",cat:"all",variants:[{strength:"70mg",price:85}]},
  {id:"carg5",name:"Carg.",cat:"all",variants:[{strength:"5mg",price:60}]},
  {id:"ghkcu100",name:"GHK-Cu",cat:"all",variants:[{strength:"100mg",price:30}]},
  {id:"ara290",name:"ARA-290",cat:"all",variants:[{strength:"10mg",price:40}]},
  {id:"kpv10",name:"KPV",cat:"all",variants:[{strength:"10mg",price:50}]},
  {id:"ll37",name:"LL-37",cat:"all",variants:[{strength:"5mg",price:25}]},
  {id:"thymalin",name:"Thymalin",cat:"all",variants:[{strength:"10mg",price:30}]},
  {id:"ta1",name:"TA1",cat:"all",variants:[{strength:"10mg",price:55}]},
  {id:"cartalax20",name:"Cartalax",cat:"all",variants:[{strength:"20mg",price:40}]},
  {id:"motsc10",name:"MOTS-C",cat:"all",variants:[{strength:"10mg",price:30},{strength:"40mg",price:80}]},
  {id:"nad500",name:"NAD+",cat:"all",variants:[{strength:"500mg",price:45},{strength:"1000mg",price:60}]},
  {id:"amino1mq50",name:"5-Amino-1MQ",cat:"all",variants:[{strength:"10mg",price:25},{strength:"50mg",price:80}]},
  {id:"lcarn500",name:"L-Carnitine",cat:"all",variants:[{strength:"500mg",price:70}]},
  {id:"cjcdac5",name:"CJC-DAC",cat:"all",variants:[{strength:"5mg",price:55}]},
  {id:"cjcnodac5",name:"CJC no DAC",cat:"all",variants:[{strength:"5mg",price:30},{strength:"10mg",price:60}]},
  {id:"ipam10",name:"Ipamorelin",cat:"all",variants:[{strength:"10mg",price:60}]},
  {id:"cjcip55",name:"CJC/IPA",cat:"all",variants:[{strength:"5/5",price:55}]},
  {id:"tesa10",name:"Tesamorelin",cat:"all",variants:[{strength:"10mg",price:60},{strength:"20mg",price:110}]},
  {id:"elora5",name:"ELORA",cat:"all",variants:[{strength:"5mg",price:85}]},
  {id:"pnc27",name:"PNC 27",cat:"all",variants:[{strength:"10mg",price:120}]},
  {id:"aod5",name:"AOD-9604",cat:"all",variants:[{strength:"5mg",price:30},{strength:"10mg",price:60}]},
  {id:"mk677",name:"MK-677",cat:"all",variants:[{strength:"100ct",price:140},{strength:"50ct",price:75}]},
  {id:"igflr3",name:"IGF-LR3",cat:"all",variants:[{strength:"1mg",price:50}]},
  {id:"oxy2",name:"Oxytocin Ace",cat:"all",variants:[{strength:"2mg",price:25}]},
  {id:"semax",name:"NA Semax Kit",cat:"all",variants:[{strength:"30mg",price:80}]},
  {id:"selank",name:"NA Selank Kit",cat:"all",variants:[{strength:"30mg",price:80}]},
  {id:"pt14110",name:"PT-141",cat:"all",variants:[{strength:"10mg",price:30}]},
  {id:"pinealon10",name:"Pinealon",cat:"all",variants:[{strength:"20mg",price:60}]},
  {id:"epith50",name:"Epithalon",cat:"all",variants:[{strength:"50mg",price:90}]},
  {id:"dsip",name:"DSIP",cat:"all",variants:[{strength:"5mg",price:25},{strength:"10mg",price:60},{strength:"15mg",price:80}]},
  {id:"kiss10",name:"Kisspeptin",cat:"all",variants:[{strength:"10mg",price:40}]},
  {id:"mt1",name:"Melanotan 1 (MT-1)",cat:"all",variants:[{strength:"10mg",price:35}]},
  {id:"mt2",name:"Melanotan 2 (MT-2)",cat:"all",variants:[{strength:"10mg",price:35}]},
  {id:"s",name:"Regulator 1",cat:"regulators",variants:[{strength:"10mg",price:75},{strength:"15mg",price:100},{strength:"20mg",price:150}]},
  {id:"r",name:"Regulator 3",cat:"regulators",variants:[{strength:"15mg",price:100},{strength:"20mg",price:150},{strength:"30mg",price:200},{strength:"40mg",price:250}]},
  {id:"t",name:"Regulator 2",cat:"regulators",variants:[{strength:"15mg",price:75},{strength:"20mg",price:100},{strength:"30mg",price:125},{strength:"40mg",price:150},{strength:"60mg",price:200}]},
  {id:"glut1500",name:"Glutathione",cat:"detox",variants:[{strength:"1200mg",price:60}]},
  {id:"slupp332",name:"SLU-PP-332",cat:"tabs",variants:[{strength:"100ct",price:190},{strength:"50ct",price:115}]},
  {id:"teso",name:"Tesofensine",cat:"tabs",variants:[{strength:"100ct",price:240},{strength:"50ct",price:155}]},
  {id:"aminoTab",name:"5-Amino-1MQ tab",cat:"tabs",variants:[{strength:"50ct",price:90}]},
  {id:"hospira30",name:"Hospira Bac Water",cat:"supplies",variants:[{strength:"30mL",price:20}]},
  {id:"kitfull",name:"Research Supplies",cat:"kits",variants:[{strength:"kit",price:35}]},
];

/* Inventory helpers (shared) */
// BPC/TB used to be two separate items; these keep their existing inventory records and image files working.
const INV_LEGACY={"bpctb__5mg-5mg":"bpctb55__5mg-5mg","bpctb__10mg-10mg":"bpctb1010__10-10"};
function invKey(id,strength){const k=String(id)+"__"+String(strength).replace(/[^A-Za-z0-9]+/g,"-");return INV_LEGACY[k]||k;}
const INV_META={};
ITEMS.forEach(it=>it.variants.forEach(v=>{INV_META[invKey(it.id,v.strength)]={itemId:it.id,name:it.name,strength:v.strength};}));

function imgFor(item,variant){return "images/"+invKey(item.id,variant.strength).toLowerCase()+".webp";}
