const WA='https://wa.me/77711347242?text=';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const fmt=n=>n.toLocaleString('ru-RU').replace(/,/g,' ')+' ₸';
// меню на телефоне
const bur=$('.burger'),nav=$('nav');
bur.onclick=()=>bur.setAttribute('aria-expanded',nav.classList.toggle('open'));
const press=(list,b)=>list.forEach(x=>x.setAttribute('aria-pressed',x===b));
// свет: литофан и лампы
$$('[data-light]').forEach(box=>{
  const target=$('[data-m]',box)||box,btns=$$('.seg button',box);
  btns.forEach(b=>b.onclick=()=>{press(btns,b);target.dataset.m=b.value;$$('.pic img',box).forEach(i=>i.classList.toggle('on',i.dataset.v===b.value));});
});
// фото лампы
$$('.gal').forEach(g=>{const bs=$$('.thumbs button',g),m=$('.main img',g);bs.forEach(b=>b.onclick=()=>{press(bs,b);m.src=b.value;});});
// калькулятор топперов. Цены меняйте здесь: [от скольких штук, один цвет, 2–3 цвета]: [от скольких штук, один цвет, 2–3 цвета]
const TIERS=[[1000,80,100],[500,95,120],[300,100,130],[200,110,140],[100,120,150],[50,130,160]];
const calc=$('.calc');
if(calc){
  const figs=$$('.figs button'),qs=$$('.qty button');let fig=figs[0],q=100;
  const show=()=>{
    const own=fig.value==='own',col=+(own?$('#cols').value:fig.dataset.c);
    $('#colbox').hidden=!own;
    const per=TIERS.find(t=>q>=t[0])[col>1?2:1],setup=own&&q<300?10000:0,sum=per*q+setup;
    $('.total').textContent=fmt(sum);
    $('#per').textContent=`${q} шт по ${fmt(per)}`+(setup?` и ${fmt(setup)} за разработку фигурки`:own?', разработка фигурки бесплатно':'');
    $('#pre').textContent=`Предоплата 50%: ${fmt(sum/2)}`;
    $('#chosen').textContent=own?'Своя фигурка':fig.dataset.n;
    $('#send').href=WA+encodeURIComponent(`Здравствуйте! Хочу заказать топперы: ${own?'своя фигурка, цветов: '+(col>1?'2–3':'1'):fig.dataset.n}, ${q} шт. На сайте получилось ${fmt(sum)}.`);
  };
  figs.forEach(b=>b.onclick=()=>{press(figs,b);fig=b;show();});
  qs.forEach(b=>b.onclick=()=>{press(qs,b);q=+b.value;show();});
  $('#cols').onchange=show;show();
}
// форма заявки
const form=$('.f');
if(form)form.onsubmit=e=>{e.preventDefault();const m=$('textarea',form).value.trim();window.open(WA+encodeURIComponent(`Здравствуйте! Хочу заказать: ${$('select',form).value}.`+(m?`\n${m}`:'')),'_blank','noopener');};
