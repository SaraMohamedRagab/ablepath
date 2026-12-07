import { useEffect, useId, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  setTheme,
  setTextSize,
  setLineSpacing,
  toggleEasyReadFont,
  togglePauseAnimations,
  toggleUnderlineLinks,
  resetAll,
} from '../../store/acessibilitySlice'

export default function AccessibilityPanel({ open, onClose }) {
  const dialogRef = useRef(null)
  const titleId = useId()
  const prefs = useSelector((s) => s.accessibility)
  const dispatch = useDispatch()

  // open/close the native dialog from React state
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  // a click on the dimmed backdrop lands on the <dialog> itself
  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-haspopup="dialog"
      onClose={onClose} /* Escape key and dialog.close() */
      onClick={handleBackdropClick}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[420px] bg-surface p-0 text-content shadow-xl
                 backdrop:bg-black/40
                 max-sm:inset-x-0 max-sm:top-auto max-sm:bottom-0 max-sm:h-auto max-sm:max-h-[90dvh] max-sm:max-w-none max-sm:rounded-t-2xl"
    >
      <div className="flex h-full max-h-[inherit] flex-col">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-line px-7 py-4 max-sm:px-5">
          <h2 id={titleId} className="font-heading text-2xl font-bold">
            Accessibility preferences
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close accessibility preferences"
            className={`grid size-11 place-items-center  cursor-pointer rounded-lg border border-line`}
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M5 5l10 10M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Settings */}
        <div className="flex-1 space-y-5 overflow-y-auto px-7 py-4 max-sm:px-5">
          <p className="text-sm text-content-muted">
            Changes how AblePath looks. Works alongside your screen reader, zoom and device
            settings, never instead of them.
          </p>

          <ThemePicker value={prefs.theme} onChange={(v) => dispatch(setTheme(v))} />

          <Segmented
            legend="Text size"
            name="text-size"
            value={prefs.textSize}
            onChange={(v) => dispatch(setTextSize(v))}
            options={[
              { value: 'default', label: 'Default' },
              { value: 'large', label: 'Large' },
              { value: 'largest', label: 'Largest' },
            ]}
          />

          <Segmented
            legend="Line spacing"
            name="line-spacing"
            value={prefs.lineSpacing}
            onChange={(v) => dispatch(setLineSpacing(v))}
            options={[
              { value: 'default', label: 'Default' },
              { value: 'wider', label: 'Wider' },
              { value: 'widest', label: 'Widest' },
            ]}
          />

          <section aria-labelledby={`${titleId}-reading`}>
            <h3 id={`${titleId}-reading`} className="font-semibold">
              Reading and motion
            </h3>
            <div className="divide-y divide-line">
              <Switch
                label="Easy-read font"
                description="Uses Atkinson Hyperlegible for all text."
                checked={prefs.easyReadFont}
                onChange={() => dispatch(toggleEasyReadFont())}
              />
              <Switch
                label="Pause animations"
                description="Stops moving and animated content. Already on if your device is set to reduce motion."
                checked={prefs.pauseAnimations}
                onChange={() => dispatch(togglePauseAnimations())}
              />
              <Switch
                label="Underline all links"
                description="Makes every link easy to spot."
                checked={prefs.underlineLinks}
                onChange={() => dispatch(toggleUnderlineLinks())}
              />
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="flex gap-3 border-t border-line px-7 pt-3 pb-4 max-sm:px-5">
          <button
            type="button"
            onClick={() => dispatch(resetAll())}
            className={`flex-1 rounded-lg border-[1.5px] cursor-pointer border-action px-4 py-3 font-semibold text-action`}
          >
            Reset to default
          </button>
          <button
            type="button"
            onClick={onClose}
            className={`flex-1 rounded-lg bg-action px-4 py-3  cursor-pointer font-semibold text-content-on-action`}
          >
            Done
          </button>
        </div>
      </div>
    </dialog>
  )
}

function ThemePicker({ value, onChange }) {
  const options = [
    { value: 'system', label: 'Match my device', preview: ['light', 'dark'] },
    { value: 'light', label: 'Light', preview: ['light'] },
    { value: 'dark', label: 'Dark', preview: ['dark'] },
    { value: 'high-contrast', label: 'High contrast', preview: ['high-contrast'] },
  ]
  return (
    <fieldset>
      <legend className="mb-2 font-semibold">Theme</legend>
      <div className="grid grid-cols-2 gap-2.5">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex cursor-pointer flex-col gap-2 rounded-xl border-[1.5px] border-line-strong bg-surface p-2
                       has-[:checked]:border-2 has-[:checked]:border-action has-[:checked]:bg-action-subtle
                       has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-[3px] has-[:focus-visible]:outline-focus has-[:focus-visible]:shadow-[0_0_0_3px_var(--color-surface)]"
          >
            <input
              type="radio"
              name="theme"
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            <span
              aria-hidden="true"
              className="flex h-8 overflow-hidden rounded-md border border-line"
            >
              {o.preview.map((t) => (
                <span
                  key={t}
                  data-theme={t}
                  className="flex flex-1 flex-col gap-[3px] bg-surface p-1.5"
                >
                  <span className="h-[5px] w-10 rounded bg-content" />
                  <span className="h-[5px] w-7 rounded bg-content-muted" />
                  <span className="h-2 w-[22px] rounded bg-action" />
                </span>
              ))}
            </span>
            <span className="text-sm font-semibold">{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Segmented({ legend, name, value, options, onChange }) {
  return (
    <fieldset>
      <legend className="mb-2 font-semibold">{legend}</legend>
      <div className="flex gap-1 rounded-xl border border-line bg-surface-subtle p-1">
        {options.map((o) => (
          <label
            key={o.value}
            className="flex-1 cursor-pointer rounded-lg py-2 text-center font-semibold 
                       has-[:checked]:bg-action has-[:checked]:text-content-on-action
                       has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-[3px] has-[:focus-visible]:outline-focus has-[:focus-visible]:shadow-[0_0_0_3px_var(--color-surface)]"
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Switch({ label, description, checked, onChange }) {
  const id = useId()
  return (
    <div className="flex items-center gap-4 py-2.5">
      <div className="flex-1">
        <p id={`${id}-label`} className="font-semibold">
          {label}
        </p>
        <p id={`${id}-desc`} className="text-sm text-content-muted">
          {description}
        </p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={`${id}-label`}
        aria-describedby={`${id}-desc`}
        onClick={onChange}
        className={`relative h-7 w-12 shrink-0 rounded-full ${checked ? 'bg-action' : 'bg-content-muted'}`}
      >
        <span
          aria-hidden="true"
          className={`absolute top-[3px] size-[22px] rounded-full bg-surface ${checked ? 'left-[23px]' : 'left-[3px]'}`}
        />
      </button>
    </div>
  )
}
