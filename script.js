
// scroll reveal
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('in');
      if(e.target.id === 'chart1'){
        e.target.querySelectorAll('.bar-fill').forEach(b=>{
          b.style.width = b.dataset.w + '%';
        });
      }
    }
  });
}, {threshold:0.2});
reveals.forEach(r=>io.observe(r));

// redacted reveal rows
document.querySelectorAll('.redact-row').forEach(row=>{
  row.addEventListener('click', ()=> row.classList.toggle('open'));
});
