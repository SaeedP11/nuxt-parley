import type { ComputedRef } from 'vue'
import { computed } from 'vue'
import type {
  CallDataMessage,
  CallDataOptions,
  CallHandlers,
  CallMediaState,
  CallPhase,
  CallRpcHandler,
  ParticipantStatus,
} from 'vue-parley'
import { useCallStore } from '../parley'
import { formatDuration } from '../utils/format'

export interface ParleyCallParticipant {
  id: string
  userId: string
  name: string
  isSelf: boolean
  joinedAt?: number
  media?: CallMediaState
  camera?: MediaStream
  screen?: MediaStream
  whiteboard?: MediaStream
  status: ParticipantStatus
  isSpeaking?: boolean
  metadata?: string
  attributes?: Readonly<Record<string, string>>
  isEncrypted?: boolean
}

export interface ActivePresentation {
  key: string
  type: 'screen' | 'whiteboard'
  participant: ParleyCallParticipant
  stream: MediaStream
  isSelf: boolean
}

type CallSession = NonNullable<ReturnType<typeof useCallStore>['session']>
type TextStreamHandler = Parameters<CallSession['registerTextStreamHandler']>[1]
type ByteStreamHandler = Parameters<CallSession['registerByteStreamHandler']>[1]

export interface UseParleyCallReturn {
  callStore: ReturnType<typeof useCallStore>
  session: ComputedRef<ReturnType<typeof useCallStore>['session']>
  room: ComputedRef<CallSession['room']['value'] | null>
  isActive: ComputedRef<boolean>
  isMinimized: ComputedRef<boolean>
  isVideoCall: ComputedRef<boolean>
  isConnected: ComputedRef<boolean>
  isReconnecting: ComputedRef<boolean>
  isE2EEEnabled: ComputedRef<boolean>
  activeSpeakers: ComputedRef<string[]>
  channelId: ComputedRef<string | null>
  elapsedTime: ComputedRef<number>
  formattedDuration: ComputedRef<string>
  canShareScreen: ComputedRef<boolean>
  isScreenShareStarting: ComputedRef<boolean>
  // Media
  isAudioOn: ComputedRef<boolean>
  isVideoOn: ComputedRef<boolean>
  isCameraAvailable: ComputedRef<boolean>
  isMicrophoneAvailable: ComputedRef<boolean>
  isScreenSharing: ComputedRef<boolean>
  isWhiteboardSharing: ComputedRef<boolean>
  isFlashlightOn: ComputedRef<boolean>
  isFlashlightSupported: ComputedRef<boolean>
  canFlipCamera: ComputedRef<boolean>
  facingMode: ComputedRef<string>
  cameras: ComputedRef<MediaDeviceInfo[]>
  microphones: ComputedRef<MediaDeviceInfo[]>
  localStream: ComputedRef<MediaStream | null>
  screenStream: ComputedRef<MediaStream | null>
  whiteboardStream: ComputedRef<MediaStream | null>
  // Participants & Presentations
  participants: ComputedRef<ParleyCallParticipant[]>
  participantCount: ComputedRef<number>
  tileCount: ComputedRef<number>
  phase: ComputedRef<CallPhase>
  remoteVideos: ComputedRef<Record<string, unknown>>
  remoteScreens: ComputedRef<Record<string, unknown>>
  remoteWhiteboards: ComputedRef<Record<string, unknown>>
  presenters: ComputedRef<ParleyCallParticipant[]>
  whiteboardPresenters: ComputedRef<ParleyCallParticipant[]>
  activePresentations: ComputedRef<ActivePresentation[]>
  // Actions
  startCall: (channel: string, options?: { video?: boolean }) => void
  endCall: () => void
  minimize: () => void
  maximize: () => void
  toggleMinimize: () => void
  toggleAudio: () => void
  toggleVideo: () => void
  toggleFlashlight: () => void
  toggleScreenShare: () => Promise<void> | undefined
  flipCamera: () => Promise<unknown>
  switchCamera: (deviceId: string) => Promise<unknown>
  retryPeer: (id: string) => void
  startWhiteboardShare: (stream: MediaStream) => Promise<void>
  stopWhiteboardShare: () => void
  observeCall: (channel: string, state: { active: boolean, count?: number, video?: boolean }) => void
  ongoingCall: (channel: string | null | undefined) => {
    video: boolean
    count: number
    max: number
    full: boolean
  } | null
  setHandlers: (handlers: CallHandlers) => void
  // LiveKit transport
  sendData: (payload: Uint8Array | string, options?: CallDataOptions) => Promise<void>
  onData: (handler: (msg: CallDataMessage) => void) => () => void
  sendText: (text: string, topic?: string) => Promise<void>
  sendFile: (file: File, topic?: string) => Promise<void>
  registerTextStreamHandler: (topic: string, handler: TextStreamHandler) => void
  registerByteStreamHandler: (topic: string, handler: ByteStreamHandler) => void
  performRpc: (destinationIdentity: string, method: string, payload: string, responseTimeout?: number) => Promise<string>
  registerRpcMethod: (method: string, handler: CallRpcHandler) => void
  unregisterRpcMethod: (method: string) => void
  setMetadata: (metadata: string) => Promise<void>
  setAttributes: (attributes: Record<string, string>) => Promise<void>
}

