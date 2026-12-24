import './style.css'
import { newGame, play, undo } from './game/game.ts'
import { drawFromStock } from './game/moves.ts'

const started = newGame()
const drawn = play(started, drawFromStock(started.state))
const undone = undo(drawn)
console.log('Waste after turning over a card:', drawn.state.waste.length)
console.log('Waste after Undo:', undone.state.waste.length)
console.log('Back to the exact start:', undone.state === started.state)