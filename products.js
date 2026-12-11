/* SavageCell product catalog — shared by index.html and admin.html.
   Edit products/prices HERE, then upload this file. */
const ITEMS=[
  {id:"bpc157",name:"BPC-157",desc:"A short chain of amino acids modeled on a protective compound found in the stomach. Studied in lab and animal research for tendon, muscle, and gut tissue repair.",cat:"all",variants:[{strength:"10mg",price:40}]},
  {id:"tb500",name:"TB-500",desc:"A lab-made fragment of thymosin beta-4, a protein found naturally in the body. Studied in research for wound healing, tissue recovery, and inflammation.",cat:"all",variants:[{strength:"10mg",price:55}]},
  {id:"bpctb",name:"BPC/TB",desc:"A blend of BPC-157 and TB-500 in one vial. Both are studied in research for tissue recovery and inflammation.",cat:"all",variants:[{strength:"5mg/5mg",price:55},{strength:"10mg/10mg",price:75}]},
  {id:"klow50101010",name:"KLOW",desc:"A blend of GHK-Cu, BPC-157, TB-500, and KPV. Each is studied in research for tissue repair, skin, gut lining, and inflammation.",cat:"all",variants:[{strength:"50/10/10/10",price:100}]},
  {id:"glow501010",name:"GLOW",desc:"A blend of GHK-Cu, BPC-157, and TB-500. Studied in research for skin, tissue repair, and recovery.",cat:"all",variants:[{strength:"70mg",price:85}]},
  {id:"carg5",name:"Carg.",desc:"Cagrilintide, a compound that acts on amylin receptors. Studied in research for fullness signals, digestion speed, and blood sugar balance.",cat:"all",variants:[{strength:"5mg",price:60}]},
  {id:"ghkcu100",name:"GHK-Cu",desc:"A naturally occurring copper complex. Studied in research for collagen support, skin firmness, and tissue repair.",cat:"all",variants:[{strength:"100mg",price:30}]},
  {id:"ara290",name:"ARA-290",desc:"A short chain of 11 amino acids derived from erythropoietin (EPO). Studied in research for nerve health, inflammation, and tissue protection.",cat:"all",variants:[{strength:"10mg",price:40}]},
  {id:"kpv10",name:"KPV",desc:"A three-amino-acid fragment of the hormone alpha-MSH. Studied in research for calming inflammation in the gut, skin, and immune system.",cat:"all",variants:[{strength:"10mg",price:50}]},
  {id:"ll37",name:"LL-37",desc:"A natural defense compound released by human immune and skin cells. Studied in research for fighting microbes, wound healing, and immune signaling.",cat:"all",variants:[{strength:"5mg",price:25}]},
  {id:"thymalin",name:"Thymalin",desc:"Originally taken from the thymus gland of calves. Studied in research for immune function, tissue recovery, and age-related immune changes.",cat:"all",variants:[{strength:"10mg",price:30}]},
  {id:"ta1",name:"TA1",desc:"Thymosin alpha 1, originally isolated from the thymus gland. Studied in research for immune system function and T-cell activity.",cat:"all",variants:[{strength:"10mg",price:55}]},
  {id:"cartalax20",name:"Cartalax",desc:"A short compound studied in research for cartilage, joint, and connective tissue support, and for cellular aging.",cat:"all",variants:[{strength:"20mg",price:40}]},
  {id:"motsc10",name:"MOTS-C",desc:"A small signaling molecule made by the mitochondria. Studied in research for metabolism, insulin sensitivity, and exercise capacity.",cat:"all",variants:[{strength:"10mg",price:30},{strength:"40mg",price:80}]},
  {id:"nad500",name:"NAD+",desc:"A coenzyme found in every cell that helps turn food into energy and supports cell repair. Studied in research for energy, aging, and cell maintenance.",cat:"all",variants:[{strength:"500mg",price:45},{strength:"1000mg",price:60}]},
  {id:"amino1mq50",name:"5-Amino-1MQ",desc:"Studied in research for how it blocks an enzyme called NNMT, which is linked to fat storage and cellular energy.",cat:"all",variants:[{strength:"10mg",price:25},{strength:"50mg",price:80}]},
  {id:"lcarn500",name:"L-Carnitine",desc:"A compound your body makes that helps move fats into cells to be used for energy. Studied in research for energy, metabolism, and exercise recovery.",cat:"all",variants:[{strength:"500mg",price:70}]},
  {id:"cjcdac5",name:"CJC-DAC",desc:"A long-acting growth hormone–releasing compound. Studied in research for how it raises growth hormone and IGF-1 levels over several days.",cat:"all",variants:[{strength:"5mg",price:55}]},
  {id:"cjcnodac5",name:"CJC no DAC",desc:"A short-acting growth hormone–releasing compound, also called Mod GRF 1-29. Studied in research for brief pulses of growth hormone release.",cat:"all",variants:[{strength:"5mg",price:30},{strength:"10mg",price:60}]},
  {id:"ipam10",name:"Ipamorelin",desc:"A growth hormone secretagogue that works through ghrelin receptors. Studied in research for growth hormone release with little effect on cortisol or appetite.",cat:"all",variants:[{strength:"10mg",price:60}]},
  {id:"cjcip55",name:"CJC/IPA",desc:"A pairing of CJC-1295 and Ipamorelin, which trigger growth hormone release through two different pathways. Studied in research for growth hormone signaling.",cat:"all",variants:[{strength:"5/5",price:55}]},
  {id:"tesa10",name:"Tesamorelin",desc:"A growth hormone–releasing hormone (GHRH) analog. Studied in research for how it signals the pituitary gland to release growth hormone and affects fat metabolism.",cat:"all",variants:[{strength:"10mg",price:60},{strength:"20mg",price:110}]},
  {id:"elora5",name:"ELORA",desc:"Eloralintide, a selective amylin receptor agonist. Studied in research for appetite, fullness, and weight signaling.",cat:"all",variants:[{strength:"5mg",price:85}]},
  {id:"pnc27",name:"PNC 27",desc:"A lab-made compound studied in cell research for how it binds a protein called HDM-2 found on the surface of certain cancer cells.",cat:"all",variants:[{strength:"10mg",price:120}]},
  {id:"aod5",name:"AOD-9604",desc:"A modified fragment of human growth hormone. Studied in research for fat metabolism and body composition.",cat:"all",variants:[{strength:"5mg",price:30},{strength:"10mg",price:60}]},
  {id:"mk677",name:"MK-677",desc:"A compound that mimics the hunger hormone ghrelin to raise growth hormone and IGF-1. Studied in research for muscle, sleep, appetite, and bone health.",cat:"all",variants:[{strength:"100ct",price:140},{strength:"50ct",price:75}]},
  {id:"igflr3",name:"IGF-LR3",desc:"A modified form of IGF-1 designed to stay active longer. Studied in research for cell growth, muscle, and tissue recovery.",cat:"all",variants:[{strength:"1mg",price:50}]},
  {id:"oxy2",name:"Oxytocin Ace",desc:"Oxytocin acetate, a hormone involved in bonding, stress, and inflammation. Studied in research for social behavior and stress response.",cat:"all",variants:[{strength:"2mg",price:25}]},
  {id:"semax",name:"NA Semax Kit",desc:"N-Acetyl Semax, derived from a fragment of the hormone ACTH. Studied in research for focus, memory, and brain protection. The acetyl change is meant to make it last longer.",cat:"all",variants:[{strength:"30mg",price:80}]},
  {id:"selank",name:"NA Selank Kit",desc:"N-Acetyl Selank, a lab-made version of tuftsin, a natural immune-system compound. Studied in research for stress response, focus and memory, and immune function.",cat:"all",variants:[{strength:"30mg",price:80}]},
  {id:"pt14110",name:"PT-141",desc:"A compound that acts on melanocortin receptors in the brain. Studied in research for desire and arousal pathways.",cat:"all",variants:[{strength:"10mg",price:30}]},
  {id:"pinealon10",name:"Pinealon",desc:"A short compound studied in research for brain-cell protection, memory, and antioxidant defense.",cat:"all",variants:[{strength:"20mg",price:60}]},
  {id:"epith50",name:"Epithalon",desc:"A compound modeled on a natural extract from the pineal gland. Studied in research for telomerase activity, sleep rhythm, and cellular aging.",cat:"all",variants:[{strength:"50mg",price:90}]},
  {id:"dsip",name:"DSIP",desc:"Delta sleep-inducing compound, a short chain of nine amino acids. Studied in research for sleep, stress response, and pain signaling.",cat:"all",variants:[{strength:"5mg",price:25},{strength:"10mg",price:60},{strength:"15mg",price:80}]},
  {id:"kiss10",name:"Kisspeptin",desc:"A natural hormone that acts as a master switch for the reproductive system. Studied in research for hormone signaling, fertility, and puberty.",cat:"all",variants:[{strength:"10mg",price:40}]},
  {id:"mt1",name:"Melanotan 1 (MT-1)",desc:"A lab-made version of the hormone alpha-MSH. Studied in research for how it stimulates melanin (skin pigment) production.",cat:"all",variants:[{strength:"10mg",price:35}]},
  {id:"mt2",name:"Melanotan 2 (MT-2)",desc:"A lab-made compound that acts on melanocortin receptors. Studied in research for skin pigmentation, sexual function, and appetite.",cat:"all",variants:[{strength:"10mg",price:35}]},
  {id:"s",name:"Regulator 1",desc:"A research compound that mimics the gut hormone GLP-1. Studied for blood sugar, appetite, and weight regulation.",cat:"regulators",variants:[{strength:"10mg",price:75},{strength:"15mg",price:100},{strength:"20mg",price:150}]},
  {id:"r",name:"Regulator 3",desc:"A research compound that mimics three gut and metabolic hormones at once: GLP-1, GIP, and glucagon. Studied for weight, blood sugar, and liver and heart health.",cat:"regulators",variants:[{strength:"15mg",price:100},{strength:"20mg",price:150},{strength:"30mg",price:200},{strength:"40mg",price:250}]},
  {id:"t",name:"Regulator 2",desc:"A research compound that mimics two natural gut hormones. Studied for blood sugar control, appetite, and weight regulation.",cat:"regulators",variants:[{strength:"15mg",price:75},{strength:"20mg",price:100},{strength:"30mg",price:125},{strength:"40mg",price:150},{strength:"60mg",price:200}]},
  {id:"glut1500",name:"Glutathione",desc:"A natural antioxidant your body makes. Studied in research for protecting cells from damage, liver support, and immune function.",cat:"detox",variants:[{strength:"1200mg",price:60}]},
  {id:"slupp332",name:"SLU-PP-332",desc:"Studied as an \"exercise mimetic\" that activates estrogen-related receptors. Researched for metabolism, fat burning, and muscle endurance.",cat:"tabs",variants:[{strength:"100ct",price:190},{strength:"50ct",price:115}]},
  {id:"teso",name:"Tesofensine",desc:"A compound that raises serotonin, norepinephrine, and dopamine levels. Studied in research for appetite and weight management.",cat:"tabs",variants:[{strength:"100ct",price:240},{strength:"50ct",price:155}]},
  {id:"aminoTab",name:"5-Amino-1MQ tab",desc:"Studied in research for how it blocks an enzyme called NNMT, which is linked to fat storage and cellular energy. Tablet form.",cat:"tabs",variants:[{strength:"50ct",price:90}]},
  {id:"hospira30",name:"Hospira Bac Water",desc:"Sterile bacteriostatic water, used in the lab to dilute and reconstitute freeze-dried research materials.",cat:"supplies",variants:[{strength:"30mL",price:20}]},
  {id:"kitfull",name:"Research Supplies",desc:"A bundle of supplies for handling and preparing research materials.",cat:"kits",variants:[{strength:"kit",price:35}]},
];

/* Inventory helpers (shared) */
// BPC/TB used to be two separate items; these keep their existing inventory records and image files working.
const INV_LEGACY={"bpctb__5mg-5mg":"bpctb55__5mg-5mg","bpctb__10mg-10mg":"bpctb1010__10-10"};
function invKey(id,strength){const k=String(id)+"__"+String(strength).replace(/[^A-Za-z0-9]+/g,"-");return INV_LEGACY[k]||k;}
const INV_META={};
ITEMS.forEach(it=>it.variants.forEach(v=>{INV_META[invKey(it.id,v.strength)]={itemId:it.id,name:it.name,strength:v.strength};}));

function imgFor(item,variant){return "images/"+invKey(item.id,variant.strength).toLowerCase()+".webp";}