/**
 * High-level composable for managing voice and video calls in Nuxt.
 * Exposes reactive call state, active session controls, screen sharing, duration, and signaling helpers.
 */
export function useParleyCall(): UseParleyCallReturn {
  const callStore = useCallStore()

  const session = computed(() => callStore.session)
  const room = computed(() => session.value?.room.value ?? null)
  const isActive = computed(() => callStore.isActive)
  const isMinimized = computed(() => callStore.isMinimized)
  const isVideoCall = computed(() => callStore.isVideoCall)
  const isConnected = computed(() => session.value?.isConnected.value ?? false)
  const isReconnecting = computed(() => session.value?.isReconnecting.value ?? false)
  const isE2EEEnabled = computed(() => session.value?.isE2EEEnabled.value ?? false)
  const activeSpeakers = computed(() => session.value?.activeSpeakers.value ?? [])
  const channelId = computed(() => callStore.channelId)
  const elapsedTime = computed(() => callStore.elapsedTime)
  const canShareScreen = computed(() => callStore.canShareScreen)

  const formattedDuration = computed(() => formatDuration(elapsedTime.value))

  // Media state
  const isAudioOn = computed(() => session.value?.media.isAudioOn.value ?? false)
  const isVideoOn = computed(() => session.value?.media.isVideoOn.value ?? false)
  const isCameraAvailable = computed(() => session.value?.media.isCameraAvailable.value ?? false)
  const isMicrophoneAvailable = computed(() => session.value?.media.isMicrophoneAvailable.value ?? false)
  const isScreenSharing = computed(() => session.value?.media.isScreenSharing.value ?? false)
  const isScreenShareStarting = computed(() => session.value?.media.isScreenShareStarting.value ?? false)
  const isWhiteboardSharing = computed(() => session.value?.media.isWhiteboardSharing.value ?? false)
  const isFlashlightOn = computed(() => session.value?.media.isFlashlightOn.value ?? false)
  const isFlashlightSupported = computed(() => session.value?.media.isFlashlightSupported.value ?? false)
  const canFlipCamera = computed(() => session.value?.media.canFlipCamera.value ?? false)
  const facingMode = computed(() => session.value?.media.facingMode.value ?? 'user')
  const cameras = computed(() => session.value?.media.cameras.value ?? [])
  const microphones = computed(() => session.value?.media.microphones.value ?? [])

  // Streams
  const localStream = computed(() => session.value?.media.localStream.value ?? null)
  const screenStream = computed(() => session.value?.media.screenStream.value ?? null)
  const whiteboardStream = computed(() => session.value?.media.whiteboardStream.value ?? null)

  // Remote peers & participants
  const participants = computed<ParleyCallParticipant[]>(() => (session.value?.participants.value as ParleyCallParticipant[]) ?? [])
  const participantCount = computed(() => session.value?.participantCount.value ?? 0)
  const tileCount = computed(() => session.value?.tileCount.value ?? 0)
  const phase = computed<CallPhase>(() => session.value?.phase.value ?? (callStore.isActive ? 'connecting' : 'ended'))
  const remoteVideos = computed(() => session.value?.peers.remoteVideos ?? {})
  const remoteScreens = computed(() => session.value?.peers.remoteScreens ?? {})
  const remoteWhiteboards = computed(() => session.value?.peers.remoteWhiteboards ?? {})

  // Presenters & Presentations
  const presenters = computed<ParleyCallParticipant[]>(() =>
    participants.value.filter(p => !!p.screen && p.screen.getVideoTracks().length > 0),
  )
  const whiteboardPresenters = computed<ParleyCallParticipant[]>(() =>
    participants.value.filter(p => !!p.whiteboard && p.whiteboard.getVideoTracks().length > 0),
  )
  const activePresentations = computed<ActivePresentation[]>(() => {
    const list: ActivePresentation[] = []
    for (const p of presenters.value) {
      if (p.screen?.getVideoTracks().length) {
        list.push({
          key: `screen:${p.id}`,
          type: 'screen',
          participant: p,
          stream: p.screen,
          isSelf: p.isSelf,
        })
      }
    }
    for (const p of whiteboardPresenters.value) {
      if (p.whiteboard?.getVideoTracks().length) {
        list.push({
          key: `whiteboard:${p.id}`,
          type: 'whiteboard',
          participant: p,
          stream: p.whiteboard,
          isSelf: p.isSelf,
        })
      }
    }
    return list
  })

  // Controls
  const startCall = (channel: string, options?: { video?: boolean }) => callStore.startCall(channel, options)
  const endCall = () => callStore.endCall()
  const minimize = () => callStore.minimize()
  const maximize = () => callStore.maximize()
  const toggleMinimize = () => {
    if (callStore.isMinimized) callStore.maximize()
    else callStore.minimize()
  }

  const toggleAudio = () => session.value?.media.toggleAudio()
  const toggleVideo = () => session.value?.media.toggleVideo()
  const toggleFlashlight = () => session.value?.media.toggleFlashlight()
  const toggleScreenShare = () => session.value?.toggleScreenShare()
  const flipCamera = async () => session.value?.flipCamera()
  const switchCamera = async (deviceId: string) => session.value?.switchCamera(deviceId)
  const retryPeer = (id: string) => session.value?.retryPeer(id)

  const startWhiteboardShare = async (stream: MediaStream) => {
    await session.value?.startWhiteboardShare(stream)
  }
  const stopWhiteboardShare = () => {
    session.value?.stopWhiteboardShare()
  }

  const observeCall = (channel: string, state: { active: boolean, count?: number, video?: boolean }) => {
    callStore.observeCall(channel, state)
  }

  const ongoingCall = (channel: string | null | undefined) => {
    return callStore.ongoingCall(channel)
  }

  const setHandlers = (handlers: CallHandlers) => {
    callStore.setHandlers(handlers)
  }

  const sendData = async (payload: Uint8Array | string, options?: CallDataOptions) => {
    await session.value?.sendData(payload, options)
  }

  const onData = (handler: (msg: CallDataMessage) => void) => {
    return session.value?.onData(handler) ?? (() => {})
  }

  const sendText = async (text: string, topic?: string) => {
    await session.value?.sendText(text, topic)
  }

  const sendFile = async (file: File, topic?: string) => {
    await session.value?.sendFile(file, topic)
  }

  const registerTextStreamHandler = (topic: string, handler: TextStreamHandler) => {
    session.value?.registerTextStreamHandler(topic, handler)
  }

  const registerByteStreamHandler = (topic: string, handler: ByteStreamHandler) => {
    session.value?.registerByteStreamHandler(topic, handler)
  }

  const performRpc = async (
    destinationIdentity: string,
    method: string,
    payload: string,
    responseTimeout?: number,
  ) => {
    if (!session.value) {
      throw new Error('[nuxt-parley] performRpc() requires an active call session')
    }
    return session.value.performRpc(destinationIdentity, method, payload, responseTimeout)
  }

  const registerRpcMethod = (method: string, handler: CallRpcHandler) => {
    session.value?.registerRpcMethod(method, handler)
  }

  const unregisterRpcMethod = (method: string) => {
    session.value?.unregisterRpcMethod(method)
  }

  const setMetadata = async (metadata: string) => {
    await session.value?.setMetadata(metadata)
  }

  const setAttributes = async (attributes: Record<string, string>) => {
    await session.value?.setAttributes(attributes)
  }

  return {
    callStore,
    session,
    room,
    isActive,
    isMinimized,
    isVideoCall,
    isConnected,
    isReconnecting,
    isE2EEEnabled,
    activeSpeakers,
    channelId,
    elapsedTime,
    formattedDuration,
    canShareScreen,
    isScreenShareStarting,
    // Media
    isAudioOn,
    isVideoOn,
    isCameraAvailable,
    isMicrophoneAvailable,
    isScreenSharing,
    isWhiteboardSharing,
    isFlashlightOn,
    isFlashlightSupported,
    canFlipCamera,
    facingMode,
    cameras,
    microphones,
    localStream,
    screenStream,
    whiteboardStream,
    // Participants & Presentations
    participants,
    participantCount,
    tileCount,
    phase,
    remoteVideos,
    remoteScreens,
    remoteWhiteboards,
    presenters,
    whiteboardPresenters,
    activePresentations,
    // Actions
    startCall,
    endCall,
    minimize,
    maximize,
    toggleMinimize,
    toggleAudio,
    toggleVideo,
    toggleFlashlight,
    toggleScreenShare,
    flipCamera,
    switchCamera,
    retryPeer,
    startWhiteboardShare,
    stopWhiteboardShare,
    observeCall,
    ongoingCall,
    setHandlers,
    sendData,
    onData,
    sendText,
    sendFile,
    registerTextStreamHandler,
    registerByteStreamHandler,
    performRpc,
    registerRpcMethod,
    unregisterRpcMethod,
    setMetadata,
    setAttributes,
  }
}
