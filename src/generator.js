/** Deterministic, dependency-free generators for printable learning activities. */
const range = (n) => Array.from({length:n},(_,i)=>i);
function assertInteger(value, min, max, name) {
  if (!Number.isInteger(value) || value < min || value > max) throw new RangeError(`${name} must be an integer from ${min} to ${max}`);
}
export function arithmeticWorksheet({count=12,maxNumber=10,operation='addition',seed=42}={}) {
  assertInteger(count,1,50,'count'); assertInteger(maxNumber,2,100,'maxNumber'); assertInteger(seed,0,2147483647,'seed');
  if (!['addition','subtraction','mixed'].includes(operation)) throw new RangeError('Invalid operation');
  let state=seed||1;const random=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296;};
  const questions=range(count).map((_,i)=>{
    const op=operation==='mixed'?(i%2?'subtraction':'addition'):operation;
    const a=Math.floor(random()*(maxNumber+1));const b=Math.floor(random()*(maxNumber+1));
    if (op==='addition') {const left=Math.min(a,maxNumber-b);return {text:`${left} + ${b} =`,answer:left+b};}
    const left=Math.max(a,b);return {text:`${left} − ${Math.min(a,b)} =`,answer:left-Math.min(a,b)};
  });
  return {title:'Math practice',instructions:'Solve each problem.',questions};
}
export function numberSequenceWorksheet({count=8,maxNumber=20,seed=42}={}) {
  assertInteger(count,1,40,'count');assertInteger(maxNumber,5,100,'maxNumber');assertInteger(seed,0,2147483647,'seed');
  return {title:'Missing numbers',instructions:'Write the missing number in each sequence.',questions:range(count).map((_,i)=>{const start=(seed+i*7)%(maxNumber-3);const gap=i%3;const numbers=range(4).map(k=>start+k);return {text:numbers.map((n,k)=>k===gap?'___':String(n)).join('   '),answer:numbers[gap]};})};
}
const escapeHtml=(s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function printableHtml(worksheet,{paper='letter',answers=false}={}) {
  if (!['letter','a4'].includes(paper)) throw new RangeError('paper must be letter or a4');
  const {title,instructions,questions}=worksheet;
  const items=questions.map((q,i)=>`<div class="question${worksheet.cutout?' cutout':''}"><span class="number">${i+1}.</span> ${escapeHtml(answers?`${q.text} ${q.answer}`:q.text)} ${answers||worksheet.cutout?'':'<span class="line"></span>'}</div>`).join('');
  return `<!doctype html><html lang="${worksheet.lang==='uk'?'uk':'en'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title><style>@page{size:${paper==='letter'?'letter':'A4'};margin:0.5in}*{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#242424;margin:0}header{border-bottom:2px solid #222;padding-bottom:15px}h1{font-size:26px;margin:12px 0 8px}.meta{display:flex;justify-content:space-between;gap:20px;font-size:13px}p{font-size:15px}.questions{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:28px}.question{font-size:19px;min-height:64px;break-inside:avoid}.cutout{border:1px dashed #333;padding:12px;overflow-wrap:anywhere}.number{font-size:13px;color:#666}.line{display:inline-block;border-bottom:1px solid #888;width:50px}footer{font-size:10px;color:#777;margin-top:30px}@media screen{body{max-width:850px;margin:30px auto;padding:30px;box-shadow:0 0 15px #ddd}}@media print{.no-print{display:none}}</style></head><body><header><div class="meta"><span>${worksheet.lang==='uk'?'Ім’я':'Name'}: _______________________</span><span>${worksheet.lang==='uk'?'Дата':'Date'}: ______________</span></div><h1>${escapeHtml(title)}</h1><p>${escapeHtml(instructions)}</p></header><main class="questions">${items}</main><footer>Generated with Wonder Paper Lab — Educational Worksheet Generator</footer></body></html>`;
}
export function extraWorksheet({type='counting',count=12,maxNumber=10,seed=42}={}) {
 assertInteger(count,1,40,'count');assertInteger(maxNumber,5,20,'maxNumber');assertInteger(seed,0,2147483647,'seed');
 const info={counting:['Counting','Count the circles.'],patterns:['Patterns','Choose the next shape.'],comparison:['Comparison','Write <, > or =.'],cutout:['Cut-out cards','Cut along the dashed lines. Match each number to its quantity.']};
 if(!Object.hasOwn(info,type))throw new RangeError('Invalid activity');let state=seed;const next=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n};
 const questions=range(count).map(()=>{const a=1+next(maxNumber),b=1+next(maxNumber);if(type==='counting')return {text:'○ '.repeat(a).trim(),answer:a};if(type==='comparison')return {text:`${a} ___ ${b}`,answer:a===b?'=':a>b?'>':'<'};if(type==='cutout')return {text:`${a} | ${'○ '.repeat(a).trim()}`,answer:a};const shapes=['○','△','□'];const x=next(3),y=(x+1+next(2))%3;return {text:`${shapes[x]} ${shapes[y]} ${shapes[x]} ${shapes[y]} ___`,answer:shapes[x]};});return {title:info[type][0],instructions:info[type][1],questions,cutout:type==='cutout'};
}
export function localize(w,lang='en') {const translations={'Math practice':['Математика','Розв’яжи приклади.'],'Missing numbers':['Пропущені числа','Запиши пропущене число.'],'Counting':['Лічба','Порахуй кружечки.'],'Patterns':['Закономірності','Обери наступну фігуру.'],'Comparison':['Порівняння','Запиши <, > або =.'],'Cut-out cards':['Картки для вирізання','Виріж за пунктиром. Зістав число з кількістю.']};return lang==='uk'?{...w,lang,title:translations[w.title]?.[0]??w.title,instructions:translations[w.title]?.[1]??w.instructions}:{...w,lang:'en'};}
