// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

import MainCanvas from "./view/MainCanvas";
import {GameModel} from "./model/GameModel";
import {GameService, InitResponse, SpinResponse} from "./service/GameService";
import {WinPresentationManager} from "./controller/WinPresentationManager";
import {ReelsEvent} from "./view/slot/reels/events/ReelsEvent";

const {ccclass, property} = cc._decorator;

@ccclass
export default class Game extends cc.Component {

    @property(MainCanvas)
    view: MainCanvas = null;

    private _service: GameService;

    private _model: GameModel;

    private _winPresentationManager: WinPresentationManager;

    start () {
        this._initService();
        this._initModel();
        this._initView();
        this._initController();

        this._service.requestInit().then(this.onInitReceivedHandler.bind(this));
    }

    private _initService(): void {
        this._service = new GameService();
    }

    private _initModel(): void {
        this._model = new GameModel();
        // Init from config in real world scenario
        this._model.reelHeight = 3;
        this._model.reelsCount = 5;
        this._model.totalBet = 4;
        this._model.reelStrips = [
            [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
            [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
            [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
            [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
            [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
        ]
    }

    private _initView(): void {
        this.view.init(this._model);

        this._enableSpinsButton = false;

        this.view.reels.on(ReelsEvent.REELS_STOPPED, this.onReelsStopped, this);
    }

    private _initController(): void {
        // Game class acts like a big controller
        // I would separate each method to a command - like
        // onInitReceivedHandler - InitGameCommand
        // onSpinReceivedHandler - SpinReceivedCommand
        // ...
        this._winPresentationManager = new WinPresentationManager(this._model, this.view);
    }

    protected onInitReceivedHandler(response: InitResponse): void {
        this._model.reels = response.reels;
        this._model.balance = response.balance;
        this._model.previousBalance = response.balance;

        this.view.reelsComponent.setInitReels(this._model.reels, this._model.reelStrips);

        this.view.updateBalance(this._model.balance);
        this.view.showIntroMessage();

        this._enableSpinsButton = true;
    }

    protected onSpinReceivedHandler(response: SpinResponse): void {
        this._model.reels = response.reels;
        this._model.previousBalance = this._model.balance;
        this._model.balance = response.balance;
        this._model.spinResponse = response;

        this.view.reelsComponent.stopSpin(this._model.reels);
    }

    protected onReelsStopped(): void {
        this._enableSpinsButton = true;

        if (this._model.spinResponse.win > 0) {
            this.view.updateBalance(this._model.balance, this._model.previousBalance, true);
            this.view.setWinVisible(true);
            this.view.updateWin(this._model.spinResponse.win);
            this._winPresentationManager.startWinPresentation(this._model.spinResponse.winLines);
        } else {
            this.view.updateBalance(this._model.balance);
        }
    }

    protected onSpinButtonClick(event):void {
        if (this._model.balance - this._model.totalBet >= 0) {
            this._enableSpinsButton = false;

            this.view.updateBalance(this._model.balance - this._model.totalBet);

            if (this._model.spinResponse?.win > 0) {
                this._winPresentationManager.stopWinPresentation();
                this.view.setWinVisible(false);
            }

            this.view.reelsComponent.startSpin();

            this._service.requestSpin().then(this.onSpinReceivedHandler.bind(this));
        }
    }

    private set _enableSpinsButton(value: boolean) {
        if (this.view.spinButton.interactable !== value) {
            this.view.spinButton.interactable = value;
            if (value) {
                this.view.spinButton.node.on(cc.Node.EventType.TOUCH_END, this.onSpinButtonClick, this);
            } else {
                this.view.spinButton.node.off(cc.Node.EventType.TOUCH_END, this.onSpinButtonClick, this);
            }
        }
    }

}
