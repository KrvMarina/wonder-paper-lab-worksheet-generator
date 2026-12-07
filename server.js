import {readFileSync} from 'node:fs';
import {createServer} from 'node:http';
import {arithmeticWorksheet,numberSequenceWorksheet,printableHtml} from './src/generator.js';
const homepage=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Wonder Paper Lab Worksheet Generator</title><style>body{font:16px system-ui,sans-serif;background:#f8fbff;max-width:600px;margin:4rem auto;padding:20px}main{background:#fff;border-radius:18px;padding:30px;box-shadow:0 6px 30px #0001}label{display:block;margin:18px 0 6px}select,input,button{font:inherit;padding:10px;width:100%}button{background:#293c76;color:white;border:0;border-radius:8px;margin-top:20px;cursor:pointer}</style></head><body><main><h1>Wonder Paper Lab</h1><p>Create free printable educational worksheets for home or classroom use.</p><form action="/print" target="_blank"><label>Activity</label><select name="type"><option value="addition">Addition</option><option value="subtraction">Subtraction</option><option value="mixed">Mixed arithmetic</option><option value="sequence">Missing numbers</option></select><label>Number of questions</label><input name="count" type="number" min="1" max="40" value="12"><label>Maximum number</label><input name="max" type="number" min="5" max="100" value="10"><label>Page size</label><select name="paper"><option value="letter">US Letter</option><option value="a4">A4</option></select><label>Random seed (repeatable worksheets)</label><input name="seed" type="number" min="0" max="2147483647" value="42"><label><input name="answers" type="checkbox" value="yes" style="width:auto"> Answer key</label><button type="submit">Create printable worksheet</button></form><p>In the print window, choose “Save as PDF” to download.</p></main></body></html>`;
const server=createServer((req,res)=>{
  try {
    const url=new URL(req.url,'http://localhost');let html=homepage;
    if(url.pathname==='/src/generator.js'){res.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8'});res.end(readFileSync(new URL('./src/generator.js',import.meta.url)));return;}
    if(url.pathname==='/')html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
    if(url.pathname==='/print'){
      const count=Number(url.searchParams.get('count')??12),maxNumber=Number(url.searchParams.get('max')??10),seed=Number(url.searchParams.get('seed')??42),type=url.searchParams.get('type')??'addition',paper=url.searchParams.get('paper')??'letter';
      const worksheet=type==='sequence'?numberSequenceWorksheet({count,maxNumber,seed}):arithmeticWorksheet({count,maxNumber,seed,operation:type});
      html=printableHtml(worksheet,{paper,answers:url.searchParams.get('answers')==='yes'});
    }else if(url.pathname!=='/') {res.writeHead(404);res.end('Not found');return;}
    res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff'});res.end(html);
  }catch(error){res.writeHead(400,{'Content-Type':'text/plain; charset=utf-8'});res.end('Invalid request: '+error.message);}
});
const port=Number(process.env.PORT||3000);
if(process.env.NODE_ENV!=='test')server.listen(port,()=>console.log(`Open http://localhost:${port}`));
export default server;
