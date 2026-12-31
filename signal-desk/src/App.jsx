import { useState, useEffect, useRef } from 'react'
import { Check, KeyRound, Users, Brain, Undo2, Copy, Download, Plus, Trash2, ArrowLeft, ArrowRight, BookOpen, ClipboardPaste, Columns3, Focus as FocusIcon, Lock, Shield } from 'lucide-react'
import { LANES, ORDER, HATS, parse, matches, isRisky, ticket, reply, compile, suggest, STARTERS, SAMPLE, MESSY, uid } from './logic.js'

const LOOK = {
  STAMP: { icon: Check, tint: 'bg-[#e4faf2] border-[#a9ead1]', text: 'text-mintink', why: 'Low risk. Clear with one tap.' },
  UNBLOCK: { icon: KeyRound, tint: 'bg-[#fffbeb] border-[#f3d9a4]', text: 'text-amberink', why: 'Claude needs one answer.' },
  TEAM: { icon: Users, tint: 'bg-[#eceef9] border-[#c5caea]', text: 'text-ink', why: 'Someone else can do it.' },
  YOU: { icon: Brain, tint: 'bg-[#fff1f2] border-[#f6c3cc]', text: 'text-coral', why: 'Only you should decide.' },
}
const KEY = 'signal-desk-1', q = new URLSearchParams(location.search)
const FIELDS = ['Unassigned', 'Platform pair', 'Security pair', 'Mentee', 'Next free person']
const sampleItems = r => parse(SAMPLE, r)
function boot() {
  let s = { items: [], rules: STARTERS(), opts: { short: true, sec: true, guard: true }, hats: [...HATS], calm: false, sample: false }
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && Array.isArray(d.items) && Array.isArray(d.rules)) s = { ...s, ...d } } catch { /* start fresh */ }
  if (q.get('calm') === '1') s.calm = true
  if (q.get('sample') === '1' || (q.get('view') === 'focus' && !s.items.some(i => !i.done))) s = { ...s, items: sampleItems(s.rules), sample: true }
  return s
}
const Btn = ({ main, className = '', ...p }) => <button type="button" className={`btn ${main ? 'main' : ''} ${className}`} {...p} />
const Toggle = ({ on, children, ...p }) => <button type="button" aria-pressed={on} className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-3 py-1.5 text-left font-medium leading-tight ${on ? 'border-ink bg-ink text-white' : 'border-[#c8cbd9] bg-white text-ink'}`} {...p}>{on && <Check size={16} className="shrink-0" />}{children}</button>

export default function App() {
  const [S, setS] = useState(boot), [hist, setHist] = useState([]), [toast, setToast] = useState(''), [manual, setManual] = useState('')
  const [tab, setTab] = useState(q.get('tab') === 'rules' ? 'rules' : 'desk'), [view, setView] = useState(q.get('view') === 'focus' ? 'focus' : 'lanes')
  const [text, setText] = useState(''), [open, setOpen] = useState(false), [at, setAt] = useState(0), [all, setAll] = useState(false)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch { /* storage is off */ } }, [S])
  useEffect(() => { document.body.classList.toggle('calm', S.calm) }, [S.calm])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 5000); return () => clearTimeout(t) }, [toast])
  const act = (next, msg) => { setHist([...hist.slice(-40), S]); setS({ ...S, ...next }); if (msg) setToast(msg) }
  const edit = (id, p) => setS(s => ({ ...s, items: s.items.map(i => i.id === id ? { ...i, ...p } : i) }))
  const undo = () => { if (!hist.length) return; const p = hist.at(-1); setS({ ...p, calm: S.calm }); setHist(hist.slice(0, -1)); setToast('Undone') }
  const change = (id, p, msg) => act({ items: S.items.map(i => i.id === id ? { ...i, ...p } : i) }, msg)
  const done = i => change(i.id, { done: true }, 'Cleared')
  const move = (i, lane) => change(i.id, { lane, src: 'Moved by you' }, 'Moved to ' + LANES[lane].name)
  const live = S.items.filter(i => !i.done), by = l => live.filter(i => i.lane === l), cleared = S.items.filter(i => i.done)
  const queue = ORDER.flatMap(by), cur = queue[Math.min(at, queue.length - 1)]
  async function copy(t, msg = 'Copied') {
    try { await navigator.clipboard.writeText(t); setToast(msg) } catch {
      const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select()
      let ok = false; try { ok = document.execCommand('copy') } catch { /* blocked */ } a.remove()
      ok ? setToast(msg) : setManual(t)
    }
  }
  const add = () => {
    const got = parse(text, S.rules)
    if (!got.length) return setToast(text.trim() ? 'No items found in that text' : 'Paste something first')
    act({ items: [...(S.sample ? [] : S.items), ...got], sample: false }, `${got.length} ${got.length === 1 ? 'item' : 'items'} added`); setText(''); setOpen(false); setAt(0)
  }
  const load = () => { act({ items: sampleItems(S.rules), sample: true }, 'Sample loaded. Undo brings your items back.'); setTab('desk'); setAt(0); setOpen(false) }
  const saveRule = (item, r) => {
    const rule = { id: uid(), on: true, ...r }; let extra = 0
    const items = S.items.map(i => {
      if (i.id === item.id) return { ...i, done: true, answer: r.text }
      if (i.done || i.lane !== 'UNBLOCK' || !matches(rule, i.raw)) return i
      extra++; const lane = r.lane === 'STAMP' && isRisky(i.raw) ? 'YOU' : r.lane
      return { ...i, lane, answer: r.text, src: 'Matched rule: ' + r.keyword }
    })
    act({ rules: [...S.rules, rule], items }, extra ? `Rule saved. ${extra} more matched.` : 'Rule saved')
  }
  useEffect(() => {
    const f = e => {
      if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || tab !== 'desk' || manual) return
      const k = e.key.toLowerCase()
      if (k === 'z') return undo()
      if (view !== 'focus' || !cur) return
      if (k === 'arrowright') setAt(Math.min(at + 1, queue.length - 1))
      else if (k === 'arrowleft') setAt(Math.max(Math.min(at, queue.length - 1) - 1, 0))
      else if (k === 's' && !e.repeat) done(cur)
      else if (k === 'd' && cur.lane !== 'TEAM') move(cur, 'TEAM')
      else if (k === 'u') { const x = document.querySelector('[data-answer]'); if (x) { e.preventDefault(); x.focus() } else if (cur.lane !== 'UNBLOCK') move(cur, 'UNBLOCK') }
      else if (k === 'l') setView('lanes')
    }
    addEventListener('keydown', f); return () => removeEventListener('keydown', f)
  })
  // On phones only the counts and lane links stay pinned, so the cards keep the screen.
  const head = useRef(null), row = useRef(null), [top, setTop] = useState(0)
  useEffect(() => {
    const fit = () => { const t = innerWidth < 768 ? row.current.offsetHeight + 12 : 0; setTop(-t); document.documentElement.style.scrollPaddingTop = head.current.offsetHeight - t + 12 + 'px' }
    const ro = new ResizeObserver(fit); ro.observe(head.current); return () => ro.disconnect()
  }, [])
  const api = { edit, change, done, move, copy, saveRule }
  const counts = ORDER.map(l => `${by(l).length} ${LANES[l].short.toLowerCase()}`).join(' · ') + ` · ${cleared.length} done`
  const pasting = open || !S.items.length
  const answered = by('UNBLOCK').filter(i => i.answer.trim())

  return <>
    <header ref={head} style={{ top }} className={`sticky z-20 border-b border-line ${S.calm ? 'bg-[#faf6ef]' : 'bg-[#f7f8fa]'}`}>
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
        <div ref={row} className="flex flex-wrap items-center gap-2">
          <h1 className="mr-auto flex items-center gap-2 text-xl font-extrabold"><svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect width="26" height="26" rx="7" fill="#171c46" /><path d="M7 18v-4M13 18V8M19 18v-7" stroke="#34d6a0" strokeWidth="3" strokeLinecap="round" /></svg>Signal Desk</h1>
          <nav className="flex gap-2" aria-label="Pages"><Toggle on={tab === 'desk'} onClick={() => setTab('desk')}>Desk</Toggle><Toggle on={tab === 'rules'} onClick={() => setTab('rules')}>Rules ({S.rules.length})</Toggle></nav>
          <div className="flex gap-2"><Btn aria-pressed={S.calm} onClick={() => setS({ ...S, calm: !S.calm })}><BookOpen size={18} />{S.calm ? 'Calm on' : 'Calm reading'}</Btn><Btn onClick={load}>Load sample</Btn></div>
        </div>
        {tab === 'desk' && S.items.length > 0 && <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
          <p className="font-semibold tabular-nums" aria-live="polite">{counts}</p>
          {view === 'lanes' && <nav aria-label="Jump to a lane" className="flex w-full gap-1 md:hidden">{ORDER.map(l => <a key={l} href={'#lane-' + l} onClick={e => { e.preventDefault(); document.getElementById('lane-' + l).scrollIntoView() }} className={`flex min-h-11 flex-1 items-center justify-center rounded-lg border text-sm font-semibold ${LOOK[l].tint} ${LOOK[l].text}`}>{LANES[l].short}</a>)}</nav>}
        </div>}
      </div>
    </header>

    <main className="mx-auto max-w-7xl px-4 pb-16 pt-5 sm:px-6">
      {tab === 'rules' ? <Rules S={S} act={act} setS={setS} copy={copy} setManual={setManual} setToast={setToast} /> : <>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <p className="mr-auto max-w-[62ch] text-lg">Sort a messy update into four lanes. Save an answer once, so Claude can stop asking.</p>
          {S.items.length > 0 && <div className="flex gap-2"><Toggle on={view === 'lanes'} onClick={() => setView('lanes')}><Columns3 size={18} />Lanes</Toggle><Toggle on={view === 'focus'} onClick={() => setView('focus')}><FocusIcon size={18} />Focus</Toggle></div>}
        </div>
        {S.sample && <p className="pill mb-4 border-ink text-ink">Illustrative sample: made-up data, not real work</p>}
        {pasting ? <section className="card mb-6">
          <label htmlFor="dump" className="mb-2 block text-lg font-bold">Paste an update</label>
          <textarea id="dump" rows={7} className="field" value={text} onChange={e => setText(e.target.value)} aria-describedby="dh" />
          <p id="dh" className="my-2 text-soft">Bullets, tables, review titles, chat messages or plain paragraphs all work.</p>
          <div className="flex flex-wrap gap-2"><Btn main onClick={add}><ClipboardPaste size={18} />Sort it</Btn><Btn onClick={() => setText(MESSY)}>Try a messy example</Btn>{S.items.length > 0 && <Btn onClick={() => setOpen(false)}>Close</Btn>}</div>
        </section> : <div className="mb-5 flex flex-wrap gap-2"><Btn onClick={() => setOpen(true)}><Plus size={18} />Paste update</Btn><Btn disabled={!hist.length} className="disabled:opacity-50" onClick={undo}><Undo2 size={18} />Undo</Btn></div>}

        {S.items.length > 0 && !live.length && <div className="card mb-6 text-center"><Check className="mx-auto text-mintink" size={36} /><h2 className="text-2xl font-extrabold">Desk clear</h2><p>Nothing is waiting for you here.</p></div>}

        {live.length > 0 && view === 'lanes' && <div className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-4">{ORDER.map(l => {
          const L = LOOK[l], list = by(l), shown = l === 'YOU' && !all ? list.slice(0, 3) : list, Icon = L.icon
          return <section key={l} id={'lane-' + l} aria-labelledby={'h-' + l} className={`rounded-[20px] border p-3 ${L.tint}`}>
            <h2 id={'h-' + l} className={`flex items-center gap-2 px-1 text-lg font-bold ${L.text}`}><Icon size={20} />{LANES[l].name}<span className="ml-auto tabular-nums">{list.length}</span></h2>
            <p className="mb-3 px-1 text-[15px]">{L.why}</p>
            {l === 'STAMP' && list.length > 1 && <Btn className="mb-3 w-full" onClick={() => act({ items: S.items.map(i => i.lane === 'STAMP' ? { ...i, done: true } : i) }, `${list.length} cleared`)}>Stamp all {list.length}</Btn>}
            <div className="grid gap-3">{shown.map(i => <Card key={i.id} i={i} {...api} />)}{!list.length && <p className="px-1 pb-1 text-soft">Nothing here.</p>}</div>
            {l === 'YOU' && list.length > 3 && <Btn className="mt-3 w-full" onClick={() => setAll(!all)}>{all ? 'Show only 3' : `Show ${list.length - 3} queued`}</Btn>}
            {l === 'UNBLOCK' && answered.length > 0 && <Btn className="mt-3 w-full" onClick={() => copy(answered.map(reply).join('\n\n'), 'All answers copied')}><Copy size={18} />Copy all answers ({answered.length})</Btn>}
          </section>
        })}</div>}

        {live.length > 0 && view === 'focus' && <section className="mx-auto max-w-xl">
          <div className="mb-3 flex items-center justify-between"><Btn aria-label="Previous item" disabled={!queue.indexOf(cur)} className="disabled:opacity-40" onClick={() => setAt(queue.indexOf(cur) - 1)}><ArrowLeft size={18} /></Btn><p className="font-semibold tabular-nums">Item {queue.indexOf(cur) + 1} of {queue.length}</p><Btn aria-label="Next item" disabled={queue.indexOf(cur) === queue.length - 1} className="disabled:opacity-40" onClick={() => setAt(queue.indexOf(cur) + 1)}><ArrowRight size={18} /></Btn></div>
          <div className={`rounded-[22px] border p-3 ${LOOK[cur.lane].tint}`}><p className={`mb-2 px-1 font-bold ${LOOK[cur.lane].text}`}>{LANES[cur.lane].name}</p><Card key={cur.id} i={cur} big {...api} /></div>
          <p className="mt-3 hidden text-center text-[15px] text-soft md:block">Keys: ← → switch, S stamp, D send to team, U unblock, L lanes, Z undo</p>
        </section>}

        {cleared.length > 0 && <details className="card mt-6"><summary className="min-h-11 cursor-pointer py-2 font-bold">Cleared ({cleared.length})</summary><ul>{cleared.map(i => <li key={i.id} className="flex items-center gap-3 border-t border-line py-2"><span className="mr-auto">{i.title}</span><Btn onClick={() => change(i.id, { done: false }, 'Back on the desk')}>Bring back</Btn></li>)}</ul></details>}
      </>}
      <details className="card mt-6"><summary className="min-h-11 cursor-pointer py-2 font-bold">How this works and what it cannot do</summary><ul className="grid list-disc gap-2 pl-5">
        <li>Sorting once only tidies today. Standing rules go back to Claude, so later updates can be shorter.</li>
        <li>Sorting here is plain word matching, not AI. It can be wrong, so you can move any card.</li>
        <li>Stamping only clears a card here. It approves nothing in your other tools.</li>
        <li>Nothing connects to your work tools or to Claude. You paste in and copy out.</li>
        <li>The sample is made up.</li>
      </ul></details>
      <p className="mt-5 flex items-center gap-2 text-[15px] text-soft"><Lock size={16} className="shrink-0" />Saved in this browser only. Manual paste. No syncing.</p>
    </main>

    {toast && <div role="status" className="pop fixed bottom-5 left-1/2 z-30 flex w-max max-w-[calc(100vw-32px)] -translate-x-1/2 items-center gap-3 rounded-xl bg-ink px-4 py-2 font-semibold text-white">{toast}{hist.length > 0 && !/^(Undone|Copied|All answers|Paste|No items|Downloaded)/.test(toast) && <button type="button" className="min-h-11 px-2 underline underline-offset-4" onClick={undo}>Undo</button>}</div>}
    {manual && <div role="dialog" aria-modal="true" aria-label="Copy manually" className="fixed inset-0 z-40 grid place-items-center bg-ink/60 p-4" onKeyDown={e => e.key === 'Escape' && setManual('')}><div className="card w-full max-w-xl"><label htmlFor="man" className="mb-2 block font-bold">Copy manually</label><textarea id="man" readOnly autoFocus rows={10} className="field" value={manual} onFocus={e => e.target.select()} /><Btn main className="mt-3" onClick={() => setManual('')}>Close</Btn></div></div>}
  </>
}

function Card({ i, big, edit, change, done, move, copy, saveRule }) {
  const [rule, setRule] = useState(null), [moving, setMoving] = useState(false), [more, setMore] = useState('')
  const isReview = i.hat === 'Reviews' || more === 'chips', isSec = i.sec || more === 'sec', yes = Object.values(i.chips).some(Boolean)
  const f = k => 'f-' + k + '-' + i.id
  const startRule = () => {
    if (!i.answer.trim()) { document.getElementById(f('a'))?.focus(); return edit(i.id, { nudge: true }) }
    setRule({ keyword: suggest(i.full), text: i.answer.trim(), lane: 'STAMP' })
  }
  return <article className={`card grid gap-3 ${big ? 'p-6' : ''}`}>
    <h3 className={`font-bold leading-snug ${big ? 'text-2xl' : 'text-[17px]'}`}>{i.title}</h3>
    <div className="flex flex-wrap gap-1.5"><span className="pill">{i.hat}</span><span className="pill">{i.src}</span></div>
    {i.lane === 'STAMP' && i.answer && <p>Your rule: {i.answer}</p>}
    {i.lane === 'UNBLOCK' && !rule && <>
      <div><label htmlFor={f('a')} className="mb-1 block font-semibold">{i.ask || 'What does Claude need to know?'}</label><input id={f('a')} data-answer className="field" autoComplete="off" value={i.answer} onChange={e => edit(i.id, { answer: e.target.value, nudge: false })} />{i.nudge && <p role="alert" className="mt-1 text-coral">Type your answer first.</p>}</div>
      {!i.answer && <div className="flex flex-wrap gap-1.5">{['Use staging defaults', 'Ask the service owner', 'Keep it small, no production changes'].map(t => <button key={t} type="button" className="min-h-11 rounded-lg border border-line px-3 text-left text-[15px] leading-tight hover:border-ink" onClick={() => edit(i.id, { answer: t, nudge: false })}>{t}</button>)}</div>}
      <Btn main onClick={startRule}>Save as standing rule</Btn>
      <Btn onClick={() => i.answer.trim() ? copy(reply(i), 'Copied for Claude') : startRule()}><Copy size={18} />Copy reply</Btn>
    </>}
    {rule && <form className="grid gap-3" onSubmit={e => { e.preventDefault(); if (rule.keyword.trim() && rule.text.trim()) saveRule(i, rule) }}>
      <div><label className="mb-1 block font-semibold" htmlFor={f('k')}>When an item says</label><input id={f('k')} required className="field" value={rule.keyword} onChange={e => setRule({ ...rule, keyword: e.target.value })} /></div>
      <div><label className="mb-1 block font-semibold" htmlFor={f('t')}>Claude should know</label><textarea id={f('t')} required rows={2} className="field" value={rule.text} onChange={e => setRule({ ...rule, text: e.target.value })} /></div>
      <div><label className="mb-1 block font-semibold" htmlFor={f('l')}>Then put it in</label><LaneSelect id={f('l')} value={rule.lane} onChange={lane => setRule({ ...rule, lane })} /></div>
      <div className="flex flex-wrap gap-2"><Btn main type="submit">Save rule</Btn><Btn onClick={() => setRule(null)}>Cancel</Btn></div>
    </form>}
    {i.lane === 'TEAM' && <>
      <div><label className="mb-1 block font-semibold" htmlFor={f('w')}>Owner</label><input id={f('w')} list="people" className="field" value={i.who} onChange={e => edit(i.id, { who: e.target.value })} /><datalist id="people">{FIELDS.map(x => <option key={x} value={x} />)}</datalist></div>
      <div><label className="mb-1 block font-semibold" htmlFor={f('d')}>Done when</label><textarea id={f('d')} rows={2} className="field" value={i.doneWhen} onChange={e => edit(i.id, { doneWhen: e.target.value })} /></div>
      <Btn main onClick={() => copy(ticket(i), 'Copied ticket')}><Copy size={18} />Copy ticket</Btn>
    </>}
    {i.lane === 'YOU' && isSec && <div className="grid gap-3">
      <p className="flex items-center gap-2 font-bold text-coral"><Shield size={18} />Security in 3 lines</p>
      <div><label className="mb-1 block font-semibold" htmlFor={f('c')}>What changed</label><textarea id={f('c')} rows={2} className="field" value={i.changed} onChange={e => edit(i.id, { changed: e.target.value })} /></div>
      <fieldset><legend className="mb-1 font-semibold">Does it affect us?</legend><div className="flex flex-wrap gap-1.5">{['Yes', 'No', 'Verify'].map(v => <Toggle key={v} on={i.hits === v} onClick={() => edit(i.id, { hits: v })}>{v}</Toggle>)}</div></fieldset>
      <div><label className="mb-1 block font-semibold" htmlFor={f('n')}>Next step</label><textarea id={f('n')} rows={2} className="field" value={i.next} onChange={e => edit(i.id, { next: e.target.value })} /></div>
      <Btn onClick={() => change(i.id, { lane: 'TEAM', src: 'Moved by you', note: [i.changed, 'Affects us: ' + i.hits].filter(Boolean).join('. '), full: i.next || i.full, title: i.next || i.title }, 'Moved to Send to team')}>Make it a team ticket</Btn>
    </div>}
    {i.lane === 'YOU' && isReview && <div className="grid gap-2">
      <p className="font-semibold">Does this review touch any of these?</p>
      <div className="flex flex-wrap gap-1.5">{[['prod', 'Production or access'], ['sla', 'Client promise'], ['risk', 'New security risk']].map(([k, t]) => <Toggle key={k} on={i.chips[k]} onClick={() => edit(i.id, { chips: { ...i.chips, [k]: !i.chips[k] } })}>{t}</Toggle>)}</div>
      <p className={`rounded-xl p-3 font-semibold ${yes ? 'bg-[#fff1f2] text-coral' : 'bg-[#e4faf2] text-mintink'}`}>{yes ? 'High impact. Keep this one.' : 'None ticked. You could hand it over.'}</p>
      {!yes && <Btn onClick={() => move(i, 'TEAM')}>Move to team</Btn>}
    </div>}
    <Btn main={i.lane === 'STAMP' || i.lane === 'YOU'} onClick={() => done(i)}><Check size={18} />{i.lane === 'STAMP' ? 'Stamp done' : i.lane === 'YOU' ? 'I dealt with it' : i.lane === 'TEAM' ? 'Handed over' : 'Done'}</Btn>
    <details><summary className="flex min-h-11 cursor-pointer items-center font-semibold text-soft underline underline-offset-4">Details and move</summary>
      <p className="mb-3 whitespace-pre-wrap">{i.raw}</p>
      <label className="mb-1 block font-semibold" htmlFor={f('m')}>Move to</label><LaneSelect id={f('m')} value={i.lane} onChange={l => l !== i.lane && move(i, l)} />
      {i.lane === 'YOU' && <div className="mt-3 flex flex-wrap gap-2">{!isReview && <Btn onClick={() => setMore('chips')}>Check its impact</Btn>}{!isSec && <Btn onClick={() => setMore('sec')}>Add 3 security lines</Btn>}</div>}
    </details>
  </article>
}
const LaneSelect = ({ value, onChange, ...p }) => <select className="field min-h-11" value={value} onChange={e => onChange(e.target.value)} {...p}>{ORDER.map(l => <option key={l} value={l}>{LANES[l].name}</option>)}</select>

function Rules({ S, act, setS, copy, setManual, setToast }) {
  const out = compile(S.rules, S.opts, S.hats), set = (id, p) => setS(s => ({ ...s, rules: s.rules.map(r => r.id === id ? { ...r, ...p, starter: false } : r) }))
  const download = () => { if (window.claude?.use) return setManual(out)
    const u = URL.createObjectURL(new Blob([out], { type: 'text/markdown' })), a = document.createElement('a'); a.href = u; a.download = 'claude-signal-rules.md'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); setToast('Downloaded claude-signal-rules.md') }
  return <div className="grid items-start gap-6 lg:grid-cols-2">
    <div className="grid gap-5">
      <section><h2 className="mb-1 text-2xl font-extrabold">Standing rules</h2><p className="mb-3">The first rule that matches wins. Risky items still come to you.</p>
        <div className="grid gap-3">{S.rules.map(r => <div key={r.id} className={`card grid gap-3 ${r.on ? '' : 'bg-[#f1f2f6]'}`}>
          {r.starter && <span className="pill w-fit">Starter rule, edit or delete</span>}
          <div className="grid gap-3 sm:grid-cols-2"><div><label className="mb-1 block font-semibold" htmlFor={'k' + r.id}>When it says</label><input id={'k' + r.id} className="field" value={r.keyword} onChange={e => set(r.id, { keyword: e.target.value })} /></div><div><label className="mb-1 block font-semibold" htmlFor={'l' + r.id}>Put it in</label><LaneSelect id={'l' + r.id} value={r.lane} onChange={lane => set(r.id, { lane })} /></div></div>
          <div><label className="mb-1 block font-semibold" htmlFor={'t' + r.id}>Rule</label><textarea id={'t' + r.id} rows={2} className="field" value={r.text} onChange={e => set(r.id, { text: e.target.value })} /></div>
          <div className="flex gap-2"><Toggle on={r.on} onClick={() => set(r.id, { on: !r.on })}>{r.on ? 'On' : 'Off'}</Toggle><Btn onClick={() => act({ rules: S.rules.filter(x => x.id !== r.id) }, 'Rule deleted')}><Trash2 size={18} />Delete</Btn></div>
        </div>)}
        <Btn onClick={() => { const id = uid(); act({ rules: [...S.rules, { id, keyword: '', lane: 'STAMP', text: '', on: true }] }); setTimeout(() => document.getElementById('k' + id)?.focus(), 50) }}><Plus size={18} />Add a rule</Btn></div>
      </section>
      <section className="card grid gap-4"><div><h3 className="mb-2 font-bold">Work I cover</h3><div className="flex flex-wrap gap-2">{HATS.map(h => <Toggle key={h} on={S.hats.includes(h)} onClick={() => setS({ ...S, hats: S.hats.includes(h) ? S.hats.filter(x => x !== h) : HATS.filter(x => x === h || S.hats.includes(x)) })}>{h}</Toggle>)}</div></div>
        <div><h3 className="mb-2 font-bold">Also tell Claude to</h3><div className="grid gap-2">{[['short', 'Write one short line for each item'], ['sec', 'Put security news in 3 parts'], ['guard', 'Always bring me risky decisions']].map(([k, t]) => <Toggle key={k} on={S.opts[k]} onClick={() => setS({ ...S, opts: { ...S.opts, [k]: !S.opts[k] } })}>{t}</Toggle>)}</div></div></section>
    </div>
    <section className="card lg:sticky lg:top-24"><h2 className="text-xl font-extrabold">Your file for Claude</h2><p className="mb-3">Paste it into your Claude project or routine. Update it when you save a rule.</p>
      <div className="mb-3 flex flex-wrap gap-2"><Btn main onClick={() => copy(out, 'Copied for Claude')}><Copy size={18} />Copy the rules</Btn><Btn onClick={download}><Download size={18} />Download .md</Btn></div>
      <pre tabIndex={0} aria-label="claude-signal-rules.md" className="max-h-[60vh] overflow-y-auto whitespace-pre-wrap rounded-xl bg-[#f1f2f6] p-4 text-[15px] leading-relaxed">{out}</pre></section>
  </div>
}
