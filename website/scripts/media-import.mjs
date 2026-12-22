// Input comes from the offline editor in hao_video. Never deploy from this script.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import assert from 'node:assert/strict';
const [file,...flags]=process.argv.slice(2);
assert(file,'npm run media:import -- episode.json [--update] [--approved]');
const e=JSON.parse(fs.readFileSync(file,'utf8'));
const live=flags.includes('--approved');
assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(e.slug) && e.slug.length<96,'網址代稱格式錯誤');
assert(['sports-injury','training','weight-management','hyperbaric-oxygen'].includes(e.category));
for (const k of ['ep','series','title','point','summary','body','refs','alt','date']) assert(typeof e[k]==='string' && e[k].trim(),k+' 欄位未填');
assert(/^\d{4}-\d\d-\d\d$/.test(e.date) && new Date(e.date).toISOString().startsWith(e.date));
assert(e.summary.length<=200);
assert(!e.youtube || /^[\w-]{11}$/.test(e.youtube),'YouTube ID 格式錯誤');
assert(!live || (e.youtube && e.reviewed===true),'正式版需影片 ID 及審閱確認');
const md='src/content/articles/'+e.slug+'.md';
const img='src/assets/articles/'+e.slug+'-video.jpg';
const mark='<!-- hao-video:'+e.slug+' -->';
if(fs.existsSync(md)||fs.existsSync(img)){
  const orig=fs.readFileSync(md,'utf8');
  assert(flags.includes('--update') && orig.includes(mark),'同名內容已存在，僅限用 --update 更新本工具建立的文章');
  assert(live||!orig.includes('draft: false'),'不能以草稿覆蓋已發布文章');
}
const clean=s=>s.replace(/[&<>\[\]\\`*_#!|~{}]/g,c=>'&#'+c.charCodeAt(0)+';');
const refs=e.refs.trim().split(/\r?\n/).map(line=>{
 const [label,...rest]=line.split('|');
 const url=new URL(rest.join('|').trim());
 assert(label.trim() && url.protocol==='https:','來源須為名稱 | https 網址');
 return '- ['+clean(label.trim())+'](<'+url.href+'>)';
});
const body=e.body.trim().split(/\r?\n/).filter(s=>s.trim()).map(s=>s.startsWith('## ')?'## '+clean(s.slice(3)):clean(s.trim())).join('\n\n');
if(e.chart) for(const [label,n,d] of e.chart) assert(typeof label==='string' && Number.isInteger(n)&&Number.isInteger(d)&&n>=0&&d>0&&n<=d);
const meta={title:e.title,description:e.summary,category:e.category,contentOrigin:'original',pubDate:e.date,pubDateBasis:'website',
updatedDate:new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Taipei'}),draft:!live,
cover:'../../assets/articles/'+path.basename(img),coverAlt:e.alt,
video:{series:e.series,ep:e.ep,point:e.point,youtube:e.youtube||undefined,chart:e.chart?.length?e.chart:undefined}};
const lines=Object.entries(meta).map(([k,v])=>k+': '+JSON.stringify(v));
const output=['---',...lines,'---','',mark,'',body,'',e.credit?clean(e.credit):'','','## 參考資料','',...refs,''].join('\n');
assert(/^data:image\/jpeg;base64,/.test(e.picture),'需 JPEG 示意圖');
const bytes=Buffer.from(e.picture.split(',')[1],'base64');
const info=await sharp(bytes,{limitInputPixels:24000000}).metadata();
assert(info.format==='jpeg' && info.width>=600 && info.height>=315);
fs.mkdirSync(path.dirname(img),{recursive:true});
fs.writeFileSync(img,bytes);
fs.writeFileSync(md,output);
console.log(live?'已產生待建置正式稿':'僅預覽草稿',md);
