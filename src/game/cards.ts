export const SUITS = ['spades', 'hearts', 'diamonds', 'clubs'] as const
export const RANKS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] as const

export type Suit = (typeof SUITS)[number]
export type Rank = (typeof RANKS)[number]

export interface Card {
    suit: Suit
    rank: Rank
    faceUp: boolean
}

export function createDeck(): Card[] {
    return SUITS.flatMap((suit) => RANKS.map((rank) => ({ suit, rank, faceUp: false })))
}

export function shuffle(cards: Card[]): Card[] {
    const shuffled = [...cards]
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        const swapped = shuffled[i]
        shuffled[i] = shuffled[j]
        shuffled[j] = swapped
    }
    return shuffled
}