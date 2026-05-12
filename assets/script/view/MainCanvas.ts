// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import {GameModel} from "../model/GameModel";
import Reels from "./slot/reels/Reels";

const {ccclass, property} = cc._decorator;

@ccclass
export default class MainCanvas extends cc.Component {

    @property(cc.Node)
    reels: cc.Node = null;

    @property(cc.Label)
    winLabel: cc.Label = null;

    @property(cc.Label)
    betLabel: cc.Label = null;

    @property(cc.Label)
    balanceLabel: cc.Label = null;

    @property(cc.Label)
    infoMessageLabel: cc.Label = null;

    @property(cc.Button)
    spinButton: cc.Button = null;

    public init (model: GameModel) {
        this.reelsComponent.init(model.reelsCount);
        this.updateBet(model.totalBet);
    }

    public get reelsComponent(): Reels {
        return this.reels.getComponent(Reels);
    }

    public setWinVisible(visible: boolean): void {
        this.winLabel.node.active = visible;
    }

    public showIntroMessage(): void {
        const message:string = 'WELCOME AND GOOD LUCK!';

        const myObj = {len: 0};
        const progress = (start, end, current, ratio) => {
            const curLen = Math.round(current);
            this.infoMessageLabel.string = message.substring(0, curLen);
            return start + (end - start) * ratio;
        };

        cc.tween(myObj)
            .to(2, { len: message.length }, { progress } )
            .delay(2)
            .to(2, { len: 0 }, { progress } )
            .start();
    }

    public updateWin(win: number):void {
        const myObj = {count: 0};

        cc.tween(myObj)
            .to(2, { count: win }, { progress: (start, end, current, ratio) => {
                const winValue = Math.round(current).toString();
                this.winLabel.string = `WIN: $${winValue}`;
                return start + (end - start) * ratio;
                }})
            .start();
    }

    public updateBalance(to: number, from: number = 0, animate: boolean = false):void {
        if (!animate) {
            this.balanceLabel.string = `BALANCE $${to}`;
        } else {
            const myObj = {count: from};

            cc.tween(myObj)
                .to(2, { count: to }, { progress: (start, end, current, ratio) => {
                        const balanceValue = Math.round(current).toString();;
                        this.balanceLabel.string = `BALANCE $${balanceValue}`;
                        return start + (end - start) * ratio;
                    }})
                .start();
        }
    }

    public updateBet(value: number): void {
        this.betLabel.string = `BET $${value}`;
    }

}
