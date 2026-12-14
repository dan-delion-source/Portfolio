'use client';
import { useEffect, useRef, useState } from 'react';
import { Shell, home } from './shell';
import Window from './Window';
import './desktop.css';

type App = 'Terminal' | 'Files';
const welcome = 'Welcome to Daniel’s workstation.\nBrowse with ls, create files in ~/workspace, or read maintenance.txt for the flag hunt.\n';

export default function Desktop() {
  const [shell] = useState(() => new Shell());
  const [active, setActive] = useState<App | null>('Terminal');
  const [shown,setShown] = useState({Terminal:true,Files:false});
  const [folder, setFolder] = useState(home);
  const [document, setDocument] = useState('');
  const [notice, setNotice] = useState('');
  const [date, setDate] = useState('');
  const [line, setLine] = useState('');
  const [log, setLog] = useState(welcome);
  const [menu, setMenu] = useState(false);
  const history = useRef<string[]>([]);
  const cursor = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const output = useRef<HTMLPreElement>(null);

  useEffect(() => {
    try { shell.loadWorkspace(); } catch { /* Storage may be unavailable. */ }
    const tick = () => setDate(new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}));
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, [shell]);
  useEffect(() => {
    if (active === 'Terminal') input.current?.focus();
  }, [active]);
  useEffect(() => {
    if (output.current) output.current.scrollTop = output.current.scrollHeight;
  }, [log, active]);

  function hide(app: App) {
    setShown(old=>({...old,[app]:false}));
    const other=app==='Terminal'?'Files':'Terminal';
    setActive(shown[other]?other:null);
  }
  function open(app: App) { setShown(old=>({...old,[app]:true})); setActive(app); setMenu(false); }
  function browse(path: string) {
    if (shell.blocked(path)) { setNotice('Permission denied: ' + path); return; }
    setNotice('');
    if (shell.files[path] === null) { setFolder(path); setDocument(''); }
    else setDocument(path);
    open('Files');
  }
  const prompt = shell.role + '@dan:' + shell.cwd.replace(home, '~') + (shell.role === 'root' ? '# ' : '$ ');
  function submit() {
    const command = line.trim();
    if (!command) return;
    const result = shell.run(command);
    setLog(command === 'clear' ? '' : log + prompt + command + '\n' + (result ? result + '\n' : ''));
    history.current.push(command);
    cursor.current = history.current.length;
    setLine('');
    input.current?.focus();
  }

  return <main className="desktop">
    <div className="panel"><button aria-expanded={menu} onClick={() => setMenu(!menu)}>▦ Applications</button><span>dan-workstation</span><time>{date}</time><a href="/">Exit to portfolio ↗</a></div>
    {menu && <div className="apps-menu">{(['Terminal','Files'] as const).map(app => <button key={app} onClick={() => open(app)}>{app}</button>)}</div>}
    <div className="wallpaper" aria-hidden="true"><b>~/</b><i>dan-workstation</i></div>
    <div className="work-area">
      <aside><button onClick={() => browse(home)}><b>⌂</b>Home</button><button onClick={() => browse(home+'/projects')}><b>▤</b>Projects</button><button onClick={() => open('Terminal')}><b>❯_</b>Terminal</button></aside>
      <Window name="Terminal" visible={shown.Terminal} focused={active==='Terminal'} focus={()=>setActive('Terminal')} hide={()=>hide('Terminal')}>
        <div className="terminal-body"><pre ref={output} role="log">{log}</pre>
          <form onSubmit={e => { e.preventDefault(); submit(); }}><label htmlFor="command">{prompt}</label><input id="command" ref={input} value={line} spellCheck={false} autoComplete="off" autoCapitalize="none" onChange={e=>setLine(e.target.value)} onKeyDown={e=>{
            if(e.key==='Tab'){const next=shell.complete(line);if(next){e.preventDefault();setLine(next)}}
            if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();cursor.current=Math.max(0,Math.min(history.current.length,cursor.current+(e.key==='ArrowUp'?-1:1)));setLine(history.current[cursor.current]||'')}
            if(e.ctrlKey && e.key==='l'){e.preventDefault();setLog('')}
          }}/><button>Run</button></form></div>
      </Window>
      <Window name="Files" visible={shown.Files} focused={active==='Files'} focus={()=>setActive('Files')} hide={()=>hide('Files')}>
          <div className="file-body"><div className="pathbar"><button aria-label="Parent directory" onClick={()=>browse(document ? folder : folder.slice(0,folder.lastIndexOf('/')) || '/')}>↑</button><code>{document || folder}</code></div>
          {notice && <p role="status">{notice}</p>}
          {document ? <pre>{shell.files[document]}</pre> : <><div className="file-grid">{shell.children(folder).map(name=><button key={name} onClick={()=>browse(shell.resolve(folder+'/'+name))}><b>{name.endsWith('/')?'▰':'≡'}</b>{name.replace(/\/$/,'')}</button>)}</div>
          {!shell.children(folder).length && <p>Empty folder</p>}
          <button onClick={()=>{shell.cwd=folder;open('Terminal')}}>Open terminal here</button></>}
          </div>
      </Window>
    </div>
    <nav className="dock" aria-label="Desktop applications">{(['Terminal','Files'] as const).map(app=><button key={app} aria-pressed={active===app} onClick={()=>open(app)}>{app==='Terminal'?'❯_':'▰'} {app}</button>)}</nav>
  </main>;
}
