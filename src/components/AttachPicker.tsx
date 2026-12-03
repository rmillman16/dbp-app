// The "add attachments" control for RFI forms (internal and external): pick files, see them listed, remove them,
// and mark up any drawing or picture (PDF, PNG, JPG…) with the mark-up tool. The marked-up copy is added beside the
// original, which is never changed.
import { lazy, Suspense, useState } from 'react'

const MarkupEditor = lazy(() => import('./MarkupEditor')) // loaded only when someone opens a drawing to mark up
const MARKABLE = /\.(pdf|png|jpe?g|gif|bmp)$/i

export default function AttachPicker({ files, setFiles, buttonLabel = '+ Add attachments' }: { files: File[]; setFiles: (f: File[]) => void; buttonLabel?: string }) {
  const [marking, setMarking] = useState<File | null>(null)
  return (
    <>
      {marking && (
        <Suspense fallback={<p className="muted">Loading the mark-up tool…</p>}>
          <MarkupEditor
            source={marking}
            name={marking.name}
            onClose={() => setMarking(null)}
            onSave={(list) => {
              const at = files.indexOf(marking)
              setFiles([...files.slice(0, at + 1), ...list, ...files.slice(at + 1)]) // beside the original
              setMarking(null)
            }}
          />
        </Suspense>
      )}
      <label className="file-button">
        <input type="file" multiple onChange={(e) => (setFiles([...files, ...(e.target.files ?? [])]), (e.target.value = ''))} />
        <span className="button">{buttonLabel}</span>
      </label>
      {files.map((x, i) => (
        <span key={i} className="var-file">
          {x.name}{' '}
          {MARKABLE.test(x.name) && (
            <button type="button" className="small-button markup-open" onClick={() => setMarking(x)} title="Draw lines, arrows, boxes and notes on this drawing">
              ✏ Mark up
            </button>
          )}
          <button type="button" className="small-button" onClick={() => setFiles(files.filter((_, j) => j !== i))} aria-label={`Remove ${x.name}`}>
            ✕
          </button>
        </span>
      ))}
    </>
  )
}
