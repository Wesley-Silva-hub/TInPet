import { useMutation } from '@tanstack/react-query'
import {
  type ReportContentType,
  reportContentLabels,
  reportReasonLabels,
  reportReasons,
} from '@tinpet/shared'
import { Flag } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'
import { api, errorMessage } from '../lib/api'
import { Button } from './ui/Button'
import { Field } from './ui/Field'

interface ReportButtonProps {
  type: ReportContentType
  id: string
  className?: string
  /** Avisa quem abriu (o visualizador de stories pausa enquanto a janela está aberta). */
  onOpenChange?: (open: boolean) => void
}

/** Denúncia de um conteúdo: bandeirinha + janela com o motivo. */
export function ReportButton({ type, id, className = '', onOpenChange }: ReportButtonProps) {
  const [open, setOpen] = useState(false)
  const change = (value: boolean) => {
    setOpen(value)
    onOpenChange?.(value)
  }
  return (
    <>
      <button
        type="button"
        onClick={() => change(true)}
        aria-label={`Denunciar ${reportContentLabels[type].toLowerCase()}`}
        className={`rounded-full p-2 ${className}`}
      >
        <Flag className="size-4" aria-hidden />
      </button>
      {open &&
        createPortal(
          <ReportDialog type={type} id={id} onClose={() => change(false)} />,
          document.body,
        )}
    </>
  )
}

function ReportDialog({
  type,
  id,
  onClose,
}: {
  type: ReportContentType
  id: string
  onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [reason, setReason] = useState<(typeof reportReasons)[number]>('SPAM')
  const [details, setDetails] = useState('')
  const title = `Denunciar ${reportContentLabels[type].toLowerCase()}`

  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  const send = useMutation({
    mutationFn: () => api('/reports', { method: 'POST', body: { type, id, reason, details } }),
    onSuccess: () => {
      toast.success('Denúncia enviada. A moderação vai analisar.')
      onClose()
    },
    onError: (error) => toast.error(errorMessage(error)),
  })

  return (
    <dialog
      ref={dialog}
      aria-label={title}
      onClose={onClose}
      className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-card border border-line bg-surface p-5 text-ink backdrop:bg-black/60"
    >
      <form
        onSubmit={(event) => {
          event.preventDefault()
          send.mutate()
        }}
        className="flex flex-col gap-4"
      >
        <h2 className="text-lg font-semibold">{title}</h2>
        <Field label="Motivo">
          {(props) => (
            <select
              value={reason}
              onChange={(event) => setReason(event.target.value as typeof reason)}
              {...props}
            >
              {reportReasons.map((value) => (
                <option key={value} value={value}>
                  {reportReasonLabels[value]}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field label="Conte o que aconteceu (opcional)">
          {(props) => (
            <textarea
              rows={3}
              maxLength={1000}
              value={details}
              onChange={(event) => setDetails(event.target.value)}
              {...props}
            />
          )}
        </Field>
        <div className="flex gap-2">
          <Button type="button" variant="ghost" className="flex-1" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" className="flex-1" loading={send.isPending}>
            Denunciar
          </Button>
        </div>
      </form>
    </dialog>
  )
}
