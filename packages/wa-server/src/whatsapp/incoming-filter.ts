// Which incoming messages a session should NOT forward to webhooks.

export const IGNORABLE_CHAT_TYPES = ['group', 'status', 'channel', 'broadcast'] as const;
export const IGNORABLE_MESSAGE_TYPES = ['image', 'video', 'audio', 'document', 'sticker', 'reaction'] as const;

export type IgnorableChatType = (typeof IGNORABLE_CHAT_TYPES)[number];
export type IgnorableMessageType = (typeof IGNORABLE_MESSAGE_TYPES)[number];

const MESSAGE_TYPE_BY_CONTENT: Record<string, IgnorableMessageType> = {
  imageMessage: 'image',
  videoMessage: 'video',
  ptvMessage: 'video',
  audioMessage: 'audio',
  documentMessage: 'document',
  stickerMessage: 'sticker',
  lottieStickerMessage: 'sticker',
  reactionMessage: 'reaction',
  encReactionMessage: 'reaction',
};

export function chatTypeOf(remoteJid: string | null | undefined): IgnorableChatType | null {
  if (!remoteJid) return null;
  if (remoteJid === 'status@broadcast') return 'status';
  if (remoteJid.endsWith('@g.us')) return 'group';
  if (remoteJid.endsWith('@newsletter')) return 'channel';
  if (remoteJid.endsWith('@broadcast')) return 'broadcast';
  return null; // personal chat
}

export function isIgnoredIncoming(
  config: { ignore_chat_types?: string[]; ignore_message_types?: string[] },
  remoteJid: string | null | undefined,
  contentType: string | undefined,
): boolean {
  const chat = chatTypeOf(remoteJid);
  if (chat && config.ignore_chat_types?.includes(chat)) return true;
  const type = contentType ? MESSAGE_TYPE_BY_CONTENT[contentType] : undefined;
  return !!type && !!config.ignore_message_types?.includes(type);
}
