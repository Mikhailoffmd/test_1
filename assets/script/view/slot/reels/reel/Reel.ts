// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import ReelSymbol from "./symbol/ReelSymbol";
import {ReelEvent} from "./events/ReelEvent";

const {ccclass, property} = cc._decorator;

export enum ReelState {
    IDLE= 'IDLE',
    START_BOUNCE_UP = 'START_BOUNCE_UP',
    START_BOUNCE_DOWN = 'START_BOUNCE_DOWN',
    SPINNING = 'SPINNING',
    STOPPING = 'STOPPING',
    STOP_BOUNCE_DOWN = 'STOP_BOUNCE_DOWN',
    STOP_BOUNCE_UP = 'STOP_BOUNCE_UP'
}

enum ReelMoveDirection {
    UP = 1,
    DOWN = -1
}

interface ReelSymbolViewConfig {
    width: number;
    height: number;
}

interface ReelViewConfig {
    extraSymbolsCount: number;
    symbol: ReelSymbolViewConfig;
}

interface ReelStateMoveConfig {
    direction: ReelMoveDirection,
    speed: number,
    speedDelta: number
}

@ccclass
/**
 * Reels has
 * - _extraSymbolsCount symbols at the top of the reel
 * - symbolsCount
 * - and _extraSymbolsCount symbols at the bottom of the reel
 * In total symbolsCount + 2*_extraSymbolsCount symbols
 *
 * Moving reel down reflects in moving _reelStripPos left in the _reelStripCurrent array
 */
export default class Reel extends cc.Component {

    @property({
        type: cc.Integer,
        tooltip: 'Number of visible symbols on the reel'
    })
    symbolsCount: number = 0;

    @property(cc.Prefab)
    symbolPrefab: cc.Prefab = null;

    private _reelIndex: number = -1;

    private _viewConfig: ReelViewConfig;
    private _reelStateMoveConfigs: Map<ReelState, ReelStateMoveConfig> = new Map();

    private _symbolsContainerNode: cc.Node = null;
    private _symbolsNodes: cc.Node[] = [];
    private _symbolsContainerBaseY: number = -1;
    private _reelStripOriginal: number[] = [];
    private _reelStripCurrent: number[] = [];
    private _reelStripPos: number;
    private _reelStripTargetPos: number = -1;
    private _reelContainerSymbols: number[] = [];
    private _reelState: ReelState = ReelState.IDLE;
    private _reelSpeed: number = 0;
    private _reelStateMoveConfig: ReelStateMoveConfig = null;

    public init(reelIndex: number, symbolIds: number[], reelStrip: number[]): void {
        this._reelIndex = reelIndex;

        // better to have this in external config
        this._viewConfig = {
            extraSymbolsCount: 2,
            symbol: {
                width: 0,
                height: 0
            }
        }

        this._initReelMoveConfigs();

        this._reelStripOriginal = reelStrip;
        this._reelStripCurrent = [...symbolIds, ...this._reelStripOriginal];
        this._reelStripPos = 0;
        this._fillReelContainerSymbols();

        this._initSymbolsContainerView();

        this._redrawSymbols();

        this._initSymbolViewConfig();

        this._initSymbolsContainerPosition();
    }

    private _initReelMoveConfigs(): void {
        const spinningMoveConfig: ReelStateMoveConfig = {
            direction: ReelMoveDirection.DOWN,
            speed: 2000,
            speedDelta: 1000,
        };

        const stopBounceDownConfig: ReelStateMoveConfig = {
            direction: ReelMoveDirection.DOWN,
            speed: 100,
            speedDelta: 3000,
        };

        const stopBounceUpConfig: ReelStateMoveConfig = {
            direction: ReelMoveDirection.UP,
            speed: 100,
            speedDelta: 3000,
        };

        this._reelStateMoveConfigs.set(ReelState.SPINNING, spinningMoveConfig);
        this._reelStateMoveConfigs.set(ReelState.STOP_BOUNCE_DOWN, stopBounceDownConfig);
        this._reelStateMoveConfigs.set(ReelState.STOP_BOUNCE_UP, stopBounceUpConfig);
    }

    private _initSymbolsContainerView(): void {
        this._symbolsContainerNode = new cc.Node(`reel${this._reelIndex}SymbolsContainer`);
        this._symbolsContainerNode.parent = this.node;

        const count = 2 * this._viewConfig.extraSymbolsCount + this.symbolsCount;
        for (let i = 0; i < count; i++) {
            const symbolNode = cc.instantiate(this.symbolPrefab);
            const symbolComponent = symbolNode.getComponent(ReelSymbol);

            symbolNode.x = symbolComponent.symbolWidth / 2;
            symbolNode.y = symbolComponent.symbolHeight / 2 + i * symbolComponent.symbolHeight;

            this._symbolsContainerNode.addChild(symbolNode);

            this._symbolsNodes[i] = symbolNode;
        }
    }

    private _initSymbolsContainerPosition(): void {
        this._symbolsContainerBaseY = -this._viewConfig.extraSymbolsCount * this._viewConfig.symbol.height;
        this._symbolsContainerNode.y = this._symbolsContainerBaseY;
    }

    private _initSymbolViewConfig(): void {
        const symbolComponent = this._symbolsNodes[0].getComponent(ReelSymbol);
        this._viewConfig.symbol.width = symbolComponent.symbolWidth;
        this._viewConfig.symbol.height = symbolComponent.symbolHeight;
    }

