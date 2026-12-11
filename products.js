/* SavageCell product catalog — shared by index.html and admin.html.
   Edit products/prices HERE, then upload this file. */
const ITEMS=[
  {id:"bpc157",name:"BPC-157",desc:"Synthetic 15-amino-acid sequence derived from a protein found in gastric juice.",cat:"all",variants:[{strength:"10mg",price:40}]},
  {id:"tb500",name:"TB-500",desc:"Synthetic fragment of thymosin beta-4, a protein found in many cell types.",cat:"all",variants:[{strength:"10mg",price:55}]},
  {id:"bpctb",name:"BPC/TB",desc:"Combination of BPC-157 and TB-500.",cat:"all",variants:[{strength:"5mg/5mg",price:55},{strength:"10mg/10mg",price:75}]},
  {id:"klow50101010",name:"KLOW",desc:"Combination of GHK-Cu, BPC-157, TB-500, and KPV.",cat:"all",variants:[{strength:"50/10/10/10",price:100}]},
  {id:"glow501010",name:"GLOW",desc:"Combination of GHK-Cu, BPC-157, and TB-500.",cat:"all",variants:[{strength:"70mg",price:85}]},
  {id:"carg5",name:"Carg.",desc:"Cagrilintide, a synthetic amylin analog.",cat:"all",variants:[{strength:"5mg",price:60}]},
  {id:"ghkcu100",name:"GHK-Cu",desc:"Naturally occurring copper complex of the three amino acids glycine, histidine, and lysine.",cat:"all",variants:[{strength:"100mg",price:30}]},
  {id:"ara290",name:"ARA-290",desc:"Synthetic 11-amino-acid sequence derived from a region of erythropoietin.",cat:"all",variants:[{strength:"10mg",price:40}]},
  {id:"kpv10",name:"KPV",desc:"Three-amino-acid sequence (lysine-proline-valine) from the C-terminal end of alpha-MSH.",cat:"all",variants:[{strength:"10mg",price:50}]},
  {id:"ll37",name:"LL-37",desc:"37-amino-acid fragment of the human protein hCAP18 (cathelicidin).",cat:"all",variants:[{strength:"5mg",price:25}]},
  {id:"thymalin",name:"Thymalin",desc:"Compound originally isolated from calf thymus tissue.",cat:"all",variants:[{strength:"10mg",price:30}]},
  {id:"ta1",name:"TA1",desc:"Thymosin alpha 1, a 28-amino-acid sequence originally isolated from thymus tissue.",cat:"all",variants:[{strength:"10mg",price:55}]},
  {id:"cartalax20",name:"Cartalax",desc:"Synthetic three-amino-acid sequence (alanine-glutamic acid-aspartic acid).",cat:"all",variants:[{strength:"20mg",price:40}]},
  {id:"motsc10",name:"MOTS-C",desc:"16-amino-acid sequence encoded in mitochondrial DNA.",cat:"all",variants:[{strength:"10mg",price:30},{strength:"40mg",price:80}]},
  {id:"nad500",name:"NAD+",desc:"Nicotinamide adenine dinucleotide, a coenzyme found in all living cells.",cat:"all",variants:[{strength:"500mg",price:45},{strength:"1000mg",price:60}]},
  {id:"amino1mq50",name:"5-Amino-1MQ",desc:"5-Amino-1-methylquinolinium, a small-molecule research compound.",cat:"all",variants:[{strength:"10mg",price:25},{strength:"50mg",price:80}]},
  {id:"lcarn500",name:"L-Carnitine",desc:"L-Carnitine, an amino acid derivative synthesized from lysine and methionine.",cat:"all",variants:[{strength:"500mg",price:70}]},
  {id:"cjcdac5",name:"CJC-DAC",desc:"Modified GHRH (1-29) analog with a drug affinity complex (DAC) linker.",cat:"all",variants:[{strength:"5mg",price:55}]},
  {id:"cjcnodac5",name:"CJC no DAC",desc:"Modified GRF (1-29) sequence, also called Mod GRF 1-29, without a DAC linker.",cat:"all",variants:[{strength:"5mg",price:30},{strength:"10mg",price:60}]},
  {id:"ipam10",name:"Ipamorelin",desc:"Synthetic five-amino-acid sequence.",cat:"all",variants:[{strength:"10mg",price:60}]},
  {id:"cjcip55",name:"CJC/IPA",desc:"Combination of CJC-1295 and Ipamorelin.",cat:"all",variants:[{strength:"5/5",price:55}]},
  {id:"tesa10",name:"Tesamorelin",desc:"Synthetic 44-amino-acid sequence based on human GHRH.",cat:"all",variants:[{strength:"10mg",price:60},{strength:"20mg",price:110}]},
  {id:"elora5",name:"ELORA",desc:"Eloralintide, a synthetic investigational compound.",cat:"all",variants:[{strength:"5mg",price:85}]},
  {id:"pnc27",name:"PNC 27",desc:"Synthetic sequence combining a segment of the p53 protein with a leader sequence.",cat:"all",variants:[{strength:"10mg",price:120}]},
  {id:"aod5",name:"AOD-9604",desc:"Modified fragment of the C-terminal region of human growth hormone.",cat:"all",variants:[{strength:"5mg",price:30},{strength:"10mg",price:60}]},
  {id:"mk677",name:"MK-677",desc:"Ibutamoren (MK-677), a small-molecule compound.",cat:"all",variants:[{strength:"100ct",price:140},{strength:"50ct",price:75}]},
  {id:"igflr3",name:"IGF-LR3",desc:"Modified 83-amino-acid analog of human insulin-like growth factor 1 (IGF-1).",cat:"all",variants:[{strength:"1mg",price:50}]},
  {id:"oxy2",name:"Oxytocin Ace",desc:"Oxytocin acetate, a nine-amino-acid sequence.",cat:"all",variants:[{strength:"2mg",price:25}]},
  {id:"semax",name:"NA Semax Kit",desc:"N-Acetyl Semax, a synthetic sequence derived from a fragment of ACTH.",cat:"all",variants:[{strength:"30mg",price:80}]},
  {id:"selank",name:"NA Selank Kit",desc:"N-Acetyl Selank, a synthetic sequence derived from tuftsin.",cat:"all",variants:[{strength:"30mg",price:80}]},
  {id:"pt14110",name:"PT-141",desc:"PT-141, a synthetic cyclic sequence related to Melanotan II.",cat:"all",variants:[{strength:"10mg",price:30}]},
  {id:"pinealon10",name:"Pinealon",desc:"Synthetic three-amino-acid sequence (glutamic acid-aspartic acid-arginine).",cat:"all",variants:[{strength:"20mg",price:60}]},
  {id:"epith50",name:"Epithalon",desc:"Synthetic four-amino-acid sequence (alanine-glutamic acid-aspartic acid-glycine).",cat:"all",variants:[{strength:"50mg",price:90}]},
  {id:"dsip",name:"DSIP",desc:"Nine-amino-acid sequence.",cat:"all",variants:[{strength:"5mg",price:25},{strength:"10mg",price:60},{strength:"15mg",price:80}]},
  {id:"kiss10",name:"Kisspeptin",desc:"Kisspeptin-10, the ten-amino-acid active fragment of the human KISS1 gene product.",cat:"all",variants:[{strength:"10mg",price:40}]},
  {id:"mt1",name:"Melanotan 1 (MT-1)",desc:"Melanotan 1, a synthetic analog of alpha-MSH.",cat:"all",variants:[{strength:"10mg",price:35}]},
  {id:"mt2",name:"Melanotan 2 (MT-2)",desc:"Melanotan 2, a synthetic cyclic analog of alpha-MSH.",cat:"all",variants:[{strength:"10mg",price:35}]},
  {id:"s",name:"Regulator 1",desc:"",cat:"regulators",variants:[{strength:"10mg",price:75},{strength:"15mg",price:100},{strength:"20mg",price:150}]},
  {id:"r",name:"Regulator 3",desc:"",cat:"regulators",variants:[{strength:"15mg",price:100},{strength:"20mg",price:150},{strength:"30mg",price:200},{strength:"40mg",price:250}]},
  {id:"t",name:"Regulator 2",desc:"",cat:"regulators",variants:[{strength:"15mg",price:75},{strength:"20mg",price:100},{strength:"30mg",price:125},{strength:"40mg",price:150},{strength:"60mg",price:200}]},
  {id:"glut1500",name:"Glutathione",desc:"Glutathione, a three-amino-acid compound (glutamate, cysteine, glycine) found in living cells.",cat:"detox",variants:[{strength:"1200mg",price:60}]},
  {id:"slupp332",name:"SLU-PP-332",desc:"SLU-PP-332, a small-molecule research compound.",cat:"tabs",variants:[{strength:"100ct",price:190},{strength:"50ct",price:115}]},
  {id:"teso",name:"Tesofensine",desc:"Tesofensine, a small-molecule compound.",cat:"tabs",variants:[{strength:"100ct",price:240},{strength:"50ct",price:155}]},
  {id:"aminoTab",name:"5-Amino-1MQ tab",desc:"5-Amino-1-methylquinolinium, a small-molecule research compound. Tablet form.",cat:"tabs",variants:[{strength:"50ct",price:90}]},
  {id:"hospira30",name:"Hospira Bac Water",desc:"",cat:"supplies",variants:[{strength:"30mL",price:20}]},
  {id:"kitfull",name:"Research Supplies",desc:"",cat:"kits",variants:[{strength:"kit",price:35}]},
];

/* Inventory helpers (shared) */
// BPC/TB used to be two separate items; these keep their existing inventory records and image files working.
const INV_LEGACY={"bpctb__5mg-5mg":"bpctb55__5mg-5mg","bpctb__10mg-10mg":"bpctb1010__10-10"};
function invKey(id,strength){const k=String(id)+"__"+String(strength).replace(/[^A-Za-z0-9]+/g,"-");return INV_LEGACY[k]||k;}
const INV_META={};
ITEMS.forEach(it=>it.variants.forEach(v=>{INV_META[invKey(it.id,v.strength)]={itemId:it.id,name:it.name,strength:v.strength};}));

function imgFor(item,variant){return "images/"+invKey(item.id,variant.strength).toLowerCase()+".webp";}

// Disclaimer-package notices (Block 6 = investigational, Block 7 = compounding review). Confirm lists with counsel before each publication cycle.
const NOTICE_INVESTIGATIONAL=["ta1","kiss10","mt2","cjcdac5","cjcip55","ipam10","aod5","semax","selank","epith50","dsip"];
const NOTICE_COMPOUNDING=["bpc157","tb500","bpctb","klow50101010","glow501010","motsc10","kpv10","semax","selank","epith50","ipam10","cjcdac5","cjcnodac5","cjcip55","ta1","aod5","amino1mq50","aminoTab","ghkcu100"];
const NOTICE_BLENDS=["bpctb","klow50101010","glow501010","cjcip55"];
