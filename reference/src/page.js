'use strict'
const {cases,rules}=JSON.parse(document.getElementById('inputs').textContent)
const $=id=>document.getElementById(id)
const historyList=$('history'),options=$('options')
let current
const clock=m=>[rules.hour+Math.floor(m/60),m%60].map(x=>String(x).padStart(2,'0')).join(':')
const marks=[
 '<path d="M7 9L19 13V32L7 28ZM33 9L21 13V32L33 28Z"/>',
 '<path d="M7 31L18 8H32L21 31Z"/> <path d="M7 8L15 8L7 24Z"/>',
 '<path d="M6 25L26 5L20 25ZM11 28H35L28 34H16Z"/><path d="M29 10L34 25H23Z"/>',
 '<circle cx="20" cy="20" r="12"/><circle cx="24" cy="16" r="5" fill="#ffeadc"/>',
 '<path d="M6 9Q27 9 19 26Q6 24 6 9M34 13Q20 11 20 32Q34 30 34 13"/>'
]
const talks=rules.talks.map((talk,k)=>{
  const row=document.createElement('details')
  row.dataset.offset=talk.offset
  row.innerHTML='<summary><time>'+clock(talk.offset)+'</time><i></i>'+
    '<svg class="brand" width="42" height="42" viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">'+marks[k]+'</svg>'+
    '<div class="job"><div><h3>'+talk.name+'</h3><em>下一场</em></div><span>'+talk.field+'</span></div>'+
    '<div class="info"><span class="delta"></span><span>'+talk.hall+'</span></div><b aria-hidden="true"></b></summary>'+
    '<p>'+talk.detail+'</p>'
  $('timeline').append(row)
  return {row,talk}
})
function render(minutes){
  let total=0,next=''
  $('arrival').textContent=clock(minutes)
  for(const {row,talk} of talks){
    const wait=talk.offset-minutes
    row.classList.toggle('reachable',wait>=0)
    row.classList.toggle('next',wait>=0&&!next)
    row.querySelector('.delta').textContent=wait===0?'准点到达':(wait<0?'迟到 ':'提前 ')+Math.abs(wait)+' 分钟'
    if(wait>=0){
      total++
      next||=talk.name
    }
  }
  $('result').textContent=total+'场'
  $('state').textContent=next?'下一场 · '+next:'已错过全部宣讲'
  return minutes+' 分钟 · '+total+'场'
}
function choose(value,reset=false){
  if(value===current&&!reset)return
  if(reset){
    historyList.replaceChildren()
    document.querySelectorAll('details[open]').forEach(row=>row.open=false)
  }
  current=value
  for(const b of options.children)b.setAttribute('aria-pressed',String(+b.dataset.value===value))
  const item=document.createElement('li')
  item.textContent=render(value)
  historyList.append(item)
}
for(const row of cases){
  const value=row.arrivalMinutes
  const button=document.createElement('button')
  button.type='button'
  button.dataset.value=value
  button.textContent=value
  button.setAttribute('aria-label',value+' 分钟')
  button.addEventListener('click',()=>choose(value))
  options.append(button)
}
const initial=cases.find(row=>row.initial).arrivalMinutes
$('reset').addEventListener('click',()=>choose(initial,true))
choose(initial)
