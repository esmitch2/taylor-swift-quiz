const albums = [
  { id: 'debut', name: 'Taylor Swift', cover: 'assets/covers/taylor-swift.webp' },
  { id: 'fearless', name: 'Fearless', cover: 'assets/covers/fearless.webp' },
  { id: 'speak-now', name: 'Speak Now', cover: 'assets/covers/speak-now.webp' },
  { id: 'red', name: 'Red', cover: 'assets/covers/red.png' },
  { id: '1989', name: '1989', cover: 'assets/covers/1989.webp' },
  { id: 'reputation', name: 'Reputation', cover: 'assets/covers/reputation.jpg' },
  { id: 'lover', name: 'Lover', cover: 'assets/covers/lover.jpg' },
  { id: 'folklore', name: 'Folklore', cover: 'assets/covers/folklore.png' },
  { id: 'evermore', name: 'Evermore', cover: 'assets/covers/evermore.jpg' },
  { id: 'midnights', name: 'Midnights', cover: 'assets/covers/midnights.webp' },
  { id: 'ttpd', name: 'The Tortured Poets Department', cover: 'assets/covers/tortured-poets-department.jpg' },
  { id: 'showgirl', name: 'The Life of a Showgirl', cover: 'assets/covers/life-of-a-showgirl.webp' }
];

const songs = [
  { id: 'our-song', title: 'Our Song', album: 'debut', file: 'assets/audio/our-song.mp3', clipStart: 43 },
  { id: 'teardrops', title: 'Teardrops On My Guitar', album: 'debut', file: 'assets/audio/teardrops-on-my-guitar.mp3', clipStart: 45 },
  { id: 'love-story', title: 'Love Story', album: 'fearless', file: 'assets/audio/love-story.mp3', clipStart: 50 },
  { id: 'ybwm', title: 'You Belong With Me', album: 'fearless', file: 'assets/audio/you-belong-with-me.mp3', clipStart: 46 },
  { id: 'enchanted', title: 'Enchanted', album: 'speak-now', file: 'assets/audio/enchanted.mp3', clipStart: 76 },
  { id: 'back-december', title: 'Back To December', album: 'speak-now', file: 'assets/audio/back-to-december.mp3', clipStart: 52 },
  { id: 'trouble', title: 'I Knew You Were Trouble', album: 'red', file: 'assets/audio/i-knew-you-were-trouble.mp3', clipStart: 45 },
  { id: 'never-ever', title: 'We Are Never Ever Getting Back Together', album: 'red', file: 'assets/audio/we-are-never-ever-getting-back-together.mp3', clipStart: 42 },
  { id: 'blank-space', title: 'Blank Space', album: '1989', file: 'assets/audio/blank-space.mp3', clipStart: 40 },
  { id: 'shake-it-off', title: 'Shake It Off', album: '1989', file: 'assets/audio/shake-it-off.mp3', clipStart: 40 },
  { id: 'lwymmd', title: 'Look What You Made Me Do', album: 'reputation', file: 'assets/audio/look-what-you-made-me-do.mp3', clipStart: 39 },
  { id: 'dont-blame-me', title: "Don't Blame Me", album: 'reputation', file: 'assets/audio/don-t-blame-me.mp3', clipStart: 55 },
  { id: 'cruel-summer', title: 'Cruel Summer', album: 'lover', file: 'assets/audio/cruel-summer.mp3', clipStart: 39 },
  { id: 'calm-down', title: 'You Need To Calm Down', album: 'lover', file: 'assets/audio/you-need-to-calm-down.mp3', clipStart: 34 },
  { id: 'cardigan', title: 'Cardigan', album: 'folklore', file: 'assets/audio/cardigan.mp3', clipStart: 48 },
  { id: 'august', title: 'August', album: 'folklore', file: 'assets/audio/august.mp3', clipStart: 64 },
  { id: 'willow', title: 'Willow', album: 'evermore', file: 'assets/audio/willow.mp3', clipStart: 42 },
  { id: 'champagne', title: 'Champagne Problems', album: 'evermore', file: 'assets/audio/champagne-problems.mp3', clipStart: 53 },
  { id: 'anti-hero', title: 'Anti-Hero', album: 'midnights', file: 'assets/audio/anti-hero.mp3', clipStart: 38 },
  { id: 'karma', title: 'Karma', album: 'midnights', file: 'assets/audio/karma.mp3', clipStart: 42 },
  { id: 'fortnight', title: 'Fortnight', album: 'ttpd', file: 'assets/audio/fortnight.mp3', clipStart: 44 },
  { id: 'broken-heart', title: 'I Can Do It With a Broken Heart', album: 'ttpd', file: 'assets/audio/i-can-do-it-with-a-broken-heart.mp3', clipStart: 48 },
  { id: 'opalite', title: 'Opalite', album: 'showgirl', file: 'assets/audio/opalite.mp3', clipStart: 45 },
  { id: 'ophelia', title: 'The Fate of Ophelia', album: 'showgirl', file: 'assets/audio/the-fate-of-ophelia.mp3', clipStart: 45 }
];

