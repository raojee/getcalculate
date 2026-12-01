import { useMemo, useState } from 'react'
import { Shield, Dices, Plus, Trash2, RotateCcw, Heart, Sparkles, Info } from 'lucide-react'
import GlassCard from './ui/GlassCard'

export type HitDie = 6 | 8 | 10 | 12
export type CalcMode = 'fixed' | 'rolled' | 'average'

interface ClassPreset {
  id: string
  name: string
  hitDie: HitDie
  fixedAvg: number
}

interface ClassEntry {
  uid: string
  classId: string
  level: number
}

const DND_CLASSES: ClassPreset[] = [
  { id: 'barbarian', name: 'Barbarian', hitDie: 12, fixedAvg: 7 },
  { id: 'fighter', name: 'Fighter', hitDie: 10, fixedAvg: 6 },
  { id: 'paladin', name: 'Paladin', hitDie: 10, fixedAvg: 6 },
  { id: 'ranger', name: 'Ranger', hitDie: 10, fixedAvg: 6 },
  { id: 'artificer', name: 'Artificer', hitDie: 8, fixedAvg: 5 },
  { id: 'bard', name: 'Bard', hitDie: 8, fixedAvg: 5 },
  { id: 'cleric', name: 'Cleric', hitDie: 8, fixedAvg: 5 },
  { id: 'druid', name: 'Druid', hitDie: 8, fixedAvg: 5 },
  { id: 'monk', name: 'Monk', hitDie: 8, fixedAvg: 5 },
  { id: 'rogue', name: 'Rogue', hitDie: 8, fixedAvg: 5 },
  { id: 'warlock', name: 'Warlock', hitDie: 8, fixedAvg: 5 },
  { id: 'sorcerer', name: 'Sorcerer', hitDie: 6, fixedAvg: 4 },
  { id: 'wizard', name: 'Wizard', hitDie: 6, fixedAvg: 4 },
]

function getClassPreset(classId: string): ClassPreset {
  return DND_CLASSES.find(c => c.id === classId) ?? DND_CLASSES[1]
}

function getConModifier(score: number): number {
  return Math.floor((score - 10) / 2)
}

function formatMod(mod: number): string {
  return mod >= 0 ? `+${mod}` : `${mod}`
}

function rollDie(sides: HitDie): number {
  return Math.floor(Math.random() * sides) + 1
}

