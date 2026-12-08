const patterns = [
{id:"daisy",name:"Classic Daisy",emoji:"🌼",level:"Beginner",time:"25–35 min",category:"Classic",desc:"A cheerful five-to-eight petal flower with a bright centre. A lovely first project for practising even loops.",materials:["White seed beads for petals","Yellow seed beads for the centre","Green craft wire (0.3–0.4 mm)","Green floral tape","Wire cutters and round-nose pliers"],steps:["Cut a comfortable length of wire, around 55–65 cm. Slide 10–14 white beads to the middle and form a loop; twist the two wire ends together 2–3 times to secure the petal.","Make 5–7 more loops along the same wire, keeping each petal similar in size. Leave a small space between loops so the flower can open naturally.","Thread 5–7 yellow beads onto a short separate wire. Form a small circle and twist the ends underneath to create the centre.","Arrange the petal loops in a circle around the centre. Twist the wires together firmly below the flower head.","Add a green leaf if desired, then wrap the stem with floral tape from just below the flower head to the bottom."],note:"Keep the petal loops consistent. If the flower looks uneven, gently reshape each loop before tightening the stem.",finish:"Fan the petals outward slightly and press the yellow centre forward. Make a few daisies in different sizes for a small bouquet."},
{id:"rose",name:"Classic Rose",emoji:"🌹",level:"Intermediate",time:"60–90 min",category:"Garden",desc:"Layered curved petals create the familiar full rose silhouette. Best made in graduated petal sizes.",materials:["Pink, red or cream seed beads","0.3 mm beading wire","Green floral tape","Green beads for leaves","Wire cutters and round-nose pliers"],steps:["Create a small central bud by threading beads onto wire and shaping a tight loop. Twist the base securely.","Make 3 small inner petals using a short bead row. Curve each petal gently around the bud and secure at the base.","Make 5 medium petals and 5–7 larger outer petals. Use progressively longer bead rows so the flower expands outward.","Arrange the petals around the bud, overlapping each new layer slightly. Twist all wire tails together beneath the bloom.","Form two or three pointed leaves with green beads, attach them below the flower head and wrap the stem."],note:"Build the rose in layers. The inner petals should be tighter and more upright; the outer petals should open outward.",finish:"Curl the outer petal edges gently with your fingers or round-nose pliers for a softer, more natural rose."},
{id:"tulip",name:"Tulip",emoji:"🌷",level:"Beginner",time:"35–45 min",category:"Classic",desc:"A clean cup-shaped bloom made from six pointed petals gathered around a compact centre.",materials:["Pink, red, yellow or purple beads","0.3–0.4 mm wire","Green beads for leaves","Floral tape and wire cutters"],steps:["Cut six equal lengths of wire. Make a pointed petal on each by threading a centre row of beads and returning the wire through the row to form a tapered oval.","Shape each petal into a shallow cup. Keep three petals slightly narrower for the inner layer.","Arrange three inner petals around the centre and twist their bases together. Place the remaining three petals between the first petals.","Secure all wire ends below the flower head and shape the bloom into a closed cup.","Make two long pointed leaves with green beads, attach to the stem and wrap neatly with floral tape."],note:"Tulips look best when the petals meet near the top. Avoid spreading the flower head too widely.",finish:"Use a single colour for a classic tulip or alternate two shades for a soft gradient."},
{id:"sunflower",name:"Sunflower",emoji:"🌻",level:"Beginner",time:"40–55 min",category:"Garden",desc:"A bold golden bloom with a dark textured centre and long, narrow petals.",materials:["Yellow and golden seed beads","Brown or black beads for centre","0.4 mm wire","Green floral tape and leaf beads","Wire cutters"],steps:["Create a circular centre by threading brown beads onto wire and shaping a flat spiral or compact beaded ring.","Make 12–16 narrow yellow petal loops around the centre. Each loop should be longer than a daisy petal.","Add a second, slightly offset ring of petals if you want a fuller sunflower.","Twist the petal wires together behind the centre. Check that the petals radiate evenly around the bloom.","Attach two green leaves and wrap the stem securely."],note:"A dark centre gives the sunflower contrast. Mix two shades of yellow for depth.",finish:"Bend the petals slightly forward and keep the centre relatively flat for a recognisable sunflower shape."},
{id:"cherry",name:"Cherry Blossom",emoji:"🌸",level:"Beginner",time:"30–40 min",category:"Wildflower",desc:"Delicate five-petal blossoms in soft pink, blush and ivory, perfect for branches.",materials:["Blush pink and ivory seed beads","Small gold or yellow centre beads","Fine 0.25–0.3 mm wire","Brown floral tape or wrapped branch wire"],steps:["Cut five short wires for each blossom. Thread 5–7 pink beads on each and form a small rounded loop petal.","Gather the five petals in a circle, overlapping their bases slightly. Twist the wires together.","Add 1–3 yellow centre beads on a short wire and secure through the middle of the blossom.","Make several blossoms, varying the bead colours between blush and ivory.","Attach blossoms in small clusters along a thicker brown-wrapped branch wire."],note:"Small blossoms look most convincing in clusters. Make at least five flowers before arranging the branch.",finish:"Mix pink and ivory flowers and leave some branch sections visible for a light, airy look."},
{id:"lavender",name:"Lavender Sprig",emoji:"🪻",level:"Beginner",time:"35–50 min",category:"Wildflower",desc:"Tiny bead clusters arranged along a slender stem to create a graceful lavender spike.",materials:["Purple and lilac seed beads","Green beads or green floral tape","0.3 mm wire","Floral tape and cutters"],steps:["Cut a long wire for the main stem and a second wire for the flower clusters.","Make tiny loops of 3–5 purple beads, twisting each loop close to its base. Create 12–18 loops.","Attach the loops in staggered pairs along the upper part of the main stem, keeping the top narrow and the lower section fuller.","Add a few green bead leaves near the lower stem.","Wrap the stem with green floral tape, covering all wire joins."],note:"Keep each cluster small. The flower should taper naturally toward its tip.",finish:"Use two or three purple shades and alternate them for a more dimensional sprig."},
{id:"lily",name:"Calla Lily",emoji:"💮",level:"Intermediate",time:"50–70 min",category:"Statement",desc:"A sculptural funnel-shaped bloom formed from one large curved petal around a central spadix.",materials:["White or cream beads","Yellow beads for spadix","0.3–0.4 mm wire","Green tape and leaf beads"],steps:["Create a long pointed petal using a central bead row and several curved rows around it. Leave enough wire at the base for assembly.","Bend the petal into a shallow funnel, curling one side inward and allowing the opposite side to flare.","Thread yellow beads onto a short wire to form the central spadix. Secure it upright inside the funnel.","Wrap the petal base around the spadix and twist the wires together to hold the calla shape.","Attach a long green leaf and wrap the stem."],note:"The distinctive calla shape comes from the curl. Shape slowly and symmetrically rather than forcing the wire.",finish:"A white bloom with a warm yellow centre is classic; try deep purple beads for a dramatic variation."},
{id:"orchid",name:"Phalaenopsis Orchid",emoji:"🌺",level:"Advanced",time:"90–120 min",category:"Statement",desc:"A detailed tropical flower with broad side petals, upper petals and a contrasting lip.",materials:["White, magenta or purple beads","Accent colour beads for the lip","Fine beading wire","Green stem wire and floral tape"],steps:["Make two broad side petals using a central axis and curved bead rows. Shape them slightly outward.","Create two upper petals, a smaller top sepal and a lower lip petal in a contrasting colour.","Build the flower centre with a small cluster of accent beads and secure it to the lip petal.","Arrange the side petals and upper pieces around the centre, twisting each wire firmly at the back.","Attach the bloom to a thicker stem wire. Repeat for a spray and wrap the stem."],note:"Work slowly and compare the left and right petals as you go. Orchids are defined by their balanced, layered structure.",finish:"Use a contrasting lip colour and add several buds along the stem for a more complete orchid spray."},
{id:"forget",name:"Forget-Me-Not",emoji:"🩵",level:"Beginner",time:"20–30 min",category:"Wildflower",desc:"Tiny sky-blue five-petal flowers with a small yellow centre, ideal for delicate clusters.",materials:["Sky-blue seed beads","Tiny yellow centre beads","Fine 0.25–0.3 mm wire","Green thread or floral tape"],steps:["Make five small loops using 3–4 blue beads per loop.","Gather the loops evenly into a five-petal flower and twist the bases together.","Place one yellow bead at the centre on a short wire and secure it through the flower head.","Repeat to make a cluster of 5–9 blossoms.","Join the flower wires into a fine stem and wrap with green thread."],note:"Use small beads and compact loops. Oversized petals can make this tiny flower lose its delicate look.",finish:"Group several blossoms close together and add a few small green leaves beneath the cluster."},
{id:"poppy",name:"Poppy",emoji:"🌺",level:"Intermediate",time:"45–60 min",category:"Garden",desc:"Open, lightly ruffled petals surrounding a dark bead centre and fine stamens.",materials:["Red or coral beads","Black seed beads","0.3 mm wire","Green floral tape and cutters"],steps:["Make four broad rounded petals with red beads. Shape each petal with a slight wave along its outer edge.","Create a dark centre using a tight cluster of black beads on short wire loops.","Arrange the petals around the centre with small gaps between them so the bloom remains open.","Twist all wires together below the flower head and reinforce with a thicker stem wire.","Wrap the stem and add a simple green sepal or leaf if desired."],note:"Poppies are open flowers. Do not overlap the petals too tightly; let the dark centre remain visible.",finish:"Gently ripple the petal edges and angle the petals in slightly different directions."},
{id:"peony",name:"Peony",emoji:"🌷",level:"Advanced",time:"100–140 min",category:"Statement",desc:"A lush, rounded flower made from many overlapping petals in several sizes.",materials:["Blush, pink and cream beads","0.3 mm beading wire","Green stem wire","Floral tape and cutters"],steps:["Make 5 small inner petals and curve them tightly around a small central bead cluster.","Make 8–10 medium petals with wider bead rows. Attach around the inner layer, overlapping the joins.","Create 10–14 larger outer petals. Shape the edges softly and arrange them to build a rounded silhouette.","Gather all wires into a sturdy stem and secure the flower head with additional wrapping wire.","Add leaves and wrap the stem with floral tape."],note:"A peony uses many components. Lay out the petals by size before assembly so the layers stay organised.",finish:"Blend two or three related shades rather than using one flat colour. Slightly ruffled outer petals add volume."},
{id:"dahlia",name:"Dahlia",emoji:"🌼",level:"Advanced",time:"90–120 min",category:"Statement",desc:"A geometric, many-layered bloom made from repeated pointed petals radiating from the centre.",materials:["Two or three shades of seed beads","0.3 mm wire","Green stem wire","Wire cutters and floral tape"],steps:["Make a compact beaded centre from a small cluster of dark or contrasting beads.","Create 8 short pointed petals for the inner ring using a tapered marquise shape.","Make 12 medium pointed petals and attach them around the inner ring, offsetting each one.","Add 12–16 longer outer petals. Angle them outward and keep the spacing even.","Secure the flower head to a thicker stem wire, add leaves and wrap the stem."],note:"Dahlias rely on repetition. Make petals in batches and keep their lengths consistent within each ring.",finish:"Alternate bead shades by ring to emphasise the layered geometry of the flower."},
{id:"jasmine",name:"Jasmine",emoji:"🤍",level:"Beginner",time:"25–35 min",category:"Classic",desc:"A small white star-shaped bloom with five or six neat petals and a pale centre.",materials:["White or ivory seed beads","Pale yellow beads","Fine beading wire","Green floral tape"],steps:["Make five or six narrow petal loops using 5–7 white beads per loop.","Gather the loops around a tiny pale-yellow centre bead cluster.","Twist the wires together directly below the bloom, keeping the flower head flat and star-shaped.","Repeat for several flowers and join them onto a branching stem.","Wrap the stem and add small green leaves."],note:"Keep the petals narrow and evenly spaced. Jasmine flowers are delicate rather than full.",finish:"Make several small blooms on one branch and add a few unopened bead buds."},
{id:"cosmos",name:"Cosmos",emoji:"🌼",level:"Intermediate",time:"40–55 min",category:"Wildflower",desc:"A light, open flower with eight long petals and a golden button centre.",materials:["Pink, white or magenta beads","Yellow and brown centre beads","0.3 mm wire","Green tape"],steps:["Make eight long, narrow petals using loop or pointed-petal construction.","Create a small raised centre from yellow beads, adding a few darker beads around the base.","Arrange the petals evenly around the centre, leaving space between them.","Twist the wires together and reinforce the stem.","Add finely shaped leaves and wrap the stem."],note:"Cosmos petals are spaced apart and slightly elongated. Avoid making the flower too dense.",finish:"Use a dark pink outer bead at the tip of each petal for a subtle two-tone effect."},
{id:"buttercup",name:"Buttercup",emoji:"🌼",level:"Beginner",time:"25–35 min",category:"Wildflower",desc:"A bright yellow, simple five-petal flower that works beautifully in miniature bouquets.",materials:["Yellow seed beads","Small golden centre beads","Fine craft wire","Green floral tape"],steps:["Create five rounded yellow bead loops of equal size.","Bring the five loops together in a flat circle and twist the wire bases underneath.","Add a small gold bead cluster to the centre and secure it from the back.","Twist the flower wires around a green stem wire.","Wrap the stem and attach one or two narrow leaves."],note:"A buttercup is simple and bright. Use a consistent bead count in every petal for a tidy finish.",finish:"Make a group of small buttercups with slightly varied stem heights for a natural arrangement."},
{id:"lotus",name:"Lotus",emoji:"🪷",level:"Advanced",time:"90–120 min",category:"Statement",desc:"A layered water flower with pointed inner petals and broad outer petals opening into a cup.",materials:["Pink or white seed beads","Yellow beads for centre","0.3 mm wire","Green beads and stem wire"],steps:["Make 6 narrow pointed inner petals and curve them upward around the centre.","Create 8 medium petals and attach around the inner ring, opening them slightly outward.","Make 8 broad outer petals and arrange them as the base of the flower cup.","Build a raised centre from yellow beads and secure it inside the layered petals.","Attach a sturdy stem and optional flat green leaf; wrap all wire joins neatly."],note:"Keep the inner petals upright and the outer petals open. This contrast creates the lotus profile.",finish:"A pink-to-white colour gradient gives the bloom a soft, layered appearance."}
];