const TOTAL = songs.length;
const CLIP_LENGTH = 15;

const state = {
  playbackMode: 'clip',
  shuffledSongIds: [],
  placements: {},
  selectedSongId: null,
  graded: false,
  playingSongId: null,
  clipTimer: null
};

const albumGrid = document.getElementById('albumGrid');
const songBank = document.getElementById('songBank');
const progressPill = document.getElementById('progressPill');
const songCount = document.getElementById('songCount');
const gradeBtn = document.getElementById('gradeBtn');
const clipModeBtn = document.getElementById('clipModeBtn');
const fullModeBtn = document.getElementById('fullModeBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const audioPlayer = document.getElementById('audioPlayer');
const resultsBackdrop = document.getElementById('resultsBackdrop');
const scoreNumber = document.getElementById('scoreNumber');
const resultsTitle = document.getElementById('resultsTitle');
const resultsMessage = document.getElementById('resultsMessage');
const playAgainBtn = document.getElementById('playAgainBtn');
const reviewBtn = document.getElementById('reviewBtn');

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function albumById(id) {
  return albums.find(a => a.id === id);
}

function songById(id) {
  return songs.find(s => s.id === id);
}

function slotKey(albumId, slotIndex) {
  return `${albumId}:${slotIndex}`;
}

function findSongSlot(songId) {
  return Object.entries(state.placements).find(([, id]) => id === songId)?.[0] || null;
}

function placedCount() {
  return Object.keys(state.placements).length;
}

function stopAudio() {
  if (state.clipTimer) {
    clearTimeout(state.clipTimer);
    state.clipTimer = null;
  }
  audioPlayer.pause();
  state.playingSongId = null;
  updatePlayButtons();
}

function playSong(songId) {
  const song = songById(songId);
  if (!song) return;

  if (state.playingSongId === songId && !audioPlayer.paused) {
    stopAudio();
    return;
  }

  stopAudio();
  state.playingSongId = songId;
  audioPlayer.src = song.file;

  const beginPlayback = () => {
    if (state.playbackMode === 'clip') {
      audioPlayer.currentTime = Math.min(song.clipStart, Math.max(0, (audioPlayer.duration || song.clipStart + 1) - 1));
    } else {
      audioPlayer.currentTime = 0;
    }

    audioPlayer.play().then(() => {
      updatePlayButtons();
      if (state.playbackMode === 'clip') {
        state.clipTimer = setTimeout(() => {
          if (state.playingSongId === songId) stopAudio();
        }, CLIP_LENGTH * 1000);
      }
    }).catch(() => {
      state.playingSongId = null;
      updatePlayButtons();
    });
  };

  if (audioPlayer.readyState >= 1) beginPlayback();
  else audioPlayer.addEventListener('loadedmetadata', beginPlayback, { once: true });
}

audioPlayer.addEventListener('ended', stopAudio);

function updatePlayButtons() {
  document.querySelectorAll('.play-button').forEach(btn => {
    const active = btn.dataset.songId === state.playingSongId && !audioPlayer.paused;
    btn.classList.toggle('is-playing', active);
    btn.setAttribute('aria-label', `${active ? 'Pause' : 'Play'} ${songById(btn.dataset.songId)?.title || 'song'}`);
  });
}

function createSongCard(songId, inSlot = false) {
  const song = songById(songId);
  const card = document.createElement('div');
  card.className = `song-card${inSlot ? ' in-slot' : ''}`;
  if (state.selectedSongId === songId && !state.graded) card.classList.add('selected');
  card.dataset.songId = songId;
  card.tabIndex = state.graded ? -1 : 0;
  card.draggable = !state.graded;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `${song.title}${inSlot ? ', currently placed' : ''}`);

  const playBtn = document.createElement('button');
  playBtn.className = 'play-button';
  playBtn.type = 'button';
  playBtn.dataset.songId = songId;
  playBtn.setAttribute('aria-label', `Play ${song.title}`);
  playBtn.innerHTML = '<span class="play-icon" aria-hidden="true"></span>';
  playBtn.addEventListener('click', e => {
    e.stopPropagation();
    playSong(songId);
  });

  const text = document.createElement('div');
  text.className = 'song-text';
  const title = document.createElement('span');
  title.className = 'song-title';
  title.textContent = song.title;
  text.appendChild(title);

  if (state.graded && inSlot) {
    const feedback = document.createElement('span');
    feedback.className = 'song-feedback';
    const slot = findSongSlot(songId);
    const placedAlbumId = slot?.split(':')[0];
    if (placedAlbumId === song.album) {
      feedback.textContent = 'Correct';
      card.classList.add('graded', 'correct-song');
    } else {
      feedback.textContent = `→ ${albumById(song.album).name}`;
      card.classList.add('graded');
    }
    text.appendChild(feedback);
  }

  const removeBtn = document.createElement('button');
  removeBtn.className = 'remove-button';
  removeBtn.type = 'button';
  removeBtn.setAttribute('aria-label', `Return ${song.title} to song bank`);
  removeBtn.textContent = '×';
  removeBtn.addEventListener('click', e => {
    e.stopPropagation();
    if (!state.graded) removeSongFromSlot(songId);
  });

  card.append(playBtn, text, removeBtn);

  if (!state.graded) {
    card.addEventListener('click', () => selectSong(songId));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectSong(songId);
      }
    });
    card.addEventListener('dragstart', e => {
      state.selectedSongId = songId;
      e.dataTransfer.setData('text/plain', songId);
      e.dataTransfer.effectAllowed = 'move';
      requestAnimationFrame(() => card.classList.add('dragging'));
      renderSelectionOnly();
    });
    card.addEventListener('dragend', () => card.classList.remove('dragging'));
  }

  return card;
}

