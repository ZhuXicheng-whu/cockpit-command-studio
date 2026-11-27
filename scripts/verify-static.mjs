import {readFile,stat} from 'node:fs/promises';
const read=async p=>JSON.parse(await readFile(new URL('../dist/'+p,import.meta.url),'utf8'));
const [modules,actions,profiles,states,examples,summary]=await Promise.all(['config/modules.json','config/actions.json','config/vehicle-profiles.json','config/states.json','data/examples.json','data/summary.json'].map(read));
for(const list of [modules,actions,profiles,states,examples]){if(new Set(list.map(x=>x.id)).size!==list.length)throw Error('存在重复ID')}
for(const a of actions){if(!modules.some(m=>m.id===a.moduleId))throw Error('动作引用不存在的部件：'+a.id);if(a.targetField&&!a.targets.length)throw Error('动作没有目标：'+a.id)}
if(examples.length!==summary.exampleCount||actions.length!==summary.actionCount||modules.length!==summary.moduleCount)throw Error('汇总数量与配置不一致');
for(const file of ['index.html','app.js','core.js','style.css','favicon.svg'])await stat(new URL('../dist/'+file,import.meta.url));
console.log(`静态文件检查通过：${modules.length}类部件，${actions.length}个动作选项，${examples.length}条示例。发布目录：dist`);