export default function Dnd5eHpCalculator() {
  const [classes, setClasses] = useState<ClassEntry[]>([
    { uid: 'primary', classId: 'fighter', level: 5 },
  ])
  const [conScore, setConScore] = useState<number>(14)
  const [mode, setMode] = useState<CalcMode>('fixed')
  const [rolledValues, setRolledValues] = useState<Record<number, number>>({})

  // Feats & racial/subclass bonuses
  const [hasTough, setHasTough] = useState(false)
  const [hasHillDwarf, setHasHillDwarf] = useState(false)
  const [hasDraconic, setHasDraconic] = useState(false)
  const [miscBonus, setMiscBonus] = useState<number>(0)

  const conMod = getConModifier(conScore)
  const totalLevel = useMemo(
    () => classes.reduce((sum, c) => sum + c.level, 0),
    [classes]
  )

  const handleConScoreChange = (next: number) => {
    const clamped = Math.max(1, Math.min(30, Number.isNaN(next) ? 10 : next))
    setConScore(clamped)
  }

  const handleConModChange = (mod: number) => {
    const clampedMod = Math.max(-5, Math.min(10, mod))
    setConScore(10 + clampedMod * 2)
  }

  const updateClassEntry = (uid: string, patch: Partial<ClassEntry>) => {
    setClasses(prev =>
      prev.map(entry => {
        if (entry.uid !== uid) return entry
        const nextLevel = patch.level !== undefined
          ? Math.max(1, Math.min(20, patch.level))
          : entry.level
        return { ...entry, ...patch, level: nextLevel }
      })
    )
  }

  const addMulticlass = () => {
    if (totalLevel >= 20 || classes.length >= 5) return
    const usedIds = new Set(classes.map(c => c.classId))
    const nextPreset = DND_CLASSES.find(c => !usedIds.has(c.id)) ?? DND_CLASSES[0]
    setClasses(prev => [
      ...prev,
      { uid: `mc-${Date.now()}`, classId: nextPreset.id, level: 1 },
    ])
  }

  const removeMulticlass = (uid: string) => {
    if (classes.length <= 1) return
    setClasses(prev => prev.filter(c => c.uid !== uid))
  }

  const rerollAll = () => {
    const nextRolls: Record<number, number> = {}
    let charLevel = 0
    classes.forEach(entry => {
      const preset = getClassPreset(entry.classId)
      for (let i = 0; i < entry.level; i++) {
        charLevel += 1
        if (charLevel > 1) {
          nextRolls[charLevel] = rollDie(preset.hitDie)
        }
      }
    })
    setRolledValues(nextRolls)
    setMode('rolled')
  }

  const breakdown = useMemo(() => {
    const rows: Array<{
      charLevel: number
      className: string
      classId: string
      classLevel: number
      hitDie: HitDie
      baseHp: number
      conContribution: number
      bonusContribution: number
      levelGain: number
      cumulativeHp: number
    }> = []

    let charLevel = 0
    let cumulative = 0

    classes.forEach(entry => {
      const preset = getClassPreset(entry.classId)
      for (let lvl = 1; lvl <= entry.level; lvl++) {
        charLevel += 1
        const isFirstLevel = charLevel === 1

        let baseHp: number
        if (isFirstLevel) {
          baseHp = preset.hitDie
        } else if (mode === 'fixed') {
          baseHp = preset.fixedAvg
        } else if (mode === 'average') {
          baseHp = (preset.hitDie + 1) / 2
        } else {
          baseHp = rolledValues[charLevel] ?? preset.fixedAvg
        }

        // PHB rule: minimum 1 HP gained from hit die + CON mod per level
        const coreGain = Math.max(1, baseHp + conMod)
        const toughBonus = hasTough ? 2 : 0
        const dwarfBonus = hasHillDwarf ? 1 : 0
        const draconicBonus = hasDraconic && entry.classId === 'sorcerer' ? 1 : 0
        const bonusContribution = toughBonus + dwarfBonus + draconicBonus

        const levelGain = coreGain + bonusContribution
        cumulative += levelGain

        rows.push({
          charLevel,
          className: preset.name,
          classId: preset.id,
          classLevel: lvl,
          hitDie: preset.hitDie,
          baseHp,
          conContribution: conMod,
          bonusContribution,
          levelGain,
          cumulativeHp: cumulative,
        })
      }
    })

    return rows
  }, [classes, conMod, mode, rolledValues, hasTough, hasHillDwarf, hasDraconic])

  const totalHp = useMemo(() => {
    const baseTotal = breakdown.length > 0 ? breakdown[breakdown.length - 1].cumulativeHp : 0
    return Math.max(1, baseTotal + miscBonus)
  }, [breakdown, miscBonus])

  // Min, Fixed Avg, and Max comparison
  const rangeSummary = useMemo(() => {
    let minHp = 0
    let fixedHp = 0
    let maxHp = 0
    let charLevel = 0

    classes.forEach(entry => {
      const preset = getClassPreset(entry.classId)
      for (let i = 0; i < entry.level; i++) {
        charLevel += 1
        const bonus =
          (hasTough ? 2 : 0) +
          (hasHillDwarf ? 1 : 0) +
          (hasDraconic && entry.classId === 'sorcerer' ? 1 : 0)

        if (charLevel === 1) {
          const lv1 = Math.max(1, preset.hitDie + conMod) + bonus
          minHp += lv1
          fixedHp += lv1
          maxHp += lv1
        } else {
          minHp += Math.max(1, 1 + conMod) + bonus
          fixedHp += Math.max(1, preset.fixedAvg + conMod) + bonus
          maxHp += Math.max(1, preset.hitDie + conMod) + bonus
        }
      }
    })

    return {
      min: Math.max(1, minHp + miscBonus),
      fixed: Math.max(1, fixedHp + miscBonus),
      max: Math.max(1, maxHp + miscBonus),
    }
  }, [classes, conMod, hasTough, hasHillDwarf, hasDraconic, miscBonus])

  // Hit Dice pool string (e.g., "5d10 + 2d12")
  const hitDicePool = useMemo(() => {
    const counts = new Map<HitDie, number>()
    classes.forEach(entry => {
      const die = getClassPreset(entry.classId).hitDie
      counts.set(die, (counts.get(die) ?? 0) + entry.level)
    })
    return Array.from(counts.entries())
      .sort((a, b) => b[0] - a[0])
      .map(([die, count]) => `${count}d${die}`)
      .join(' + ')
  }, [classes])

  const resetAll = () => {
    setClasses([{ uid: 'primary', classId: 'fighter', level: 5 }])
    setConScore(14)
    setMode('fixed')
    setRolledValues({})
    setHasTough(false)
    setHasHillDwarf(false)
    setHasDraconic(false)
    setMiscBonus(0)
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Main Grid: Controls + Result Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6">
        {/* Left: Configuration */}
        <GlassCard className="p-6 sm:p-8 border-amber/10 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl glass-amber flex items-center justify-center">
                <Shield size={20} className="text-amber" />
              </div>
              <div>
                <h2 className="text-base font-black uppercase tracking-tight" style={{ color: 'var(--text-primary)' }}>
                  Character Build
                </h2>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Total Level: {totalLevel} / 20 {totalLevel > 20 && <span className="text-red-400">(Exceeds 20)</span>}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={resetAll}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold uppercase tracking-wider border transition-colors hover:border-amber/40"
              style={{ background: 'var(--bg-surface-2)', borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
            >
              <RotateCcw size={13} /> Reset
            </button>
          </div>

          {/* Classes & Levels */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>
                Class &amp; Level
              </label>
              {classes.length < 5 && totalLevel < 20 && (
                <button
                  type="button"
                  onClick={addMulticlass}
                  className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-amber hover:underline"
                >
                  <Plus size={14} /> Add Multiclass
                </button>
              )}
            </div>

            {classes.map((entry, idx) => {
              const preset = getClassPreset(entry.classId)
              return (
                <div
                  key={entry.uid}
                  className="grid grid-cols-1 sm:grid-cols-[1fr_140px_auto] gap-3 items-center p-3 rounded-2xl border"
                  style={{ background: 'var(--bg-surface-2)', borderColor: 'var(--border)' }}
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                        {idx === 0 ? 'Starting Class (Max HP Lv 1)' : `Multiclass #${idx}`}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-amber/10 text-amber text-[10px] font-black">
                        d{preset.hitDie}
                      </span>
                    </div>
                    <select
                      value={entry.classId}
                      onChange={e => updateClassEntry(entry.uid, { classId: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl text-sm font-bold border outline-none focus:border-amber/50"
                      style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                      aria-label="Select D&D 5e Class"
                    >
                      {DND_CLASSES.map(c => (
                        <option key={c.id} value={c.id}>
                          {c.name} (d{c.hitDie} · Avg {c.fixedAvg})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider block mb-1" style={{ color: 'var(--text-muted)' }}>
                      Level (1–20)
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => updateClassEntry(entry.uid, { level: entry.level - 1 })}
                        className="w-9 h-9 rounded-xl border font-black text-sm flex items-center justify-center hover:border-amber/40"
                        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                        aria-label="Decrease level"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        min={1}
                        max={20}
                        value={entry.level}
                        onChange={e => updateClassEntry(entry.uid, { level: parseInt(e.target.value, 10) || 1 })}
                        className="w-full h-9 text-center rounded-xl text-sm font-black border outline-none focus:border-amber/50"
                        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                        aria-label="Class Level"
                      />
                      <button
                        type="button"
                        onClick={() => updateClassEntry(entry.uid, { level: entry.level + 1 })}
                        className="w-9 h-9 rounded-xl border font-black text-sm flex items-center justify-center hover:border-amber/40"
                        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                        aria-label="Increase level"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {classes.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeMulticlass(entry.uid)}
                      className="p-2.5 rounded-xl border text-red-400 hover:bg-red-500/10 transition-colors self-end"
                      style={{ borderColor: 'var(--border)' }}
                      aria-label="Remove multiclass"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              )
            })}
          </div>

          {/* Constitution Score & Modifier */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl border space-y-2" style={{ background: 'var(--bg-surface-2)', borderColor: 'var(--border)' }}>
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>
                  Constitution Score
                </label>
                <span className="text-xs font-black text-amber">Mod: {formatMod(conMod)}</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min={1}
                  max={30}
                  value={conScore}
                  onChange={e => handleConScoreChange(parseInt(e.target.value, 10))}
                  className="flex-1 accent-amber"
                  aria-label="Constitution Score Slider"
                />
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={conScore}
                  onChange={e => handleConScoreChange(parseInt(e.target.value, 10))}
                  className="w-16 px-2 py-1.5 text-center rounded-xl text-sm font-black border outline-none focus:border-amber/50"
                  style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                  aria-label="Constitution Score"
                />
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[-1, 0, 1, 2, 3, 4, 5].map(m => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => handleConModChange(m)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-black border transition-colors ${
                      conMod === m
                        ? 'bg-amber/15 text-amber border-amber/30'
                        : 'border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {formatMod(m)}
                  </button>
                ))}
              </div>
            </div>

            {/* HP Method */}
            <div className="p-4 rounded-2xl border space-y-2" style={{ background: 'var(--bg-surface-2)', borderColor: 'var(--border)' }}>
              <label className="text-xs font-bold uppercase tracking-widest block" style={{ color: 'var(--text-secondary)' }}>
                HP Calculation Method
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'fixed', label: 'Fixed Avg' },
                    { id: 'rolled', label: 'Rolled' },
                    { id: 'average', label: 'True Mean' },
                  ] as const
                ).map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMode(opt.id)}
                    className={`py-2 px-2 rounded-xl text-[11px] font-bold uppercase tracking-wider border transition-all ${
                      mode === opt.id
                        ? 'bg-amber/15 text-amber border-amber/30'
                        : 'border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {mode === 'fixed' && 'Official 5e fixed value per level: (Die ÷ 2) + 1.'}
                {mode === 'rolled' && 'Roll or enter each level’s Hit Die manually below.'}
                {mode === 'average' && 'Exact mathematical mean: (Die + 1) ÷ 2 per level.'}
              </p>
              {mode === 'rolled' && (
                <button
                  type="button"
                  onClick={rerollAll}
                  className="w-full mt-1 py-2 px-3 rounded-xl bg-amber/15 text-amber border border-amber/30 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-amber/20 transition-colors"
                >
                  <Dices size={15} /> Roll All Hit Dice (Lv 2+)
                </button>
              )}
            </div>
          </div>

          {/* Feats, Lineage & Misc Bonuses */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-widest block" style={{ color: 'var(--text-secondary)' }}>
              Feats, Features &amp; Bonuses
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition-all ${
                  hasTough ? 'border-amber/40 bg-amber/5' : ''
                }`}
                style={{ background: hasTough ? undefined : 'var(--bg-surface-2)', borderColor: hasTough ? undefined : 'var(--border)' }}
              >
                <div>
                  <span className="text-xs font-black block" style={{ color: 'var(--text-primary)' }}>Tough Feat</span>
                  <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>+2 HP per total level</span>
                </div>
                <input
                  type="checkbox"
                  checked={hasTough}
                  onChange={e => setHasTough(e.target.checked)}
                  className="w-4 h-4 accent-amber"
                />
              </label>

              <label
                className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition-all ${
                  hasHillDwarf ? 'border-amber/40 bg-amber/5' : ''
                }`}
                style={{ background: hasHillDwarf ? undefined : 'var(--bg-surface-2)', borderColor: hasHillDwarf ? undefined : 'var(--border)' }}
              >
                <div>
                  <span className="text-xs font-black block" style={{ color: 'var(--text-primary)' }}>Hill Dwarf</span>
                  <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Dwarven Toughness (+1 HP/lvl)</span>
                </div>
                <input
                  type="checkbox"
                  checked={hasHillDwarf}
                  onChange={e => setHasHillDwarf(e.target.checked)}
                  className="w-4 h-4 accent-amber"
                />
              </label>

              <label
                className={`flex items-center justify-between p-3.5 rounded-2xl border cursor-pointer transition-all ${
                  hasDraconic ? 'border-amber/40 bg-amber/5' : ''
                }`}
                style={{ background: hasDraconic ? undefined : 'var(--bg-surface-2)', borderColor: hasDraconic ? undefined : 'var(--border)' }}
              >
                <div>
                  <span className="text-xs font-black block" style={{ color: 'var(--text-primary)' }}>Draconic Resilience</span>
                  <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>+1 HP per Sorcerer level</span>
                </div>
                <input
                  type="checkbox"
                  checked={hasDraconic}
                  onChange={e => setHasDraconic(e.target.checked)}
                  className="w-4 h-4 accent-amber"
                />
              </label>

              <div
                className="flex items-center justify-between p-3.5 rounded-2xl border"
                style={{ background: 'var(--bg-surface-2)', borderColor: 'var(--border)' }}
              >
                <div>
                  <span className="text-xs font-black block" style={{ color: 'var(--text-primary)' }}>Misc Flat Bonus</span>
                  <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Magic items / boons</span>
                </div>
                <input
                  type="number"
                  value={miscBonus}
                  onChange={e => setMiscBonus(parseInt(e.target.value, 10) || 0)}
                  className="w-20 px-2 py-1 text-center rounded-xl text-sm font-black border outline-none focus:border-amber/50"
                  style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                  aria-label="Misc flat HP bonus"
                />
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Right: Hero Result Card */}
        <div className="space-y-6">
          <GlassCard className="p-6 sm:p-8 border-amber/20 bg-amber/[0.02] flex flex-col justify-between space-y-6">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-amber/10 text-amber text-[10px] font-black uppercase tracking-widest border border-amber/20">
                Maximum Hit Points
              </span>
              <Heart size={20} className="text-amber" />
            </div>

            <div className="text-center py-4">
              <div className="text-6xl sm:text-7xl font-black tracking-tight text-amber">
                {mode === 'average' ? totalHp.toFixed(1).replace(/\.0$/, '') : totalHp}
              </div>
              <p className="text-xs font-bold uppercase tracking-widest mt-2" style={{ color: 'var(--text-muted)' }}>
                Level {totalLevel} · CON {conScore} ({formatMod(conMod)})
              </p>
            </div>

            {/* Range Comparison */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-2xl border text-center" style={{ background: 'var(--bg-surface-2)', borderColor: 'var(--border)' }}>
                <span className="text-[10px] font-bold uppercase tracking-wider block" style={{ color: 'var(--text-muted)' }}>
                  Minimum
                </span>
                <span className="text-lg font-black" style={{ color: 'var(--text-primary)' }}>
                  {rangeSummary.min}
                </span>
              </div>
              <div className="p-3 rounded-2xl border text-center border-amber/30 bg-amber/5">
                <span className="text-[10px] font-bold uppercase tracking-wider block text-amber">
                  Fixed Avg
                </span>
                <span className="text-lg font-black text-amber">
                  {rangeSummary.fixed}
                </span>
              </div>
              <div className="p-3 rounded-2xl border text-center" style={{ background: 'var(--bg-surface-2)', borderColor: 'var(--border)' }}>
                <span className="text-[10px] font-bold uppercase tracking-wider block" style={{ color: 'var(--text-muted)' }}>
                  Maximum
                </span>
                <span className="text-lg font-black" style={{ color: 'var(--text-primary)' }}>
                  {rangeSummary.max}
                </span>
              </div>
            </div>

            {/* Hit Dice Pool */}
            <div className="p-4 rounded-2xl border flex items-center justify-between" style={{ background: 'var(--bg-surface-2)', borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-2.5">
                <Sparkles size={16} className="text-amber" />
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider block" style={{ color: 'var(--text-muted)' }}>
                    Hit Dice Pool
                  </span>
                  <span className="text-sm font-black" style={{ color: 'var(--text-primary)' }}>
                    {hitDicePool}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-bold uppercase tracking-wider block" style={{ color: 'var(--text-muted)' }}>
                  CON Total
                </span>
                <span className="text-sm font-black" style={{ color: 'var(--text-primary)' }}>
                  {formatMod(conMod * totalLevel)} HP
                </span>
              </div>
            </div>
          </GlassCard>

          <div className="p-4 rounded-2xl border flex items-start gap-3" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}>
            <Info size={16} className="text-amber shrink-0 mt-0.5" />
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Per D&amp;D 5e rules, your <strong>1st character level</strong> always receives the maximum Hit Die value + CON modifier. Every level after 1st adds at least <strong>1 HP</strong> even with a negative Constitution modifier.
            </p>
          </div>
        </div>
      </div>

      {/* Level-by-Level Breakdown Table */}
      <GlassCard className="p-6 sm:p-8 border-amber/10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-black uppercase tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Level-by-Level HP Breakdown
            </h3>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {mode === 'rolled'
                ? 'Edit any level’s Hit Die roll (Lv 2+) directly or click Roll All.'
                : 'Detailed progression across every character level.'}
            </p>
          </div>
          {mode === 'rolled' && (
            <button
              type="button"
              onClick={rerollAll}
              className="px-4 py-2 rounded-xl bg-amber/15 text-amber border border-amber/30 text-xs font-black uppercase tracking-wider flex items-center gap-2 self-start sm:self-auto hover:bg-amber/20 transition-colors"
            >
              <Dices size={15} /> Reroll All
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b text-[10px] font-black uppercase tracking-widest" style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
                <th className="py-3 pr-4">Level</th>
                <th className="py-3 pr-4">Class</th>
                <th className="py-3 pr-4">Hit Die</th>
                <th className="py-3 pr-4">Base HP</th>
                <th className="py-3 pr-4">CON</th>
                <th className="py-3 pr-4">Feats</th>
                <th className="py-3 pr-4">Gain</th>
                <th className="py-3 text-right">Total HP</th>
              </tr>
            </thead>
            <tbody className="divide-y text-xs" style={{ borderColor: 'var(--border)' }}>
              {breakdown.map(row => (
                <tr key={row.charLevel} className="hover:bg-white/[0.02]">
                  <td className="py-3 pr-4 font-black text-amber">Lv {row.charLevel}</td>
                  <td className="py-3 pr-4 font-bold" style={{ color: 'var(--text-primary)' }}>
                    {row.className} {row.classLevel}
                  </td>
                  <td className="py-3 pr-4 font-mono" style={{ color: 'var(--text-secondary)' }}>
                    d{row.hitDie}
                  </td>
                  <td className="py-3 pr-4">
                    {mode === 'rolled' && row.charLevel > 1 ? (
                      <input
                        type="number"
                        min={1}
                        max={row.hitDie}
                        value={rolledValues[row.charLevel] ?? row.baseHp}
                        onChange={e => {
                          const val = Math.max(1, Math.min(row.hitDie, parseInt(e.target.value, 10) || 1))
                          setRolledValues(prev => ({ ...prev, [row.charLevel]: val }))
                        }}
                        className="w-14 px-2 py-1 rounded-lg text-center font-black border outline-none focus:border-amber/50"
                        style={{ background: 'var(--bg-surface-2)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                        aria-label={`Level ${row.charLevel} roll`}
                      />
                    ) : (
                      <span className="font-bold" style={{ color: 'var(--text-primary)' }}>
                        {row.baseHp}
                        {row.charLevel === 1 && (
                          <span className="ml-1.5 text-[10px] uppercase text-amber font-black">Max</span>
                        )}
                      </span>
                    )}
                  </td>
                  <td className="py-3 pr-4 font-mono" style={{ color: 'var(--text-secondary)' }}>
                    {formatMod(row.conContribution)}
                  </td>
                  <td className="py-3 pr-4 font-mono" style={{ color: 'var(--text-secondary)' }}>
                    {row.bonusContribution > 0 ? `+${row.bonusContribution}` : '—'}
                  </td>
                  <td className="py-3 pr-4 font-black text-green-400">+{row.levelGain}</td>
                  <td className="py-3 text-right font-black" style={{ color: 'var(--text-primary)' }}>
                    {row.cumulativeHp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  )
}
