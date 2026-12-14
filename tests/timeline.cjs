const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts']=(module,path)=>module._compile(ts.transpileModule(fs.readFileSync(path,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,path);
const {workPose,chapterAt}=require('../src/components/motion/timeline.ts');
const {builder,assemble}=require('../src/components/motion/assets.ts');
for(let p=0;p<=1;p+=.0007){const pose=workPose(p);assert.ok(pose.index>=0&&pose.index<3);assert.ok(pose.assembly>=0&&pose.assembly<=1);}
assert.equal(chapterAt(1,6).index,5);
const b=builder();for(let i=0;i<60;i++)b.box(i*.01,i*.02,0,.1,.1,.1);const asset=b.finish();asset.group.rotation.y=.7;
const snapshots=[0,.12,.4,.7,1].map(p=>{assemble(asset,p);return asset.parts.map(m=>[...m.position.toArray(),...m.rotation.toArray()]);});
for(let cycle=0;cycle<20;cycle++){for(let p=1;p>=0;p-=.03)assemble(asset,p);[0,.12,.4,.7,1].forEach((p,i)=>{assemble(asset,p);assert.deepEqual(asset.parts.map(m=>[...m.position.toArray(),...m.rotation.toArray()]),snapshots[i]);});}
assemble(asset,1);asset.parts.forEach(m=>assert.ok(m.position.distanceTo(m.userData.rest)<1e-10));
console.log('PASS timeline bounds, endpoint, 60-part reversible assembly and rest transforms across 20 cycles');
const {journeyPose,heroDistance,workDistance,journeyDistance}=require('../src/components/motion/timeline.ts');
assert.deepEqual(journeyPose(0),{hero:0,works:0,inWorks:false});
assert.deepEqual(journeyPose(1),{hero:1,works:1,inWorks:true});
const seam=heroDistance/journeyDistance;
assert.equal(journeyPose(seam-1e-6).inWorks,false);
assert.equal(journeyPose(seam+1e-6).inWorks,true);
assert.ok(journeyPose(seam+1e-6).works<.00001);
assert.equal(journeyDistance,heroDistance+workDistance);
console.log('PASS continuous hero/Works timeline with independent scroll budgets');
