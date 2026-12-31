export function build(T){
const car=new T.Group(),pi=Math.PI
const mat=(color,metalness=.15,roughness=.4)=>new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide})
const solid=color=>new T.MeshBasicMaterial({color,side:T.DoubleSide})
const paint=mat(0x181c24,.84,.18),black=mat(0x090a0d,.27,.4),rim=mat(0x878a8f,.88,.2),chrome=mat(0xd0cfc9,.92,.14),glass=mat(0x0b1420,.62,.09),tire=mat(0x161619,0,.8),gap=solid(0x030406),led=solid(0xf0faff),red=solid(0xf12723)
function mesh(g,m,x=0,y=0,z=0){let o=new T.Mesh(g,m);o.position.set(x,y,z);car.add(o);return o}
function box(m,x,y,z,w,h,d){return mesh(new T.BoxGeometry(w,h,d),m,x,y,z)}
function rod(m,a,b,r=.01){let p=new T.Vector3(...a),q=new T.Vector3(...b),v=q.clone().sub(p),o=mesh(new T.CylinderGeometry(r,r,v.length(),8),m);o.position.lerpVectors(p,q,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o}
function trim(m,pts,r){pts.slice(1).forEach((b,i)=>rod(m,pts[i],b,r))}
function panel(m,pts){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts.flat(),3));let ix=[];for(let i=2;i<pts.length;i++)ix.push(0,i-1,i);g.setIndex(ix);g.computeVertexNormals();return mesh(g,m)}
// Longitudinal stations, with wheel clearance cut into the lower body
const xs=[-2.66,-2.64,-2.58,-2.50,-2.4,-2.25,-.8,0,.9,2.25,2.4,2.5,2.58,2.64,2.66]
for(let a of [-1.57,1.57])for(let i=0;i<=36;i++)xs.push(a+.515*Math.cos(i*pi/36))
xs.sort((a,b)=>a-b)
const arch=x=>Math.max(.27,.39+Math.sqrt(Math.max(0,.515**2-(Math.abs(x)-1.57)**2))-(Math.abs(Math.abs(x)-1.57)>.51501?.13:0))
const shell=[]
for(let x of xs){
let l=arch(x),c=Math.max(0,Math.abs(x)-2.46),w=1.004-.2+Math.sqrt(Math.max(0,.04-c*c)),h=1.29-.09*Math.max(0,x-1.5)-.24*c
let side=[[l,w-.059],[l+.035,w-.026],[l+.065,w-.023],[Math.max(l+.073,.7),w-.008],[1.006,w+.012],[1.047,w+.003],[1.073,w-.008],[1.092,w-.009],[h-.035,w-.044],[h,w-.115],[h+.014,.59],[h+.02,0]]
shell.push(side.map(([y,z])=>[x,y,z]).concat(side.slice(0,-1).reverse().map(([y,z])=>[x,y,-z])))
}
function loft(rows,m){let g=new T.BufferGeometry(),n=rows[0].length,idx=[];g.setAttribute('position',new T.Float32BufferAttribute(rows.flat(2),3));for(let i=1;i<rows.length;i++)for(let j=1;j<n;j++){let a=i*n+j;idx.push(a-n-1,a-1,a,a-n-1,a,a-n)}g.setIndex(idx);g.computeVertexNormals();mesh(g,m)}
loft(shell,paint)
for(let row of [shell[0],shell.at(-1)])panel(paint,row)
box(black,0,.36,0,5.08,.2,1.66)
// Greenhouse, windscreen and roof
const bands=[[1.215,-2.58,1.17,.958],[1.31,-2.57,1.08,.947],[1.84,-2.47,.365,.858],[1.9,-2.43,.296,.82],[1.924,-2.35,.22,.73]]
function band([y,a,b,w]){return [[a,y,w-.09],[a+.09,y,w],[b-.08,y,w],[b,y,w-.122],[b+.038,y,0],[b,y,.122-w],[b-.08,y,-w],[a+.09,y,-w],[a,y,.09-w],[a,y,w-.09]]}
loft(bands.slice(0,3).map(band),glass);loft(bands.slice(2).map(band),paint)
panel(paint,band(bands.at(-1)).slice(0,-1));box(paint,-2.47,1.878,0,.32,.055,1.71);box(red,-2.635,1.877,0,.01,.018,.97)
for(let s of [-1,1]){
const path=(m,ps,r)=>trim(m,ps.map(([x,y,z])=>[x,y,z*s]),r)
const quad=(m,ps)=>panel(m,ps.map(([x,y,z])=>[x,y,z*s]))
path(chrome,[[-2.37,1.923,.729],[-2.17,1.956,.73],[.04,1.956,.73],[.24,1.922,.73]],.018)
quad(paint,[[-2.56,1.22,.937],[-2.37,1.22,.962],[-2.23,1.85,.866],[-2.48,1.85,.853]])
for(let [x,w,dx] of [[-1.39,.105,.075],[-.365,.14,.012],[1.06,.095,-.71]]){
quad(x>0?paint:black,[[x-w,1.26,.964],[x,1.26,.964],[x+dx,1.853,.864],[x+dx-w,1.853,.864]])}
path(chrome,[[-2.39,1.278,.963],[-2.31,1.803,.88],[-2.22,1.846,.87],[.29,1.846,.87],[1.045,1.28,.964],[-2.39,1.278,.963]],.013)
path(rim,[[-2.45,1.105,.99],[2.46,1.105,.99]],.006)
for(let x of [-1.31,-.302,1.019]){
let b=x< -1?-.999:x
path(gap,[[x,1.276,.966],[x,1.065,1.004],[x,1.005,1.019],[b,x< -1?.865:.71,1.007],[b,.377,.991]],.006)}
for(let x of [-1.143,-.122]){box(black,x,1.014,1.017*s,.211,.046,.02);box(chrome,x,1.022,1.033*s,.185,.022,.021)}
box(black,0,.267,s*1.003,2.17,.077,.131);box(chrome,0,.293,s*1.07,2.14,.013,.01)
path(black,[[.83,1.266,.958],[.817,1.33,1.105]],.041)
let mirror=mesh(new T.SphereGeometry(1,18,12),paint,.81,1.375,1.13*s);mirror.scale.set(.122,.079,.139)
box(led,.905,1.373,1.16*s,.009,.011,.139)
path(chrome,[[1.125,1.304,.608],[2.42,1.218,.61]],.008)
for(let x of [-1.57,1.57]){
let curve=[];for(let i=0;i<=30;i++){let t=i*pi/30;curve.push([x+.512*Math.cos(t),.39+.512*Math.sin(t),1.001])}path(black,curve,.023)
function wheel(m,r,d,z){let o=mesh(new T.CylinderGeometry(r,r,d,56),m,x,.445,s*z);o.rotation.x=pi/2}
wheel(tire,.445,.256,.875);wheel(black,.342,.024,1.004);wheel(rim,.268,.012,1.02)
for(let [r,d,m] of [[.388,.053,tire],[.345,.012,chrome],[.32,.007,rim],[.228,.005,black],[.078,.012,chrome]])mesh(new T.TorusGeometry(r,d,8,60),m,x,.445,1.012*s)
for(let i=0;i<10;i++){
let t=i*pi/5,pt=(r,a,z)=>[x+r*Math.cos(a),.445+r*Math.sin(a),z]
for(let k of [-1,1])quad(chrome,[pt(.061,t-.16,1.061),pt(.061,t+.16,1.061),pt(.337,t+k*.175+.047,1.035),pt(.337,t+k*.175-.047,1.035)])
}
wheel(black,.066,.025,1.056);wheel(chrome,.033,.012,1.072)
}
// Front lighting and rear light blades
box(black,2.65,.973,.816*s,.061,.218,.268)
for(let y of [1.054,1.016])box(led,2.685,y,.817*s,.02,.018,.243)
path(led,[[2.686,1.065,.932],[2.686,.884,.932],[2.632,.451,.913]],.021)
box(black,2.602,.64,.807*s,.1,.416,.156)
for(let y of [.51,.56,.61,.66,.71,.76])box(rim,2.66,y,.812*s,.01,.008,.123)
path(red,[[-2.486,1.825,.856],[-2.584,1.27,.915],[-2.652,.717,.919]],.033)
box(red,-2.67,.947,.79*s,.021,.055,.239)
box(chrome,-2.653,.325,.705*s,.045,.094,.285);box(gap,-2.68,.327,.705*s,.02,.068,.249)
}
const outline=[[2.695,1.101,-.719],[2.695,1.101,.719],[2.695,.696,.665],[2.695,.53,.526],[2.695,.53,-.526],[2.695,.696,-.665]]
panel(gap,outline);trim(chrome,[...outline,outline[0]],.025)
for(let i=0;i<12;i++){let y=.555+i*.044,w=Math.min(.665,.51+i*.038);box(rim,2.704,y,0,.014,.011,2*w);for(let j=-9;j<=9;j++)if(Math.abs(j*.071)<w-.02)box(chrome,2.712,y+.011,j*.071,.014,.017,.04)}
box(black,2.665,.376,0,.044,.136,1.27);box(chrome,2.65,.287,0,.044,.027,1.75)
box(chrome,-2.672,.927,0,.028,.021,1.58);box(black,-2.675,.658,0,.026,.175,.451)
for(let s of [-1,1]){let x=s>0?2.739:-2.704,y=s>0?.86:1.043;let p=[[x,y+.058,-.139],[x,y+.058,.139],[x,y-.027,.111],[x,y-.081,0],[x,y-.027,-.111]];panel(black,p);trim(chrome,[...p,p[0]],.009);for(let i=-1;i<2;i++)box(i==0?red:chrome,x+.007*s,y+i*.03,0,.009,.016,.157+i*.031)}
return car
}
