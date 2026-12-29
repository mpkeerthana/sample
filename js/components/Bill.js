document.getElementById("bill-slot").outerHTML = `
<aside id="bill">
    <h2>Your bill</h2>
    <div id="lines"></div>
    <div class="row"><span>Subtotal</span><b id="sub"></b></div>
    <div class="row"><span>GST (5%)</span><b id="gst"></b></div>
    <div class="row total"><span>Total</span><span id="tot"></span></div>
    <input type="text" id="name" placeholder="Customer name (optional)" aria-label="Customer name">
    <fieldset id="pay"><legend>Payment method</legend>
      <label><input type="radio" name="pay" value="Cash" checked> Cash</label>
      <label><input type="radio" name="pay" value="UPI"> UPI (GPay, PhonePe, Paytm)</label>
      <label><input type="radio" name="pay" value="Card"> Debit or credit card</label>
    </fieldset>
    <button class="btn" id="paid" disabled>Mark as paid</button>
    <button class="btn" id="pdf" disabled>Download PDF bill</button>
    <button class="btn" id="new">Start new bill</button>
    <p id="msg" role="status"></p>
  </aside>
`;

function totals(){
  const sub=items.reduce((s,x,k)=>s+x[1]*cart[k],0), gst=Math.round(sub*5)/100;
  return {sub,gst,tot:sub+gst};
}
function render(){
  const h=items.map(([n,p],k)=>cart[k]?`<div class="row qty"><span>${n}</span><button data-i="${k}" data-d="-1" aria-label="Remove one ${n}">−</button>${cart[k]}<button data-i="${k}" data-d="1" aria-label="Add one ${n}">+</button><b>${money(p*cart[k])}</b></div>`:"").join("");
  $("lines").innerHTML=h||"<p>No coffee yet. Add a cup from the menu.</p>";
  const t=totals();
  $("sub").textContent=money(t.sub);$("gst").textContent=money(t.gst);$("tot").textContent=money(t.tot);
  $("paid").disabled=!t.sub||paid;
  $("pdf").disabled=!paid;
}
function unpay(){paid=false;$("msg").textContent="";render()}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-i]");
  if(!b)return;
  const k=+b.dataset.i;
  cart[k]=Math.max(0,cart[k]+ +b.dataset.d);
  unpay();
});
$("pay").onchange=$("name").oninput=unpay;
$("paid").onclick=()=>{
  paid=true;billNo="BT-"+Date.now().toString().slice(-8);
  render();
  $("msg").textContent="Payment recorded. Your bill is ready to download.";
};
$("new").onclick=()=>{cart.fill(0);$("name").value="";document.querySelector("[value=Cash]").checked=true;unpay()};
