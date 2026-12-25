import '@fontsource/atkinson-hyperlegible/latin-400.css'
import '@fontsource/atkinson-hyperlegible/latin-700.css'
import './style.css'
import { newGame, play, undo, type Game } from './game/game.ts'
import { drawFromStock } from './game/moves.ts'
import { tapCards } from './game/tap.ts'
import { buttons, newGameButton, undoButton } from './ui/buttons.ts'
import { drawTable, onCardTap, onStockTap, table } from './ui/table.ts'

const dialog = document.querySelector<HTMLDialogElement>('#new-game-dialog')!
const confirmButton = document.querySelector<HTMLButtonElement>('#confirm-new-game')!

let game: Game

function update(next: Game): void {
    game = next
    drawTable(game.state)
    undoButton.disabled = game.past.length === 0
}

table.append(buttons)
document.querySelector('#app')!.append(table)

onStockTap(() => update(play(game, drawFromStock(game.state))))
onCardTap((from, count) => update(play(game, tapCards(game.state, from, count))))
undoButton.addEventListener('click', () => update(undo(game)))
newGameButton.addEventListener('click', () => dialog.showModal())
confirmButton.addEventListener('click', () => update(newGame()))

update(newGame())