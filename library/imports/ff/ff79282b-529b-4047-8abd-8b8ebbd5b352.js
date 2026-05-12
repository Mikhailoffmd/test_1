"use strict";
cc._RF.push(module, 'ff792grUptAR4q9i4671bNS', 'WinPresentationManager');
// script/controller/WinPresentationManager.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WinPresentationManager = void 0;
var WinPresentationManager = /** @class */ (function () {
    function WinPresentationManager(model, view) {
        this._currentLine = 0;
        this._winLines = [];
        this._model = model;
        this._view = view;
        this._init();
    }
    WinPresentationManager.prototype._init = function () {
        this._isBusy = false;
        this._lineSwitchInterval = 2;
        this._isLineSwitchTimerStarted = false;
    };
    WinPresentationManager.prototype.startWinPresentation = function (winLines) {
        this._isBusy = true;
        this._winLines = winLines;
        if (winLines.length > 1) {
            this._startLineSwitchTimer();
        }
        this._currentLine = 0;
        this._startWinLineAnimation();
    };
    WinPresentationManager.prototype.stopWinPresentation = function () {
        if (this._isBusy) {
            this._stopLineSwitchTimer();
            this._stopWinLineAnimation();
            this._isLineSwitchTimerStarted = false;
            this._isBusy = false;
            this._currentLine = 0;
        }
    };
    WinPresentationManager.prototype._onLineSwitchTimer = function () {
        this._stopWinLineAnimation();
        this._currentLine++;
        if (this._currentLine === this._winLines.length) {
            this._currentLine = 0;
        }
        this._startWinLineAnimation();
    };
    WinPresentationManager.prototype._startLineSwitchTimer = function () {
        this._lineSwitchCallback = this._onLineSwitchTimer.bind(this);
        this._view.reelsComponent.schedule(this._lineSwitchCallback, this._lineSwitchInterval);
    };
    WinPresentationManager.prototype._stopLineSwitchTimer = function () {
        this._view.reelsComponent.unschedule(this._lineSwitchCallback);
    };
    WinPresentationManager.prototype._startWinLineAnimation = function () {
        var _this = this;
        var winLine = this._winLines[this._currentLine];
        winLine.symbols.forEach(function (winSymbol) {
            var reelComponent = _this._view.reelsComponent.getReelComponent(winSymbol.reel);
            var reelSymbolNode = reelComponent.getReelSymbol(winSymbol.pos);
            var scaleUp = cc.tween().to(0.5, { scaleX: 1.2, scaleY: 1.2 }, { easing: 'sineOut' });
            var scaleDown = cc.tween().to(0.5, { scaleX: 1, scaleY: 1 }, { easing: 'sineIn' });
            cc.tween(reelSymbolNode)
                .sequence(scaleUp, scaleDown)
                .repeatForever()
                .start();
        });
    };
    WinPresentationManager.prototype._stopWinLineAnimation = function () {
        var _this = this;
        var winLine = this._winLines[this._currentLine];
        winLine.symbols.forEach(function (winSymbol) {
            var reelComponent = _this._view.reelsComponent.getReelComponent(winSymbol.reel);
            var reelSymbolNode = reelComponent.getReelSymbol(winSymbol.pos);
            reelSymbolNode.stopAllActions();
            reelSymbolNode.scaleX = 1;
            reelSymbolNode.scaleY = 1;
        });
    };
    return WinPresentationManager;
}());
exports.WinPresentationManager = WinPresentationManager;

cc._RF.pop();