function renderAlbums() {
  albumGrid.innerHTML = '';

  albums.forEach(album => {
    const card = document.createElement('article');
    card.className = `album-card${state.graded ? ' graded' : ''}`;
    card.dataset.albumId = album.id;

    const coverWrap = document.createElement('div');
    coverWrap.className = 'cover-wrap';

    const img = document.createElement('img');
    img.className = 'album-cover';
    img.src = album.cover;
    img.alt = `${album.name} album cover`;
    img.loading = 'lazy';
    coverWrap.appendChild(img);

    const overlay = document.createElement('div');
    overlay.className = 'album-score';
    if (state.graded) {
      const correct = [0,1].filter(i => {
        const songId = state.placements[slotKey(album.id, i)];
        return songId && songById(songId).album === album.id;
      }).length;
      overlay.innerHTML = `<div class="album-score-badge"><strong>${correct}/2</strong><span>correct</span></div>`;
    }
    coverWrap.appendChild(overlay);

    const albumName = document.createElement('h3');
    albumName.className = 'album-name';
    albumName.textContent = album.name;
    albumName.title = album.name;

    const slotStack = document.createElement('div');
    slotStack.className = 'slot-stack';

    [0, 1].forEach(slotIndex => {
      const key = slotKey(album.id, slotIndex);
      const songId = state.placements[key];
      const slot = document.createElement('div');
      slot.className = 'drop-slot';
      slot.dataset.slotKey = key;
      slot.tabIndex = state.graded ? -1 : 0;
      slot.setAttribute('role', 'button');
      slot.setAttribute('aria-label', `${album.name}, slot ${slotIndex + 1}${songId ? `, ${songById(songId).title}` : ', empty'}`);

      if (songId) {
        slot.classList.add('filled');
        slot.appendChild(createSongCard(songId, true));
      }

      if (state.graded && songId) {
        const isCorrect = songById(songId).album === album.id;
        slot.classList.add(isCorrect ? 'correct' : 'incorrect');
      }

      if (!state.graded) {
        slot.addEventListener('click', e => {
          if (e.target.closest('.song-card')) return;
          if (state.selectedSongId) placeSong(state.selectedSongId, key);
        });
        slot.addEventListener('keydown', e => {
          if ((e.key === 'Enter' || e.key === ' ') && state.selectedSongId) {
            e.preventDefault();
            placeSong(state.selectedSongId, key);
          }
        });
        slot.addEventListener('dragover', e => {
          e.preventDefault();
          slot.classList.add('drag-over');
          e.dataTransfer.dropEffect = 'move';
        });
        slot.addEventListener('dragleave', () => slot.classList.remove('drag-over'));
        slot.addEventListener('drop', e => {
          e.preventDefault();
          slot.classList.remove('drag-over');
          const draggedSongId = e.dataTransfer.getData('text/plain') || state.selectedSongId;
          if (draggedSongId) placeSong(draggedSongId, key);
        });
      }

      slotStack.appendChild(slot);
    });

    card.append(coverWrap, albumName, slotStack);
    albumGrid.appendChild(card);
  });
}

function renderSongBank() {
  songBank.innerHTML = '';
  const placedIds = new Set(Object.values(state.placements));
  const unplaced = state.shuffledSongIds.filter(id => !placedIds.has(id));

  unplaced.forEach(songId => songBank.appendChild(createSongCard(songId, false)));
  songBank.classList.toggle('empty', unplaced.length === 0);
  songCount.textContent = unplaced.length;
}

