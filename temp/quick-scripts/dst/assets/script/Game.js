
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/script/Game.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '954865LQC1N/KCINHxl7iI/', 'Game');
// script/Game.ts

"use strict";
// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
var MainCanvas_1 = require("./view/MainCanvas");
var GameModel_1 = require("./model/GameModel");
var GameService_1 = require("./service/GameService");
var WinPresentationManager_1 = require("./controller/WinPresentationManager");
var ReelsEvent_1 = require("./view/slot/reels/events/ReelsEvent");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Game = /** @class */ (function (_super) {
    __extends(Game, _super);
    function Game() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.view = null;
        return _this;
    }
    Game.prototype.start = function () {
        this._initService();
        this._initModel();
        this._initView();
        this._initController();
        this._service.requestInit().then(this.onInitReceivedHandler.bind(this));
    };
    Game.prototype._initService = function () {
        this._service = new GameService_1.GameService();
    };
    Game.prototype._initModel = function () {
        this._model = new GameModel_1.GameModel();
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
        ];
    };
    Game.prototype._initView = function () {
        this.view.init(this._model);
        this._enableSpinsButton = false;
        this.view.reels.on(ReelsEvent_1.ReelsEvent.REELS_STOPPED, this.onReelsStopped, this);
    };
    Game.prototype._initController = function () {
        // Game class acts like a big controller
        // I would separate each method to a command - like
        // onInitReceivedHandler - InitGameCommand
        // onSpinReceivedHandler - SpinReceivedCommand
        // ...
        this._winPresentationManager = new WinPresentationManager_1.WinPresentationManager(this._model, this.view);
    };
    Game.prototype.onInitReceivedHandler = function (response) {
        this._model.reels = response.reels;
        this._model.balance = response.balance;
        this._model.previousBalance = response.balance;
        this.view.reelsComponent.setInitReels(this._model.reels, this._model.reelStrips);
        this.view.updateBalance(this._model.balance);
        this.view.showIntroMessage();
        this._enableSpinsButton = true;
    };
    Game.prototype.onSpinReceivedHandler = function (response) {
        this._model.reels = response.reels;
        this._model.previousBalance = this._model.balance;
        this._model.balance = response.balance;
        this._model.spinResponse = response;
        this.view.reelsComponent.stopSpin(this._model.reels);
    };
    Game.prototype.onReelsStopped = function () {
        this._enableSpinsButton = true;
        if (this._model.spinResponse.win > 0) {
            this.view.updateBalance(this._model.balance, this._model.previousBalance, true);
            this.view.setWinVisible(true);
            this.view.updateWin(this._model.spinResponse.win);
            this._winPresentationManager.startWinPresentation(this._model.spinResponse.winLines);
        }
        else {
            this.view.updateBalance(this._model.balance);
        }
    };
    Game.prototype.onSpinButtonClick = function (event) {
        var _a;
        if (this._model.balance - this._model.totalBet >= 0) {
            this._enableSpinsButton = false;
            this.view.updateBalance(this._model.balance - this._model.totalBet);
            if (((_a = this._model.spinResponse) === null || _a === void 0 ? void 0 : _a.win) > 0) {
                this._winPresentationManager.stopWinPresentation();
                this.view.setWinVisible(false);
            }
            this.view.reelsComponent.startSpin();
            this._service.requestSpin().then(this.onSpinReceivedHandler.bind(this));
        }
    };
    Object.defineProperty(Game.prototype, "_enableSpinsButton", {
        set: function (value) {
            if (this.view.spinButton.interactable !== value) {
                this.view.spinButton.interactable = value;
                if (value) {
                    this.view.spinButton.node.on(cc.Node.EventType.TOUCH_END, this.onSpinButtonClick, this);
                }
                else {
                    this.view.spinButton.node.off(cc.Node.EventType.TOUCH_END, this.onSpinButtonClick, this);
                }
            }
        },
        enumerable: false,
        configurable: true
    });
    __decorate([
        property(MainCanvas_1.default)
    ], Game.prototype, "view", void 0);
    Game = __decorate([
        ccclass
    ], Game);
    return Game;
}(cc.Component));
exports.default = Game;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHQvR2FtZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsb0JBQW9CO0FBQ3BCLDRFQUE0RTtBQUM1RSxtQkFBbUI7QUFDbkIsc0ZBQXNGO0FBQ3RGLDhCQUE4QjtBQUM5QixzRkFBc0Y7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUV0RixnREFBMkM7QUFDM0MsK0NBQTRDO0FBQzVDLHFEQUE4RTtBQUM5RSw4RUFBMkU7QUFDM0Usa0VBQStEO0FBRXpELElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQWtDLHdCQUFZO0lBQTlDO1FBQUEscUVBdUhDO1FBcEhHLFVBQUksR0FBZSxJQUFJLENBQUM7O0lBb0g1QixDQUFDO0lBNUdHLG9CQUFLLEdBQUw7UUFDSSxJQUFJLENBQUMsWUFBWSxFQUFFLENBQUM7UUFDcEIsSUFBSSxDQUFDLFVBQVUsRUFBRSxDQUFDO1FBQ2xCLElBQUksQ0FBQyxTQUFTLEVBQUUsQ0FBQztRQUNqQixJQUFJLENBQUMsZUFBZSxFQUFFLENBQUM7UUFFdkIsSUFBSSxDQUFDLFFBQVEsQ0FBQyxXQUFXLEVBQUUsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLHFCQUFxQixDQUFDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDO0lBQzVFLENBQUM7SUFFTywyQkFBWSxHQUFwQjtRQUNJLElBQUksQ0FBQyxRQUFRLEdBQUcsSUFBSSx5QkFBVyxFQUFFLENBQUM7SUFDdEMsQ0FBQztJQUVPLHlCQUFVLEdBQWxCO1FBQ0ksSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFJLHFCQUFTLEVBQUUsQ0FBQztRQUM5QiwwQ0FBMEM7UUFDMUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxVQUFVLEdBQUcsQ0FBQyxDQUFDO1FBQzNCLElBQUksQ0FBQyxNQUFNLENBQUMsVUFBVSxHQUFHLENBQUMsQ0FBQztRQUMzQixJQUFJLENBQUMsTUFBTSxDQUFDLFFBQVEsR0FBRyxDQUFDLENBQUM7UUFDekIsSUFBSSxDQUFDLE1BQU0sQ0FBQyxVQUFVLEdBQUc7WUFDckIsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQzVELENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsQ0FBQztZQUM1RCxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUM7WUFDNUQsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFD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QkFDN0MsSUFBSSxDQUFDLElBQUksQ0FBQyxVQUFVLENBQUMsWUFBWSxHQUFHLEtBQUssQ0FBQztnQkFDMUMsSUFBSSxLQUFLLEVBQUU7b0JBQ1AsSUFBSSxDQUFDLElBQUksQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDLFNBQVMsQ0FBQyxTQUFTLEVBQUUsSUFBSSxDQUFDLGlCQUFpQixFQUFFLElBQUksQ0FBQyxDQUFDO2lCQUMzRjtxQkFBTTtvQkFDSCxJQUFJLENBQUMsSUFBSSxDQUFDLFVBQVUsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLFNBQVMsRUFBRSxJQUFJLENBQUMsaUJBQWlCLEVBQUUsSUFBSSxDQUFDLENBQUM7aUJBQzVGO2FBQ0o7UUFDTCxDQUFDOzs7T0FBQTtJQWxIRDtRQURDLFFBQVEsQ0FBQyxvQkFBVSxDQUFDO3NDQUNHO0lBSFAsSUFBSTtRQUR4QixPQUFPO09BQ2EsSUFBSSxDQXVIeEI7SUFBRCxXQUFDO0NBdkhELEFBdUhDLENBdkhpQyxFQUFFLENBQUMsU0FBUyxHQXVIN0M7a0JBdkhvQixJQUFJIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLy8gTGVhcm4gVHlwZVNjcmlwdDpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci8yLjQvbWFudWFsL2VuL3NjcmlwdGluZy90eXBlc2NyaXB0Lmh0bWxcbi8vIExlYXJuIEF0dHJpYnV0ZTpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci8yLjQvbWFudWFsL2VuL3NjcmlwdGluZy9yZWZlcmVuY2UvYXR0cmlidXRlcy5odG1sXG4vLyBMZWFybiBsaWZlLWN5Y2xlIGNhbGxiYWNrczpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci8yLjQvbWFudWFsL2VuL3NjcmlwdGluZy9saWZlLWN5Y2xlLWNhbGxiYWNrcy5odG1sXG5cbmltcG9ydCBNYWluQ2FudmFzIGZyb20gXCIuL3ZpZXcvTWFpbkNhbnZhc1wiO1xuaW1wb3J0IHtHYW1lTW9kZWx9IGZyb20gXCIuL21vZGVsL0dhbWVNb2RlbFwiO1xuaW1wb3J0IHtHYW1lU2VydmljZSwgSW5pdFJlc3BvbnNlLCBTcGluUmVzcG9uc2V9IGZyb20gXCIuL3NlcnZpY2UvR2FtZVNlcnZpY2VcIjtcbmltcG9ydCB7V2luUHJlc2VudGF0aW9uTWFuYWdlcn0gZnJvbSBcIi4vY29udHJvbGxlci9XaW5QcmVzZW50YXRpb25NYW5hZ2VyXCI7XG5pbXBvcnQge1JlZWxzRXZlbnR9IGZyb20gXCIuL3ZpZXcvc2xvdC9yZWVscy9ldmVudHMvUmVlbHNFdmVudFwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEdhbWUgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgQHByb3BlcnR5KE1haW5DYW52YXMpXG4gICAgdmlldzogTWFpbkNhbnZhcyA9IG51bGw7XG5cbiAgICBwcml2YXRlIF9zZXJ2aWNlOiBHYW1lU2VydmljZTtcblxuICAgIHByaXZhdGUgX21vZGVsOiBHYW1lTW9kZWw7XG5cbiAgICBwcml2YXRlIF93aW5QcmVzZW50YXRpb25NYW5hZ2VyOiBXaW5QcmVzZW50YXRpb25NYW5hZ2VyO1xuXG4gICAgc3RhcnQgKCkge1xuICAgICAgICB0aGlzLl9pbml0U2VydmljZSgpO1xuICAgICAgICB0aGlzLl9pbml0TW9kZWwoKTtcbiAgICAgICAgdGhpcy5faW5pdFZpZXcoKTtcbiAgICAgICAgdGhpcy5faW5pdENvbnRyb2xsZXIoKTtcblxuICAgICAgICB0aGlzLl9zZXJ2aWNlLnJlcXVlc3RJbml0KCkudGhlbih0aGlzLm9uSW5pdFJlY2VpdmVkSGFuZGxlci5iaW5kKHRoaXMpKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIF9pbml0U2VydmljZSgpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5fc2VydmljZSA9IG5ldyBHYW1lU2VydmljZSgpO1xuICAgIH1cblxuICAgIHByaXZhdGUgX2luaXRNb2RlbCgpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5fbW9kZWwgPSBuZXcgR2FtZU1vZGVsKCk7XG4gICAgICAgIC8vIEluaXQgZnJvbSBjb25maWcgaW4gcmVhbCB3b3JsZCBzY2VuYXJpb1xuICAgICAgICB0aGlzLl9tb2RlbC5yZWVsSGVpZ2h0ID0gMztcbiAgICAgICAgdGhpcy5fbW9kZWwucmVlbHNDb3VudCA9IDU7XG4gICAgICAgIHRoaXMuX21vZGVsLnRvdGFsQmV0ID0gNDtcbiAgICAgICAgdGhpcy5fbW9kZWwucmVlbFN0cmlwcyA9IFtcbiAgICAgICAgICAgIFswLCAxLCAyLCAzLCA0LCA1LCA2LCA3LCA4LCA5LCAwLCAxLCAyLCAzLCA0LCA1LCA2LCA3LCA4LCA5XSxcbiAgICAgICAgICAgIFswLCAxLCAyLCAzLCA0LCA1LCA2LCA3LCA4LCA5LCAwLCAxLCAyLCAzLCA0LCA1LCA2LCA3LCA4LCA5XSxcbiAgICAgICAgICAgIFswLCAxLCAyLCAzLCA0LCA1LCA2LCA3LCA4LCA5LCAwLCAxLCAyLCAzLCA0LCA1LCA2LCA3LCA4LCA5XSxcbiAgICAgICAgICAgIFswLCAxLCAyLCAzLCA0LCA1LCA2LCA3LCA4LCA5LCAwLCAxLCAyLCAzLCA0LCA1LCA2LCA3LCA4LCA5XSxcbiAgICAgICAgICAgIFswLCAxLCAyLCAzLCA0LCA1LCA2LCA3LCA4LCA5LCAwLCAxLCAyLCAzLCA0LCA1LCA2LCA3LCA4LCA5XVxuICAgICAgICBdXG4gICAgfVxuXG4gICAgcHJpdmF0ZSBfaW5pdFZpZXcoKTogdm9pZCB7XG4gICAgICAgIHRoaXMudmlldy5pbml0KHRoaXMuX21vZGVsKTtcblxuICAgICAgICB0aGlzLl9lbmFibGVTcGluc0J1dHRvbiA9IGZhbHNlO1xuXG4gICAgICAgIHRoaXMudmlldy5yZWVscy5vbihSZWVsc0V2ZW50LlJFRUxTX1NUT1BQRUQsIHRoaXMub25SZWVsc1N0b3BwZWQsIHRoaXMpO1xuICAgIH1cblxuICAgIHByaXZhdGUgX2luaXRDb250cm9sbGVyKCk6IHZvaWQge1xuICAgICAgICAvLyBHYW1lIGNsYXNzIGFjdHMgbGlrZSBhIGJpZyBjb250cm9sbGVyXG4gICAgICAgIC8vIEkgd291bGQgc2VwYXJhdGUgZWFjaCBtZXRob2QgdG8gYSBjb21tYW5kIC0gbGlrZVxuICAgICAgICAvLyBvbkluaXRSZWNlaXZlZEhhbmRsZXIgLSBJbml0R2FtZUNvbW1hbmRcbiAgICAgICAgLy8gb25TcGluUmVjZWl2ZWRIYW5kbGVyIC0gU3BpblJlY2VpdmVkQ29tbWFuZFxuICAgICAgICAvLyAuLi5cbiAgICAgICAgdGhpcy5fd2luUHJlc2VudGF0aW9uTWFuYWdlciA9IG5ldyBXaW5QcmVzZW50YXRpb25NYW5hZ2VyKHRoaXMuX21vZGVsLCB0aGlzLnZpZXcpO1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBvbkluaXRSZWNlaXZlZEhhbmRsZXIocmVzcG9uc2U6IEluaXRSZXNwb25zZSk6IHZvaWQge1xuICAgICAgICB0aGlzLl9tb2RlbC5yZWVscyA9IHJlc3BvbnNlLnJlZWxzO1xuICAgICAgICB0aGlzLl9tb2RlbC5iYWxhbmNlID0gcmVzcG9uc2UuYmFsYW5jZTtcbiAgICAgICAgdGhpcy5fbW9kZWwucHJldmlvdXNCYWxhbmNlID0gcmVzcG9uc2UuYmFsYW5jZTtcblxuICAgICAgICB0aGlzLnZpZXcucmVlbHNDb21wb25lbnQuc2V0SW5pdFJlZWxzKHRoaXMuX21vZGVsLnJlZWxzLCB0aGlzLl9tb2RlbC5yZWVsU3RyaXBzKTtcblxuICAgICAgICB0aGlzLnZpZXcudXBkYXRlQmFsYW5jZSh0aGlzLl9tb2RlbC5iYWxhbmNlKTtcbiAgICAgICAgdGhpcy52aWV3LnNob3dJbnRyb01lc3NhZ2UoKTtcblxuICAgICAgICB0aGlzLl9lbmFibGVTcGluc0J1dHRvbiA9IHRydWU7XG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIG9uU3BpblJlY2VpdmVkSGFuZGxlcihyZXNwb25zZTogU3BpblJlc3BvbnNlKTogdm9pZCB7XG4gICAgICAgIHRoaXMuX21vZGVsLnJlZWxzID0gcmVzcG9uc2UucmVlbHM7XG4gICAgICAgIHRoaXMuX21vZGVsLnByZXZpb3VzQmFsYW5jZSA9IHRoaXMuX21vZGVsLmJhbGFuY2U7XG4gICAgICAgIHRoaXMuX21vZGVsLmJhbGFuY2UgPSByZXNwb25zZS5iYWxhbmNlO1xuICAgICAgICB0aGlzLl9tb2RlbC5zcGluUmVzcG9uc2UgPSByZXNwb25zZTtcblxuICAgICAgICB0aGlzLnZpZXcucmVlbHNDb21wb25lbnQuc3RvcFNwaW4odGhpcy5fbW9kZWwucmVlbHMpO1xuICAgIH1cblxuICAgIHByb3RlY3RlZCBvblJlZWxzU3RvcHBlZCgpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5fZW5hYmxlU3BpbnNCdXR0b24gPSB0cnVlO1xuXG4gICAgICAgIGlmICh0aGlzLl9tb2RlbC5zcGluUmVzcG9uc2Uud2luID4gMCkge1xuICAgICAgICAgICAgdGhpcy52aWV3LnVwZGF0ZUJhbGFuY2UodGhpcy5fbW9kZWwuYmFsYW5jZSwgdGhpcy5fbW9kZWwucHJldmlvdXNCYWxhbmNlLCB0cnVlKTtcbiAgICAgICAgICAgIHRoaXMudmlldy5zZXRXaW5WaXNpYmxlKHRydWUpO1xuICAgICAgICAgICAgdGhpcy52aWV3LnVwZGF0ZVdpbih0aGlzLl9tb2RlbC5zcGluUmVzcG9uc2Uud2luKTtcbiAgICAgICAgICAgIHRoaXMuX3dpblByZXNlbnRhdGlvbk1hbmFnZXIuc3RhcnRXaW5QcmVzZW50YXRpb24odGhpcy5fbW9kZWwuc3BpblJlc3BvbnNlLndpbkxpbmVzKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudmlldy51cGRhdGVCYWxhbmNlKHRoaXMuX21vZGVsLmJhbGFuY2UpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJvdGVjdGVkIG9uU3BpbkJ1dHRvbkNsaWNrKGV2ZW50KTp2b2lkIHtcbiAgICAgICAgaWYgKHRoaXMuX21vZGVsLmJhbGFuY2UgLSB0aGlzLl9tb2RlbC50b3RhbEJldCA+PSAwKSB7XG4gICAgICAgICAgICB0aGlzLl9lbmFibGVTcGluc0J1dHRvbiA9IGZhbHNlO1xuXG4gICAgICAgICAgICB0aGlzLnZpZXcudXBkYXRlQmFsYW5jZSh0aGlzLl9tb2RlbC5iYWxhbmNlIC0gdGhpcy5fbW9kZWwudG90YWxCZXQpO1xuXG4gICAgICAgICAgICBpZiAodGhpcy5fbW9kZWwuc3BpblJlc3BvbnNlPy53aW4gPiAwKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5fd2luUHJlc2VudGF0aW9uTWFuYWdlci5zdG9wV2luUHJlc2VudGF0aW9uKCk7XG4gICAgICAgICAgICAgICAgdGhpcy52aWV3LnNldFdpblZpc2libGUoZmFsc2UpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB0aGlzLnZpZXcucmVlbHNDb21wb25lbnQuc3RhcnRTcGluKCk7XG5cbiAgICAgICAgICAgIHRoaXMuX3NlcnZpY2UucmVxdWVzdFNwaW4oKS50aGVuKHRoaXMub25TcGluUmVjZWl2ZWRIYW5kbGVyLmJpbmQodGhpcykpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBzZXQgX2VuYWJsZVNwaW5zQnV0dG9uKHZhbHVlOiBib29sZWFuKSB7XG4gICAgICAgIGlmICh0aGlzLnZpZXcuc3BpbkJ1dHRvbi5pbnRlcmFjdGFibGUgIT09IHZhbHVlKSB7XG4gICAgICAgICAgICB0aGlzLnZpZXcuc3BpbkJ1dHRvbi5pbnRlcmFjdGFibGUgPSB2YWx1ZTtcbiAgICAgICAgICAgIGlmICh2YWx1ZSkge1xuICAgICAgICAgICAgICAgIHRoaXMudmlldy5zcGluQnV0dG9uLm5vZGUub24oY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCB0aGlzLm9uU3BpbkJ1dHRvbkNsaWNrLCB0aGlzKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGhpcy52aWV3LnNwaW5CdXR0b24ubm9kZS5vZmYoY2MuTm9kZS5FdmVudFR5cGUuVE9VQ0hfRU5ELCB0aGlzLm9uU3BpbkJ1dHRvbkNsaWNrLCB0aGlzKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxufVxuIl19