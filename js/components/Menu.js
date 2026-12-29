document.getElementById("menu-slot").outerHTML = `<div id="menu"><h2>Coffee menu</h2></div>`;

let i=0;
for(const [group,list] of Object.entries(MENU)){
  let h=`<h3>${group}</h3>`;
  for(const [n,p,d] of list) h+=`<div class="item"><div><b>${n}</b><small>${d}</small></div><span>₹${p}</span><button data-i="${i++}" data-d="1" aria-label="Add ${n}">Add</button></div>`;
  $("menu").insertAdjacentHTML("beforeend",h);
}
