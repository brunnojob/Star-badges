const tracks = [
  {
    id: 'github', title: 'Starstruck Automation',
    description: 'Follow the tool as it finds a project and stars it. Sponsor me at any amount to automatically unlock this and other tools I built.',
    action: 'Sponsor me', url: 'https://github.com/sponsors/brunnojob',
    more: 'Watch on YouTube', link: 'https://youtu.be/HO9yWUpa81U?si=8dmF1e_5L-iOmQgF',
    chapters: [[0,'Verify the account'],[17,'Create a project'],[29,'Find the profile'],[45,'Star the repository'],[51,'Check achievements']]
  },
  {
    id: 'freebadges', title: 'Freebadges & Contributions',
    description: 'Explore achievement requirements and preview a contribution calendar. Publishing creates synthetic commits in your repository.',
    action: 'GitHub repository', url: 'https://github.com/brunnojob/freebadges-contribution-',
    more: 'Open app', link: 'https://brunnojob.github.io/freebadges-contribution-/',
    chapters: [[0,'Connect accounts'],[4,'Compare goals'],[8,'Track progress'],[12,'Choose dates'],[16,'Preview calendar'],[20,'Review changes']]
  }
]
const video = document.querySelector('video')
const tabs = document.querySelectorAll('nav button')
const list = document.querySelector('#chapters')
const actionLink = document.querySelector('#action')

// Servidores estáticos sem suporte a Range podem impedir saltos no MP4.
async function source(track) {
  const path = 'media/'+track.id+'.mp4'
  if (track.id === 'github' || location.protocol === 'file:') return path
  try {
    const response = await fetch(path)
    if (response.ok) return URL.createObjectURL(await response.blob())
  } catch {
    // Tente a reprodução nativa se o download falhar.
  }
  return path
}

let selection = 0
async function selectTrack() {
  const request = ++selection
  video.pause()
  const track = tracks.find(t => '#'+t.id === location.hash) || tracks[0]
  tabs.forEach((tab,i) => tab.setAttribute('aria-pressed', tracks[i] === track))
  if (track.id === 'github') video.removeAttribute('poster')
  else video.poster = 'media/freebadges.jpg'
  video.removeAttribute('src')
  video.load()
  document.querySelector('h2').textContent = track.title
  document.querySelector('p').textContent = track.description
  actionLink.href = track.url
  actionLink.textContent = track.action+' ↗'
  const more = document.querySelector('#more')
  more.href = track.link
  more.textContent = track.more+' ↗'
  list.replaceChildren()
  for (const [seconds,title] of track.chapters) {
    const button = document.createElement('button')
    const time = document.createElement('time')
    time.textContent = '00:'+String(seconds).padStart(2,'0')
    button.append('▷  '+title,time)
    button.disabled = true
    button.onclick = () => {
      video.currentTime = seconds
      video.play()
    }
    list.append(button)
  }
  function highlight() {
    const index = track.chapters.filter(([start]) => start <= video.currentTime).length - 1
    Array.from(list.children).forEach((button,i) => button.setAttribute('aria-current', i === index))
    document.querySelector('#progress').textContent = 'CHAPTER '+(index+1)+' / '+track.chapters.length
  }
  video.ontimeupdate = highlight
  highlight()
  track.source ??= source(track)
  const url = await track.source
  if (request !== selection) return
  video.onloadedmetadata = () => {
    for (const button of list.children) button.disabled = false
  }
  video.src = url
}
tabs.forEach((tab,i) => tab.onclick = () => { location.hash = tracks[i].id })
window.onhashchange = selectTrack
selectTrack()
