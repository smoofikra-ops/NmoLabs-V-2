import { test } from 'node:test';
import assert from 'node:assert/strict';
import { protectPublicPost } from '../api/_security';

type Fake = { statusCode: number; payload?: any; headers: Record<string,string>; setHeader:(key:string,value:string)=>Fake; status:(code:number)=>Fake; json:(value:any)=>Fake };
function fakeResponse(): Fake {
 const res: Fake = {
  statusCode:200,headers:{},
  setHeader(key,value){this.headers[key.toLowerCase()]=value;return this;},
  status(code){this.statusCode=code;return this;},
  json(value){this.payload=value;return this;},
 };
 return res;
}
function fakeRequest(overrides: Record<string,unknown> = {}): any {
 return {
   method:'POST',
   headers:{host:'www.nmolabs.com',origin:'https://www.nmolabs.com','content-type':'application/json'},
   body:{url:'https://example.com'},
   socket:{remoteAddress:'127.0.0.1'},
   ...overrides,
 };
}
let counter=0;
const area=()=>`security-unit-${++counter}`;

test('accepts valid same-origin JSON POST',()=>{
 const res=fakeResponse();
 assert.equal(protectPublicPost(fakeRequest(),res as any,area(),4,60_000),true);
 assert.equal(res.statusCode,200);
});
test('rejects methods other than POST',()=>{
 const res=fakeResponse();
 assert.equal(protectPublicPost(fakeRequest({method:'GET'}),res as any,area(),4,60_000),false);
 assert.equal(res.statusCode,405);
});
test('rejects invalid content type',()=>{
 const res=fakeResponse();
 assert.equal(protectPublicPost(fakeRequest({headers:{host:'www.nmolabs.com',origin:'https://www.nmolabs.com','content-type':'text/plain'}}),res as any,area(),4,60_000),false);
 assert.equal(res.statusCode,415);
});
test('rejects cross-origin browser POST',()=>{
 const res=fakeResponse();
 assert.equal(protectPublicPost(fakeRequest({headers:{host:'www.nmolabs.com',origin:'https://attacker.example','content-type':'application/json'}}),res as any,area(),4,60_000),false);
 assert.equal(res.statusCode,403);
});
test('rejects Fetch Metadata cross-site requests',()=>{
 const res=fakeResponse();
 assert.equal(protectPublicPost(fakeRequest({headers:{host:'www.nmolabs.com','sec-fetch-site':'cross-site','content-type':'application/json'}}),res as any,area(),4,60_000),false);
 assert.equal(res.statusCode,403);
});
test('rejects oversized JSON payload',()=>{
 const res=fakeResponse();
 assert.equal(protectPublicPost(fakeRequest({body:{notes:'x'.repeat(33*1024)}}),res as any,area(),4,60_000),false);
 assert.equal(res.statusCode,413);
});
test('throttles repeated requests per area and client',()=>{
 const key=area();
 const request=fakeRequest();
 const first=fakeResponse();
 assert.equal(protectPublicPost(request,first as any,key,2,60_000),true);
 assert.equal(protectPublicPost(request,fakeResponse() as any,key,2,60_000),true);
 const last=fakeResponse();
 assert.equal(protectPublicPost(request,last as any,key,2,60_000),false);
 assert.equal(last.statusCode,429);
 assert.ok(Number(last.headers['retry-after'])>0);
});
