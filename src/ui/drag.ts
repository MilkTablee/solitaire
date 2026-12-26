import type { PileRef } from '../game/moves.ts'
import { dropPiles, findCards, table, type Pile } from './table.ts'

const DRAG_DISTANCE = 12

interface CardActions {
    tap: (from: PileRef, count: number) => void
    canMove: (from: PileRef, count: number, to: PileRef) => boolean
    move: (from: PileRef, count: number, to: PileRef) => void
}

interface Press {
    pointerId: number
    x: number
    y: number
    from: PileRef
    cards: HTMLElement[]
    dragging: boolean
    landing?: Pile
}

function overlap(a: DOMRect, b: DOMRect): number {
    const width = Math.min(a.right, b.right) - Math.max(a.left, b.left)
    const height = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
    return Math.max(0, width) * Math.max(0, height)
}

function findLanding(card: DOMRect, piles: Pile[]): Pile | undefined {
    let landing: Pile | undefined
    let largest = (card.width * card.height) / 4
    for (const pile of piles) {
        const area = overlap(card, pile.element.getBoundingClientRect())
        if (area > largest) {
            largest = area
            landing = pile
        }
    }
    return landing
}

export function onCardPress({ tap, canMove, move }: CardActions): void {
    let press: Press | null = null

    function start(event: PointerEvent): void {
        const found = findCards(event.target as Element)
        if (!found || !event.isPrimary || event.button !== 0) return
        table.setPointerCapture(event.pointerId)
        press = {
            ...found,
            pointerId: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            dragging: false,
        }
    }

    function drag(event: PointerEvent): void {
        if (event.pointerId !== press?.pointerId) return
        const { from, cards } = press
        const x = event.clientX - press.x
        const y = event.clientY - press.y

        if (!press.dragging) {
            if (Math.hypot(x, y) < DRAG_DISTANCE) return
            press.dragging = true
            for (const card of cards) {
                card.classList.add('dragging')
                card.style.transformOrigin = `0 ${cards[0].offsetTop - card.offsetTop}px`
            }
        }

        for (const card of cards) card.style.translate = `${x}px ${y}px`
        const allowed = dropPiles.filter((pile) => canMove(from, cards.length, pile.ref))
        press.landing?.element.classList.remove('landing')
        press.landing = findLanding(cards[0].getBoundingClientRect(), allowed)
        press.landing?.element.classList.add('landing')
    }

    function release(event: PointerEvent): void {
        if (event.pointerId !== press?.pointerId) return
        const { from, cards, dragging, landing } = press
        press = null
        landing?.element.classList.remove('landing')
        for (const card of cards) {
            card.classList.remove('dragging')
            card.removeAttribute('style')
        }

        if (event.type === 'pointercancel') return
        if (!dragging) tap(from, cards.length)
        else if (landing) move(from, cards.length, landing.ref)
    }

    table.addEventListener('pointerdown', start)
    table.addEventListener('pointermove', drag)
    table.addEventListener('pointerup', release)
    table.addEventListener('pointercancel', release)
}