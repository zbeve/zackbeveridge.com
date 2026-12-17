import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pairRows } from '../src/lib/rows.ts';
import { videoEmbed } from '../src/lib/video.ts';

test('wide entries break pairs without reordering either side', () => {
  assert.deepEqual(pairRows(['a', 'b', 'c', 'wide', 'd'], name => name === 'wide'),
    [['a', 'b'], ['c'], ['wide'], ['d']]);
});

test('common YouTube URLs use the privacy-enhanced player', () => {
  for (const url of ['https://m.youtube.com/watch?v=M7lc1UVf-VE', 'https://youtu.be/M7lc1UVf-VE?t=1', 'https://youtube.com/shorts/M7lc1UVf-VE']) {
    assert.equal(videoEmbed(url), 'https://www.youtube-nocookie.com/embed/M7lc1UVf-VE?autoplay=1');
  }
});

test('Vimeo preserves an unlisted hash and never accepts an unrelated host', () => {
  assert.equal(videoEmbed('https://vimeo.com/76979871/abc123'), 'https://player.vimeo.com/video/76979871?autoplay=1&dnt=1&h=abc123');
  assert.equal(videoEmbed('https://youtube.com.example.com/watch?v=M7lc1UVf-VE'), undefined);
});
