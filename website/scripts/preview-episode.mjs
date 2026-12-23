import { readFileSync, writeFileSync } from 'node:fs';
const slug = process.argv[2];
if (!/^star-er-\d{2,}-[a-z0-9-]+$/.test(slug)) throw new Error('Expected star-er-NN-topic');
function preview(source) {
  const [,meta,body] = source.split(/^---\s*$/m);
  const field = key => {
    const v = meta.match(new RegExp('^ *'+key+': *(.+)$','m'))?.[1].trim();
    if(!v) throw new Error('Missing '+key);
    return v.replace(/^"|"$/g,'');
  };
  const id = field('youtubeId');
  if (!/^[a-zA-Z0-9_-]{11}$/.test(id)) throw new Error('Invalid video ID');
  return '# '+field('title')+'\n\n程皓醫師　·　'+field('pubDate')+'　·　[觀看本集影片（'+field('seconds')+' 秒）](https://www.youtube.com/shorts/'+id+')\n\n> '+field('summary')+'\n\n'+body.trim().replaceAll('](/ep','](../public/ep').replaceAll('](/articles/','](https://drhaohao.com/articles/')+'\n';
}
const source = readFileSync('src/content/articles/'+slug+'.md','utf8');
const dest = 'docs/ep'+slug.split('-')[2]+'-preview.md';
const result = preview(source);
if (process.argv.includes('--check')) {
  if (readFileSync(dest,'utf8') !== result) throw new Error('Refresh '+dest);
} else writeFileSync(dest,result);
