export declare const SITE: { w: number; h: number; east0: number; north0: number }
export declare const noise: (x: number, y: number) => number
export declare const fbm: (x: number, y: number, oct?: number) => number
export declare const riverY: (x: number) => number
export declare const ROAD: [number, number][]
export declare const ROAD_SPUR: [number, number][]
export declare const HOUSES: [number, number, number, number, number][]
export declare const LOT: [number, number][]
export declare const PLOTS: [number, number, number, number, number, number][]
export declare const height: (x: number, y: number) => number
export declare const distToPath: (x: number, y: number, pts: [number, number][]) => number
export declare const polygonArea: (pts: [number, number][]) => number
export declare const polygonPerimeter: (pts: [number, number][]) => number
