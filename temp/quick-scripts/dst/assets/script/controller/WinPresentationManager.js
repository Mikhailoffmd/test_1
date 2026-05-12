
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/script/controller/WinPresentationManager.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
                    }
                    if (nodeEnv) {
                        __define(__module.exports, __require, __module);
                    }
                    else {
                        __quick_compile_project__.registerModuleFunc(__filename, function () {
                            __define(__module.exports, __require, __module);
                        });
                    }
                })();
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHQvY29udHJvbGxlci9XaW5QcmVzZW50YXRpb25NYW5hZ2VyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUlBO0lBWUksZ0NBQW1CLEtBQWdCLEVBQUUsSUFBZ0I7UUFIN0MsaUJBQVksR0FBVyxDQUFDLENBQUM7UUFDekIsY0FBUyxHQUFjLEVBQUUsQ0FBQztRQUc5QixJQUFJLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FBQztRQUNwQixJQUFJLENBQUMsS0FBSyxHQUFHLElBQUksQ0FBQztRQUVsQixJQUFJLENBQUMsS0FBSyxFQUFFLENBQUM7SUFDakIsQ0FBQztJQUVPLHNDQUFLLEdBQWI7UUFDSSxJQUFJLENBQUMsT0FBTyxHQUFHLEtBQUssQ0FBQztRQUNyQixJQUFJLENBQUMsbUJBQW1CLEdBQUcsQ0FBQyxDQUFDO1FBQzdCLElBQUksQ0FBQyx5QkFBeUIsR0FBRyxLQUFLLENBQUM7SUFDM0MsQ0FBQztJQUVNLHFEQUFvQixHQUEzQixVQUE0QixRQUFtQjtRQUMzQyxJQUFJLENBQUMsT0FBTyxHQUFHLElBQUksQ0FBQztRQUNwQixJQUFJLENBQUMsU0FBUyxHQUFHLFFBQVEsQ0FBQztRQUUxQixJQUFJLFFBQVEsQ0FBQyxNQUFNLEdBQUcsQ0FBQyxFQUFFO1lBQ3JCLElBQUksQ0FBQyxxQkFBcUIsRUFBRSxDQUFDO1NBQ2hDO1FBRUQsSUFBSSxDQUFDLFlBQVksR0FBRyxDQUFDLENBQUM7UUFDdEIsSUFBSSxDQUFDLHNCQUFzQixFQUFFLENBQUM7SUFDbEMsQ0FBQztJQUVNLG9EQUFtQixHQUExQjtRQUNJLElBQUksSUFBSSxDQUFDLE9BQU8sRUFBRTtZQUNkLElBQUksQ0FBQyxvQkFBb0IsRUFBRSxDQUFDO1lBQzVCLElBQUksQ0FBQyxxQkFBcUIsRUFBRSxDQUFDO1lBRTdCLElBQUksQ0FBQyx5QkFBeUIsR0FBRyxLQUFLLENBQUM7WUFDdkMsSUFBSSxDQUFDLE9BQU8sR0FBRyxLQUFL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bGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7R2FtZU1vZGVsfSBmcm9tIFwiLi4vbW9kZWwvR2FtZU1vZGVsXCI7XG5pbXBvcnQgTWFpbkNhbnZhcyBmcm9tIFwiLi4vdmlldy9NYWluQ2FudmFzXCI7XG5pbXBvcnQge1dpbkxpbmV9IGZyb20gXCIuLi9zZXJ2aWNlL0dhbWVTZXJ2aWNlXCI7XG5cbmV4cG9ydCBjbGFzcyBXaW5QcmVzZW50YXRpb25NYW5hZ2VyIHtcblxuICAgIHByaXZhdGUgX21vZGVsOiBHYW1lTW9kZWw7XG4gICAgcHJpdmF0ZSBfdmlldzogTWFpbkNhbnZhcztcblxuICAgIHByaXZhdGUgX2lzQnVzeTogYm9vbGVhbjtcbiAgICBwcml2YXRlIF9pc0xpbmVTd2l0Y2hUaW1lclN0YXJ0ZWQ6IGJvb2xlYW47XG4gICAgcHJpdmF0ZSBfbGluZVN3aXRjaEludGVydmFsOiBudW1iZXI7IC8vIHNlY1xuICAgIHByaXZhdGUgX2xpbmVTd2l0Y2hDYWxsYmFjazogKCkgPT4ge307XG4gICAgcHJpdmF0ZSBfY3VycmVudExpbmU6IG51bWJlciA9IDA7XG4gICAgcHJpdmF0ZSBfd2luTGluZXM6IFdpbkxpbmVbXSA9IFtdO1xuXG4gICAgcHVibGljIGNvbnN0cnVjdG9yKG1vZGVsOiBHYW1lTW9kZWwsIHZpZXc6IE1haW5DYW52YXMpIHtcbiAgICAgICAgdGhpcy5fbW9kZWwgPSBtb2RlbDtcbiAgICAgICAgdGhpcy5fdmlldyA9IHZpZXc7XG5cbiAgICAgICAgdGhpcy5faW5pdCgpO1xuICAgIH1cblxuICAgIHByaXZhdGUgX2luaXQoKTogdm9pZCB7XG4gICAgICAgIHRoaXMuX2lzQnVzeSA9IGZhbHNlO1xuICAgICAgICB0aGlzLl9saW5lU3dpdGNoSW50ZXJ2YWwgPSAyO1xuICAgICAgICB0aGlzLl9pc0xpbmVTd2l0Y2hUaW1lclN0YXJ0ZWQgPSBmYWxzZTtcbiAgICB9XG5cbiAgICBwdWJsaWMgc3RhcnRXaW5QcmVzZW50YXRpb24od2luTGluZXM6IFdpbkxpbmVbXSk6IHZvaWQge1xuICAgICAgICB0aGlzLl9pc0J1c3kgPSB0cnVlO1xuICAgICAgICB0aGlzLl93aW5MaW5lcyA9IHdpbkxpbmVzO1xuXG4gICAgICAgIGlmICh3aW5MaW5lcy5sZW5ndGggPiAxKSB7XG4gICAgICAgICAgICB0aGlzLl9zdGFydExpbmVTd2l0Y2hUaW1lcigpO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy5fY3VycmVudExpbmUgPSAwO1xuICAgICAgICB0aGlzLl9zdGFydFdpbkxpbmVBbmltYXRpb24oKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgc3RvcFdpblByZXNlbnRhdGlvbigpOiB2b2lkIHtcbiAgICAgICAgaWYgKHRoaXMuX2lzQnVzeSkge1xuICAgICAgICAgICAgdGhpcy5fc3RvcExpbmVTd2l0Y2hUaW1lcigpO1xuICAgICAgICAgICAgdGhpcy5fc3RvcFdpbkxpbmVBbmltYXRpb24oKTtcblxuICAgICAgICAgICAgdGhpcy5faXNMaW5lU3dpdGNoVGltZXJTdGFydGVkID0gZmFsc2U7XG4gICAgICAgICAgICB0aGlzLl9pc0J1c3kgPSBmYWxzZTtcbiAgICAgICAgICAgIHRoaXMuX2N1cnJlbnRMaW5lID0gMDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgX29uTGluZVN3aXRjaFRpbWVyKCk6IHZvaWQge1xuICAgICAgICB0aGlzLl9zdG9wV2luTGluZUFuaW1hdGlvbigpO1xuXG4gICAgICAgIHRoaXMuX2N1cnJlbnRMaW5lKys7XG4gICAgICAgIGlmICh0aGlzLl9jdXJyZW50TGluZSA9PT0gdGhpcy5fd2luTGluZXMubGVuZ3RoKSB7XG4gICAgICAgICAgICB0aGlzLl9jdXJyZW50TGluZSA9IDA7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLl9zdGFydFdpbkxpbmVBbmltYXRpb24oKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIF9zdGFydExpbmVTd2l0Y2hUaW1lcigpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5fbGluZVN3aXRjaENhbGxiYWNrID0gdGhpcy5fb25MaW5lU3dpdGNoVGltZXIuYmluZCh0aGlzKTtcbiAgICAgICAgdGhpcy5fdmlldy5yZWVsc0NvbXBvbmVudC5zY2hlZHVsZSh0aGlzLl9saW5lU3dpdGNoQ2FsbGJhY2ssIHRoaXMuX2xpbmVTd2l0Y2hJbnRlcnZhbClcbiAgICB9XG5cbiAgICBwcml2YXRlIF9zdG9wTGluZVN3aXRjaFRpbWVyKCk6IHZvaWQge1xuICAgICAgICB0aGlzLl92aWV3LnJlZWxzQ29tcG9uZW50LnVuc2NoZWR1bGUodGhpcy5fbGluZVN3aXRjaENhbGxiYWNrKVxuICAgIH1cblxuICAgIHByaXZhdGUgX3N0YXJ0V2luTGluZUFuaW1hdGlvbigpOiB2b2lkIHtcbiAgICAgICAgY29uc3Qgd2luTGluZTogV2luTGluZSA9IHRoaXMuX3dpbkxpbmVzW3RoaXMuX2N1cnJlbnRMaW5lXTtcblxuICAgICAgICB3aW5MaW5lLnN5bWJvbHMuZm9yRWFjaCgod2luU3ltYm9sKSA9PiB7XG4gICAgICAgICAgICBjb25zdCByZWVsQ29tcG9uZW50ID0gdGhpcy5fdmlldy5yZWVsc0NvbXBvbmVudC5nZXRSZWVsQ29tcG9uZW50KHdpblN5bWJvbC5yZWVsKTtcbiAgICAgICAgICAgIGNvbnN0IHJlZWxTeW1ib2xOb2RlOiBjYy5Ob2RlID0gcmVlbENvbXBvbmVudC5nZXRSZWVsU3ltYm9sKHdpblN5bWJvbC5wb3MpO1xuXG4gICAgICAgICAgICBsZXQgc2NhbGVVcCA9IGNjLnR3ZWVuKCkudG8oMC41LCB7c2NhbGVYOiAxLjIsIHNjYWxlWTogMS4yfSwge2Vhc2luZzogJ3NpbmVPdXQnfSk7XG4gICAgICAgICAgICBsZXQgc2NhbGVEb3duID0gY2MudHdlZW4oKS50bygwLjUsIHtzY2FsZVg6IDEsIHNjYWxlWTogMX0sIHtlYXNpbmc6ICdzaW5lSW4nfSk7XG5cbiAgICAgICAgICAgIGNjLnR3ZWVuKHJlZWxTeW1ib2xOb2RlKVxuICAgICAgICAgICAgICAgIC5zZXF1ZW5jZShzY2FsZVVwLCBzY2FsZURvd24pXG4gICAgICAgICAgICAgICAgLnJlcGVhdEZvcmV2ZXIoKVxuICAgICAgICAgICAgICAgIC5zdGFydCgpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBwcml2YXRlIF9zdG9wV2luTGluZUFuaW1hdGlvbigpOiB2b2lkIHtcblxuICAgICAgICBjb25zdCB3aW5MaW5lOiBXaW5MaW5lID0gdGhpcy5fd2luTGluZXNbdGhpcy5fY3VycmVudExpbmVdO1xuXG4gICAgICAgIHdpbkxpbmUuc3ltYm9scy5mb3JFYWNoKCh3aW5TeW1ib2wpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHJlZWxDb21wb25lbnQgPSB0aGlzLl92aWV3LnJlZWxzQ29tcG9uZW50LmdldFJlZWxDb21wb25lbnQod2luU3ltYm9sLnJlZWwpO1xuICAgICAgICAgICAgY29uc3QgcmVlbFN5bWJvbE5vZGU6IGNjLk5vZGUgPSByZWVsQ29tcG9uZW50LmdldFJlZWxTeW1ib2wod2luU3ltYm9sLnBvcyk7XG5cbiAgICAgICAgICAgIHJlZWxTeW1ib2xOb2RlLnN0b3BBbGxBY3Rpb25zKCk7XG4gICAgICAgICAgICByZWVsU3ltYm9sTm9kZS5zY2FsZVggPSAxO1xuICAgICAgICAgICAgcmVlbFN5bWJvbE5vZGUuc2NhbGVZID0gMTtcbiAgICAgICAgfSk7XG4gICAgfVxuXG59XG4iXX0=