const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const html=fs.readFileSync(__dirname+'/index.html','utf8')
const {init,input,hit,tick,press}=vm.runInNewContext(html.split('<script id="physics">')[1].split('</script>')[0]+';({init,input,hit,tick,press})')
const F=require('./fixtures.json')
function check(id,actual,expected){console.log(id,'expected',expected,'actual',actual);assert.deepEqual(actual,expected,id)}
function play(keys){
 let s=init(),events=[]
 keys.forEach(k=>input(s,k))
 for(let i=0;i<1921&&s.mode==='run';i++){
  let before=s.stage;tick(s);if(s.stage!==before)events.push(s.tick)
 }
 return {s,events}
}
const p={x:0,y:-12,vx:0,vy:-F.R1.incoming}
hit(p,-30,0,30,0);check('R1 impact',-p.vy,F.R1.outgoing)
p.vy=-F.R1.departing;hit(p,-30,0,30,0);check('R1 separating',-p.vy,F.R1.departing)
const a=play(F.R2.actions),b=play(F.R2.actions)
for(let v of [a,b]){
 check('R2 landing '+v.s.land+' vs '+F.R2.landingX,v.s.land!==null&&Math.abs(v.s.land-F.R2.landingX)<=F.R2.tolerance,true)
}
check('R2 replay',a.s.land,b.s.land)
input(b.s,'reset');check('R2 reset',[b.s.vx,b.s.vy],[0,0])
let q=init()
F.R3.events.forEach((e,i)=>{press(q,e);check('R3 event '+i+' '+e,q.stage,F.R3.expected[i])})
check('R3 actual contacts and finish',[...a.events,a.s.tick],F.R3.ticks);check('R3 result',a.s.mode,'win')
const loss=play(F.R4.actions).s
check('R4 fall',[loss.mode,loss.tick,loss.y>540],[F.R4.end,F.R4.tick,true])
for(let v of [loss,a.s]){input(v,'reset');check('R4 reset',[v.stage,v.tick,v.open,v.mode],[0,0,false,'ready'])}
let wins=[]
for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let gate of [false,true]){
 let v=play([...Array(i).fill('a'),...Array(j).fill('b'),...(gate?['open']:[]),'start']).s
 if(v.mode==='win')wins.push([i,j,gate])
}
check('32 fixed positions, winning indices',wins,[[2,1,true]])
console.log('PASS R1 R2 R3 R4')
