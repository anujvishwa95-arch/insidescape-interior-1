function calcPrice(){
  let type = document.getElementById('calcType').value;
  let res = '';
  if(type=='home'){
    let area = document.getElementById('input-area')?.value || 1000;
    let style = document.getElementById('input-style')?.value || 'Modern';
    let price = area*1200 + (style=="Luxury"?area*500:0);
    res = `Approx Cost: ₹${price.toLocaleString()} (for ${area} sq.ft | ${style})`;
  }
  if(type=='kitchen'){
    let layout = document.getElementById('input-layout')?.value || 'L-shape';
    let mat = document.getElementById('input-mat')?.value || 'Laminate';
    let price = (layout=="Island"?180000:98000) + (mat=="Acrylic"?30000:0);
    res = `Approx Cost: ₹${price.toLocaleString()} (${layout}, ${mat})`;
  }
  if(type=='wardrobe'){
    let doors = document.getElementById('input-doors')?.value || 'Sliding';
    let mat = document.getElementById('input-matw')?.value || 'Laminate';
    let price = (doors=="Sliding"?42000:33000) + (mat=="Acrylic"?8000:0);
    res = `Approx Cost: ₹${price.toLocaleString()} (${doors}, ${mat})`;
  }
  document.getElementById('calcResult').innerText=res;
}
function renderCalcFields(){
  let type = document.getElementById('calcType').value;
  let fields='';
  if(type=='home'){
    fields=`<input type="number" id="input-area" min="200" max="8000" placeholder="Area (sq.ft)" />
    <select id="input-style"><option>Modern</option><option>Luxury</option><option>Scandinavian</option></select>`;
  }
  if(type=='kitchen'){
    fields=`<select id="input-layout"><option>L-shape</option><option>U-shape</option><option>Island</option></select>
    <select id="input-mat"><option>Laminate</option><option>Acrylic</option></select>`;
  }
  if(type=='wardrobe'){
    fields=`<select id="input-doors"><option>Sliding</option><option>Swing</option></select>
    <select id="input-matw"><option>Laminate</option><option>Acrylic</option></select>`;
  }
  document.getElementById('calcFields').innerHTML = fields;
  document.getElementById('calcResult').innerText='';
}
document.getElementById('calcType').addEventListener('change',renderCalcFields);
renderCalcFields();
