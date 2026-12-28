import {readFile,writeFile,mkdir,rm} from 'node:fs/promises'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {isDeepStrictEqual} from 'node:util'
const ref=dirname(dirname(fileURLToPath(import.meta.url))),root=dirname(ref)
const read=(file)=>readFile(join(root,file),'utf8')
const targets=[join(root,'dist'),join(ref,'dist')]
try{
 for(const out of targets)await rm(out,{force:true,recursive:true})
 const cases=JSON.parse(await read('inputs/cases.json'))
 const rules=JSON.parse(await read('inputs/rules.json'))
 if(!isDeepStrictEqual(rules,{"hour": 14, "talks": [{"offset": 10, "name": "群岛出版", "field": "内容策划 · 编辑", "hall": "东楼 101", "detail": "东门进楼左转，首排可领取样书。"}, {"offset": 15, "name": "角石设计", "field": "产品设计 · 用户研究", "hall": "东楼 203", "detail": "东楼二层连廊尽头，现场可做作品集交流。"}, {"offset": 30, "name": "零帆科技", "field": "软件开发 · 测试", "hall": "报告厅 A", "detail": "从水池北侧入口入场，宣讲后有技术问答。"}, {"offset": 45, "name": "半糖食品", "field": "品牌营销 · 运营", "hall": "报告厅 B", "detail": "从水池南侧入口入场，现场将分组介绍轮岗方向。"}, {"offset": 60, "name": "麦田公益", "field": "项目执行 · 传播", "hall": "西楼 302", "detail": "西楼三层电梯右侧，现场可了解驻地实践计划。"}]}))throw Error('rules.json 固定业务参数不符')
 if(!Array.isArray(cases)||!cases.length)throw Error('cases.json 需要非空数组')
 const ids=new Set(),values=new Set()
 let chosen=0
 for(const [i,c] of cases.entries()){
   function bad(s){throw Error('原始第 '+(i+1)+' 行 · '+s)}
   for(const k of ['id','arrivalMinutes','initial'])if(!c||!Object.hasOwn(c,k))bad('缺少 '+k)
   if(typeof c.id!=='string'||!/^[A-Z][0-9]{2}$/.test(c.id))bad('编号格式')
   if(ids.has(c.id))bad('编号重复')
   ids.add(c.id)
   const value=c.arrivalMinutes
   if(!Number.isInteger(value)||value<0||value>90)bad('arrivalMinutes 越界')
   if(values.has(value))bad('选项数值重复')
   values.add(value)
   if(typeof c.initial!=='boolean')bad('initial 需要布尔值')
   if(c.initial&&++chosen>1)bad('默认选项重复')
 }
 if(!chosen)throw Error('缺少初始选项')
 let html=await read('reference/src/page.html')
 const mapping={art:await read('inputs/scene.svg'),css:await read('reference/src/page.css'),app:await read('reference/src/page.js'),data:JSON.stringify({cases,rules})}
 for(const [key,value] of Object.entries(mapping)){
  if(!html.includes('@@'+key+'@@'))throw Error('页面缺少入口 '+key)
  html=html.replace('@@'+key+'@@',()=>value)
 }
 for(const target of targets){
  await mkdir(target,{recursive:true})
  await writeFile(join(target,'index.html'),html)
 }
 console.log('生成 dist/index.html 和 reference/dist/index.html，内嵌 '+cases.length+' 个选项和 SVG')
}catch(e){console.error(e.message);process.exitCode=1}
