import '@fontsource/atkinson-hyperlegible/latin-400.css'
import '@fontsource/atkinson-hyperlegible/latin-700.css'
import './style.css'
import { isWon, newGame, play, undo, type Game } from './game/game.ts'
import { drawFromStock, moveCards } from './game/moves.ts'
import { loadGame, saveGame } from './game/save.ts'
import { tapCards } from './game/tap.ts'
import { buttons, newGameButton, undoButton } from './ui/buttons.ts'
import { onCardPress } from './ui/drag.ts'
import { drawTable, onStockTap, table } from './ui/table.ts'
import { playAgainButton, winScreen } from './ui/win.ts'

const dialog = document.querySelector<HTMLDialogElement>('#new-game-dialog')!
const confirmButton = document.querySelector<HTMLButtonElement>('#confirm-new-game')!

let game: Game

function update(next: Game): void {
    game = next
    saveGame(game)
    drawTable(game.state)
    undoButton.disabled = game.past.length === 0
    winScreen.hidden = !isWon(game.state)
}

table.append(buttons)
document.querySelector('#app')!.append(table, winScreen)

onStockTap(() => update(play(game, drawFromStock(game.state))))
onCardPress({
    tap: (from, count) => update(play(game, tapCards(game.state, from, count))),
    canMove: (from, count, to) => moveCards(game.state, from, count, to) !== null,
    move: (from, count, to) => update(play(game, moveCards(game.state, from, count, to))),
})
undoButton.addEventListener('click', () => update(undo(game)))
newGameButton.addEventListener('click', () => dialog.showModal())
confirmButton.addEventListener('click', () => update(newGame()))
playAgainButton.addEventListener('click', () => update(newGame()))

update(loadGame() ?? newGame())

if (import.meta.env.PROD) navigator.serviceWorker?.register('./sw.js')
