export function videoEmbed(value: string): string | undefined {
  let url: URL;
  try { url = new URL(value); } catch { return; }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return;
  const host = url.hostname.replace(/^(www\.|m\.)/, '');
  const parts = url.pathname.split('/').filter(Boolean);
  if (host === 'youtube.com' || host === 'youtube-nocookie.com' || host === 'youtu.be') {
    const id = host === 'youtu.be' ? parts[0] : parts[0] === 'watch'
      ? url.searchParams.get('v') : ['shorts', 'embed', 'live', 'v'].includes(parts[0]) ? parts[1] : null;
    if (id && /^[\w-]{11}$/.test(id)) return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
  }
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const index = parts.findLastIndex(part => /^\d+$/.test(part));
    if (index < 0) return;
    const params = new URLSearchParams({ autoplay: '1', dnt: '1' });
    const hash = url.searchParams.get('h') ?? (index === parts.length - 2 ? parts.at(-1) : undefined);
    if (hash && /^[\da-f]+$/i.test(hash)) params.set('h', hash);
    return `https://player.vimeo.com/video/${parts[index]}?${params}`;
  }
}
