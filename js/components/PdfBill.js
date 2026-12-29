$("pdf").onclick=()=>{
  if(!window.jspdf){$("msg").textContent="PDF tool didn’t load. Check your internet and reload.";return}
  const doc=new window.jspdf.jsPDF(), t=totals(), rs=n=>"Rs. "+n.toFixed(2);
  let y=20;
  const text=(s,x,o)=>doc.text(String(s),x,y,o);
  const space=h=>{y+=h;if(y>280){doc.addPage();y=20}};
  const pair=(a,b)=>{text(a,20);text(b,190,{align:"right"});space(8)};
  doc.setFontSize(18);text("Brass Tumbler Coffee House",105,{align:"center"});space(12);
  doc.setFontSize(11);
  pair("Bill no: "+billNo,new Date().toLocaleString("en-IN"));
  pair("Customer: "+($("name").value.trim()||"Walk-in"),"Paid by: "+document.querySelector("[name=pay]:checked").value);
  doc.line(20,y-3,190,y-3);space(5);
  items.forEach(([n,p],k)=>{if(cart[k])pair(`${n.replace("é","e")}  ${cart[k]} x ${rs(p)}`,rs(p*cart[k]))});
  doc.line(20,y-3,190,y-3);space(5);
  pair("Subtotal",rs(t.sub));pair("GST (5%)",rs(t.gst));
  doc.setFontSize(15);pair("Total paid",rs(t.tot));
  doc.setFontSize(11);space(8);text("Thank you. Visit again!",105,{align:"center"});
  doc.save(billNo+".pdf");
};
