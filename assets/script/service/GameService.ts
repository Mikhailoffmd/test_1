/**
 * Emulate server responses
 * */


export interface InitResponse {
    balance: number;
    reels: number[][];
}

export interface SpinResponse {
    balance: number;
    reels: number[][];
    winLines?: WinLine[];
    win?: number;
}

export interface WinLine {
    line: number;
    win: number;
    symbols: WinSymbol[];
}

export interface WinSymbol {
    reel: number;
    pos: number;
}

export interface SymbolPays {
    symbolId: number;
    pays: {
        3: number;
        4: number;
        5: number;
    }
}

/**
 * Client server interaction simulation
 */
export class GameService {

    private _reelsCount:number = 5;
    private _reelHeight:number = 3;
    private _maxSymbolId:number = 9; // 0 Wild, 1-4 H, 5-9 L
    private _balance: number = 1000;
    private _totalBet: number = 4;
    private _winLinesInfo: number[][];
    private _paytable: SymbolPays[];

    public constructor() {
        this._winLinesInfo = [
            [1, 1, 1, 1, 1],
            [0, 0, 0, 0, 0],
            [2, 2, 2, 2, 2],
            [0, 1, 2, 1, 0],
            [2, 1, 0, 1, 2],
            [0, 0, 1, 2, 2],
            [2, 2, 1, 0, 0],
            [1, 0, 0, 0, 1],
            [1, 2, 2, 2, 1],
            [2, 1, 2, 1, 2]
        ];

        this._paytable = [
            { symbolId: 0, pays: { 3: 100, 4: 1000, 5: 2000 } },
            { symbolId: 1, pays: { 3: 50,  4: 500,  5: 1000 } },
            { symbolId: 2, pays: { 3: 20,  4: 150,  5: 750  } },
            { symbolId: 3, pays: { 3: 15,  4: 100,  5: 500  } },
            { symbolId: 4, pays: { 3: 15,  4: 100,  5: 500  } },
            { symbolId: 5, pays: { 3: 10,  4: 75,   5: 250  } },
            { symbolId: 6, pays: { 3: 5,   4: 50,   5: 150  } },
            { symbolId: 7, pays: { 3: 5,   4: 25,   5: 150  } },
            { symbolId: 8, pays: { 3: 5,   4: 25,   5: 150  } },
            { symbolId: 9, pays: { 3: 5,   4: 15,   5: 100  } }
        ]
    }

    public async requestInit(): Promise<InitResponse> {
        return new Promise(resolve => {
            const reels = this._getRndReels();
            const response: InitResponse = {
                balance: this._balance,
                reels
            }
           resolve(response);
        });
    }

    public async requestSpin():Promise<SpinResponse> {
        return new Promise(resolve => {
            const reels = this._getRndReels();
            const response: SpinResponse = {
                balance: 0,
                reels,
                winLines: null
            };

            this._balance -= this._totalBet;

            const isWin: boolean = Math.random() > 0.3;

            if (isWin) {
                const winLines: WinLine[] = this._getRndWinLines(reels);
                const win: number = winLines.reduce((acc, winLine) => {return acc + winLine.win}, 0);

                response.winLines = winLines;
                response.win = win;
                this._balance += win;
            }

            response.balance = this._balance;

            resolve(response);
        });
    }

    private _getRndWinLines(reels: number[][]): WinLine[] {
        const winLines: WinLine[] = [];
        const symbolsId: number = this._getRndSymbolId();
        const linesCount: number = Math.ceil(Math.random()*3);
        const symbolsCountAvailable: number[] = [3, 4, 5];
        const payInfo = this._paytable.find((el) => el.symbolId === symbolsId);

        for (let i = 0; i < linesCount; i++) {
            const lineIndex = Math.floor(Math.random() * this._winLinesInfo.length);
            const symbolsCount = symbolsCountAvailable[Math.floor(Math.random() * symbolsCountAvailable.length)];
            const line = this._winLinesInfo[lineIndex];

            const winLine: WinLine = {
                line: lineIndex,
                win: payInfo.pays[symbolsCount] * this._totalBet,
                symbols: []
            }

            for (let j = 0; j < symbolsCount; j++) {
                const reelIndex: number = j;
                const symbolPos: number = line[j];

                reels[reelIndex][symbolPos] = Math.random() > 0.8 ? 0 : symbolsId;

                winLine.symbols.push({
                    reel: reelIndex,
                    pos: symbolPos
                });
            }

            winLines[i] = winLine;
        }

        return winLines;
    }

    private _getRndReels(): number[][] {
        const reels: number[][] = [];
        for (let i = 0; i < this._reelsCount; i++) {
            reels[i] = [];
            for (let j = 0; j < this._reelHeight; j++) {
                reels[i][j] = this._getRndSymbolId();
            }
        }

        return reels;
    }
    private _getRndSymbolId(): number {
        return Math.floor(Math.random() * (this._maxSymbolId + 1));
    }
}