function renderStatus() {
  const count = placedCount();
  progressPill.textContent = `${count} / ${TOTAL} placed`;
  gradeBtn.textContent = state.graded ? 'Play again' : 'Grade my matches';
  gradeBtn.disabled = !state.graded && count !== TOTAL;
  shuffleBtn.disabled = state.graded;
}

function renderSelectionOnly() {
  document.querySelectorAll('.song-card').forEach(card => {
    card.classList.toggle('selected', card.dataset.songId === state.selectedSongId && !state.graded);
  });
}

function render() {
  renderAlbums();
  renderSongBank();
  renderStatus();
  updatePlayButtons();
}

function selectSong(songId) {
  if (state.graded) return;
  state.selectedSongId = state.selectedSongId === songId ? null : songId;
  renderSelectionOnly();
}

function placeSong(songId, targetKey) {
  if (state.graded) return;

  const currentKey = findSongSlot(songId);
  const displacedSongId = state.placements[targetKey];

  if (currentKey === targetKey) {
    state.selectedSongId = null;
    render();
    return;
  }

  if (currentKey) delete state.placements[currentKey];

  if (displacedSongId && displacedSongId !== songId) {
    if (currentKey) state.placements[currentKey] = displacedSongId;
  }

  state.placements[targetKey] = songId;
  state.selectedSongId = null;
  render();
}

function removeSongFromSlot(songId) {
  const key = findSongSlot(songId);
  if (key) delete state.placements[key];
  if (state.selectedSongId === songId) state.selectedSongId = null;
  render();
}

function setPlaybackMode(mode) {
  if (mode === state.playbackMode) return;
  stopAudio();
  state.playbackMode = mode;
  const clip = mode === 'clip';
  clipModeBtn.classList.toggle('active', clip);
  fullModeBtn.classList.toggle('active', !clip);
  clipModeBtn.setAttribute('aria-pressed', String(clip));
  fullModeBtn.setAttribute('aria-pressed', String(!clip));
}

function gradeQuiz() {
  if (placedCount() !== TOTAL || state.graded) return;
  stopAudio();
  state.graded = true;
  state.selectedSongId = null;

  const score = Object.entries(state.placements).reduce((sum, [key, songId]) => {
    const albumId = key.split(':')[0];
    return sum + (songById(songId).album === albumId ? 1 : 0);
  }, 0);

  render();
  scoreNumber.textContent = score;

  const percentage = score / TOTAL;
  if (score === TOTAL) {
    resultsTitle.textContent = 'Perfect score.';
    resultsMessage.textContent = 'All 24 songs are exactly where they belong. No notes.';
  } else if (percentage >= .85) {
    resultsTitle.textContent = 'Extremely strong.';
    resultsMessage.textContent = 'You know the eras. Review the few red cards to see what tripped you up.';
  } else if (percentage >= .65) {
    resultsTitle.textContent = 'Pretty solid.';
    resultsMessage.textContent = 'A few eras got tangled together. The album overlays show where the points went.';
  } else if (percentage >= .4) {
    resultsTitle.textContent = 'There were some plot twists.';
    resultsMessage.textContent = 'The good news: every wrong song now shows the album it actually belongs to.';
  } else {
    resultsTitle.textContent = 'Time for a re-listen.';
    resultsMessage.textContent = 'The album overlays and red cards will show exactly where things went sideways.';
  }

  resultsBackdrop.hidden = false;
  playAgainBtn.focus();
}

function newRound() {
  stopAudio();
  state.shuffledSongIds = shuffle(songs.map(s => s.id));
  state.placements = {};
  state.selectedSongId = null;
  state.graded = false;
  resultsBackdrop.hidden = true;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function shuffleUnplaced() {
  if (state.graded) return;
  const placed = new Set(Object.values(state.placements));
  const unplaced = state.shuffledSongIds.filter(id => !placed.has(id));
  const shuffledUnplaced = shuffle(unplaced);
  let index = 0;
  state.shuffledSongIds = state.shuffledSongIds.map(id => placed.has(id) ? id : shuffledUnplaced[index++]);
  renderSongBank();
  renderSelectionOnly();
}

clipModeBtn.addEventListener('click', () => setPlaybackMode('clip'));
fullModeBtn.addEventListener('click', () => setPlaybackMode('full'));
shuffleBtn.addEventListener('click', shuffleUnplaced);
gradeBtn.addEventListener('click', () => state.graded ? newRound() : gradeQuiz());
playAgainBtn.addEventListener('click', newRound);
reviewBtn.addEventListener('click', () => {
  resultsBackdrop.hidden = true;
  document.querySelector('.album-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
resultsBackdrop.addEventListener('click', e => {
  if (e.target === resultsBackdrop) resultsBackdrop.hidden = true;
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !resultsBackdrop.hidden) resultsBackdrop.hidden = true;
});

newRound();
