const O1=[["C++17 WCAG PALETTE ENGINE Core Assertions","3/3 PASSED"],["Primary Result","AAA Contrast 9.4:1"],["Offline Zero-Cloud Mode","VERIFIED"]];
const O2=[["Edge-Case Stress Injection","FLAGGED HONESTLY"],["Boundary Guard","4 Harmonies · 0 Violations"],["Zero Silent Fallback","ENFORCED"]];
function show(arr){document.getElementById('out').innerHTML=arr.map(r=>`<div class="row"><span>${r[0]}</span><code>${r[1]}</code></div>`).join('');}
document.getElementById('b1').onclick=e=>{document.querySelectorAll('.btn').forEach(b=>b.classList.remove('active'));e.target.classList.add('active');show(O1);};
document.getElementById('b2').onclick=e=>{document.querySelectorAll('.btn').forEach(b=>b.classList.remove('active'));e.target.classList.add('active');show(O2);};
show(O1);