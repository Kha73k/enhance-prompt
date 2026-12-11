import { expect, test } from 'claude-code/testing'

const ABOVE = {
  plugin: 'enhance-prompt',
  component: 'AbovePrompt',
  props: {
    hasSurvey: false,
    isCollapsed: false,
    isWorking: false,
    maxRows: 4,
    bodyColumns: 80,
    scroll: { offset: 0, bodyRows: 4 },
    view: {},
  },
} as const

test('the button enhances the draft with the conversation as context, and Undo puts it back', async ($, on) => {
  // Each hook here stands for the engine.
  let draft = ''
  const asked: string[] = []
  on('prompt.read', () => ({ value: { text: draft, cursor: 0 } }))
  on('session.messages', () => ({ value: [{ role: 'user', text: 'the login page is broken', toolUses: [] }] }))
  on('model.complete', (_, e) => {
    asked.push(e.prompt)

    return { value: { isAnswered: true, text: 'Fix the bug on the login page.', usage: {} as never } }
  })
  on('prompt.fill', (_, e) => {
    draft = e.text

    return { isFilled: true, text: e.text, cursor: e.text.length }
  })

  for (const surface of ['terminal', 'desktop'] as const) {
    draft = 'fix teh bug'
    let ui = await $.ui.mount({ ...ABOVE, surface })
    await ui.press({ key: 'enhance' })

    expect(draft).toBe('Fix the bug on the login page.')
    expect(asked.at(-1)).toContain('user: the login page is broken')
    expect(asked.at(-1)).toContain('<draft>\nfix teh bug\n</draft>')
    await ui.unmount()

    // The Undo button is drawn now; pressing it restores the draft.
    ui = await $.ui.mount({ ...ABOVE, surface })
    await ui.press({ key: 'undo' })

    expect(draft).toBe('fix teh bug')
    await ui.unmount()
  }
})
