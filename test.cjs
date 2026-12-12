/* Run locally: node test.cjs. No dependencies. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').split('<script>')[1].split('/* Interactive worksheet')[0];
const M=vm.runInNewContext(src+'\nMathCore');
const close=(a,b,t=1e-8)=>assert.ok(Math.abs(a-b)<t,`${a} != ${b}`);
const xs=[[1094.883,820.085,109.821],[503.891,1598.698,117.685],[2349.343,207.658,151.387],[1395.320,1348.853,215.261]],ys=[[10037.81,5262.09,772.04],[10956.68,5128.17,783],[8780.08,4840.29,782.62],[10185.80,4700.21,851.32]],ct=xs.map((x,i)=>({id:String(i+1),x,Y:ys[i],w:1})),target=[{id:'5',x:[265.346,1003.470,78.609]}];
let bw=M.solve(ct,target,{method:'bw'}),ex=M.solve(ct,target,{method:'exact'});close(bw.stats.rmse,12.811874872810948);close(ex.stats.rmse,.03949761864353813);close(ex.out[0].Y[0],10721.996827274885);assert.ok(ex.aux.J.converged);assert.ok(bw.warnings.some(s=>s.includes('sudut kecil')));
let cf=M.solve(ct,target,{method:'bw',convention:'cf'});for(let i=0;i<3;i++)close(cf.out[0].Y[i],bw.out[0].Y[i]);close(cf.params.find(p=>p[0]==='rx')[1],-bw.params.find(p=>p[0]==='rx')[1]);
let x=[[1,2,3],[8,1,4],[-2,5,3],[3,-4,10]],T=[100,-200,70],k=1.05,ang=1.9,R=M.quatR([Math.cos(ang/2),0,0,Math.sin(ang/2)]);let c=x.map((x,i)=>({id:String(i),x,Y:M.mv(R,x).map((v,j)=>T[j]+k*v),w:i+1}));let fit=M.solve(c,[],{method:'exact'});close(fit.stats.rmse,0);close(fit.s,k-1);fit.T.forEach((v,i)=>close(v,T[i]));
let sh=M.solve([{id:'A',x:[1,2,3],Y:[4,6,8],w:1}],[],{method:'shift'});close(sh.stats.rmse,0);assert.equal(sh.stats.sigma,null);
let col=[0,1,2].map(i=>({id:String(i),x:[i,0,0],Y:[i,0,0],w:1}));assert.throws(()=>M.solve(col,[],{method:'bw'}),/rank-deficient/);assert.throws(()=>M.solve(col,[],{method:'exact'}),/rank-deficient/);
let limited=M.solve(ct,target,{method:'exact',maxIter:1,tol:1e-12});assert.ok(!limited.aux.J.converged);assert.ok(limited.warnings.some(s=>s.includes('belum konvergen')));
console.log('All numerical regression tests passed.');
