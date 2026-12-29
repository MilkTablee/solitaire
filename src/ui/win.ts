import { SUITS } from '../game/cards.ts'
import { createButton } from './buttons.ts'
import { createCard } from './table.ts'

const title = document.createElement('h1')
title.textContent = 'You won!'

const kings = document.createElement('div')
kings.className = 'kings'
kings.append(...SUITS.map((suit) => createCard({ suit, rank: 13, faceUp: true })))

export const playAgainButton = createButton('primary', 'New Game')

export const winScreen = document.createElement('section')
winScreen.className = 'win-screen'
winScreen.append(title, kings, playAgainButton)
