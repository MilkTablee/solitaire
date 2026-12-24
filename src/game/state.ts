import type { Card } from './cards.ts'

export interface GameState {
    stock: Card[]
    waste: Card[]
    foundations: Card[][]
    tableau: Card[][]
}

export function deal(deck: Card[]): GameState {
    const stock = [...deck]
    const tableau = Array.from({ length: 7 }, (_, column) => 
        stock.splice(0, column + 1).map((card, row) => ({ ...card, faceUp: row === column })),
    )
    return { stock, waste: [], foundations: [[], [], [], []], tableau }
}