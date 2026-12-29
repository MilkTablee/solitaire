export function createButton(className: string, label: string): HTMLButtonElement {
    const button = document.createElement('button')
    button.className = className
    button.textContent = label
    return button
}

export const undoButton = createButton('primary', 'Undo')
export const newGameButton = createButton('secondary', 'New Game')

export const buttons = document.createElement('div')
buttons.className = 'buttons'
buttons.append(undoButton, newGameButton)
