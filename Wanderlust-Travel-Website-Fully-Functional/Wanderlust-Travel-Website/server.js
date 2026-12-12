const http = require('http');
const fs = require('fs');
const path = require('path');
const root = __dirname, dataDir = path.join(root, 'data');
fs.mkdirSync(dataDir, {recursive:true});
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.txt':'text/plain; charset=utf-8'};
function send(res,status,body,type='application/json; charset=utf-8'){res.writeHead(status,{'Content-Type':type,'X-Content-Type-Options':'nosniff'});res.end(typeof body==='string'?body:JSON.stringify(body));}
function save(name,obj){const file=path.join(dataDir,name);let list=[];try{list=JSON.parse(fs.readFileSync(file,'utf8'));}catch{}list.push(obj);fs.writeFileSync(file,JSON.stringify(list,null,2));}
const server=http.createServer((req,res)=>{
 if(req.method==='POST' && ['/api/bookings','/api/messages'].includes(req.url)){
  let raw='';req.on('data',c=>{raw+=c;if(raw.length>20000){send(res,413,{error:'Payload too large'});req.destroy();}});
  req.on('end',()=>{try{const body=JSON.parse(raw||'{}');const required=req.url.endsWith('bookings')?['name','email','destination','date','travellers']:['name','email','subject','message'];for(const key of required){if(!body[key])return send(res,400,{error:`Missing ${key}`});}body.receivedAt=new Date().toISOString();save(req.url.endsWith('bookings')?'bookings.json':'messages.json',body);send(res,201,{ok:true});}catch{send(res,400,{error:'Invalid JSON'});}});return;
 }
 if(req.method!=='GET'&&req.method!=='HEAD')return send(res,405,{error:'Method not allowed'});
 let pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(pathname==='/')pathname='/index.html';const file=path.resolve(root,'.'+pathname);if(!file.startsWith(root+path.sep))return send(res,403,{error:'Forbidden'});
 fs.readFile(file,(err,buf)=>{if(err)return send(res,404,'Not found','text/plain; charset=utf-8');res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:buf);});
});
const port=Number(process.env.PORT)||3000;server.listen(port,()=>console.log(`Wanderlust running at http://localhost:${port}`));
