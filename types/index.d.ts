export type Draft = string | null

declare module 'claude-code' {
  interface PluginState {
    'enhance-prompt': { previous: Draft; isBusy: boolean }
  }
}
