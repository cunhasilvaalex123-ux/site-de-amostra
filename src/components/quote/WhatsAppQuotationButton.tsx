import { useState } from 'react'
import { company, hasEmail } from '../../config/company'
import { whatsappUrl } from '../../lib/quote'
import s from './WhatsAppQuotationButton.module.css'

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  }
}

/**
 * Hands the structured request to WhatsApp. The site cannot know whether the
 * visitor actually pressed "send" in WhatsApp, so it never claims delivery.
 */
export function WhatsAppQuotationButton({ message, subject, disabled }: { message: string; subject: string; disabled: boolean }) {
  const url = whatsappUrl(message)
  const [opened, setOpened] = useState(false)
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle')

  return (
    <div className={s.box}>
      {url ? (
        <a
          className={`${s.primary} ${disabled ? s.off : ''}`}
          href={disabled ? undefined : url}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={disabled}
          onClick={(e) => (disabled ? e.preventDefault() : setOpened(true))}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z" />
          </svg>
          Abrir no WhatsApp com a mensagem pronta
        </a>
      ) : (
        <div className={s.missing} role="note">
          <p>
            <b>WhatsApp da empresa ainda não configurado.</b> Copie a mensagem abaixo e envie pelo canal de contato da empresa.
          </p>
        </div>
      )}

      {opened && (
        <p className={s.status} role="status">
          O WhatsApp foi aberto em outra aba ou no aplicativo com a mensagem preenchida. A solicitação só é enviada quando você tocar em <b>enviar</b> no WhatsApp. Se nada abriu, use “Copiar mensagem”.
        </p>
      )}

      <div className={s.secondary}>
        <button
          type="button"
          disabled={disabled}
          onClick={async () => setCopied((await copy(message)) ? 'ok' : 'fail')}
        >
          {copied === 'ok' ? 'Mensagem copiada ✓' : copied === 'fail' ? 'Não foi possível copiar' : 'Copiar mensagem'}
        </button>
        {hasEmail() && (
          <a href={disabled ? undefined : `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message.replace(/\*/g, ''))}`} aria-disabled={disabled}>
            Enviar por e-mail
          </a>
        )}
      </div>

      <details className={s.preview}>
        <summary className="mono">Ver a mensagem que será enviada</summary>
        <pre>{message}</pre>
      </details>
    </div>
  )
}
