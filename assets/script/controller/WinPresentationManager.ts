import {GameModel} from "../model/GameModel";
import MainCanvas from "../view/MainCanvas";
import {WinLine} from "../service/GameService";

/**
 * Win lines animations play logic
 */
export class WinPresentationManager {

    private _model: GameModel;
    private _view: MainCanvas;

    private _isBusy: boolean;
    private _isLineSwitchTimerStarted: boolean;
    private _lineSwitchInterval: number; // sec
    private _lineSwitchCallback: () => {};
    private _currentLine: number = 0;
    private _winLines: WinLine[] = [];

    public constructor(model: GameModel, view: MainCanvas) {
        this._model = model;
        this._view = view;

        this._init();
    }

    private _init(): void {
        this._isBusy = false;
        this._lineSwitchInterval = 2;
        this._isLineSwitchTimerStarted = false;
    }

    public startWinPresentation(winLines: WinLine[]): void {
        this._isBusy = true;
        this._winLines = winLines;

        if (winLines.length > 1) {
            this._startLineSwitchTimer();
        }

        this._currentLine = 0;
        this._startWinLineAnimation();
    }

    public stopWinPresentation(): void {
        if (this._isBusy) {
            this._stopLineSwitchTimer();
            this._stopWinLineAnimation();

            this._isLineSwitchTimerStarted = false;
            this._isBusy = false;
            this._currentLine = 0;
        }
    }

    private _onLineSwitchTimer(): void {
        this._stopWinLineAnimation();

        this._currentLine++;
        if (this._currentLine === this._winLines.length) {
            this._currentLine = 0;
        }

        this._startWinLineAnimation();
    }

    private _startLineSwitchTimer(): void {
        this._lineSwitchCallback = this._onLineSwitchTimer.bind(this);
        this._view.reelsComponent.schedule(this._lineSwitchCallback, this._lineSwitchInterval)
    }

    private _stopLineSwitchTimer(): void {
        this._view.reelsComponent.unschedule(this._lineSwitchCallback)
    }

    private _startWinLineAnimation(): void {
        const winLine: WinLine = this._winLines[this._currentLine];

        winLine.symbols.forEach((winSymbol) => {
            const reelComponent = this._view.reelsComponent.getReelComponent(winSymbol.reel);
            const reelSymbolNode: cc.Node = reelComponent.getReelSymbol(winSymbol.pos);

            let scaleUp = cc.tween().to(0.5, {scaleX: 1.2, scaleY: 1.2}, {easing: 'sineOut'});
            let scaleDown = cc.tween().to(0.5, {scaleX: 1, scaleY: 1}, {easing: 'sineIn'});

            cc.tween(reelSymbolNode)
                .sequence(scaleUp, scaleDown)
                .repeatForever()
                .start();
        });
    }

    private _stopWinLineAnimation(): void {

        const winLine: WinLine = this._winLines[this._currentLine];

        winLine.symbols.forEach((winSymbol) => {
            const reelComponent = this._view.reelsComponent.getReelComponent(winSymbol.reel);
            const reelSymbolNode: cc.Node = reelComponent.getReelSymbol(winSymbol.pos);

            reelSymbolNode.stopAllActions();
            reelSymbolNode.scaleX = 1;
            reelSymbolNode.scaleY = 1;
        });
    }

}
