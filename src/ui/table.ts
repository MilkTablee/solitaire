import { SUITS, type Card } from '../game/cards.ts'
import type { PileRef } from '../game/moves.ts'
import type { GameState } from '../game/state.ts'

const RANK_LABELS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
const FACE_NAMES = ['jack', 'queen', 'king']

const imageUrls = import.meta.glob<string>('../assets/cards/*.svg', {
    eager: true,
    query: '?url',
    import: 'default',
})

function createImage(className: string, name: string): HTMLImageElement {
    const image = document.createElement('img')
    image.className = className
    image.src = imageUrls[`../assets/cards/${name}.svg`]
    image.alt = ''
    image.draggable = false
    return image
}

export function createCard({ suit, rank }: Card): HTMLElement {
    const label = document.createElement('span')
    label.className = 'rank'
    label.textContent = RANK_LABELS[rank - 1]

    const middle = rank > 10
        ? createImage('picture', `${FACE_NAMES[rank - 11]}-${suit}`)
        : createImage('pip', suit)

    const card = document.createElement('div')
    card.className = `card ${suit}`
    card.append(label, createImage('corner', suit), middle)
    return card
}

const cardElements = new Map<string, HTMLElement>()

function getCardElement(card: Card): HTMLElement {
    const key = `${card.suit}-${card.rank}`
    const element = cardElements.get(key) ?? createCard(card)
    cardElements.set(key, element)
    element.classList.toggle('face-down', !card.faceUp)
    return element
}

function createPile(kind: string, index = 0): HTMLElement {
    const pile = document.createElement('div')
    pile.className = `pile ${kind}`
    pile.style.setProperty('--index', String(index))
    return pile
}

const emptySuits = SUITS.map((suit) => createImage('empty-suit', suit))
const foundations = SUITS.map((_, index) => createPile('foundation', index))
const waste = createPile('waste')
const stock = createPile('stock')
const columns = Array.from({ length: 7 }, (_, index) => createPile('column', index))

export interface Pile {
    ref: PileRef
    element: HTMLElement
}

export const dropPiles: Pile[] = [
    ...foundations.map((element, index): Pile => ({ ref: { kind: 'foundation', index }, element })),
    ...columns.map((element, index): Pile => ({ ref: { kind: 'tableau', index }, element })),
]

const cardPiles: Pile[] = [{ ref: { kind: 'waste' }, element: waste }, ...dropPiles]

export const table = document.createElement('main')
table.className = 'table'
table.append(...foundations, waste, stock, ...columns)

export function drawTable(state: GameState): void {
    state.foundations.forEach((pile, index) => {
        foundations[index].replaceChildren(emptySuits[index], ...pile.slice(-2).map(getCardElement))
    })
    waste.replaceChildren(...state.waste.slice(-2).map(getCardElement))
    stock.replaceChildren(...state.stock.slice(-1).map(getCardElement))

    state.tableau.forEach((pile, index) => {
        const faceDown = pile.filter((card) => !card.faceUp).length
        columns[index].style.setProperty('--face-down', String(faceDown))
        columns[index].style.setProperty('--face-up', String(pile.length - faceDown))
        columns[index].replaceChildren(...pile.map(getCardElement))
    })
}

export function findCards(target: Element): { from: PileRef, cards: HTMLElement[] } | null {
    const card = target.closest<HTMLElement>('.card:not(.face-down)')
    const pile = cardPiles.find(({ element }) => element === card?.parentElement)
    if (!card || !pile) return null
    const cards = [...pile.element.querySelectorAll<HTMLElement>('.card')]
    return { from: pile.ref, cards: cards.slice(cards.indexOf(card)) }
}

export function onStockTap(handler: () => void): void {
    stock.addEventListener('pointerup', handler)
}
