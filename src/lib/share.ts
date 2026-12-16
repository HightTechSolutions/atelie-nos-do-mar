// Sharing a piece: the phone's own share sheet when there is one (WhatsApp, Instagram,
// Messages...), otherwise copy the link. Used by the piece page and the lightbox.

export interface ShareData {
  url: string;
  title: string;
  text: string;
}

/** 'shared' | 'copied' | 'cancelled' (closed the sheet) | 'failed' (no share, no clipboard). */
export async function sharePiece(data: ShareData): Promise<'shared' | 'copied' | 'cancelled' | 'failed'> {
  if (navigator.share) {
    try {
      await navigator.share(data);
      return 'shared';
    } catch (error) {
      if ((error as DOMException).name === 'AbortError') return 'cancelled';
    }
  }
  return (await copyLink(data.url)) ? 'copied' : 'failed';
}

export async function copyLink(url: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(url);
    return true;
  } catch {
    return false;
  }
}

/** WhatsApp link with the text and the URL ready to send. */
export function whatsappUrl(data: ShareData): string {
  return `https://wa.me/?text=${encodeURIComponent(`${data.text} ${data.url}`)}`;
}

/** Small message at the bottom of the screen ("Link copiado"). */
export function toast(message: string) {
  let box = document.getElementById('toast');
  if (!box) {
    box = Object.assign(document.createElement('div'), { id: 'toast', className: 'toast' });
    box.setAttribute('role', 'status');
    document.body.append(box);
  }
  box.textContent = message;
  box.classList.add('toast--on');
  clearTimeout(Number(box.dataset.timer));
  box.dataset.timer = String(setTimeout(() => box!.classList.remove('toast--on'), 3200));
}
