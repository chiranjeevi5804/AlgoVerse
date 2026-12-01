/* Educational implementations. Trace capture is disabled in benchmarks. */
(function(root){
const CATALOG={
 hash:[['chain','Separate chaining','O(1) expected · O(n) worst'],['linear','Linear probing','O(1) expected · O(n) worst'],['quadratic','Quadratic probing','O(1) expected · O(n) worst'],['double','Double hashing','O(1) expected · O(n) worst'],['rehash','Rehashing','O(n) rebuild · O(1) amortized expected insert'],['universal','Universal hashing','O(1) expected · O(n) worst'],['extend','Extendible hashing','O(1) expected · split-dependent worst']],
 heap:[['min','Binary min heap','O(log n) insert/delete · O(1) peek'],['max','Binary max heap','O(log n) insert/delete · O(1) peek'],['binomial','Binomial queue','O(log n) merge/insert/delete-min'],['fibonacci','Fibonacci heap','O(1) amortized insert · O(log n) amortized delete-min']],
 tree:[['avl','AVL tree','O(log n) search/insert/delete'],['rb','Red-black tree','O(log n) search/insert'],['btree','B-tree (degree 2)','O(log n) search/insert'],['23','2–3 tree','O(log n) search/insert']],
 graph:[['dijkstra','Dijkstra','O(V² + E) · array selection'],['bellman','Bellman–Ford','O(VE)'],['floyd','Floyd–Warshall','O(V³)'],['topo','Topological sort','O(V + E)']]
};
function run(lab,algo,values,opts={}){
 let frames=[],ops=0,aux=0,result='',state=null; const trace=opts.trace!==false;
 const step=(label,s,active=[])=>{ops++; if(trace&&frames.length<850)frames.push({label,state:JSON.parse(JSON.stringify(typeof s==='function'?s():s)),active});};
 const finish=(s,message)=>{state=s;result=message; if(trace)frames.push({label:message,state:JSON.parse(JSON.stringify(s)),active:[]});};
 const start=performance.now();
 if(lab==='hash'){
  let cap=Number(opts.capacity)||11;cap=Math.max(3,Math.min(997,cap));const prime=n=>{while(true){let ok=true;for(let i=2;i*i<=n;i++)if(n%i===0){ok=false;break;}if(ok)return n;n++;}}; cap=prime(cap);
  let table=Array.from({length:cap},()=>[]),collisions=0;const mod=(x,m)=>((x%m)+m)%m;
  if(algo==='extend'){
   let depth=1,dir=[0,1],buckets=[{depth:1,keys:[]},{depth:1,keys:[]}];
   const snap=()=>({kind:'hash',rows:dir.map(i=>buckets[i].keys),caption:`Global depth ${depth} · ${buckets.length} buckets`});
   for(const v of values){while(true){const j=mod(v,2**depth),b=buckets[dir[j]];if(b.keys.includes(v))break;if(b.keys.length<3){b.keys.push(v);step(`Insert ${v} in bucket ${dir[j]}`,snap,[j]);break;}collisions++;if(b.depth>=12){b.keys.push(v);step('Depth limit: overflow bucket',snap,[j]);break;}if(b.depth===depth){dir=dir.concat(dir);depth++;}const old=dir[j],bit=2**b.depth;b.depth++;const newId=buckets.length;buckets.push({depth:b.depth,keys:[]});for(let k=0;k<dir.length;k++)if(dir[k]===old&&(k&bit))dir[k]=newId;const keys=b.keys.splice(0);for(const x of keys)buckets[dir[mod(x,2**depth)]].keys.push(x);step(`Split bucket ${old}`,snap,[j]);}}
   aux=dir.length+buckets.length;finish(snap(),`${values.length} inputs · ${collisions} bucket splits`);
  }else{
   const chaining=['chain','universal'].includes(algo);const snap=()=>({kind:'hash',rows:table,caption:`Capacity ${cap} · Collisions ${collisions}`});
   const index=v=>algo==='universal'?mod(mod(37*v+19,2147483647),cap):mod(v,cap);
   function insert(v){let h=index(v);if(chaining){if(table[h].length)collisions++;table[h].push(v);step(`Insert ${v} at ${h}`,snap,[h]);return true;}for(let i=0;i<cap;i++){let j=mod(h+(algo==='quadratic'?i*i:algo==='double'?i*(1+mod(v,cap-1)):i),cap);if(!table[j].length){table[j]=[v];step(`Insert ${v} at ${j}`,snap,[j]);return true;}collisions++;step(`Collision at ${j}`,snap,[j]);}return false;}
   let skipped=0,count=0;for(const v of values){if(algo==='rehash'&&(count+1)/cap>.7){let old=table.flat();cap=prime(cap*2);table=Array.from({length:cap},()=>[]);step(`Grow table to ${cap}`,snap);for(const x of old)insert(x);}if(insert(v))count++;else skipped++;}aux=cap+count;finish(snap(),`${count} inserted · ${collisions} collisions · ${skipped} unplaced`);
  }
 }else if(lab==='heap'){
  let a=[],removed=[];const cmp=(x,y)=>algo==='max'?x>y:x<y;
  const snap=()=>({kind:'heap',items:a.slice(),removed:removed.slice(),caption:'Array representation of the heap'});
  if(algo==='min'||algo==='max'){
   for(const v of values){a.push(v);let i=a.length-1;step(`Append ${v}`,snap,[i]);while(i>0){let p=(i-1)>>1;step('Compare parent and child',snap,[p,i]);if(!cmp(a[i],a[p]))break;[a[i],a[p]]=[a[p],a[i]];step('Percolate up',snap,[p,i]);i=p;}}
   if(opts.action==='delete'){while(a.length){removed.push(a[0]);let last=a.pop();if(a.length){a[0]=last;let i=0;while(true){let b=i,l=2*i+1,r=l+1;if(l<a.length&&cmp(a[l],a[b]))b=l;if(r<a.length&&cmp(a[r],a[b]))b=r;step('Compare children',snap,[i,b]);if(b===i)break;[a[i],a[b]]=[a[b],a[i]];step('Percolate down',snap,[i,b]);i=b;}}step('Remove root',snap);}}
   aux=values.length;finish(snap(),removed.length?`Removal order: ${removed.join(', ')}`:`Root: ${a[0]??'empty'}`);
  }else{
   let roots=[];const forest=()=>({kind:'tree',nodes:roots.map(n=>serialize(n)),caption:`${roots.length} root trees · removed: ${removed.join(', ')}`});
   function serialize(n){return {label:String(n.key),children:n.children.map(serialize)};}
   function consolidate(){const by=new Map();for(let x of roots){while(by.has(x.children.length)){let y=by.get(x.children.length);by.delete(x.children.length);if(y.key<x.key)[x,y]=[y,x];x.children.push(y);step(`Link ${y.key} under ${x.key}`,()=>({kind:'tree',nodes:[serialize(x)],caption:'Consolidate equal degrees'}));}by.set(x.children.length,x);}roots=[...by.values()];}
   for(const v of values){roots.push({key:v,children:[]});if(algo==='binomial')consolidate();step(`Insert ${v}`,forest);}
   if(opts.action==='delete')while(roots.length){let idx=0;for(let i=1;i<roots.length;i++){if(roots[i].key<roots[idx].key)idx=i;ops++;}const x=roots.splice(idx,1)[0];removed.push(x.key);roots.push(...x.children);consolidate();step(`Delete min ${x.key}`,forest);}
   aux=values.length;finish(forest(),removed.length?`Removal order: ${removed.join(', ')}`:`Minimum: ${roots.length?Math.min(...roots.map(x=>x.key)):'empty'}`);
  }
 }else if(lab==='tree'){
  let top=null;const node=(key,color='black')=>({key,color,h:1,left:null,right:null});const height=n=>n?n.h:0;const up=n=>n.h=1+Math.max(height(n.left),height(n.right));
  const binary=n=>n?{label:String(n.key),color:n.color,children:[n.left?binary(n.left):null,n.right?binary(n.right):null]}:null;
  const snap=()=>({kind:'tree',nodes:top?[binary(top)]:[],caption:algo==='rb'?'Red-black tree':'AVL tree'});
  function left(n){let x=n.right;n.right=x.left;x.left=n;up(n);up(x);step(`Left rotation at ${n.key}`,()=>({kind:'tree',nodes:[binary(x)]}));return x;}
  function right(n){let x=n.left;n.left=x.right;x.right=n;up(n);up(x);step(`Right rotation at ${n.key}`,()=>({kind:'tree',nodes:[binary(x)]}));return x;}
  const red=n=>n&&n.color==='red';function balance(n){up(n);let b=height(n.left)-height(n.right);if(b>1){if(height(n.left.left)<height(n.left.right))n.left=left(n.left);return right(n);}if(b< -1){if(height(n.right.right)<height(n.right.left))n.right=right(n.right);return left(n);}return n;}
  function add(n,v){if(!n)return node(v,algo==='rb'?'red':'black');ops++;if(v<n.key)n.left=add(n.left,v);else if(v>n.key)n.right=add(n.right,v);else return n;if(algo==='avl')return balance(n);if(red(n.right)&&!red(n.left)){let c=n.color;n=left(n);n.color=c;n.left.color='red';}if(red(n.left)&&red(n.left.left)){let c=n.color;n=right(n);n.color=c;n.right.color='red';}if(red(n.left)&&red(n.right)){n.color=n.color==='red'?'black':'red';n.left.color='black';n.right.color='black';step('Color flip',{kind:'tree',nodes:[binary(n)]});}up(n);return n;}
  function del(n,v){if(!n)return n;ops++;if(v<n.key)n.left=del(n.left,v);else if(v>n.key)n.right=del(n.right,v);else{if(!n.left)return n.right;if(!n.right)return n.left;let x=n.right;while(x.left)x=x.left;n.key=x.key;n.right=del(n.right,x.key);}return balance(n);}
  if(algo==='avl'||algo==='rb'){
   for(const v of values){top=add(top,v);top.color='black';step(`Insert ${v}`,snap);}
   let target=Number(opts.target??values[0]);if(opts.action==='delete'&&algo==='avl'){top=del(top,target);step(`Delete ${target}`,snap);}else if(opts.action==='search'){let n=top;while(n&&n.key!==target){step(`Inspect ${n.key}`,snap,[n.key]);n=target<n.key?n.left:n.right;}step(n?`Found ${target}`:`${target} not found`,snap,[target]);result=n?`Found ${target}`:`${target} not found`;}
   aux=values.length;finish(snap(),result||`Height: ${height(top)} · root: ${top?.key??'empty'}`);
  }else{
   const max=algo==='23'?2:3;let t={keys:[],children:[]};const ser=n=>({label:n.keys.join(' | '),children:n.children.map(ser)});const ss=()=>({kind:'tree',nodes:[ser(t)],caption:algo==='23'?'2–3 tree':'B-tree degree 2'});
   function ins(n,v){let i=0;while(i<n.keys.length&&v>n.keys[i]){i++;ops++;}if(n.keys[i]===v)return null;if(n.children.length){const s=ins(n.children[i],v);if(s){n.keys.splice(i,0,s.key);n.children.splice(i+1,0,s.right);}}else n.keys.splice(i,0,v);if(n.keys.length<=max)return null;let mid=Math.floor(n.keys.length/2),key=n.keys[mid],right={keys:n.keys.splice(mid+1),children:n.children.length?n.children.splice(mid+1):[]};n.keys.pop();step(`Split and promote ${key}`,{kind:'tree',nodes:[ser(n),ser(right)]});return {key,right};}
   for(const v of values){const s=ins(t,v);if(s)t={keys:[s.key],children:[t,s.right]};step(`Insert ${v}`,ss);}
   let target=Number(opts.target??values[0]);if(opts.action==='search'){let n=t,found=false;while(n){step(`Inspect ${n.keys.join(', ')}`,ss);let i=0;while(i<n.keys.length&&target>n.keys[i]){i++;ops++;}if(n.keys[i]===target){found=true;break;}n=n.children[i];}result=found?`Found ${target}`:`${target} not found`;}
   aux=values.length;finish(ss(),result||`Root: ${t.keys.join(' | ')}`);
  }
 }else if(lab==='graph'){
  const edges=opts.edges||[],V=opts.vertices||6,s=opts.source||0;let d=Array(V).fill(Infinity),prev=Array(V).fill(-1),order=[],negative=false;d[s]=0;
  const snap=()=>({kind:'graph',vertices:V,edges,dist:d.map(x=>Number.isFinite(x)?x:'∞'),order,caption:'Distances from source '+s});
  if(algo==='dijkstra'){
   if(edges.some(e=>e[2]<0))throw Error('Dijkstra requires nonnegative edge weights.');let done=new Set(),adj=Array.from({length:V},()=>[]);for(const e of edges)adj[e[0]].push(e);for(let i=0;i<V;i++){let u=-1;for(let j=0;j<V;j++){ops++;if(!done.has(j)&&(u===-1||d[j]<d[u]))u=j;}if(u===-1||!Number.isFinite(d[u]))break;done.add(u);order.push(u);step(`Settle vertex ${u}`,snap,[u]);for(const [a,b,w] of adj[u]){if(d[u]+w<d[b]){d[b]=d[u]+w;prev[b]=u;}step(`Relax ${a} → ${b}`,snap,[a,b]);}}
  }else if(algo==='bellman'){
   for(let i=1;i<V;i++){let changed=false;for(const [a,b,w] of edges){if(d[a]+w<d[b]){d[b]=d[a]+w;prev[b]=a;changed=true;}step(`Pass ${i}: relax ${a} → ${b}`,snap,[a,b]);}if(!changed)break;}negative=edges.some(([a,b,w])=>d[a]+w<d[b]);
  }else if(algo==='floyd'){
   let m=Array.from({length:V},(_,i)=>Array.from({length:V},(_,j)=>i===j?0:Infinity));for(const [a,b,w] of edges)m[a][b]=Math.min(m[a][b],w);for(let k=0;k<V;k++){for(let i=0;i<V;i++)for(let j=0;j<V;j++){m[i][j]=Math.min(m[i][j],m[i][k]+m[k][j]);ops++;}d=m[s];step(`Allow intermediate vertex ${k}`,{...snap(),matrix:m.map(r=>r.map(x=>Number.isFinite(x)?x:'∞'))},[k]);}negative=m.some((r,i)=>r[i]<0);aux=V*V;finish({...snap(),matrix:m.map(r=>r.map(x=>Number.isFinite(x)?x:'∞'))},negative?'Negative cycle detected':'All-pairs shortest paths calculated');
  }else{
   let deg=Array(V).fill(0),adj=Array.from({length:V},()=>[]);for(const [a,b] of edges){deg[b]++;adj[a].push(b);}let q=deg.flatMap((x,i)=>x===0?[i]:[]);for(let h=0;h<q.length;h++){let u=q[h];order.push(u);step(`Output ${u}`,snap,[u]);for(const b of adj[u]){if(--deg[b]===0)q.push(b);ops++;}}negative=order.length!==V;result=negative?'Directed cycle detected':`Topological order: ${order.join(' → ')}`;
  }if(!state){aux=V+edges.length;finish(snap(),result||(negative?'Reachable negative cycle detected':`Distances: ${d.map(x=>Number.isFinite(x)?x:'∞').join(', ')}`));}
 }
 return {frames,operations:ops,elapsed:performance.now()-start,spaceUnits:aux,result,state};
}
root.AlgoVerse={CATALOG,run};if(typeof module!=='undefined')module.exports=root.AlgoVerse;
})(typeof window!=='undefined'?window:globalThis);
