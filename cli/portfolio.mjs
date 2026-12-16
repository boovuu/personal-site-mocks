#!/usr/bin/env node
// Bogdan Vučković's read-only portfolio client. Requires Node.js 22 or later.
import {existsSync,realpathSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const api = 'https://bogdanvuckovic.com/api/v1/';
async function read(path, options={}) {
  const url = new URL(path, api);
  for (const key of ['query','limit','cursor']) {
    if (options[key] !== undefined) url.searchParams.set(key, String(options[key]));
  }
  const response = await fetch(url, {
    redirect:'error', signal:AbortSignal.timeout(15000), headers:{Accept:'application/json'}
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message + ' ' + data.hint);
  return data;
}
export function listPages({limit,cursor}={}) {
  return read('pages',{limit,cursor});
}
export function searchPages(query,{limit,cursor}={}) {
  if (typeof query !== 'string' || !query.trim()) throw new Error('Enter a topic to search.');
  return read('search',{query,limit,cursor});
}
export function getPage(id) {
  if (typeof id !== 'string' || !/^[a-z0-9-]{1,80}$/.test(id)) throw new Error('Choose a page ID from list or search.');
  return read('pages/'+id);
}
if (process.argv[1] && existsSync(process.argv[1]) && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  const [action,...args] = process.argv.slice(2);
  const usage = 'Usage\n  node portfolio.mjs list [cursor]\n  node portfolio.mjs search "hybrid publishing" [cursor]\n  node portfolio.mjs get work-hybrid-publishing';
  try {
    if (!action || ['-h','--help'].includes(action)) console.log(usage);
    else if (action==='list' && args.length<=1) console.log(JSON.stringify(await listPages({cursor:args[0]}),null,2));
    else if (action==='search' && args.length>=1 && args.length<=2) console.log(JSON.stringify(await searchPages(args[0],{cursor:args[1]}),null,2));
    else if (action==='get' && args.length===1) console.log((await getPage(args[0])).text);
    else throw new Error(usage);
  } catch (error) {
    console.error(error.message);
    process.exitCode=1;
  }
}
