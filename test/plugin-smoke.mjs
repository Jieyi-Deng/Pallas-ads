import {spawnSync} from 'node:child_process';
import {existsSync,readFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import assert from 'node:assert/strict';
const project=resolve(process.argv[2]);
const frames=[
  {jsonrpc:'2.0',id:1,method:'initialize',params:{protocolVersion:'2025-11-25',capabilities:{},clientInfo:{name:'pallas-plugin-ci',version:'1'}}},
  {jsonrpc:'2.0',method:'notifications/initialized'},
  {jsonrpc:'2.0',id:2,method:'tools/list'},
  {jsonrpc:'2.0',id:3,method:'tools/call',params:{name:'pallas_command',arguments:{intent:'status'}}}
];
const agyPath=join(project,'.agents/mcp_config.json');
const launcher=resolve('plugins/pallas/scripts/pallas.mjs');
const args=[launcher,'serve','--project',project];
if(existsSync(agyPath)){
  const {mcpServers}=JSON.parse(readFileSync(agyPath,'utf8'));
  assert.deepEqual(mcpServers.pallas,{command:process.execPath,args,timeoutSeconds:180});
}
const result=spawnSync(process.execPath,args,{input:frames.map(JSON.stringify).join('\n')+'\n',encoding:'utf8',timeout:20000});
assert.equal(result.status,0,result.stderr);
assert.equal(result.stderr,'');
const responses=result.stdout.trim().split('\n').map(JSON.parse);
assert.equal(responses.find(x=>x.id===2).result.tools.length,11);
assert.equal(responses.find(x=>x.id===3).result.structuredContent.status,'complete');
assert.equal(responses.find(x=>x.id===3).result.structuredContent.result.workspace,join(project,'.pallas'));
console.log('Plugin stdio handshake, eleven tools and bound command invocation passed.');
