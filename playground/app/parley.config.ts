import { createFakeBackend, createLiveKitCallHandlers, demoData } from 'vue-parley/fakes'

// An in-memory backend for chat/messages, plus LiveKit call handlers for local testing
// (connects to ws://localhost:7880 by default, or ?lkUrl=..., and syncs ongoing-call presence
// across tabs with different ?user= values over BroadcastChannel).
export default defineParleyConfig(() => {
  const userId = new URLSearchParams(location.search).get('user') ?? 'me'
  const backend = createFakeBackend(demoData(userId), { latency: 300 })

  return {
    chat: backend.chat,
    messages: backend.messages,
    media: backend.media,
    profile: backend.profile,
    call: createLiveKitCallHandlers({ identity: userId }),
    user: { id: userId, name: userId },
  }
})