const grid=document.getElementById("patternGrid"), search=document.getElementById("searchInput");
let level="All", category="All";
const levelOrder={Beginner:1,Intermediate:2,Advanced:3};
function render(){
 let q=search.value.trim().toLowerCase(), sort=document.getElementById("sortSelect").value;
 let list=patterns.filter(p=>(level==="All"||p.level===level)&&(category==="All"||p.category===category)&&(!q||(p.name+" "+p.desc+" "+p.category+" "+p.level).toLowerCase().includes(q)));
 if(sort==="az")list.sort((a,b)=>a.name.localeCompare(b.name));
 if(sort==="level")list.sort((a,b)=>levelOrder[a.level]-levelOrder[b.level]);
 grid.innerHTML=list.map((p,i)=>`<article class="pattern-card" data-id="${p.id}" tabindex="0" role="button" aria-label="Open ${p.name} pattern"><div class="card-art"><span class="card-number">${String(patterns.indexOf(p)+1).padStart(2,"0")}</span><span class="card-level">${p.level.toUpperCase()}</span><span class="flower-icon">${p.emoji}</span></div><div class="card-info"><h3>${p.name}</h3><p>${p.desc.split(".")[0]}.</p><div class="card-bottom"><span>${p.time} &nbsp;·&nbsp; ${p.category}</span><b>↗</b></div></div></article>`).join("");
 document.getElementById("emptyState").hidden=list.length>0;
 document.getElementById("resultLabel").textContent=`Showing ${list.length} of ${patterns.length} patterns`;
 document.getElementById("totalCount").textContent=patterns.length;
 grid.querySelectorAll(".pattern-card").forEach(card=>{card.addEventListener("click",()=>openPattern(card.dataset.id));card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openPattern(card.dataset.id)}})});
}
function openPattern(id){
 const p=patterns.find(x=>x.id===id);if(!p)return;
 document.getElementById("modalTitle").textContent=p.name;
 document.getElementById("modalArt").textContent=p.emoji;
 document.getElementById("modalCategory").textContent=p.category.toUpperCase()+" FLOWER";
 document.getElementById("modalDescription").textContent=p.desc;
 document.getElementById("modalLevel").textContent=p.level;
 document.getElementById("modalTime").textContent="Approx. "+p.time;
 document.getElementById("materialsList").innerHTML=p.materials.map(x=>`<li>${x}</li>`).join("");
 document.getElementById("stepsList").innerHTML=p.steps.map(x=>`<li>${x}</li>`).join("");
 document.getElementById("makerNote").textContent=p.note;
 document.getElementById("finishNote").textContent=p.finish;
 renderBeadChart(p);
 const modal=document.getElementById("patternModal");modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";document.getElementById("modalClose").focus();
}

