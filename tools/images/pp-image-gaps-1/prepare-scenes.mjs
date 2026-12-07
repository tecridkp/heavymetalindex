import fs from 'node:fs';
const s=JSON.parse(fs.readFileSync('data/design/pp-image-gaps-1/queue.json','utf8'));
const exact={
'non-soy-protein-source':['Small ceramic dishes of generic pale protein powders beside plain unmarked closed powder containers. No soybeans or ingredient labels.','Small dishes of pale protein powders beside plain containers.'],
'infant-cereal':['Small ceramic bowl of fine dry infant cereal flakes beside a small bowl of soft prepared porridge and a plain spoon.','Dry cereal flakes and prepared porridge in small bowls beside a spoon.'],
'infant-clothing':['Neatly folded plain infant cotton onesies and soft pajamas in cream and muted burgundy, an empty small outerwear jacket behind; no child or mannequin.','Folded plain infant onesies, pajamas and a small jacket.'],
'infant-food-storage-items':['Empty clear milk storage containers with plain lids and two plain translucent milk storage bags, no volume graduations or writing.','Empty clear containers and plain translucent storage bags.'],
'infant-juice':['Small plain glass of pale fruit juice beside a small capped unmarked juice bottle and a soft folded cloth. No fruit garnish or composition cue.','A small glass of juice beside an unmarked bottle.'],
'infant-solid-foods-mixed':['A small ceramic bowl of soft cooked grain and finely diced vegetables, a plain child-size spoon and a small empty bowl.','A small bowl of soft grains and diced vegetables beside a spoon.'],
'mixed-meals-non-rice':['A small ceramic bowl of soft cooked pasta and diced vegetables with a small plain spoon; no rice.','A small bowl of cooked pasta and diced vegetables.'],
'mixed-meals-rice-containing':['A small ceramic bowl of cooked rice and finely diced vegetables with a small plain spoon.','A small bowl of cooked rice and diced vegetables.'],
'nutritional-beverage-child':['A small clear glass of opaque pale nutritional beverage beside a plain closed beverage carton without any markings, a small empty cup behind.','A glass of pale beverage beside a plain carton and small cup.'],
'pacifiers-and-sucking-teething-aids':['Two plain silicone pacifiers and a simple muted cream teething ring on a dark ceramic tray. No motifs or lettering.','Plain silicone pacifiers and a teething ring on a tray.'],
'teething-and-snacks-non-rice':['Small plain oat-based teething biscuits and soft dissolvable oat snack pieces in a small ceramic bowl, one biscuit resting on the surface. No packaging or rice.','Small teething biscuits and cereal snack pieces in a ceramic bowl.'],
'teething-and-snacks-rice-based':['Small plain rice teething wafers and puffed rice snack pieces in a ceramic bowl, one light wafer resting on the surface. No packaging.','Light teething wafers and puffed cereal snack pieces in a bowl.'],
 'teething-toys-teethers':['Three simple silicone teething rings with gently textured surfaces in muted earth tones, empty and without lettering.','Simple textured silicone teething rings.'],
 'toy-pacifiers':['Two oversized plain toy pacifiers for dolls, matte plastic shields and solid rubber teat shapes, with a plain small toy storage box behind. No dolls or faces.','Plain toy pacifiers beside a small unmarked box.'],
 'toys-stroller-carriage':['A simple stroller attachment bar with soft fabric rings and geometric hanging toys, detached and resting on the work surface. No faces or animal characters.','A stroller toy bar with fabric rings and geometric hanging toys.']
};
for(const x of s.queue){
 if(x.priority!==0 || x.status==='done')continue;
 let pair=exact[x.slug];
 if(!pair&&x.slug.startsWith('infant-formula')||!pair&&x.slug==='ready-to-feed-formula'){
  if(/liquid|rtf|stage1|ready-to-feed/.test(x.slug))pair=['A plain sealed bottle of opaque pale infant formula beside a small clear glass of generic pale liquid and an empty unmarked feeding bottle. No graduations, ingredients, formula-making instructions or composition cues.','Plain bottles and a small glass of pale formula liquid.'];
  else pair=['An open plain unmarked formula container holding fine pale powder, a simple scoop of powder and a shallow ceramic dish of powder. Keep prepared formula generic, no ingredient garnish or composition cues.','An open unmarked container of pale powder beside a scoop and dish.'];
 }
 if(!pair&&x.slug.startsWith('infant-porridges'))pair=['A small ceramic bowl of smooth soft pale infant porridge, a little on a plain feeding spoon and a folded cloth. Generic appearance without ingredient garnishes or composition cues.','A small bowl of pale porridge beside a feeding spoon.'];
 if(!pair&&x.slug==='infant-food-powder')pair=['Fine pale infant food powder in a plain shallow bowl, a small scoop and an open unmarked container. No ingredient garnish or composition cues.','A bowl of pale food powder beside a scoop and plain container.'];
 if(!pair&&x.slug.startsWith('infant-food')){
  const tone=/vegetable/.test(x.slug)?'muted green and orange':/fruit/.test(x.slug)?'muted golden and pale peach':'pale cream and muted warm beige';
  pair=[`Two small ceramic bowls of smooth generic infant puree in ${tone}, a small feeding spoon and one plain closed baby food jar. Generic puree appearance cannot establish its ingredients; no ingredient garnish, whole raw ingredients or species cues.`,`Small bowls of smooth puree beside a feeding spoon and plain jar.`];
 }
 if(!pair)throw Error('Missing infant scene: '+x.slug);
 [x.scene,x.alt]=pair;
}
fs.writeFileSync('data/design/pp-image-gaps-1/queue.json',JSON.stringify(s,null,2)+'\n');
console.log('Infant scenes prepared:',s.queue.filter(x=>x.scene&&x.status==='pending').length);
