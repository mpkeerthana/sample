const $=id=>document.getElementById(id);
const items=Object.values(MENU).flat(), cart=items.map(()=>0);
let paid=false, billNo;
const money=n=>"₹"+n.toFixed(2);
