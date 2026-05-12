// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import Reel, {ReelState} from "./reel/Reel";
import {ReelEvent} from "./reel/events/ReelEvent";
import {ReelsEvent} from "./events/ReelsEvent";

const {ccclass, property} = cc._decorator;

@ccclass
export default class Reels extends cc.Component {

    private _reelsCount: number = 0;
    private _minSpinTime: number = 0; // sec
    private _hasMinSpinTimerPassed: boolean = false;
    private _stopReels: number[][] = [];

    public init(reelsCount): void {
        this._reelsCount = reelsCount;

        for (let i = 0; i < this._reelsCount; i++) {
            const reelNode = this._getReelNode(i);
            reelNode.on(ReelEvent.REEL_STOPPED, this.onReelStopped, this);
        }

        this._minSpinTime = 1.5; // better to have such value in config
    }

    public getReelComponent(reel: number): Reel {
        const reelNode = this._getReelNode(reel);
        const reelComponent = reelNode.getComponent(Reel);

        return reelComponent;
    }

    public setInitReels(reels: number[][], reelStrips: number[][]): void {
        for (let i = 0; i < this._reelsCount; i++) {
            const reelNode = this._getReelNode(i);
            const reelComponent = reelNode.getComponent(Reel);

            reelComponent.init(i, reels[i], reelStrips[i]);
        }
    }

    public startSpin(): void {
        let reelSpinActions = [];

        for (let i = 0; i < this._reelsCount; i++) {
            reelSpinActions.push(cc.callFunc(this._startSpinReel, this, i));
            if (i < this._reelsCount - 1) {
                reelSpinActions.push(cc.delayTime(0.1));
            }
        }
        let sequence = cc.sequence(reelSpinActions);

        this.node.runAction(sequence);

        this._hasMinSpinTimerPassed = false;
        this.scheduleOnce(() => {
            this._hasMinSpinTimerPassed = true;
            this._tryStopSpin();
        }, this._minSpinTime);
    }

    public stopSpin(reels: number[][]): void {
        this._stopReels = reels;
        this._tryStopSpin();
    }

    protected onReelStopped(reel: number): void {
        let isAllReelsStopped = true;
        for (let i = 0; i < this._reelsCount; i++) {
            if (this.getReelComponent(i).reelState !== ReelState.IDLE) {
                isAllReelsStopped = false;
                break;
            }
        }

        if (isAllReelsStopped) {
            this.node.emit(ReelsEvent.REELS_STOPPED);
        }
    }

    private _tryStopSpin(): void {
        if (this._hasMinSpinTimerPassed) {
            this._stopSpin();
        }
    }

    private _stopSpin(): void {
        let reelSpinActions = [];

        for (let i = 0; i < this._reelsCount; i++) {
            const data = {
                reel: i,
                symbols: this._stopReels[i]
            }
            reelSpinActions.push(cc.callFunc(this._stopSpinReel, this, data));
            if (i < this._reelsCount - 1) {
                reelSpinActions.push(cc.delayTime(0.3));
            }
        }
        let sequence = cc.sequence(reelSpinActions);

        this.node.runAction(sequence);
    }

    private _startSpinReel(target: any, data: any): void {
        const reel:number = data as number;

        this.getReelComponent(reel).spin();
    }

    private _stopSpinReel(target: any, data: {reel:number, symbols: number[]}): void {
        this.getReelComponent(data.reel).setResult(data.symbols);
    }

    private _getReelNode(reel: number): cc.Node {
        return this.node.getChildByName(`reel_${reel}`);
    }
}
