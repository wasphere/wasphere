const { test } = require('node:test');
const assert = require('node:assert');
const { isIgnoredIncoming } = require('../dist/whatsapp/incoming-filter');

const all = {
  ignore_chat_types: ['group', 'status', 'channel', 'broadcast'],
  ignore_message_types: ['image', 'video', 'audio', 'document', 'sticker', 'reaction'],
};

test('nothing is ignored by default', () => {
  for (const jid of ['1@g.us', 'status@broadcast', '1@s.whatsapp.net']) {
    assert.strictEqual(isIgnoredIncoming({}, jid, 'imageMessage'), false);
  }
});

test('chat types are matched by JID', () => {
  for (const jid of ['1@g.us', 'status@broadcast', '1@newsletter', '1@broadcast']) {
    assert.strictEqual(isIgnoredIncoming(all, jid, 'conversation'), true, jid);
  }
});

test('personal text and poll votes always pass', () => {
  for (const jid of ['1@s.whatsapp.net', '1@lid']) {
    for (const type of ['conversation', 'extendedTextMessage', 'pollUpdateMessage']) {
      assert.strictEqual(isIgnoredIncoming(all, jid, type), false, `${jid} ${type}`);
    }
  }
});

test('message types are matched in personal chats', () => {
  for (const type of ['imageMessage', 'videoMessage', 'audioMessage', 'documentMessage', 'stickerMessage', 'reactionMessage']) {
    assert.strictEqual(isIgnoredIncoming(all, '1@lid', type), true, type);
  }
});