function renderBeadChart(p) {
 const colors = {
  daisy:"#fffdf0", rose:"#d94b78", tulip:"#e77a9b",
  sunflower:"#f2b632", cherry:"#f5b4c9", lavender:"#9274bb",
  lily:"#fff8e8", orchid:"#bd70b5", forget:"#83c9e8",
  poppy:"#e34b45", peony:"#e99ab7", dahlia:"#c85c91",
  jasmine:"#fffdf5", cosmos:"#df83ae", buttercup:"#f4d32e",
  lotus:"#ee91b6"
 };
 const counts = {
  daisy:8, rose:12, tulip:6, sunflower:16, cherry:5,
  lavender:7, lily:6, orchid:6, forget:5, poppy:4,
  peony:14, dahlia:16, jasmine:6, cosmos:8,
  buttercup:5, lotus:16
 };

 const petalColor = colors[p.id] || "#e99ab7";
 const centerColor = ["rose","poppy","sunflower","dahlia"].includes(p.id) ? "#8b542d" : "#e8bd45";
 const total = counts[p.id] || 6;
 const cx=220, cy=150;
 let beads = "";

 function bead(x,y,color,r=7) {
  return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}" stroke="#65594e" stroke-width="1.2"/>`;
 }

 // Individual beads arranged in radial petal rows.
 for(let i=0;i<total;i++){
  const angle=(Math.PI*2*i/total)-Math.PI/2;
  const ux=Math.cos(angle), uy=Math.sin(angle);
  const px=-uy, py=ux;
  const rows=[3,4,5,4];

  rows.forEach((n,row)=>{
   const distance=39+row*19;
   for(let j=0;j<n;j++){
    const offset=(j-(n-1)/2)*9;
    const x=cx+ux*distance+px*offset;
    const y=cy+uy*distance+py*offset;
    beads+=bead(x,y,petalColor,5.8);
   }
  });
 }

 // Flower centre beads.
 for(let i=0;i<9;i++){
  const a=(Math.PI*2*i/9);
  beads+=bead(cx+Math.cos(a)*11,cy+Math.sin(a)*11,centerColor,6);
 }
 beads+=bead(cx,cy,centerColor,7);

 // Stem and two bead leaves.
 const stem=`<path d="M220 240 L220 335" stroke="#66845d" stroke-width="5" stroke-linecap="round"/>
 <path d="M218 290 Q170 250 145 275 Q175 310 218 290" fill="#a3bd82" stroke="#66845d" stroke-width="2"/>
 <path d="M222 315 Q265 275 292 295 Q267 330 222 315" fill="#a3bd82" stroke="#66845d" stroke-width="2"/>`;

 const legend=`
 <div class="bead-legend">
  <span><i style="background:${petalColor}"></i> Petal beads</span>
  <span><i style="background:${centerColor}"></i> Centre beads</span>
  <span><i style="background:#a3bd82"></i> Leaf and stem</span>
 </div>`;

 const panel=document.getElementById("visualPatternPanel");
 panel.innerHTML=`
  <div class="visual-chart-heading">
   <div><span class="chart-kicker">VISUAL BEADWORK PATTERN</span>
   <h3>${p.name} · Bead Placement</h3>
   <p>Top-view arrangement of individual beads</p></div>
   <span class="chart-badge">PATTERN CHART</span>
  </div>
  <div class="bead-chart">
   <svg viewBox="0 0 440 360" role="img" aria-label="Visual bead placement chart for ${p.name}">
    <defs><pattern id="chartGrid" width="20" height="20" patternUnits="userSpaceOnUse">
     <path d="M20 0H0V20" fill="none" stroke="#e9e2d6" stroke-width=".7"/>
    </pattern></defs>
    <rect width="440" height="360" rx="12" fill="#fffdf8"/>
    <rect width="440" height="360" rx="12" fill="url(#chartGrid)"/>
    ${stem}
    ${beads}
   </svg>
  </div>
  ${legend}
  <div class="chart-information">
   <div><strong>${total}</strong><span>Petal sections</span></div>
   <div><strong>${total*16+9}</strong><span>Illustrated flower-head beads</span></div>
   <div><strong>3</strong><span>Color groups</span></div>
  </div>
  <p class="chart-disclaimer">This is a visual arrangement guide. Exact bead counts, wire paths and construction rows still need to be specified for a fully reproducible pattern.</p>
 `;
}

function closeModal(){const m=document.getElementById("patternModal");m.classList.remove("open");m.setAttribute("aria-hidden","true");document.body.style.overflow=""}
search.addEventListener("input",render);
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");level=b.dataset.level;render()}));
document.querySelectorAll(".chip").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".chip").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");category=b.dataset.category;render()}));
document.getElementById("sortSelect").addEventListener("change",render);
document.getElementById("resetFilters").addEventListener("click",()=>{search.value="";level="All";category="All";document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.level==="All"));document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("selected",x.dataset.category==="All"));render()});
document.getElementById("beginnerLink").addEventListener("click",e=>{e.preventDefault();level="Beginner";document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.level==="Beginner"));document.getElementById("patterns").scrollIntoView({behavior:"smooth"});render()});
document.getElementById("modalClose").addEventListener("click",closeModal);
document.getElementById("patternModal").addEventListener("click",e=>{if(e.target.id==="patternModal")closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
document.getElementById("printPattern").addEventListener("click",()=>window.print());
render();