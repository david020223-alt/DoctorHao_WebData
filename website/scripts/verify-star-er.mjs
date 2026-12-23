import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const page = slug => readFileSync('dist/articles/' + (slug ? slug+'/' : '')+'index.html','utf8');
const slug = 'star-er-01-goga-pectoralis';
const article = page(slug);
const overview = page('');
for (const category of ['star-er','star-injuries']) {
  assert.ok(overview.includes('/articles/'+category+'/'), category);
  assert.ok(page(category).includes('/articles/'+slug+'/'), 'Missing EP01 in '+category);
}
for (const id of ["runners-knee-and-patellar-strap","hamstring-strain-curry","achilles-rupture-return","athletes-and-blood-clots","acl-tear-return-to-play","meniscus-tear-embiid","calf-muscle-tear"]) {
  assert.ok(page('star-injuries').includes('/articles/'+id+'/'), id);
  page(id);
}
for(const part of ['youtube-nocookie.com/embed/xqp4oU6k3Tg','youtube.com/shorts/xqp4oU6k3Tg','VideoObject','CC BY 4.0','Daiei Onoguchi','30543493','facebook.com/profile.php?id=100090796624852','諮詢合格專科醫師','AI 生成']) assert.ok(article.includes(part),part);
for(const figure of ['force','return']){
  const path='/ep01/'+figure+'.svg';
  assert.ok(article.includes(path) && readFileSync('dist'+path,'utf8').includes('<title>'),path);
}
assert.doesNotMatch(article,/private_assets|er01_pec_tear_shorts_final|OneDrive/i);
console.log('EP01 verified: 2 collections, 7 related articles, 2 diagrams, embed, attribution and disclaimer.');
