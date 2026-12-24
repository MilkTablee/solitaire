import './style.css'
import { createDeck, shuffle } from './game/cards.ts'
import { drawFromStock } from './game/moves.ts'
import { deal } from './game/state.ts'

const game = deal(shuffle(createDeck()))
console.log('Dealt', game)
console.log('After turning over one card', drawFromStock(game))