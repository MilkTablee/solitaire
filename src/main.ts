import './style.css'
import { createDeck, shuffle } from './game/cards.ts'
import { deal } from './game/state.ts'

console.log(deal(shuffle(createDeck())))