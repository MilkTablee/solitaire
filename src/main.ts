import './style.css'
import { newGame } from './game/game.ts'
import { drawTable, table } from './ui/table.ts'

const game = newGame()

document.querySelector('#app')!.append(table)
drawTable(game.state)