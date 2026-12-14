import {about,email,linkedin,experience,github,projects,projectUrl,skills,writing,certifications,tryHackMe} from '../content';
export const home='/home/user';
const entries:Record<string,string|null>={
 '/':null,'/home':null,[home]:null,[home+'/workspace']:null,[home+'/projects']:null,[home+'/writing']:null,
 [home+'/about.txt']:about,[home+'/skills.txt']:skills.join(', '),
 [home+'/contact.txt']:[email,github,linkedin,tryHackMe].join('\n'),
 [home+'/certifications.txt']:certifications.map(c => c.name + ' — ' + c.issuer + ', ' + c.year).join('\n'),
 [home+'/experience.txt']:Object.values(experience).join('\n'),
 [home+'/maintenance.txt']:'The night shift needs an operator. Read /var/log/relay.txt. Submit the active relay name with answer NAME.',
 '/var':null,'/var/log':null,'/var/log/relay.txt':'fern   offline\naster  online\nreed   offline',
 '/operator':null,'/operator/handoff.txt':'Administrator puzzle: read the initials of the three relay names in log order. Use answer WORD.',
 '/root':null,'/root/flag.txt':'FLAG{night_shift_complete}\nYou recovered the flag.',
 [home+'/walkthrough.txt']:'cat ~/maintenance.txt\ncat /var/log/relay.txt\nanswer aster\ncat /operator/handoff.txt\nanswer far\ncat /root/flag.txt'
};
for(const p of projects)entries[home+'/projects/'+p.repo.toLowerCase()+'.txt']=[p.name,p.description,'Source: '+projectUrl(p),...(p.liveUrl ? ['Live site: '+p.liveUrl] : [])].join('\n');
for (const article of writing) {
  entries[home + '/writing/' + article.slug + '.txt'] =
    [article.title, article.description, article.url].join('\n');
}

export class Shell{
 cwd=home; role='user';
 files: Record<string, string | null> = {...entries};
 loadWorkspace() {
   const saved: unknown = JSON.parse(localStorage.getItem('dan-workspace') || '{}');
   if (!saved || typeof saved !== 'object') return;
   for (const [path, value] of Object.entries(saved)) {
     if (path.startsWith(home + '/workspace/') && this.resolve(path) === path &&
         (value === null || typeof value === 'string')) this.files[path] = value;
   }
 }
 saveWorkspace() {
   const personal = Object.entries(this.files).filter(([path]) => path.startsWith(home + '/workspace/'));
   try { localStorage.setItem('dan-workspace', JSON.stringify(Object.fromEntries(personal))); }
   catch { return 'Saved for this session only.'; }
   return '';
 }
 write(path: string, value: string | null) {
   if (!path.startsWith(home + '/workspace/')) return 'Write files under ~/workspace.';
   const parent = path.slice(0, path.lastIndexOf('/'));
   if (this.files[parent] !== null) return 'Parent directory does not exist';
   if (this.files[path] === null || (value === null && path in this.files)) return 'Already exists';
   this.files[path] = value;
   return this.saveWorkspace();
 }
 resolve(input:string){
 const path=input.replace(/^~(?=\/|$)/,home);
 const parts:string[]=[];
 for(const part of (path.startsWith('/')?path:this.cwd+'/'+path).split('/')){
 if(part==='..')parts.pop();else if(part&&part!=='.')parts.push(part);
 }
 return '/'+parts.join('/');
 }
 children(path:string){const prefix=path==='/'?'/':path+'/';return Object.keys(this.files).filter(k=>k.startsWith(prefix)&&k!==path&&!k.slice(prefix.length).includes('/')).map(k=>k.slice(prefix.length)+(this.files[k]===null?'/':''));}
 blocked(path:string){return (/^\/root(?:\/|$)/.test(path)&&this.role!=='root')||(/^\/operator(?:\/|$)/.test(path)&&this.role==='user');}
 run(line:string){
 const [cmd,arg='']=line.trim().split(/\s+/);
 const path=this.resolve(arg);
 switch(cmd){
 case 'help':return 'mkdir · touch · echo TEXT > FILE (under ~/workspace)\npwd · ls [path] · cd [path] · cat FILE · whoami · clear · answer WORD\nTry cat maintenance.txt to begin the flag hunt.';
 case 'mkdir':return arg ? this.write(path, null) : 'Usage: mkdir PATH';
 case 'touch':return !arg ? 'Usage: touch FILE' : typeof this.files[path] === 'string' ? '' : this.write(path, '');
 case 'echo': {
   const match = line.trim().match(/^echo\s+(.*?)\s*(>>?)\s*(\S+)$/);
   if (!match) return line.trim().slice(4).trim();
   const target = this.resolve(match[3]);
   return this.write(target, (match[2]==='>>' ? this.files[target] || '' : '') + match[1] + '\n');
 }
 case 'hostname':return 'dan-workstation';
 case 'pwd':return this.cwd;
 case 'whoami':return this.role;
 case 'clear':return '';
 case 'answer':
 if(this.role==='user'&&arg.toLowerCase()==='aster'){this.role='operator';return 'Operator access granted. Read /operator/handoff.txt.'}
 if(this.role==='operator'&&arg.toLowerCase()==='far'){this.role='root';return 'Administrator access granted. Read /root/flag.txt.'}
 return 'Answer declined. Check the shift notes.';
 case 'cd': case 'ls': case 'cat':{
 const target=cmd==='cd'&&!arg?home:path;
 if(this.blocked(target))return 'Permission denied';
 if(!(target in this.files))return 'No such file or directory';
 if(cmd==='cat')return this.files[target]??'Is a directory';
 if(cmd==='ls')return this.files[target]===null?this.children(target).join('  '):target;
 if(this.files[target]!==null)return 'Not a directory';
 this.cwd=target;return '';
 }
 default:return 'Unknown command. Type help.';
 }
 }
 complete(line:string){
 const match=line.match(/^(cd|cat|ls) (.*)$/);
 if(!match)return '';
 const word=match[2],prefix=word.slice(0,word.lastIndexOf('/')+1),dir=this.resolve(prefix);
 if(this.blocked(dir))return '';
 const options=this.children(dir).filter(x=>x.startsWith(word.slice(prefix.length)));
 return options.length===1?match[1]+' '+prefix+options[0]:'';
 }
}