    /**
     * Get reel symbols
     * @param pos - is the index of symbol in reel from model. pos === 0 conrresponds to top symbol on reel.
     */
    public getReelSymbol(pos: number): cc.Node {
        return this._symbolsNodes[this._viewConfig.extraSymbolsCount + (this.symbolsCount - 1 - pos)];
    }

    public get reelState(): ReelState {
        return this._reelState;
    }

    public spin(): void {
        this._reelSpeed = 0;
        this._reelStripTargetPos = -1;
        this._reelChangeState(ReelState.SPINNING);
    }

    public setResult(symbolIds: number[]): void {
        this._reelStripCurrent = [...symbolIds, ...this._reelContainerSymbols];
        this._reelStripPos = this._reelStripCurrent.length - this._viewConfig.extraSymbolsCount - this.symbolsCount;
        this._reelStripTargetPos = 0;

        this._reelChangeState(ReelState.STOPPING);
    }

    public update (dt: number): void {
        switch (this._reelState) {
            case ReelState.SPINNING:
            case ReelState.STOPPING:
                this._onReelSpinning(dt);
                break;
            case ReelState.STOP_BOUNCE_DOWN:
                this._onStopBounceDown(dt);
                break;
            case ReelState.STOP_BOUNCE_UP:
                this._onStopBounceUp(dt);
                break;
        }
    }

    private _reelChangeState(to: ReelState): void {
        this._reelState = to;

        if (this._reelStateMoveConfigs.has(this._reelState)) {
            this._reelStateMoveConfig = this._reelStateMoveConfigs.get(this._reelState);
        }
    }

    private _onReelSpinning(dt: number): void {
        this._moveReel(dt);

        let hasPassedSymbolHeight = false;
        do {
            hasPassedSymbolHeight = this._symbolsContainerNode.y < this._symbolsContainerBaseY - this._viewConfig.symbol.height;
            if (hasPassedSymbolHeight) {
                this._symbolsContainerNode.y += this._viewConfig.symbol.height; // *this._reelStateMoveConfig.direction
                this._reelStripPos--;
                if (this._reelStripPos === -1) {
                    this._reelStripPos = this._reelStripCurrent.length - 1;
                }
                this._fillReelContainerSymbols();
                this._redrawSymbols();
            }
        } while (hasPassedSymbolHeight);

        if (this._reelStripTargetPos !== -1 && this._reelStripPos === this._reelStripTargetPos) {
            this._reelChangeState(ReelState.STOP_BOUNCE_DOWN);
        }
    }

    private _onStopBounceDown(dt: number): void {
        this._moveReel(dt);

        const hasPassedSymbolHeight = this._symbolsContainerNode.y < this._symbolsContainerBaseY - 1.25 * this._viewConfig.symbol.height;

        if (hasPassedSymbolHeight) {
            this._reelChangeState(ReelState.STOP_BOUNCE_UP);
        }
    }

    private _onStopBounceUp(dt: number): void {
        this._moveReel(dt);

        const hasPassedBaseY = this._symbolsContainerNode.y >= this._symbolsContainerBaseY;

        if (hasPassedBaseY) {
            this._symbolsContainerNode.y = this._symbolsContainerBaseY;
            this._reelChangeState(ReelState.IDLE);
            this.node.emit(ReelEvent.REEL_STOPPED, this._reelIndex);
        }
    }

    private _moveReel(dt: number): void {
        this._symbolsContainerNode.y += this._reelStateMoveConfig.direction * this._reelSpeed * dt;

        // Correct the reel speed
        if (this._reelSpeed < this._reelStateMoveConfig.speed) {
            this._reelSpeed += this._reelStateMoveConfig.speedDelta * dt;
        } else {
            this._reelSpeed -= this._reelStateMoveConfig.speedDelta * dt;
        }
    }

    private _redrawSymbols(): void {
        const count = 2 * this._viewConfig.extraSymbolsCount + this.symbolsCount;
        for (let i = 0; i < count; i++) {
            const symbolComponent = this._symbolsNodes[i].getComponent(ReelSymbol);
            symbolComponent.symbolId = this._reelContainerSymbols[count - 1 - i];
        }
    }

    private _fillReelContainerSymbols(): void {
        this._reelContainerSymbols = this._getReelContainerSymbols(this._reelStripPos, this._reelStripCurrent, this.symbolsCount, this._viewConfig.extraSymbolsCount);
    }

    private _getReelContainerSymbols(currentPos: number, strip: number[], visibleSymbolsCount: number, extraSymbolsCount: number): number[] {
        const correctIndex = (index: number): number => {
            if (index < 0) {
                return index + strip.length;
            }
            if (index > strip.length - 1) {
                return index % strip.length;
            }
            return index;
        };

        const symbols = [];
        // top symbols
        for (let i = 0; i < extraSymbolsCount; i++) {
            let index = correctIndex(currentPos - (extraSymbolsCount - i));
            symbols.push(strip[index]);
        }
        // visible symbols
        for (let i = 0; i < visibleSymbolsCount; i++) {
            let index = correctIndex(currentPos + i);
            symbols.push(strip[index]);
        }

        // bottom symbols
        for (let i = 0; i < extraSymbolsCount; i++) {
            let index = correctIndex(currentPos + visibleSymbolsCount + i);
            symbols.push(strip[index]);
        }

        return symbols;
    }
}
