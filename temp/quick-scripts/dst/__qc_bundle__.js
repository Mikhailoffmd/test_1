
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/__qc_index__.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}
require('./assets/script/Game');
require('./assets/script/controller/WinPresentationManager');
require('./assets/script/model/GameModel');
require('./assets/script/service/GameService');
require('./assets/script/view/MainCanvas');
require('./assets/script/view/slot/reels/Reels');
require('./assets/script/view/slot/reels/events/ReelsEvent');
require('./assets/script/view/slot/reels/reel/Reel');
require('./assets/script/view/slot/reels/reel/events/ReelEvent');
require('./assets/script/view/slot/reels/reel/symbol/ReelSymbol');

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
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/script/service/GameService.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '87088EigfdOBrXzb67E28ye', 'GameService');
// script/service/GameService.ts

"use strict";
/**
 * Emulate server responses
 * */
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameService = void 0;
var GameService = /** @class */ (function () {
    function GameService() {
        this._reelsCount = 5;
        this._reelHeight = 3;
        this._maxSymbolId = 9; // 0 Wild, 1-4 H, 5-9 L
        this._balance = 1000;
        this._totalBet = 4;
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
            { symbolId: 1, pays: { 3: 50, 4: 500, 5: 1000 } },
            { symbolId: 2, pays: { 3: 20, 4: 150, 5: 750 } },
            { symbolId: 3, pays: { 3: 15, 4: 100, 5: 500 } },
            { symbolId: 4, pays: { 3: 15, 4: 100, 5: 500 } },
            { symbolId: 5, pays: { 3: 10, 4: 75, 5: 250 } },
            { symbolId: 6, pays: { 3: 5, 4: 50, 5: 150 } },
            { symbolId: 7, pays: { 3: 5, 4: 25, 5: 150 } },
            { symbolId: 8, pays: { 3: 5, 4: 25, 5: 150 } },
            { symbolId: 9, pays: { 3: 5, 4: 15, 5: 100 } }
        ];
    }
    GameService.prototype.requestInit = function () {
        return __awaiter(this, void 0, Promise, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) {
                        var reels = _this._getRndReels();
                        var response = {
                            balance: _this._balance,
                            reels: reels
                        };
                        resolve(response);
                    })];
            });
        });
    };
    GameService.prototype.requestSpin = function () {
        return __awaiter(this, void 0, Promise, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) {
                        var reels = _this._getRndReels();
                        var response = {
                            balance: 0,
                            reels: reels,
                            winLines: null
                        };
                        _this._balance -= _this._totalBet;
                        var isWin = Math.random() > 0.3;
                        if (isWin) {
                            var winLines = _this._getRndWinLines(reels);
                            var win = winLines.reduce(function (acc, winLine) { return acc + winLine.win; }, 0);
                            response.winLines = winLines;
                            response.win = win;
                            _this._balance += win;
                        }
                        response.balance = _this._balance;
                        resolve(response);
                    })];
            });
        });
    };
    GameService.prototype._getRndWinLines = function (reels) {
        var winLines = [];
        var symbolsId = this._getRndSymbolId();
        var linesCount = Math.ceil(Math.random() * 3);
        var symbolsCountAvailable = [3, 4, 5];
        var payInfo = this._paytable.find(function (el) { return el.symbolId === symbolsId; });
        for (var i = 0; i < linesCount; i++) {
            var lineIndex = Math.floor(Math.random() * this._winLinesInfo.length);
            var symbolsCount = symbolsCountAvailable[Math.floor(Math.random() * symbolsCountAvailable.length)];
            var line = this._winLinesInfo[lineIndex];
            var winLine = {
                line: lineIndex,
                win: payInfo.pays[symbolsCount] * this._totalBet,
                symbols: []
            };
            for (var j = 0; j < symbolsCount; j++) {
                var reelIndex = j;
                var symbolPos = line[j];
                reels[reelIndex][symbolPos] = Math.random() > 0.8 ? 0 : symbolsId;
                winLine.symbols.push({
                    reel: reelIndex,
                    pos: symbolPos
                });
            }
            winLines[i] = winLine;
        }
        return winLines;
    };
    GameService.prototype._getRndReels = function () {
        var reels = [];
        for (var i = 0; i < this._reelsCount; i++) {
            reels[i] = [];
            for (var j = 0; j < this._reelHeight; j++) {
                reels[i][j] = this._getRndSymbolId();
            }
        }
        return reels;
    };
    GameService.prototype._getRndSymbolId = function () {
        return Math.floor(Math.random() * (this._maxSymbolId + 1));
    };
    return GameService;
}());
exports.GameService = GameService;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHQvc2VydmljZS9HYW1lU2VydmljZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7O0tBRUs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQWtDTDtJQVVJO1FBUlEsZ0JBQVcsR0FBVSxDQUFDLENBQUM7UUFDdkIsZ0JBQVcsR0FBVSxDQUFDLENBQUM7UUFDdkIsaUJBQVksR0FBVSxDQUFDLENBQUMsQ0FBQyx1QkFBdUI7UUFDaEQsYUFBUSxHQUFXLElBQUksQ0FBQztRQUN4QixjQUFTLEdBQVcsQ0FBQyxDQUFDO1FBSzFCLElBQUksQ0FBQyxhQUFhLEdBQUc7WUFDakIsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQ2YsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQ2YsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQ2YsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQ2YsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQ2YsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQ2YsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQ2YsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQ2YsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1lBQ2YsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxDQUFDO1NBQ2xCLENBQUM7UUFFRixJQUFJLENBQUMsU0FBUyxHQUFHO1lBQ2IsRUFBRSxRQUFRLEVBQUUsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsRUFBRSxHQUFHLEVBQUUsQ0FBQyxFQUFFLElBQUksRUFBRSxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUU7WUFDbkQsRUFBRSxRQUFRLEVBQUUsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsRUFBRSxFQUFFLEVBQUcsQ0FBQyxFQUFFLEdBQUcsRUFBRyxDQUFDLEVBQUUsSUFBSSxFQUFFLEVBQUU7WUFDbkQsRUFBRSxRQUFRLEVBQUUsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsRUFBRSxFQUFFLEVBQUcsQ0FBQyxFQUFFLEdBQUcsRUFBRyxDQUFDLEVBQUUsR0FBRyxFQUFHLEVBQUU7WUFDbkQsRUFBRSxRQUFRLEVBQUUsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsRUFBRSxFQUFFLEVBQUcsQ0FBQyxFQUFFLEdBQUcsRUFBRyxDQUFDLEVBQUUsR0FBRyxFQUFHLEVBQUU7WUFDbkQsRUFBRSxRQUFRLEVBQUUsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsRUFBRSxFQUFFLEVBQUcsQ0FBQyxFQUFFLEdBQUcsRUFBRyxDQUFDLEVBQUUsR0FBRyxFQUFHLEVBQUU7WUFDbkQsRUFBRSxRQUFRLEVBQUUsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsRUFBRSxFQUFFLEVBQUcsQ0FBQyxFQUFFLEVBQUUsRUFBSSxDQUFDLEVBQUUsR0FBRyxFQUFHLEVBQUU7WUFDbkQsRUFBRSxRQUFRLEVBQUUsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsRUFBRSxDQUFDLEVBQUksQ0FBQyxFQUFFLEVBQUUsRUFBSSxDQUFDLEVBQUUsR0FBRyxFQUFHLEVBQUU7WUFDbkQsRUFBRSxRQUFRLEVBQUUsQ0FBQyxFQUFFLElBQUksRUFBRSxFQUFFLENBQUMsRUFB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SSxDQUFDLFdBQVcsRUFBRSxDQUFDLEVBQUUsRUFBRTtZQUN2QyxLQUFLLENBQUMsQ0FBQyxDQUFDLEdBQUcsRUFBRSxDQUFDO1lBQ2QsS0FBSyxJQUFJLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxHQUFHLElBQUksQ0FBQyxXQUFXLEVBQUUsQ0FBQyxFQUFFLEVBQUU7Z0JBQ3ZDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsR0FBRyxJQUFJLENBQUMsZUFBZSxFQUFFLENBQUM7YUFDeEM7U0FDSjtRQUVELE9BQU8sS0FBSyxDQUFDO0lBQ2pCLENBQUM7SUFDTyxxQ0FBZSxHQUF2QjtRQUNJLE9BQU8sSUFBSSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLEdBQUcsQ0FBQyxJQUFJLENBQUMsWUFBWSxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUM7SUFDL0QsQ0FBQztJQUNMLGtCQUFDO0FBQUQsQ0EvSEEsQUErSEMsSUFBQTtBQS9IWSxrQ0FBVyIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbIi8qKlxuICogRW11bGF0ZSBzZXJ2ZXIgcmVzcG9uc2VzXG4gKiAqL1xuXG5cbmV4cG9ydCBpbnRlcmZhY2UgSW5pdFJlc3BvbnNlIHtcbiAgICBiYWxhbmNlOiBudW1iZXI7XG4gICAgcmVlbHM6IG51bWJlcltdW107XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU3BpblJlc3BvbnNlIHtcbiAgICBiYWxhbmNlOiBudW1iZXI7XG4gICAgcmVlbHM6IG51bWJlcltdW107XG4gICAgd2luTGluZXM/OiBXaW5MaW5lW107XG4gICAgd2luPzogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFdpbkxpbmUge1xuICAgIGxpbmU6IG51bWJlcjtcbiAgICB3aW46IG51bWJlcjtcbiAgICBzeW1ib2xzOiBXaW5TeW1ib2xbXTtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBXaW5TeW1ib2wge1xuICAgIHJlZWw6IG51bWJlcjtcbiAgICBwb3M6IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBTeW1ib2xQYXlzIHtcbiAgICBzeW1ib2xJZDogbnVtYmVyO1xuICAgIHBheXM6IHtcbiAgICAgICAgMzogbnVtYmVyO1xuICAgICAgICA0OiBudW1iZXI7XG4gICAgICAgIDU6IG51bWJlcjtcbiAgICB9XG59XG5leHBvcnQgY2xhc3MgR2FtZVNlcnZpY2Uge1xuXG4gICAgcHJpdmF0ZSBfcmVlbHNDb3VudDpudW1iZXIgPSA1O1xuICAgIHByaXZhdGUgX3JlZWxIZWlnaHQ6bnVtYmVyID0gMztcbiAgICBwcml2YXRlIF9tYXhTeW1ib2xJZDpudW1iZXIgPSA5OyAvLyAwIFdpbGQsIDEtNCBILCA1LTkgTFxuICAgIHByaXZhdGUgX2JhbGFuY2U6IG51bWJlciA9IDEwMDA7XG4gICAgcHJpdmF0ZSBfdG90YWxCZXQ6IG51bWJlciA9IDQ7XG4gICAgcHJpdmF0ZSBfd2luTGluZXNJbmZvOiBudW1iZXJbXVtdO1xuICAgIHByaXZhdGUgX3BheXRhYmxlOiBTeW1ib2xQYXlzW107XG5cbiAgICBwdWJsaWMgY29uc3RydWN0b3IoKSB7XG4gICAgICAgIHRoaXMuX3dpbkxpbmVzSW5mbyA9IFtcbiAgICAgICAgICAgIFsxLCAxLCAxLCAxLCAxXSxcbiAgICAgICAgICAgIFswLCAwLCAwLCAwLCAwXSxcbiAgICAgICAgICAgIFsyLCAyLCAyLCAyLCAyXSxcbiAgICAgICAgICAgIFswLCAxLCAyLCAxLCAwXSxcbiAgICAgICAgICAgIFsyLCAxLCAwLCAxLCAyXSxcbiAgICAgICAgICAgIFswLCAwLCAxLCAyLCAyXSxcbiAgICAgICAgICAgIFsyLCAyLCAxLCAwLCAwXSxcbiAgICAgICAgICAgIFsxLCAwLCAwLCAwLCAxXSxcbiAgICAgICAgICAgIFsxLCAyLCAyLCAyLCAxXSxcbiAgICAgICAgICAgIFsyLCAxLCAyLCAxLCAyXVxuICAgICAgICBdO1xuXG4gICAgICAgIHRoaXMuX3BheXRhYmxlID0gW1xuICAgICAgICAgICAgeyBzeW1ib2xJZDogMCwgcGF5czogeyAzOiAxMDAsIDQ6IDEwMDAsIDU6IDIwMDAgfSB9LFxuICAgICAgICAgICAgeyBzeW1ib2xJZDogMSwgcGF5czogeyAzOiA1MCwgIDQ6IDUwMCwgIDU6IDEwMDAgfSB9LFxuICAgICAgICAgICAgeyBzeW1ib2xJZDogMiwgcGF5czogeyAzOiAyMCwgIDQ6IDE1MCwgIDU6IDc1MCAgfSB9LFxuICAgICAgICAgICAgeyBzeW1ib2xJZDogMywgcGF5czogeyAzOiAxNSwgIDQ6IDEwMCwgIDU6IDUwMCAgfSB9LFxuICAgICAgICAgICAgeyBzeW1ib2xJZDogNCwgcGF5czogeyAzOiAxNSwgIDQ6IDEwMCwgIDU6IDUwMCAgfSB9LFxuICAgICAgICAgICAgeyBzeW1ib2xJZDogNSwgcGF5czogeyAzOiAxMCwgIDQ6IDc1LCAgIDU6IDI1MCAgfSB9LFxuICAgICAgICAgICAgeyBzeW1ib2xJZDogNiwgcGF5czogeyAzOiA1LCAgIDQ6IDUwLCAgIDU6IDE1MCAgfSB9LFxuICAgICAgICAgICAgeyBzeW1ib2xJZDogNywgcGF5czogeyAzOiA1LCAgIDQ6IDI1LCAgIDU6IDE1MCAgfSB9LFxuICAgICAgICAgICAgeyBzeW1ib2xJZDogOCwgcGF5czogeyAzOiA1LCAgIDQ6IDI1LCAgIDU6IDE1MCAgfSB9LFxuICAgICAgICAgICAgeyBzeW1ib2xJZDogOSwgcGF5czogeyAzOiA1LCAgIDQ6IDE1LCAgIDU6IDEwMCAgfSB9XG4gICAgICAgIF1cbiAgICB9XG5cbiAgICBwdWJsaWMgYXN5bmMgcmVxdWVzdEluaXQoKTogUHJvbWlzZTxJbml0UmVzcG9uc2U+IHtcbiAgICAgICAgcmV0dXJuIG5ldyBQcm9taXNlKHJlc29sdmUgPT4ge1xuICAgICAgICAgICAgY29uc3QgcmVlbHMgPSB0aGlzLl9nZXRSbmRSZWVscygpO1xuICAgICAgICAgICAgY29uc3QgcmVzcG9uc2U6IEluaXRSZXNwb25zZSA9IHtcbiAgICAgICAgICAgICAgICBiYWxhbmNlOiB0aGlzLl9iYWxhbmNlLFxuICAgICAgICAgICAgICAgIHJlZWxzXG4gICAgICAgICAgICB9XG4gICAgICAgICAgIHJlc29sdmUocmVzcG9uc2UpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBwdWJsaWMgYXN5bmMgcmVxdWVzdFNwaW4oKTpQcm9taXNlPFNwaW5SZXNwb25zZT4ge1xuICAgICAgICByZXR1cm4gbmV3IFByb21pc2UocmVzb2x2ZSA9PiB7XG4gICAgICAgICAgICBjb25zdCByZWVscyA9IHRoaXMuX2dldFJuZFJlZWxzKCk7XG4gICAgICAgICAgICBjb25zdCByZXNwb25zZTogU3BpblJlc3BvbnNlID0ge1xuICAgICAgICAgICAgICAgIGJhbGFuY2U6IDAsXG4gICAgICAgICAgICAgICAgcmVlbHMsXG4gICAgICAgICAgICAgICAgd2luTGluZXM6IG51bGxcbiAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgIHRoaXMuX2JhbGFuY2UgLT0gdGhpcy5fdG90YWxCZXQ7XG5cbiAgICAgICAgICAgIGNvbnN0IGlzV2luOiBib29sZWFuID0gTWF0aC5yYW5kb20oKSA+IDAuMztcblxuICAgICAgICAgICAgaWYgKGlzV2luKSB7XG4gICAgICAgICAgICAgICAgY29uc3Qgd2luTGluZXM6IFdpbkxpbmVbXSA9IHRoaXMuX2dldFJuZFdpbkxpbmVzKHJlZWxzKTtcbiAgICAgICAgICAgICAgICBjb25zdCB3aW46IG51bWJlciA9IHdpbkxpbmVzLnJlZHVjZSgoYWNjLCB3aW5MaW5lKSA9PiB7cmV0dXJuIGFjYyArIHdpbkxpbmUud2lufSwgMCk7XG5cbiAgICAgICAgICAgICAgICByZXNwb25zZS53aW5MaW5lcyA9IHdpbkxpbmVzO1xuICAgICAgICAgICAgICAgIHJlc3BvbnNlLndpbiA9IHdpbjtcbiAgICAgICAgICAgICAgICB0aGlzLl9iYWxhbmNlICs9IHdpbjtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgcmVzcG9uc2UuYmFsYW5jZSA9IHRoaXMuX2JhbGFuY2U7XG5cbiAgICAgICAgICAgIHJlc29sdmUocmVzcG9uc2UpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBwcml2YXRlIF9nZXRSbmRXaW5MaW5lcyhyZWVsczogbnVtYmVyW11bXSk6IFdpbkxpbmVbXSB7XG4gICAgICAgIGNvbnN0IHdpbkxpbmVzOiBXaW5MaW5lW10gPSBbXTtcbiAgICAgICAgY29uc3Qgc3ltYm9sc0lkOiBudW1iZXIgPSB0aGlzLl9nZXRSbmRTeW1ib2xJZCgpO1xuICAgICAgICBjb25zdCBsaW5lc0NvdW50OiBudW1iZXIgPSBNYXRoLmNlaWwoTWF0aC5yYW5kb20oKSozKTtcbiAgICAgICAgY29uc3Qgc3ltYm9sc0NvdW50QXZhaWxhYmxlOiBudW1iZXJbXSA9IFszLCA0LCA1XTtcbiAgICAgICAgY29uc3QgcGF5SW5mbyA9IHRoaXMuX3BheXRhYmxlLmZpbmQoKGVsKSA9PiBlbC5zeW1ib2xJZCA9PT0gc3ltYm9sc0lkKTtcblxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGxpbmVzQ291bnQ7IGkrKykge1xuICAgICAgICAgICAgY29uc3QgbGluZUluZGV4ID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogdGhpcy5fd2luTGluZXNJbmZvLmxlbmd0aCk7XG4gICAgICAgICAgICBjb25zdCBzeW1ib2xzQ291bnQgPSBzeW1ib2xzQ291bnRBdmFpbGFibGVbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogc3ltYm9sc0NvdW50QXZhaWxhYmxlLmxlbmd0aCldO1xuICAgICAgICAgICAgY29uc3QgbGluZSA9IHRoaXMuX3dpbkxpbmVzSW5mb1tsaW5lSW5kZXhdO1xuXG4gICAgICAgICAgICBjb25zdCB3aW5MaW5lOiBXaW5MaW5lID0ge1xuICAgICAgICAgICAgICAgIGxpbmU6IGxpbmVJbmRleCxcbiAgICAgICAgICAgICAgICB3aW46IHBheUluZm8ucGF5c1tzeW1ib2xzQ291bnRdICogdGhpcy5fdG90YWxCZXQsXG4gICAgICAgICAgICAgICAgc3ltYm9sczogW11cbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgZm9yIChsZXQgaiA9IDA7IGogPCBzeW1ib2xzQ291bnQ7IGorKykge1xuICAgICAgICAgICAgICAgIGNvbnN0IHJlZWxJbmRleDogbnVtYmVyID0gajtcbiAgICAgICAgICAgICAgICBjb25zdCBzeW1ib2xQb3M6IG51bWJlciA9IGxpbmVbal07XG5cbiAgICAgICAgICAgICAgICByZWVsc1tyZWVsSW5kZXhdW3N5bWJvbFBvc10gPSBNYXRoLnJhbmRvbSgpID4gMC44ID8gMCA6IHN5bWJvbHNJZDtcblxuICAgICAgICAgICAgICAgIHdpbkxpbmUuc3ltYm9scy5wdXNoKHtcbiAgICAgICAgICAgICAgICAgICAgcmVlbDogcmVlbEluZGV4LFxuICAgICAgICAgICAgICAgICAgICBwb3M6IHN5bWJvbFBvc1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICB3aW5MaW5lc1tpXSA9IHdpbkxpbmU7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gd2luTGluZXM7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBfZ2V0Um5kUmVlbHMoKTogbnVtYmVyW11bXSB7XG4gICAgICAgIGNvbnN0IHJlZWxzOiBudW1iZXJbXVtdID0gW107XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5fcmVlbHNDb3VudDsgaSsrKSB7XG4gICAgICAgICAgICByZWVsc1tpXSA9IFtdO1xuICAgICAgICAgICAgZm9yIChsZXQgaiA9IDA7IGogPCB0aGlzLl9yZWVsSGVpZ2h0OyBqKyspIHtcbiAgICAgICAgICAgICAgICByZWVsc1tpXVtqXSA9IHRoaXMuX2dldFJuZFN5bWJvbElkKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gcmVlbHM7XG4gICAgfVxuICAgIHByaXZhdGUgX2dldFJuZFN5bWJvbElkKCk6IG51bWJlciB7XG4gICAgICAgIHJldHVybiBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAodGhpcy5fbWF4U3ltYm9sSWQgKyAxKSk7XG4gICAgfVxufVxuIl19
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/script/view/MainCanvas.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'fa27cEUk+5EOIyPertIr0OG', 'MainCanvas');
// script/view/MainCanvas.ts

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
var Reels_1 = require("./slot/reels/Reels");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var MainCanvas = /** @class */ (function (_super) {
    __extends(MainCanvas, _super);
    function MainCanvas() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.reels = null;
        _this.winLabel = null;
        _this.betLabel = null;
        _this.balanceLabel = null;
        _this.infoMessageLabel = null;
        _this.spinButton = null;
        return _this;
    }
    MainCanvas.prototype.init = function (model) {
        this.reelsComponent.init(model.reelsCount);
        this.updateBet(model.totalBet);
    };
    Object.defineProperty(MainCanvas.prototype, "reelsComponent", {
        get: function () {
            return this.reels.getComponent(Reels_1.default);
        },
        enumerable: false,
        configurable: true
    });
    MainCanvas.prototype.setWinVisible = function (visible) {
        this.winLabel.node.active = visible;
    };
    MainCanvas.prototype.showIntroMessage = function () {
        var _this = this;
        var message = 'WELCOME AND GOOD LUCK!';
        var myObj = { len: 0 };
        var progress = function (start, end, current, ratio) {
            var curLen = Math.round(current);
            _this.infoMessageLabel.string = message.substring(0, curLen);
            return start + (end - start) * ratio;
        };
        cc.tween(myObj)
            .to(2, { len: message.length }, { progress: progress })
            .delay(2)
            .to(2, { len: 0 }, { progress: progress })
            .start();
    };
    MainCanvas.prototype.updateWin = function (win) {
        var _this = this;
        var myObj = { count: 0 };
        cc.tween(myObj)
            .to(2, { count: win }, { progress: function (start, end, current, ratio) {
                var winValue = Math.round(current).toString();
                _this.winLabel.string = "WIN: $" + winValue;
                return start + (end - start) * ratio;
            } })
            .start();
    };
    MainCanvas.prototype.updateBalance = function (to, from, animate) {
        var _this = this;
        if (from === void 0) { from = 0; }
        if (animate === void 0) { animate = false; }
        if (!animate) {
            this.balanceLabel.string = "BALANCE $" + to;
        }
        else {
            var myObj = { count: from };
            cc.tween(myObj)
                .to(2, { count: to }, { progress: function (start, end, current, ratio) {
                    var balanceValue = Math.round(current).toString();
                    ;
                    _this.balanceLabel.string = "BALANCE $" + balanceValue;
                    return start + (end - start) * ratio;
                } })
                .start();
        }
    };
    MainCanvas.prototype.updateBet = function (value) {
        this.betLabel.string = "BET $" + value;
    };
    __decorate([
        property(cc.Node)
    ], MainCanvas.prototype, "reels", void 0);
    __decorate([
        property(cc.Label)
    ], MainCanvas.prototype, "winLabel", void 0);
    __decorate([
        property(cc.Label)
    ], MainCanvas.prototype, "betLabel", void 0);
    __decorate([
        property(cc.Label)
    ], MainCanvas.prototype, "balanceLabel", void 0);
    __decorate([
        property(cc.Label)
    ], MainCanvas.prototype, "infoMessageLabel", void 0);
    __decorate([
        property(cc.Button)
    ], MainCanvas.prototype, "spinButton", void 0);
    MainCanvas = __decorate([
        ccclass
    ], MainCanvas);
    return MainCanvas;
}(cc.Component));
exports.default = MainCanvas;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHQvdmlldy9NYWluQ2FudmFzLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxvQkFBb0I7QUFDcEIsNEVBQTRFO0FBQzVFLG1CQUFtQjtBQUNuQixzRkFBc0Y7QUFDdEYsOEJBQThCO0FBQzlCLHNGQUFzRjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBR3RGLDRDQUF1QztBQUVqQyxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUF3Qyw4QkFBWTtJQUFwRDtRQUFBLHFFQWtGQztRQS9FRyxXQUFLLEdBQVksSUFBSSxDQUFDO1FBR3RCLGNBQVEsR0FBYSxJQUFJLENBQUM7UUFHMUIsY0FBUSxHQUFhLElBQUksQ0FBQztRQUcxQixrQkFBWSxHQUFhLElBQUksQ0FBQztRQUc5QixzQkFBZ0IsR0FBYSxJQUFJLENBQUM7UUFHbEMsZ0JBQVUsR0FBYyxJQUFJLENBQUM7O0lBZ0VqQyxDQUFDO0lBOURVLHlCQUFJLEdBQVgsVUFBYSxLQUFnQjtRQUN6QixJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsVUFBVSxDQUFDLENBQUM7UUFDM0MsSUFBSSxDQUFDLFNBQVMsQ0FBQyxLQUFLLENBQUMsUUFBUSxDQUFDLENBQUM7SUFDbkMsQ0FBQztJQUVELHNCQUFXLHNDQUFjO2FBQXpCO1lBQ0ksT0FBTyxJQUFJLENBQUMsS0FBSyxDQUFDLFlBQVksQ0FBQyxlQUFLLENBQUMsQ0FBQztRQUMxQyxDQUFDOzs7T0FBQTtJQUVNLGtDQUFhLEdBQXBCLFVBQXFCLE9BQWdCO1FBQ2pDLElBQUksQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxPQUFPLENBQUM7SUFDeEMsQ0FBQztJQUVNLHFDQUFnQixHQUF2QjtRQUFBLGlCQWVDO1FBZEcsSUFBTSxPQUFPLEdBQVUsd0JBQXdCLENBQUM7UUFFaEQsSUFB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QURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDOzZDQUNJO0lBR3RCO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUM7Z0RBQ087SUFHMUI7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQztnREFDTztJQUcxQjtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDO29EQUNXO0lBRzlCO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUM7d0RBQ2U7SUFHbEM7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQztrREFDUztJQWxCWixVQUFVO1FBRDlCLE9BQU87T0FDYSxVQUFVLENBa0Y5QjtJQUFELGlCQUFDO0NBbEZELEFBa0ZDLENBbEZ1QyxFQUFFLENBQUMsU0FBUyxHQWtGbkQ7a0JBbEZvQixVQUFVIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLy8gTGVhcm4gVHlwZVNjcmlwdDpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci8yLjQvbWFudWFsL2VuL3NjcmlwdGluZy90eXBlc2NyaXB0Lmh0bWxcbi8vIExlYXJuIEF0dHJpYnV0ZTpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci8yLjQvbWFudWFsL2VuL3NjcmlwdGluZy9yZWZlcmVuY2UvYXR0cmlidXRlcy5odG1sXG4vLyBMZWFybiBsaWZlLWN5Y2xlIGNhbGxiYWNrczpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci8yLjQvbWFudWFsL2VuL3NjcmlwdGluZy9saWZlLWN5Y2xlLWNhbGxiYWNrcy5odG1sXG5cbmltcG9ydCB7R2FtZU1vZGVsfSBmcm9tIFwiLi4vbW9kZWwvR2FtZU1vZGVsXCI7XG5pbXBvcnQgUmVlbHMgZnJvbSBcIi4vc2xvdC9yZWVscy9SZWVsc1wiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE1haW5DYW52YXMgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgcmVlbHM6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIHdpbkxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgYmV0TGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgICBiYWxhbmNlTGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgICBpbmZvTWVzc2FnZUxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuQnV0dG9uKVxuICAgIHNwaW5CdXR0b246IGNjLkJ1dHRvbiA9IG51bGw7XG5cbiAgICBwdWJsaWMgaW5pdCAobW9kZWw6IEdhbWVNb2RlbCkge1xuICAgICAgICB0aGlzLnJlZWxzQ29tcG9uZW50LmluaXQobW9kZWwucmVlbHNDb3VudCk7XG4gICAgICAgIHRoaXMudXBkYXRlQmV0KG1vZGVsLnRvdGFsQmV0KTtcbiAgICB9XG5cbiAgICBwdWJsaWMgZ2V0IHJlZWxzQ29tcG9uZW50KCk6IFJlZWxzIHtcbiAgICAgICAgcmV0dXJuIHRoaXMucmVlbHMuZ2V0Q29tcG9uZW50KFJlZWxzKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgc2V0V2luVmlzaWJsZSh2aXNpYmxlOiBib29sZWFuKTogdm9pZCB7XG4gICAgICAgIHRoaXMud2luTGFiZWwubm9kZS5hY3RpdmUgPSB2aXNpYmxlO1xuICAgIH1cblxuICAgIHB1YmxpYyBzaG93SW50cm9NZXNzYWdlKCk6IHZvaWQge1xuICAgICAgICBjb25zdCBtZXNzYWdlOnN0cmluZyA9ICdXRUxDT01FIEFORCBHT09EIExVQ0shJztcblxuICAgICAgICBjb25zdCBteU9iaiA9IHtsZW46IDB9O1xuICAgICAgICBjb25zdCBwcm9ncmVzcyA9IChzdGFydCwgZW5kLCBjdXJyZW50LCByYXRpbykgPT4ge1xuICAgICAgICAgICAgY29uc3QgY3VyTGVuID0gTWF0aC5yb3VuZChjdXJyZW50KTtcbiAgICAgICAgICAgIHRoaXMuaW5mb01lc3NhZ2VMYWJlbC5zdHJpbmcgPSBtZXNzYWdlLnN1YnN0cmluZygwLCBjdXJMZW4pO1xuICAgICAgICAgICAgcmV0dXJuIHN0YXJ0ICsgKGVuZCAtIHN0YXJ0KSAqIHJhdGlvO1xuICAgICAgICB9O1xuXG4gICAgICAgIGNjLnR3ZWVuKG15T2JqKVxuICAgICAgICAgICAgLnRvKDIsIHsgbGVuOiBtZXNzYWdlLmxlbmd0aCB9LCB7IHByb2dyZXNzIH0gKVxuICAgICAgICAgICAgLmRlbGF5KDIpXG4gICAgICAgICAgICAudG8oMiwgeyBsZW46IDAgfSwgeyBwcm9ncmVzcyB9IClcbiAgICAgICAgICAgIC5zdGFydCgpO1xuICAgIH1cblxuICAgIHB1YmxpYyB1cGRhdGVXaW4od2luOiBudW1iZXIpOnZvaWQge1xuICAgICAgICBjb25zdCBteU9iaiA9IHtjb3VudDogMH07XG5cbiAgICAgICAgY2MudHdlZW4obXlPYmopXG4gICAgICAgICAgICAudG8oMiwgeyBjb3VudDogd2luIH0sIHsgcHJvZ3Jlc3M6IChzdGFydCwgZW5kLCBjdXJyZW50LCByYXRpbykgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0IHdpblZhbHVlID0gTWF0aC5yb3VuZChjdXJyZW50KS50b1N0cmluZygpO1xuICAgICAgICAgICAgICAgIHRoaXMud2luTGFiZWwuc3RyaW5nID0gYFdJTjogJCR7d2luVmFsdWV9YDtcbiAgICAgICAgICAgICAgICByZXR1cm4gc3RhcnQgKyAoZW5kIC0gc3RhcnQpICogcmF0aW87XG4gICAgICAgICAgICAgICAgfX0pXG4gICAgICAgICAgICAuc3RhcnQoKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgdXBkYXRlQmFsYW5jZSh0bzogbnVtYmVyLCBmcm9tOiBudW1iZXIgPSAwLCBhbmltYXRlOiBib29sZWFuID0gZmFsc2UpOnZvaWQge1xuICAgICAgICBpZiAoIWFuaW1hdGUpIHtcbiAgICAgICAgICAgIHRoaXMuYmFsYW5jZUxhYmVsLnN0cmluZyA9IGBCQUxBTkNFICQke3RvfWA7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjb25zdCBteU9iaiA9IHtjb3VudDogZnJvbX07XG5cbiAgICAgICAgICAgIGNjLnR3ZWVuKG15T2JqKVxuICAgICAgICAgICAgICAgIC50bygyLCB7IGNvdW50OiB0byB9LCB7IHByb2dyZXNzOiAoc3RhcnQsIGVuZCwgY3VycmVudCwgcmF0aW8pID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGJhbGFuY2VWYWx1ZSA9IE1hdGgucm91bmQoY3VycmVudCkudG9TdHJpbmcoKTs7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmJhbGFuY2VMYWJlbC5zdHJpbmcgPSBgQkFMQU5DRSAkJHtiYWxhbmNlVmFsdWV9YDtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBzdGFydCArIChlbmQgLSBzdGFydCkgKiByYXRpbztcbiAgICAgICAgICAgICAgICAgICAgfX0pXG4gICAgICAgICAgICAgICAgLnN0YXJ0KCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwdWJsaWMgdXBkYXRlQmV0KHZhbHVlOiBudW1iZXIpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5iZXRMYWJlbC5zdHJpbmcgPSBgQkVUICQke3ZhbHVlfWA7XG4gICAgfVxuXG59XG4iXX0=
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/script/model/GameModel.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'a78ceAe2plDubMUZyyWp/gs', 'GameModel');
// script/model/GameModel.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameModel = void 0;
var GameModel = /** @class */ (function () {
    function GameModel() {
    }
    Object.defineProperty(GameModel.prototype, "reelsCount", {
        get: function () {
            return this._reelsCount;
        },
        set: function (value) {
            this._reelsCount = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GameModel.prototype, "reelHeight", {
        get: function () {
            return this._reelHeight;
        },
        set: function (value) {
            this._reelHeight = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GameModel.prototype, "reels", {
        get: function () {
            return this._reels;
        },
        set: function (value) {
            this._reels = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GameModel.prototype, "balance", {
        get: function () {
            return this._balance;
        },
        set: function (value) {
            this._balance = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GameModel.prototype, "spinResponse", {
        get: function () {
            return this._spinResponse;
        },
        set: function (value) {
            this._spinResponse = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GameModel.prototype, "totalBet", {
        get: function () {
            return this._totalBet;
        },
        set: function (value) {
            this._totalBet = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GameModel.prototype, "reelStrips", {
        get: function () {
            return this._reelStrips;
        },
        set: function (value) {
            this._reelStrips = value;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(GameModel.prototype, "previousBalance", {
        get: function () {
            return this._previousBalance;
        },
        set: function (value) {
            this._previousBalance = value;
        },
        enumerable: false,
        configurable: true
    });
    return GameModel;
}());
exports.GameModel = GameModel;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHQvbW9kZWwvR2FtZU1vZGVsLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUVBO0lBVUk7SUFDQSxDQUFDO0lBRUQsc0JBQVcsaUNBQVU7YUFBckI7WUFDSSxPQUFPLElBQUksQ0FBQyxXQUFXLENBQUM7UUFDNUIsQ0FBQzthQUVELFVBQXNCLEtBQWE7WUFDL0IsSUFBSSxDQUFDLFdBQVcsR0FBRyxLQUFLLENBQUM7UUFDN0IsQ0FBQzs7O09BSkE7SUFNRCxzQkFBVyxpQ0FBVTthQUFyQjtZQUNJLE9BQU8sSUFBSSxDQUFDLFdBQVcsQ0FBQztRQUM1QixDQUFDO2FBRUQsVUFBc0IsS0FBYTtZQUMvQixJQUFJLENBQUMsV0FBVyxHQUFHLEtBQUssQ0FBQztRQUM3QixDQUFDOzs7T0FKQTtJQU1ELHNCQUFXLDRCQUFLO2FBQWhCO1lBQ0ksT0FBTyxJQUFJLENBQUMsTUFBTSxDQUFDO1FBQ3ZCLENBQUM7YUFFRCxVQUFpQixLQUFpQjtZQUM5QixJQUFJLENBQUMsTUFBTSxHQUFHLEtBQUssQ0FBQztRQUN4QixDQUFDOzs7T0FKQTtJQU1ELHNCQUFXLDhCQUFPO2FBQWxCO1lBQ0ksT0FBTyxJQUFJLENBQUMsUUFBUSxDQUFDO1FBQ3pCLENBQUM7YUFFRCxVQUFtQixLQUFhO1lBQzVCLElBQUksQ0FBQyxRQUFRLEdBQUcsS0FBSyxDQUFDO1FBQzFCLENBQUM7OztPQUpBO0lBTUQsc0JBQVcsbUNBQVk7YUFBdkI7WUFDSSxPQUFPLElBQUksQ0FBQyxhQUFhLENBQUM7UUFDOUIsQ0FBQzthQUVELFVBQXdCLEtBQW1CO1lBQ3ZDLElBQUksQ0FBQyxhQUFhLEdBQUcsS0FBSyxDQUFDO1FBQy9CLENBQUM7OztPQUpBO0lBTUQsc0JBQVcsK0JBQVE7YUFBbkI7WUFDSSxPQUFPLElBQUksQ0FBQyxTQUFTLENBQUM7UUFDMUIsQ0FBQzthQUVELFVBQW9CLEtBQWE7WUFDN0IsSUFBSSxDQUFDLFNBQVMsR0FBRyxLQUFLLENBQUM7UUFDM0IsQ0FBQzs7O09BSkE7SUFNRCxzQkFBVyxpQ0FBVTthQUFyQjtZQUNJLE9BQU8sSUFBSSxDQUFDLFdBQVcsQ0FBQztRQUM1QixDQUFDO2FBRUQsVUFBc0IsS0FBaUI7WUFDbkMsSUFBSSxDQUFDLFdBQVcsR0FBRyxLQUFLLENBQUM7UUFDN0IsQ0FBQzs7O09BSkE7SUFNRCxzQkFBVyxzQ0FBZTthQUExQjtZQUNJLE9BQU8sSUFBSSxDQUFDLGdCQUFnQixDQUFDO1FBQ2pDLENBQUM7YUFFRCxVQUEyQixLQUFhO1lBQ3BDLElBQUksQ0FBQyxnQkFBZ0IsR0FBRyxLQUFLLENBQUM7UUFDbEMsQ0FBQzs7O09BSkE7SUFLTCxnQkFBQztBQUFELENBNUVBLEFBNEVDLElBQUE7QUE1RVksOEJBQVMiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQge1NwaW5SZXNwb25zZX0gZnJvbSBcIi4uL3NlcnZpY2UvR2FtZVNlcnZpY2VcIjtcblxuZXhwb3J0IGNsYXNzIEdhbWVNb2RlbCB7XG4gICAgcHJpdmF0ZSBfcmVlbHNDb3VudDogbnVtYmVyO1xuICAgIHByaXZhdGUgX3JlZWxIZWlnaHQ6IG51bWJlcjtcbiAgICBwcml2YXRlIF9yZWVsczogbnVtYmVyW11bXTtcbiAgICBwcml2YXRlIF9yZWVsU3RyaXBzOiBudW1iZXJbXVtdO1xuICAgIHByaXZhdGUgX3NwaW5SZXNwb25zZTogU3BpblJlc3BvbnNlO1xuICAgIHByaXZhdGUgX2JhbGFuY2U6IG51bWJlcjtcbiAgICBwcml2YXRlIF9wcmV2aW91c0JhbGFuY2U6IG51bWJlcjtcbiAgICBwcml2YXRlIF90b3RhbEJldDogbnVtYmVyO1xuXG4gICAgcHVibGljIGNvbnN0cnVjdG9yKCkge1xuICAgIH1cblxuICAgIHB1YmxpYyBnZXQgcmVlbHNDb3VudCgpOiBudW1iZXIge1xuICAgICAgICByZXR1cm4gdGhpcy5fcmVlbHNDb3VudDtcbiAgICB9XG5cbiAgICBwdWJsaWMgc2V0IHJlZWxzQ291bnQodmFsdWU6IG51bWJlcikge1xuICAgICAgICB0aGlzLl9yZWVsc0NvdW50ID0gdmFsdWU7XG4gICAgfVxuXG4gICAgcHVibGljIGdldCByZWVsSGVpZ2h0KCk6IG51bWJlciB7XG4gICAgICAgIHJldHVybiB0aGlzLl9yZWVsSGVpZ2h0O1xuICAgIH1cblxuICAgIHB1YmxpYyBzZXQgcmVlbEhlaWdodCh2YWx1ZTogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMuX3JlZWxIZWlnaHQgPSB2YWx1ZTtcbiAgICB9XG5cbiAgICBwdWJsaWMgZ2V0IHJlZWxzKCk6IG51bWJlcltdW10ge1xuICAgICAgICByZXR1cm4gdGhpcy5fcmVlbHM7XG4gICAgfVxuXG4gICAgcHVibGljIHNldCByZWVscyh2YWx1ZTogbnVtYmVyW11bXSkgIHtcbiAgICAgICAgdGhpcy5fcmVlbHMgPSB2YWx1ZTtcbiAgICB9XG5cbiAgICBwdWJsaWMgZ2V0IGJhbGFuY2UoKTogbnVtYmVyIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX2JhbGFuY2U7XG4gICAgfVxuXG4gICAgcHVibGljIHNldCBiYWxhbmNlKHZhbHVlOiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy5fYmFsYW5jZSA9IHZhbHVlO1xuICAgIH1cblxuICAgIHB1YmxpYyBnZXQgc3BpblJlc3BvbnNlKCk6IFNwaW5SZXNwb25zZSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zcGluUmVzcG9uc2U7XG4gICAgfVxuXG4gICAgcHVibGljIHNldCBzcGluUmVzcG9uc2UodmFsdWU6IFNwaW5SZXNwb25zZSkge1xuICAgICAgICB0aGlzLl9zcGluUmVzcG9uc2UgPSB2YWx1ZTtcbiAgICB9XG5cbiAgICBwdWJsaWMgZ2V0IHRvdGFsQmV0KCk6IG51bWJlciB7XG4gICAgICAgIHJldHVybiB0aGlzLl90b3RhbEJldDtcbiAgICB9XG5cbiAgICBwdWJsaWMgc2V0IHRvdGFsQmV0KHZhbHVlOiBudW1iZXIpIHtcbiAgICAgICAgdGhpcy5fdG90YWxCZXQgPSB2YWx1ZTtcbiAgICB9XG5cbiAgICBwdWJsaWMgZ2V0IHJlZWxTdHJpcHMoKTogbnVtYmVyW11bXSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9yZWVsU3RyaXBzO1xuICAgIH1cblxuICAgIHB1YmxpYyBzZXQgcmVlbFN0cmlwcyh2YWx1ZTogbnVtYmVyW11bXSkge1xuICAgICAgICB0aGlzLl9yZWVsU3RyaXBzID0gdmFsdWU7XG4gICAgfVxuXG4gICAgcHVibGljIGdldCBwcmV2aW91c0JhbGFuY2UoKTogbnVtYmVyIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3ByZXZpb3VzQmFsYW5jZTtcbiAgICB9XG5cbiAgICBwdWJsaWMgc2V0IHByZXZpb3VzQmFsYW5jZSh2YWx1ZTogbnVtYmVyKSB7XG4gICAgICAgIHRoaXMuX3ByZXZpb3VzQmFsYW5jZSA9IHZhbHVlO1xuICAgIH1cbn1cbiJdfQ==
//------QC-SOURCE-SPLIT------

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
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/script/view/slot/reels/Reels.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'f5aca+6H59ONZSaNPk8eaKt', 'Reels');
// script/view/slot/reels/Reels.ts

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
var Reel_1 = require("./reel/Reel");
var ReelEvent_1 = require("./reel/events/ReelEvent");
var ReelsEvent_1 = require("./events/ReelsEvent");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var Reels = /** @class */ (function (_super) {
    __extends(Reels, _super);
    function Reels() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this._reelsCount = 0;
        _this._minSpinTime = 0; // sec
        _this._hasMinSpinTimerPassed = false;
        _this._stopReels = [];
        return _this;
    }
    Reels.prototype.init = function (reelsCount) {
        this._reelsCount = reelsCount;
        for (var i = 0; i < this._reelsCount; i++) {
            var reelNode = this._getReelNode(i);
            reelNode.on(ReelEvent_1.ReelEvent.REEL_STOPPED, this.onReelStopped, this);
        }
        this._minSpinTime = 1.5; // better to have such value in config
    };
    Reels.prototype.getReelComponent = function (reel) {
        var reelNode = this._getReelNode(reel);
        var reelComponent = reelNode.getComponent(Reel_1.default);
        return reelComponent;
    };
    Reels.prototype.setInitReels = function (reels, reelStrips) {
        for (var i = 0; i < this._reelsCount; i++) {
            var reelNode = this._getReelNode(i);
            var reelComponent = reelNode.getComponent(Reel_1.default);
            reelComponent.init(i, reels[i], reelStrips[i]);
        }
    };
    Reels.prototype.startSpin = function () {
        var _this = this;
        var reelSpinActions = [];
        for (var i = 0; i < this._reelsCount; i++) {
            reelSpinActions.push(cc.callFunc(this._startSpinReel, this, i));
            if (i < this._reelsCount - 1) {
                reelSpinActions.push(cc.delayTime(0.1));
            }
        }
        var sequence = cc.sequence(reelSpinActions);
        this.node.runAction(sequence);
        this._hasMinSpinTimerPassed = false;
        this.scheduleOnce(function () {
            _this._hasMinSpinTimerPassed = true;
            _this._tryStopSpin();
        }, this._minSpinTime);
    };
    Reels.prototype.stopSpin = function (reels) {
        this._stopReels = reels;
        this._tryStopSpin();
    };
    Reels.prototype.onReelStopped = function (reel) {
        var isAllReelsStopped = true;
        for (var i = 0; i < this._reelsCount; i++) {
            if (this.getReelComponent(i).reelState !== Reel_1.ReelState.IDLE) {
                isAllReelsStopped = false;
                break;
            }
        }
        if (isAllReelsStopped) {
            this.node.emit(ReelsEvent_1.ReelsEvent.REELS_STOPPED);
        }
    };
    Reels.prototype._tryStopSpin = function () {
        if (this._hasMinSpinTimerPassed) {
            this._stopSpin();
        }
    };
    Reels.prototype._stopSpin = function () {
        var reelSpinActions = [];
        for (var i = 0; i < this._reelsCount; i++) {
            var data = {
                reel: i,
                symbols: this._stopReels[i]
            };
            reelSpinActions.push(cc.callFunc(this._stopSpinReel, this, data));
            if (i < this._reelsCount - 1) {
                reelSpinActions.push(cc.delayTime(0.3));
            }
        }
        var sequence = cc.sequence(reelSpinActions);
        this.node.runAction(sequence);
    };
    Reels.prototype._startSpinReel = function (target, data) {
        var reel = data;
        this.getReelComponent(reel).spin();
    };
    Reels.prototype._stopSpinReel = function (target, data) {
        this.getReelComponent(data.reel).setResult(data.symbols);
    };
    Reels.prototype._getReelNode = function (reel) {
        return this.node.getChildByName("reel_" + reel);
    };
    Reels = __decorate([
        ccclass
    ], Reels);
    return Reels;
}(cc.Component));
exports.default = Reels;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHQvdmlldy9zbG90L3JlZWxzL1JlZWxzLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxvQkFBb0I7QUFDcEIsNEVBQTRFO0FBQzVFLG1CQUFtQjtBQUNuQixzRkFBc0Y7QUFDdEYsOEJBQThCO0FBQzlCLHNGQUFzRjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBRXRGLG9DQUE0QztBQUM1QyxxREFBa0Q7QUFDbEQsa0RBQStDO0FBRXpDLElBQUEsS0FBc0IsRUFBRSxDQUFDLFVBQVUsRUFBbEMsT0FBTyxhQUFBLEVBQUUsUUFBUSxjQUFpQixDQUFDO0FBRzFDO0lBQW1DLHlCQUFZO0lBQS9DO1FBQUEscUVBOEdDO1FBNUdXLGlCQUFXLEdBQVcsQ0FBQyxDQUFDO1FBQ3hCLGtCQUFZLEdBQVcsQ0FBQyxDQUFDLENBQUMsTUFBTTtRQUNoQyw0QkFBc0IsR0FBWSxLQUFLLENBQUM7UUFDeEMsZ0JBQVUsR0FBZSxFQUFFLENBQUM7O0lBeUd4QyxDQUFDO0lBdkdVLG9CQUFJLEdBQVgsVUFBWSxVQUFVO1FBQ2xCLElBQUksQ0FBQyxXQUFXLEdBQUcsVUFBVSxDQUFDO1FBRTlCLEtBQUssSUFBSSxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUMsR0FBRyxJQUFJLENBQUMsV0FBVyxFQUFFLENBQUMsRUFBRSxFQUFFO1lBQ3ZDLElBQU0sUUFBUSxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFDdEMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxxQkFBUyxDQUFDLFlBQVksRUFBRSxJQUFJLENBQUMsYUFBYSxFQUFFLElBQUksQ0FBQyxDQUFDO1NBQ2pFO1FBRUQsSUFBSSxDQUFDLFlBQVksR0FBRyxHQUFHLENBQUMsQ0FBQyxzQ0FBc0M7SUFDbkUsQ0FBQztJQUVNLGdDQUFnQixHQUF2QixVQUF3QixJQUFZO1FBQ2hDLElBQU0sUUFBUSxHQUFHLElBQUksQ0FBQyxZQUFZLENBQUMsSUFBSSxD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QztrQkE5R29CLEtBQUsiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvLyBMZWFybiBUeXBlU2NyaXB0OlxuLy8gIC0gaHR0cHM6Ly9kb2NzLmNvY29zLmNvbS9jcmVhdG9yLzIuNC9tYW51YWwvZW4vc2NyaXB0aW5nL3R5cGVzY3JpcHQuaHRtbFxuLy8gTGVhcm4gQXR0cmlidXRlOlxuLy8gIC0gaHR0cHM6Ly9kb2NzLmNvY29zLmNvbS9jcmVhdG9yLzIuNC9tYW51YWwvZW4vc2NyaXB0aW5nL3JlZmVyZW5jZS9hdHRyaWJ1dGVzLmh0bWxcbi8vIExlYXJuIGxpZmUtY3ljbGUgY2FsbGJhY2tzOlxuLy8gIC0gaHR0cHM6Ly9kb2NzLmNvY29zLmNvbS9jcmVhdG9yLzIuNC9tYW51YWwvZW4vc2NyaXB0aW5nL2xpZmUtY3ljbGUtY2FsbGJhY2tzLmh0bWxcblxuaW1wb3J0IFJlZWwsIHtSZWVsU3RhdGV9IGZyb20gXCIuL3JlZWwvUmVlbFwiO1xuaW1wb3J0IHtSZWVsRXZlbnR9IGZyb20gXCIuL3JlZWwvZXZlbnRzL1JlZWxFdmVudFwiO1xuaW1wb3J0IHtSZWVsc0V2ZW50fSBmcm9tIFwiLi9ldmVudHMvUmVlbHNFdmVudFwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJlZWxzIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcblxuICAgIHByaXZhdGUgX3JlZWxzQ291bnQ6IG51bWJlciA9IDA7XG4gICAgcHJpdmF0ZSBfbWluU3BpblRpbWU6IG51bWJlciA9IDA7IC8vIHNlY1xuICAgIHByaXZhdGUgX2hhc01pblNwaW5UaW1lclBhc3NlZDogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHByaXZhdGUgX3N0b3BSZWVsczogbnVtYmVyW11bXSA9IFtdO1xuXG4gICAgcHVibGljIGluaXQocmVlbHNDb3VudCk6IHZvaWQge1xuICAgICAgICB0aGlzLl9yZWVsc0NvdW50ID0gcmVlbHNDb3VudDtcblxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuX3JlZWxzQ291bnQ7IGkrKykge1xuICAgICAgICAgICAgY29uc3QgcmVlbE5vZGUgPSB0aGlzLl9nZXRSZWVsTm9kZShpKTtcbiAgICAgICAgICAgIHJlZWxOb2RlLm9uKFJlZWxFdmVudC5SRUVMX1NUT1BQRUQsIHRoaXMub25SZWVsU3RvcHBlZCwgdGhpcyk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLl9taW5TcGluVGltZSA9IDEuNTsgLy8gYmV0dGVyIHRvIGhhdmUgc3VjaCB2YWx1ZSBpbiBjb25maWdcbiAgICB9XG5cbiAgICBwdWJsaWMgZ2V0UmVlbENvbXBvbmVudChyZWVsOiBudW1iZXIpOiBSZWVsIHtcbiAgICAgICAgY29uc3QgcmVlbE5vZGUgPSB0aGlzLl9nZXRSZWVsTm9kZShyZWVsKTtcbiAgICAgICAgY29uc3QgcmVlbENvbXBvbmVudCA9IHJlZWxOb2RlLmdldENvbXBvbmVudChSZWVsKTtcblxuICAgICAgICByZXR1cm4gcmVlbENvbXBvbmVudDtcbiAgICB9XG5cbiAgICBwdWJsaWMgc2V0SW5pdFJlZWxzKHJlZWxzOiBudW1iZXJbXVtdLCByZWVsU3RyaXBzOiBudW1iZXJbXVtdKTogdm9pZCB7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5fcmVlbHNDb3VudDsgaSsrKSB7XG4gICAgICAgICAgICBjb25zdCByZWVsTm9kZSA9IHRoaXMuX2dldFJlZWxOb2RlKGkpO1xuICAgICAgICAgICAgY29uc3QgcmVlbENvbXBvbmVudCA9IHJlZWxOb2RlLmdldENvbXBvbmVudChSZWVsKTtcblxuICAgICAgICAgICAgcmVlbENvbXBvbmVudC5pbml0KGksIHJlZWxzW2ldLCByZWVsU3RyaXBzW2ldKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHB1YmxpYyBzdGFydFNwaW4oKTogdm9pZCB7XG4gICAgICAgIGxldCByZWVsU3BpbkFjdGlvbnMgPSBbXTtcblxuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuX3JlZWxzQ291bnQ7IGkrKykge1xuICAgICAgICAgICAgcmVlbFNwaW5BY3Rpb25zLnB1c2goY2MuY2FsbEZ1bmModGhpcy5fc3RhcnRTcGluUmVlbCwgdGhpcywgaSkpO1xuICAgICAgICAgICAgaWYgKGkgPCB0aGlzLl9yZWVsc0NvdW50IC0gMSkge1xuICAgICAgICAgICAgICAgIHJlZWxTcGluQWN0aW9ucy5wdXNoKGNjLmRlbGF5VGltZSgwLjEpKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBsZXQgc2VxdWVuY2UgPSBjYy5zZXF1ZW5jZShyZWVsU3BpbkFjdGlvbnMpO1xuXG4gICAgICAgIHRoaXMubm9kZS5ydW5BY3Rpb24oc2VxdWVuY2UpO1xuXG4gICAgICAgIHRoaXMuX2hhc01pblNwaW5UaW1lclBhc3NlZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLnNjaGVkdWxlT25jZSgoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLl9oYXNNaW5TcGluVGltZXJQYXNzZWQgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5fdHJ5U3RvcFNwaW4oKTtcbiAgICAgICAgfSwgdGhpcy5fbWluU3BpblRpbWUpO1xuICAgIH1cblxuICAgIHB1YmxpYyBzdG9wU3BpbihyZWVsczogbnVtYmVyW11bXSk6IHZvaWQge1xuICAgICAgICB0aGlzLl9zdG9wUmVlbHMgPSByZWVscztcbiAgICAgICAgdGhpcy5fdHJ5U3RvcFNwaW4oKTtcbiAgICB9XG5cbiAgICBwcm90ZWN0ZWQgb25SZWVsU3RvcHBlZChyZWVsOiBudW1iZXIpOiB2b2lkIHtcbiAgICAgICAgbGV0IGlzQWxsUmVlbHNTdG9wcGVkID0gdHJ1ZTtcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLl9yZWVsc0NvdW50OyBpKyspIHtcbiAgICAgICAgICAgIGlmICh0aGlzLmdldFJlZWxDb21wb25lbnQoaSkucmVlbFN0YXRlICE9PSBSZWVsU3RhdGUuSURMRSkge1xuICAgICAgICAgICAgICAgIGlzQWxsUmVlbHNTdG9wcGVkID0gZmFsc2U7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoaXNBbGxSZWVsc1N0b3BwZWQpIHtcbiAgICAgICAgICAgIHRoaXMubm9kZS5lbWl0KFJlZWxzRXZlbnQuUkVFTFNfU1RPUFBFRCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIF90cnlTdG9wU3BpbigpOiB2b2lkIHtcbiAgICAgICAgaWYgKHRoaXMuX2hhc01pblNwaW5UaW1lclBhc3NlZCkge1xuICAgICAgICAgICAgdGhpcy5fc3RvcFNwaW4oKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgX3N0b3BTcGluKCk6IHZvaWQge1xuICAgICAgICBsZXQgcmVlbFNwaW5BY3Rpb25zID0gW107XG5cbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLl9yZWVsc0NvdW50OyBpKyspIHtcbiAgICAgICAgICAgIGNvbnN0IGRhdGEgPSB7XG4gICAgICAgICAgICAgICAgcmVlbDogaSxcbiAgICAgICAgICAgICAgICBzeW1ib2xzOiB0aGlzLl9zdG9wUmVlbHNbaV1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJlZWxTcGluQWN0aW9ucy5wdXNoKGNjLmNhbGxGdW5jKHRoaXMuX3N0b3BTcGluUmVlbCwgdGhpcywgZGF0YSkpO1xuICAgICAgICAgICAgaWYgKGkgPCB0aGlzLl9yZWVsc0NvdW50IC0gMSkge1xuICAgICAgICAgICAgICAgIHJlZWxTcGluQWN0aW9ucy5wdXNoKGNjLmRlbGF5VGltZSgwLjMpKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBsZXQgc2VxdWVuY2UgPSBjYy5zZXF1ZW5jZShyZWVsU3BpbkFjdGlvbnMpO1xuXG4gICAgICAgIHRoaXMubm9kZS5ydW5BY3Rpb24oc2VxdWVuY2UpO1xuICAgIH1cblxuICAgIHByaXZhdGUgX3N0YXJ0U3BpblJlZWwodGFyZ2V0OiBhbnksIGRhdGE6IGFueSk6IHZvaWQge1xuICAgICAgICBjb25zdCByZWVsOm51bWJlciA9IGRhdGEgYXMgbnVtYmVyO1xuXG4gICAgICAgIHRoaXMuZ2V0UmVlbENvbXBvbmVudChyZWVsKS5zcGluKCk7XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBfc3RvcFNwaW5SZWVsKHRhcmdldDogYW55LCBkYXRhOiB7cmVlbDpudW1iZXIsIHN5bWJvbHM6IG51bWJlcltdfSk6IHZvaWQge1xuICAgICAgICB0aGlzLmdldFJlZWxDb21wb25lbnQoZGF0YS5yZWVsKS5zZXRSZXN1bHQoZGF0YS5zeW1ib2xzKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIF9nZXRSZWVsTm9kZShyZWVsOiBudW1iZXIpOiBjYy5Ob2RlIHtcbiAgICAgICAgcmV0dXJuIHRoaXMubm9kZS5nZXRDaGlsZEJ5TmFtZShgcmVlbF8ke3JlZWx9YCk7XG4gICAgfVxufVxuIl19
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/script/view/slot/reels/reel/symbol/ReelSymbol.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '27df0TCD+BCB7sawDuRo5rs', 'ReelSymbol');
// script/view/slot/ReelSymbol.ts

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
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var ReelSymbol = /** @class */ (function (_super) {
    __extends(ReelSymbol, _super);
    function ReelSymbol() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.symbolWidth = 0;
        _this.symbolHeight = 0;
        _this.spriteFramesArray = [];
        _this._symbolId = -1;
        return _this;
    }
    Object.defineProperty(ReelSymbol.prototype, "symbolId", {
        get: function () {
            return this._symbolId;
        },
        set: function (value) {
            this._symbolId = value;
            var sprite = this.getComponent(cc.Sprite);
            sprite.spriteFrame = this.spriteFramesArray[value];
        },
        enumerable: false,
        configurable: true
    });
    __decorate([
        property({
            type: cc.Integer,
            tooltip: 'Symbols width'
        })
    ], ReelSymbol.prototype, "symbolWidth", void 0);
    __decorate([
        property({
            type: cc.Integer,
            tooltip: 'Symbols height'
        })
    ], ReelSymbol.prototype, "symbolHeight", void 0);
    __decorate([
        property([cc.SpriteFrame])
    ], ReelSymbol.prototype, "spriteFramesArray", void 0);
    ReelSymbol = __decorate([
        ccclass
    ], ReelSymbol);
    return ReelSymbol;
}(cc.Component));
exports.default = ReelSymbol;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHQvdmlldy9zbG90L1JlZWxTeW1ib2wudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLG9CQUFvQjtBQUNwQiw0RUFBNEU7QUFDNUUsbUJBQW1CO0FBQ25CLHNGQUFzRjtBQUN0Riw4QkFBOEI7QUFDOUIsc0ZBQXNGOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFFaEYsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBd0MsOEJBQVk7SUFBcEQ7UUFBQSxxRUE0QkM7UUF2QkcsaUJBQVcsR0FBVyxDQUFDLENBQUM7UUFNeEIsa0JBQVksR0FBVyxDQUFDLENBQUM7UUFHekIsdUJBQWlCLEdBQXFCLEVBQUUsQ0FBQztRQUVqQyxlQUFTLEdBQVcsQ0FBQyxDQUFDLENBQUM7O0lBWW5DLENBQUM7SUFWRyxzQkFBVyxnQ0FBUTthQU9uQjtZQUNJLE9BQU8sSUFBSSxDQUFDLFNBQVMsQ0FBQztRQUMxQixDQUFDO2FBVEQsVUFBb0IsS0FBYTtZQUM3QixJQUFJLENBQUMsU0FBUyxHQUFHLEtBQUssQ0FBQztZQUV2QixJQUFJLE1BQU0sR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQztZQUMxQyxNQUFNLENBQUMsV0FBVyxHQUFHLElBQUksQ0FBQyxpQkFBaUIsQ0FBQyxLQUFLLENBQUMsQ0FBQztRQUN2RCxDQUFDOzs7T0FBQTtJQWxCRDtRQUpDLFFBQVEsQ0FBQztZQUNOLElBQUksRUFBRSxFQUFFLENBQUMsT0FBTztZQUNoQixPQUFPLEVBQUUsZUFBZTtTQUMzQixDQUFDO21EQUNzQjtJQU14QjtRQUpDLFFBQVEsQ0FBQztZQUNOLElBQUksRUFBRSxFQUFFLENBQUMsT0FBTztZQUNoQixPQUFPLEVBQUUsZ0JBQWdCO1NBQzVCLENBQUM7b0RBQ3VCO0lBR3pCO1FBREMsUUFBUSxDQUFDLENBQUMsRUFBRSxDQUFDLFdBQVcsQ0FBQyxDQUFDO3lEQUNjO0lBZHhCLFVBQVU7UUFEOUIsT0FBTztPQUNhLFVBQVUsQ0E0QjlCO0lBQUQsaUJBQUM7Q0E1QkQsQUE0QkMsQ0E1QnVDLEVBQUUsQ0FBQyxTQUFTLEdBNEJuRDtrQkE1Qm9CLFVBQVUiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvLyBMZWFybiBUeXBlU2NyaXB0OlxuLy8gIC0gaHR0cHM6Ly9kb2NzLmNvY29zLmNvbS9jcmVhdG9yLzIuNC9tYW51YWwvZW4vc2NyaXB0aW5nL3R5cGVzY3JpcHQuaHRtbFxuLy8gTGVhcm4gQXR0cmlidXRlOlxuLy8gIC0gaHR0cHM6Ly9kb2NzLmNvY29zLmNvbS9jcmVhdG9yLzIuNC9tYW51YWwvZW4vc2NyaXB0aW5nL3JlZmVyZW5jZS9hdHRyaWJ1dGVzLmh0bWxcbi8vIExlYXJuIGxpZmUtY3ljbGUgY2FsbGJhY2tzOlxuLy8gIC0gaHR0cHM6Ly9kb2NzLmNvY29zLmNvbS9jcmVhdG9yLzIuNC9tYW51YWwvZW4vc2NyaXB0aW5nL2xpZmUtY3ljbGUtY2FsbGJhY2tzLmh0bWxcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBSZWVsU3ltYm9sIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBAcHJvcGVydHkoe1xuICAgICAgICB0eXBlOiBjYy5JbnRlZ2VyLFxuICAgICAgICB0b29sdGlwOiAnU3ltYm9scyB3aWR0aCdcbiAgICB9KVxuICAgIHN5bWJvbFdpZHRoOiBudW1iZXIgPSAwO1xuXG4gICAgQHByb3BlcnR5KHtcbiAgICAgICAgdHlwZTogY2MuSW50ZWdlcixcbiAgICAgICAgdG9vbHRpcDogJ1N5bWJvbHMgaGVpZ2h0J1xuICAgIH0pXG4gICAgc3ltYm9sSGVpZ2h0OiBudW1iZXIgPSAwO1xuXG4gICAgQHByb3BlcnR5KFtjYy5TcHJpdGVGcmFtZV0pXG4gICAgc3ByaXRlRnJhbWVzQXJyYXk6IGNjLlNwcml0ZUZyYW1lW10gPSBbXTtcblxuICAgIHByaXZhdGUgX3N5bWJvbElkOiBudW1iZXIgPSAtMTtcblxuICAgIHB1YmxpYyBzZXQgc3ltYm9sSWQodmFsdWU6IG51bWJlcikge1xuICAgICAgICB0aGlzLl9zeW1ib2xJZCA9IHZhbHVlO1xuXG4gICAgICAgIGxldCBzcHJpdGUgPSB0aGlzLmdldENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICBzcHJpdGUuc3ByaXRlRnJhbWUgPSB0aGlzLnNwcml0ZUZyYW1lc0FycmF5W3ZhbHVlXTtcbiAgICB9XG5cbiAgICBwdWJsaWMgZ2V0IHN5bWJvbElkKCk6IG51bWJlciB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zeW1ib2xJZDtcbiAgICB9XG59XG4iXX0=
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/script/view/slot/reels/reel/Reel.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '09e66JmuzpE/7yTQ6a67/1V', 'Reel');
// script/view/slot/reels/reel/Reel.ts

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
var __spreadArrays = (this && this.__spreadArrays) || function () {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReelState = void 0;
var ReelSymbol_1 = require("./symbol/ReelSymbol");
var ReelEvent_1 = require("./events/ReelEvent");
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var ReelState;
(function (ReelState) {
    ReelState["IDLE"] = "IDLE";
    ReelState["START_BOUNCE_UP"] = "START_BOUNCE_UP";
    ReelState["START_BOUNCE_DOWN"] = "START_BOUNCE_DOWN";
    ReelState["SPINNING"] = "SPINNING";
    ReelState["STOPPING"] = "STOPPING";
    ReelState["STOP_BOUNCE_DOWN"] = "STOP_BOUNCE_DOWN";
    ReelState["STOP_BOUNCE_UP"] = "STOP_BOUNCE_UP";
})(ReelState = exports.ReelState || (exports.ReelState = {}));
var ReelMoveDirection;
(function (ReelMoveDirection) {
    ReelMoveDirection[ReelMoveDirection["UP"] = 1] = "UP";
    ReelMoveDirection[ReelMoveDirection["DOWN"] = -1] = "DOWN";
})(ReelMoveDirection || (ReelMoveDirection = {}));
var Reel = /** @class */ (function (_super) {
    __extends(Reel, _super);
    /**
     * Reels has
     * - _extraSymbolsCount symbols at the top of the reel
     * - symbolsCount
     * - and _extraSymbolsCount symbols at the bottom of the reel
     * In total symbolsCount + 2*_extraSymbolsCount symbols
     *
     * Moving reel down reflects in moving _reelStripPos left in the _reelStripCurrent array
     */
    function Reel() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.symbolsCount = 0;
        _this.symbolPrefab = null;
        _this._reelIndex = -1;
        _this._reelStateMoveConfigs = new Map();
        _this._symbolsContainerNode = null;
        _this._symbolsNodes = [];
        _this._symbolsContainerBaseY = -1;
        _this._reelStripOriginal = [];
        _this._reelStripCurrent = [];
        _this._reelStripTargetPos = -1;
        _this._reelContainerSymbols = [];
        _this._reelState = ReelState.IDLE;
        _this._reelSpeed = 0;
        _this._reelStateMoveConfig = null;
        return _this;
    }
    Reel.prototype.init = function (reelIndex, symbolIds, reelStrip) {
        this._reelIndex = reelIndex;
        // better to have this in external config
        this._viewConfig = {
            extraSymbolsCount: 2,
            symbol: {
                width: 0,
                height: 0
            }
        };
        this._initReelMoveConfigs();
        this._reelStripOriginal = reelStrip;
        this._reelStripCurrent = __spreadArrays(symbolIds, this._reelStripOriginal);
        this._reelStripPos = 0;
        this._fillReelContainerSymbols();
        this._initSymbolsContainerView();
        this._redrawSymbols();
        this._initSymbolViewConfig();
        this._initSymbolsContainerPosition();
    };
    Reel.prototype._initReelMoveConfigs = function () {
        var spinningMoveConfig = {
            direction: ReelMoveDirection.DOWN,
            speed: 2000,
            speedDelta: 1000,
        };
        var stopBounceDownConfig = {
            direction: ReelMoveDirection.DOWN,
            speed: 100,
            speedDelta: 3000,
        };
        var stopBounceUpConfig = {
            direction: ReelMoveDirection.UP,
            speed: 100,
            speedDelta: 3000,
        };
        this._reelStateMoveConfigs.set(ReelState.SPINNING, spinningMoveConfig);
        this._reelStateMoveConfigs.set(ReelState.STOP_BOUNCE_DOWN, stopBounceDownConfig);
        this._reelStateMoveConfigs.set(ReelState.STOP_BOUNCE_UP, stopBounceUpConfig);
    };
    Reel.prototype._initSymbolsContainerView = function () {
        this._symbolsContainerNode = new cc.Node("reel" + this._reelIndex + "SymbolsContainer");
        this._symbolsContainerNode.parent = this.node;
        var count = 2 * this._viewConfig.extraSymbolsCount + this.symbolsCount;
        for (var i = 0; i < count; i++) {
            var symbolNode = cc.instantiate(this.symbolPrefab);
            var symbolComponent = symbolNode.getComponent(ReelSymbol_1.default);
            symbolNode.x = symbolComponent.symbolWidth / 2;
            symbolNode.y = symbolComponent.symbolHeight / 2 + i * symbolComponent.symbolHeight;
            this._symbolsContainerNode.addChild(symbolNode);
            this._symbolsNodes[i] = symbolNode;
        }
    };
    Reel.prototype._initSymbolsContainerPosition = function () {
        this._symbolsContainerBaseY = -this._viewConfig.extraSymbolsCount * this._viewConfig.symbol.height;
        this._symbolsContainerNode.y = this._symbolsContainerBaseY;
    };
    Reel.prototype._initSymbolViewConfig = function () {
        var symbolComponent = this._symbolsNodes[0].getComponent(ReelSymbol_1.default);
        this._viewConfig.symbol.width = symbolComponent.symbolWidth;
        this._viewConfig.symbol.height = symbolComponent.symbolHeight;
    };
    /**
     * Get reel symbols
     * @param pos - is the index of symbol in reel from model. pos === 0 conrresponds to top symbol on reel.
     */
    Reel.prototype.getReelSymbol = function (pos) {
        return this._symbolsNodes[this._viewConfig.extraSymbolsCount + (this.symbolsCount - 1 - pos)];
    };
    Object.defineProperty(Reel.prototype, "reelState", {
        get: function () {
            return this._reelState;
        },
        enumerable: false,
        configurable: true
    });
    Reel.prototype.spin = function () {
        this._reelSpeed = 0;
        this._reelStripTargetPos = -1;
        this._reelChangeState(ReelState.SPINNING);
    };
    Reel.prototype.setResult = function (symbolIds) {
        this._reelStripCurrent = __spreadArrays(symbolIds, this._reelContainerSymbols);
        this._reelStripPos = this._reelStripCurrent.length - this._viewConfig.extraSymbolsCount - this.symbolsCount;
        this._reelStripTargetPos = 0;
        this._reelChangeState(ReelState.STOPPING);
    };
    Reel.prototype.update = function (dt) {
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
    };
    Reel.prototype._reelChangeState = function (to) {
        this._reelState = to;
        if (this._reelStateMoveConfigs.has(this._reelState)) {
            this._reelStateMoveConfig = this._reelStateMoveConfigs.get(this._reelState);
        }
    };
    Reel.prototype._onReelSpinning = function (dt) {
        this._moveReel(dt);
        var hasPassedSymbolHeight = false;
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
    };
    Reel.prototype._onStopBounceDown = function (dt) {
        this._moveReel(dt);
        var hasPassedSymbolHeight = this._symbolsContainerNode.y < this._symbolsContainerBaseY - 1.25 * this._viewConfig.symbol.height;
        if (hasPassedSymbolHeight) {
            this._reelChangeState(ReelState.STOP_BOUNCE_UP);
        }
    };
    Reel.prototype._onStopBounceUp = function (dt) {
        this._moveReel(dt);
        var hasPassedBaseY = this._symbolsContainerNode.y >= this._symbolsContainerBaseY;
        if (hasPassedBaseY) {
            this._symbolsContainerNode.y = this._symbolsContainerBaseY;
            this._reelChangeState(ReelState.IDLE);
            this.node.emit(ReelEvent_1.ReelEvent.REEL_STOPPED, this._reelIndex);
        }
    };
    Reel.prototype._moveReel = function (dt) {
        this._symbolsContainerNode.y += this._reelStateMoveConfig.direction * this._reelSpeed * dt;
        // Correct the reel speed
        if (this._reelSpeed < this._reelStateMoveConfig.speed) {
            this._reelSpeed += this._reelStateMoveConfig.speedDelta * dt;
        }
        else {
            this._reelSpeed -= this._reelStateMoveConfig.speedDelta * dt;
        }
    };
    Reel.prototype._redrawSymbols = function () {
        var count = 2 * this._viewConfig.extraSymbolsCount + this.symbolsCount;
        for (var i = 0; i < count; i++) {
            var symbolComponent = this._symbolsNodes[i].getComponent(ReelSymbol_1.default);
            symbolComponent.symbolId = this._reelContainerSymbols[count - 1 - i];
        }
    };
    Reel.prototype._fillReelContainerSymbols = function () {
        this._reelContainerSymbols = this._getReelContainerSymbols(this._reelStripPos, this._reelStripCurrent, this.symbolsCount, this._viewConfig.extraSymbolsCount);
    };
    Reel.prototype._getReelContainerSymbols = function (currentPos, strip, visibleSymbolsCount, extraSymbolsCount) {
        var correctIndex = function (index) {
            if (index < 0) {
                return index + strip.length;
            }
            if (index > strip.length - 1) {
                return index % strip.length;
            }
            return index;
        };
        var symbols = [];
        // top symbols
        for (var i = 0; i < extraSymbolsCount; i++) {
            var index = correctIndex(currentPos - (extraSymbolsCount - i));
            symbols.push(strip[index]);
        }
        // visible symbols
        for (var i = 0; i < visibleSymbolsCount; i++) {
            var index = correctIndex(currentPos + i);
            symbols.push(strip[index]);
        }
        // bottom symbols
        for (var i = 0; i < extraSymbolsCount; i++) {
            var index = correctIndex(currentPos + visibleSymbolsCount + i);
            symbols.push(strip[index]);
        }
        return symbols;
    };
    __decorate([
        property({
            type: cc.Integer,
            tooltip: 'Number of visible symbols on the reel'
        })
    ], Reel.prototype, "symbolsCount", void 0);
    __decorate([
        property(cc.Prefab)
    ], Reel.prototype, "symbolPrefab", void 0);
    Reel = __decorate([
        ccclass
        /**
         * Reels has
         * - _extraSymbolsCount symbols at the top of the reel
         * - symbolsCount
         * - and _extraSymbolsCount symbols at the bottom of the reel
         * In total symbolsCount + 2*_extraSymbolsCount symbols
         *
         * Moving reel down reflects in moving _reelStripPos left in the _reelStripCurrent array
         */
    ], Reel);
    return Reel;
}(cc.Component));
exports.default = Reel;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHQvdmlldy9zbG90L3JlZWxzL3JlZWwvUmVlbC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7O0FBQUEsb0JBQW9CO0FBQ3BCLDRFQUE0RTtBQUM1RSxtQkFBbUI7QUFDbkIsc0ZBQXNGO0FBQ3RGLDhCQUE4QjtBQUM5QixzRkFBc0Y7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBRXRGLGtEQUE2QztBQUM3QyxnREFBNkM7QUFFdkMsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFFMUMsSUFBWSxTQVFYO0FBUkQsV0FBWSxTQUFTO0lBQ2pCLDBCQUFZLENBQUE7SUFDWixnREFBbUMsQ0FBQTtJQUNuQyxvREFBdUMsQ0FBQTtJQUN2QyxrQ0FBcUIsQ0FBQTtJQUNyQixrQ0FBcUIsQ0FBQTtJQUNyQixrREFBcUMsQ0FBQTtJQUNyQyw4Q0FBaUMsQ0FBQTtBQUNyQyxDQUFDLEVBUlcsU0FBUyxHQUFULGlCQUFTLEtBQVQsaUJBQVMsUUFRcEI7QUFFRCxJQUFLLGlCQUdKO0FBSEQsV0FBSyxpQkFBaUI7SUFDbEIscURBQU0sQ0FBQTtJQUNOLDBEQUFTLENBQUE7QUFDYixDQUFDLEVBSEksaUJBQWlCLEtBQWpCLGlCQUFpQixRQUdyQjtBQTRCRDtJQUFrQyx3QkFBWTtJQVQ5Qzs7Ozs7Ozs7T0FRRztJQUNIO1FBQUEscUVBZ1FDO1FBMVBHLGtCQUFZLEdBQVcsQ0FBQyxDQUFDO1FBR3pCLGtCQUFZLEdBQWMsSUFBSSxDQUFDO1FBRXZCLGdCQUFVLEdBQVcsQ0FBQyxDQUFDLENBQUM7UUFHeEIsMkJBQXFCLEdBQXdDLElBQUksR0FBRyxFQUFFLENBQUM7UUFFdkUsMkJBQXFCLEdBQVksSUFBSSxDQUFDO1FBQ3RDLG1CQUFhLEdBQWMsRUFBRSxDQUFDO1FBQzlCLDRCQUFzQixHQUFXLENBQUMsQ0FBQyxDQUFDO1FBQ3BDLHdCQUFrQixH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Q0FBQyxFQUFFLENBQUMsTUFBTSxDQUFDOzhDQUNXO0lBVGQsSUFBSTtRQVZ4QixPQUFPO1FBQ1I7Ozs7Ozs7O1dBUUc7T0FDa0IsSUFBSSxDQWdReEI7SUFBRCxXQUFDO0NBaFFELEFBZ1FDLENBaFFpQyxFQUFFLENBQUMsU0FBUyxHQWdRN0M7a0JBaFFvQixJQUFJIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLy8gTGVhcm4gVHlwZVNjcmlwdDpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci8yLjQvbWFudWFsL2VuL3NjcmlwdGluZy90eXBlc2NyaXB0Lmh0bWxcbi8vIExlYXJuIEF0dHJpYnV0ZTpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci8yLjQvbWFudWFsL2VuL3NjcmlwdGluZy9yZWZlcmVuY2UvYXR0cmlidXRlcy5odG1sXG4vLyBMZWFybiBsaWZlLWN5Y2xlIGNhbGxiYWNrczpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci8yLjQvbWFudWFsL2VuL3NjcmlwdGluZy9saWZlLWN5Y2xlLWNhbGxiYWNrcy5odG1sXG5cbmltcG9ydCBSZWVsU3ltYm9sIGZyb20gXCIuL3N5bWJvbC9SZWVsU3ltYm9sXCI7XG5pbXBvcnQge1JlZWxFdmVudH0gZnJvbSBcIi4vZXZlbnRzL1JlZWxFdmVudFwiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuZXhwb3J0IGVudW0gUmVlbFN0YXRlIHtcbiAgICBJRExFPSAnSURMRScsXG4gICAgU1RBUlRfQk9VTkNFX1VQID0gJ1NUQVJUX0JPVU5DRV9VUCcsXG4gICAgU1RBUlRfQk9VTkNFX0RPV04gPSAnU1RBUlRfQk9VTkNFX0RPV04nLFxuICAgIFNQSU5OSU5HID0gJ1NQSU5OSU5HJyxcbiAgICBTVE9QUElORyA9ICdTVE9QUElORycsXG4gICAgU1RPUF9CT1VOQ0VfRE9XTiA9ICdTVE9QX0JPVU5DRV9ET1dOJyxcbiAgICBTVE9QX0JPVU5DRV9VUCA9ICdTVE9QX0JPVU5DRV9VUCdcbn1cblxuZW51bSBSZWVsTW92ZURpcmVjdGlvbiB7XG4gICAgVVAgPSAxLFxuICAgIERPV04gPSAtMVxufVxuXG5pbnRlcmZhY2UgUmVlbFN5bWJvbFZpZXdDb25maWcge1xuICAgIHdpZHRoOiBudW1iZXI7XG4gICAgaGVpZ2h0OiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBSZWVsVmlld0NvbmZpZyB7XG4gICAgZXh0cmFTeW1ib2xzQ291bnQ6IG51bWJlcjtcbiAgICBzeW1ib2w6IFJlZWxTeW1ib2xWaWV3Q29uZmlnO1xufVxuXG5pbnRlcmZhY2UgUmVlbFN0YXRlTW92ZUNvbmZpZyB7XG4gICAgZGlyZWN0aW9uOiBSZWVsTW92ZURpcmVjdGlvbixcbiAgICBzcGVlZDogbnVtYmVyLFxuICAgIHNwZWVkRGVsdGE6IG51bWJlclxufVxuXG5AY2NjbGFzc1xuLyoqXG4gKiBSZWVscyBoYXNcbiAqIC0gX2V4dHJhU3ltYm9sc0NvdW50IHN5bWJvbHMgYXQgdGhlIHRvcCBvZiB0aGUgcmVlbFxuICogLSBzeW1ib2xzQ291bnRcbiAqIC0gYW5kIF9leHRyYVN5bWJvbHNDb3VudCBzeW1ib2xzIGF0IHRoZSBib3R0b20gb2YgdGhlIHJlZWxcbiAqIEluIHRvdGFsIHN5bWJvbHNDb3VudCArIDIqX2V4dHJhU3ltYm9sc0NvdW50IHN5bWJvbHNcbiAqXG4gKiBNb3ZpbmcgcmVlbCBkb3duIHJlZmxlY3RzIGluIG1vdmluZyBfcmVlbFN0cmlwUG9zIGxlZnQgaW4gdGhlIF9yZWVsU3RyaXBDdXJyZW50IGFycmF5XG4gKi9cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJlZWwgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgQHByb3BlcnR5KHtcbiAgICAgICAgdHlwZTogY2MuSW50ZWdlcixcbiAgICAgICAgdG9vbHRpcDogJ051bWJlciBvZiB2aXNpYmxlIHN5bWJvbHMgb24gdGhlIHJlZWwnXG4gICAgfSlcbiAgICBzeW1ib2xzQ291bnQ6IG51bWJlciA9IDA7XG5cbiAgICBAcHJvcGVydHkoY2MuUHJlZmFiKVxuICAgIHN5bWJvbFByZWZhYjogY2MuUHJlZmFiID0gbnVsbDtcblxuICAgIHByaXZhdGUgX3JlZWxJbmRleDogbnVtYmVyID0gLTE7XG5cbiAgICBwcml2YXRlIF92aWV3Q29uZmlnOiBSZWVsVmlld0NvbmZpZztcbiAgICBwcml2YXRlIF9yZWVsU3RhdGVNb3ZlQ29uZmlnczogTWFwPFJlZWxTdGF0ZSwgUmVlbFN0YXRlTW92ZUNvbmZpZz4gPSBuZXcgTWFwKCk7XG5cbiAgICBwcml2YXRlIF9zeW1ib2xzQ29udGFpbmVyTm9kZTogY2MuTm9kZSA9IG51bGw7XG4gICAgcHJpdmF0ZSBfc3ltYm9sc05vZGVzOiBjYy5Ob2RlW10gPSBbXTtcbiAgICBwcml2YXRlIF9zeW1ib2xzQ29udGFpbmVyQmFzZVk6IG51bWJlciA9IC0xO1xuICAgIHByaXZhdGUgX3JlZWxTdHJpcE9yaWdpbmFsOiBudW1iZXJbXSA9IFtdO1xuICAgIHByaXZhdGUgX3JlZWxTdHJpcEN1cnJlbnQ6IG51bWJlcltdID0gW107XG4gICAgcHJpdmF0ZSBfcmVlbFN0cmlwUG9zOiBudW1iZXI7XG4gICAgcHJpdmF0ZSBfcmVlbFN0cmlwVGFyZ2V0UG9zOiBudW1iZXIgPSAtMTtcbiAgICBwcml2YXRlIF9yZWVsQ29udGFpbmVyU3ltYm9sczogbnVtYmVyW10gPSBbXTtcbiAgICBwcml2YXRlIF9yZWVsU3RhdGU6IFJlZWxTdGF0ZSA9IFJlZWxTdGF0ZS5JRExFO1xuICAgIHByaXZhdGUgX3JlZWxTcGVlZDogbnVtYmVyID0gMDtcbiAgICBwcml2YXRlIF9yZWVsU3RhdGVNb3ZlQ29uZmlnOiBSZWVsU3RhdGVNb3ZlQ29uZmlnID0gbnVsbDtcblxuICAgIHB1YmxpYyBpbml0KHJlZWxJbmRleDogbnVtYmVyLCBzeW1ib2xJZHM6IG51bWJlcltdLCByZWVsU3RyaXA6IG51bWJlcltdKTogdm9pZCB7XG4gICAgICAgIHRoaXMuX3JlZWxJbmRleCA9IHJlZWxJbmRleDtcblxuICAgICAgICAvLyBiZXR0ZXIgdG8gaGF2ZSB0aGlzIGluIGV4dGVybmFsIGNvbmZpZ1xuICAgICAgICB0aGlzLl92aWV3Q29uZmlnID0ge1xuICAgICAgICAgICAgZXh0cmFTeW1ib2xzQ291bnQ6IDIsXG4gICAgICAgICAgICBzeW1ib2w6IHtcbiAgICAgICAgICAgICAgICB3aWR0aDogMCxcbiAgICAgICAgICAgICAgICBoZWlnaHQ6IDBcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuX2luaXRSZWVsTW92ZUNvbmZpZ3MoKTtcblxuICAgICAgICB0aGlzLl9yZWVsU3RyaXBPcmlnaW5hbCA9IHJlZWxTdHJpcDtcbiAgICAgICAgdGhpcy5fcmVlbFN0cmlwQ3VycmVudCA9IFsuLi5zeW1ib2xJZHMsIC4uLnRoaXMuX3JlZWxTdHJpcE9yaWdpbmFsXTtcbiAgICAgICAgdGhpcy5fcmVlbFN0cmlwUG9zID0gMDtcbiAgICAgICAgdGhpcy5fZmlsbFJlZWxDb250YWluZXJTeW1ib2xzKCk7XG5cbiAgICAgICAgdGhpcy5faW5pdFN5bWJvbHNDb250YWluZXJWaWV3KCk7XG5cbiAgICAgICAgdGhpcy5fcmVkcmF3U3ltYm9scygpO1xuXG4gICAgICAgIHRoaXMuX2luaXRTeW1ib2xWaWV3Q29uZmlnKCk7XG5cbiAgICAgICAgdGhpcy5faW5pdFN5bWJvbHNDb250YWluZXJQb3NpdGlvbigpO1xuICAgIH1cblxuICAgIHByaXZhdGUgX2luaXRSZWVsTW92ZUNvbmZpZ3MoKTogdm9pZCB7XG4gICAgICAgIGNvbnN0IHNwaW5uaW5nTW92ZUNvbmZpZzogUmVlbFN0YXRlTW92ZUNvbmZpZyA9IHtcbiAgICAgICAgICAgIGRpcmVjdGlvbjogUmVlbE1vdmVEaXJlY3Rpb24uRE9XTixcbiAgICAgICAgICAgIHNwZWVkOiAyMDAwLFxuICAgICAgICAgICAgc3BlZWREZWx0YTogMTAwMCxcbiAgICAgICAgfTtcblxuICAgICAgICBjb25zdCBzdG9wQm91bmNlRG93bkNvbmZpZzogUmVlbFN0YXRlTW92ZUNvbmZpZyA9IHtcbiAgICAgICAgICAgIGRpcmVjdGlvbjogUmVlbE1vdmVEaXJlY3Rpb24uRE9XTixcbiAgICAgICAgICAgIHNwZWVkOiAxMDAsXG4gICAgICAgICAgICBzcGVlZERlbHRhOiAzMDAwLFxuICAgICAgICB9O1xuXG4gICAgICAgIGNvbnN0IHN0b3BCb3VuY2VVcENvbmZpZzogUmVlbFN0YXRlTW92ZUNvbmZpZyA9IHtcbiAgICAgICAgICAgIGRpcmVjdGlvbjogUmVlbE1vdmVEaXJlY3Rpb24uVVAsXG4gICAgICAgICAgICBzcGVlZDogMTAwLFxuICAgICAgICAgICAgc3BlZWREZWx0YTogMzAwMCxcbiAgICAgICAgfTtcblxuICAgICAgICB0aGlzLl9yZWVsU3RhdGVNb3ZlQ29uZmlncy5zZXQoUmVlbFN0YXRlLlNQSU5OSU5HLCBzcGlubmluZ01vdmVDb25maWcpO1xuICAgICAgICB0aGlzLl9yZWVsU3RhdGVNb3ZlQ29uZmlncy5zZXQoUmVlbFN0YXRlLlNUT1BfQk9VTkNFX0RPV04sIHN0b3BCb3VuY2VEb3duQ29uZmlnKTtcbiAgICAgICAgdGhpcy5fcmVlbFN0YXRlTW92ZUNvbmZpZ3Muc2V0KFJlZWxTdGF0ZS5TVE9QX0JPVU5DRV9VUCwgc3RvcEJvdW5jZVVwQ29uZmlnKTtcbiAgICB9XG5cbiAgICBwcml2YXRlIF9pbml0U3ltYm9sc0NvbnRhaW5lclZpZXcoKTogdm9pZCB7XG4gICAgICAgIHRoaXMuX3N5bWJvbHNDb250YWluZXJOb2RlID0gbmV3IGNjLk5vZGUoYHJlZWwke3RoaXMuX3JlZWxJbmRleH1TeW1ib2xzQ29udGFpbmVyYCk7XG4gICAgICAgIHRoaXMuX3N5bWJvbHNDb250YWluZXJOb2RlLnBhcmVudCA9IHRoaXMubm9kZTtcblxuICAgICAgICBjb25zdCBjb3VudCA9IDIgKiB0aGlzLl92aWV3Q29uZmlnLmV4dHJhU3ltYm9sc0NvdW50ICsgdGhpcy5zeW1ib2xzQ291bnQ7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgICAgICAgY29uc3Qgc3ltYm9sTm9kZSA9IGNjLmluc3RhbnRpYXRlKHRoaXMuc3ltYm9sUHJlZmFiKTtcbiAgICAgICAgICAgIGNvbnN0IHN5bWJvbENvbXBvbmVudCA9IHN5bWJvbE5vZGUuZ2V0Q29tcG9uZW50KFJlZWxTeW1ib2wpO1xuXG4gICAgICAgICAgICBzeW1ib2xOb2RlLnggPSBzeW1ib2xDb21wb25lbnQuc3ltYm9sV2lkdGggLyAyO1xuICAgICAgICAgICAgc3ltYm9sTm9kZS55ID0gc3ltYm9sQ29tcG9uZW50LnN5bWJvbEhlaWdodCAvIDIgKyBpICogc3ltYm9sQ29tcG9uZW50LnN5bWJvbEhlaWdodDtcblxuICAgICAgICAgICAgdGhpcy5fc3ltYm9sc0NvbnRhaW5lck5vZGUuYWRkQ2hpbGQoc3ltYm9sTm9kZSk7XG5cbiAgICAgICAgICAgIHRoaXMuX3N5bWJvbHNOb2Rlc1tpXSA9IHN5bWJvbE5vZGU7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIF9pbml0U3ltYm9sc0NvbnRhaW5lclBvc2l0aW9uKCk6IHZvaWQge1xuICAgICAgICB0aGlzLl9zeW1ib2xzQ29udGFpbmVyQmFzZVkgPSAtdGhpcy5fdmlld0NvbmZpZy5leHRyYVN5bWJvbHNDb3VudCAqIHRoaXMuX3ZpZXdDb25maWcuc3ltYm9sLmhlaWdodDtcbiAgICAgICAgdGhpcy5fc3ltYm9sc0NvbnRhaW5lck5vZGUueSA9IHRoaXMuX3N5bWJvbHNDb250YWluZXJCYXNlWTtcbiAgICB9XG5cbiAgICBwcml2YXRlIF9pbml0U3ltYm9sVmlld0NvbmZpZygpOiB2b2lkIHtcbiAgICAgICAgY29uc3Qgc3ltYm9sQ29tcG9uZW50ID0gdGhpcy5fc3ltYm9sc05vZGVzWzBdLmdldENvbXBvbmVudChSZWVsU3ltYm9sKTtcbiAgICAgICAgdGhpcy5fdmlld0NvbmZpZy5zeW1ib2wud2lkdGggPSBzeW1ib2xDb21wb25lbnQuc3ltYm9sV2lkdGg7XG4gICAgICAgIHRoaXMuX3ZpZXdDb25maWcuc3ltYm9sLmhlaWdodCA9IHN5bWJvbENvbXBvbmVudC5zeW1ib2xIZWlnaHQ7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogR2V0IHJlZWwgc3ltYm9sc1xuICAgICAqIEBwYXJhbSBwb3MgLSBpcyB0aGUgaW5kZXggb2Ygc3ltYm9sIGluIHJlZWwgZnJvbSBtb2RlbC4gcG9zID09PSAwIGNvbnJyZXNwb25kcyB0byB0b3Agc3ltYm9sIG9uIHJlZWwuXG4gICAgICovXG4gICAgcHVibGljIGdldFJlZWxTeW1ib2wocG9zOiBudW1iZXIpOiBjYy5Ob2RlIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3N5bWJvbHNOb2Rlc1t0aGlzLl92aWV3Q29uZmlnLmV4dHJhU3ltYm9sc0NvdW50ICsgKHRoaXMuc3ltYm9sc0NvdW50IC0gMSAtIHBvcyldO1xuICAgIH1cblxuICAgIHB1YmxpYyBnZXQgcmVlbFN0YXRlKCk6IFJlZWxTdGF0ZSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9yZWVsU3RhdGU7XG4gICAgfVxuXG4gICAgcHVibGljIHNwaW4oKTogdm9pZCB7XG4gICAgICAgIHRoaXMuX3JlZWxTcGVlZCA9IDA7XG4gICAgICAgIHRoaXMuX3JlZWxTdHJpcFRhcmdldFBvcyA9IC0xO1xuICAgICAgICB0aGlzLl9yZWVsQ2hhbmdlU3RhdGUoUmVlbFN0YXRlLlNQSU5OSU5HKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgc2V0UmVzdWx0KHN5bWJvbElkczogbnVtYmVyW10pOiB2b2lkIHtcbiAgICAgICAgdGhpcy5fcmVlbFN0cmlwQ3VycmVudCA9IFsuLi5zeW1ib2xJZHMsIC4uLnRoaXMuX3JlZWxDb250YWluZXJTeW1ib2xzXTtcbiAgICAgICAgdGhpcy5fcmVlbFN0cmlwUG9zID0gdGhpcy5fcmVlbFN0cmlwQ3VycmVudC5sZW5ndGggLSB0aGlzLl92aWV3Q29uZmlnLmV4dHJhU3ltYm9sc0NvdW50IC0gdGhpcy5zeW1ib2xzQ291bnQ7XG4gICAgICAgIHRoaXMuX3JlZWxTdHJpcFRhcmdldFBvcyA9IDA7XG5cbiAgICAgICAgdGhpcy5fcmVlbENoYW5nZVN0YXRlKFJlZWxTdGF0ZS5TVE9QUElORyk7XG4gICAgfVxuXG4gICAgcHVibGljIHVwZGF0ZSAoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgICAgICBzd2l0Y2ggKHRoaXMuX3JlZWxTdGF0ZSkge1xuICAgICAgICAgICAgY2FzZSBSZWVsU3RhdGUuU1BJTk5JTkc6XG4gICAgICAgICAgICBjYXNlIFJlZWxTdGF0ZS5TVE9QUElORzpcbiAgICAgICAgICAgICAgICB0aGlzLl9vblJlZWxTcGlubmluZyhkdCk7XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICBjYXNlIFJlZWxTdGF0ZS5TVE9QX0JPVU5DRV9ET1dOOlxuICAgICAgICAgICAgICAgIHRoaXMuX29uU3RvcEJvdW5jZURvd24oZHQpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgICAgY2FzZSBSZWVsU3RhdGUuU1RPUF9CT1VOQ0VfVVA6XG4gICAgICAgICAgICAgICAgdGhpcy5fb25TdG9wQm91bmNlVXAoZHQpO1xuICAgICAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBfcmVlbENoYW5nZVN0YXRlKHRvOiBSZWVsU3RhdGUpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5fcmVlbFN0YXRlID0gdG87XG5cbiAgICAgICAgaWYgKHRoaXMuX3JlZWxTdGF0ZU1vdmVDb25maWdzLmhhcyh0aGlzLl9yZWVsU3RhdGUpKSB7XG4gICAgICAgICAgICB0aGlzLl9yZWVsU3RhdGVNb3ZlQ29uZmlnID0gdGhpcy5fcmVlbFN0YXRlTW92ZUNvbmZpZ3MuZ2V0KHRoaXMuX3JlZWxTdGF0ZSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIF9vblJlZWxTcGlubmluZyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIHRoaXMuX21vdmVSZWVsKGR0KTtcblxuICAgICAgICBsZXQgaGFzUGFzc2VkU3ltYm9sSGVpZ2h0ID0gZmFsc2U7XG4gICAgICAgIGRvIHtcbiAgICAgICAgICAgIGhhc1Bhc3NlZFN5bWJvbEhlaWdodCA9IHRoaXMuX3N5bWJvbHNDb250YWluZXJOb2RlLnkgPCB0aGlzLl9zeW1ib2xzQ29udGFpbmVyQmFzZVkgLSB0aGlzLl92aWV3Q29uZmlnLnN5bWJvbC5oZWlnaHQ7XG4gICAgICAgICAgICBpZiAoaGFzUGFzc2VkU3ltYm9sSGVpZ2h0KSB7XG4gICAgICAgICAgICAgICAgdGhpcy5fc3ltYm9sc0NvbnRhaW5lck5vZGUueSArPSB0aGlzLl92aWV3Q29uZmlnLnN5bWJvbC5oZWlnaHQ7IC8vICp0aGlzLl9yZWVsU3RhdGVNb3ZlQ29uZmlnLmRpcmVjdGlvblxuICAgICAgICAgICAgICAgIHRoaXMuX3JlZWxTdHJpcFBvcy0tO1xuICAgICAgICAgICAgICAgIGlmICh0aGlzLl9yZWVsU3RyaXBQb3MgPT09IC0xKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuX3JlZWxTdHJpcFBvcyA9IHRoaXMuX3JlZWxTdHJpcEN1cnJlbnQubGVuZ3RoIC0gMTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgdGhpcy5fZmlsbFJlZWxDb250YWluZXJTeW1ib2xzKCk7XG4gICAgICAgICAgICAgICAgdGhpcy5fcmVkcmF3U3ltYm9scygpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IHdoaWxlIChoYXNQYXNzZWRTeW1ib2xIZWlnaHQpO1xuXG4gICAgICAgIGlmICh0aGlzLl9yZWVsU3RyaXBUYXJnZXRQb3MgIT09IC0xICYmIHRoaXMuX3JlZWxTdHJpcFBvcyA9PT0gdGhpcy5fcmVlbFN0cmlwVGFyZ2V0UG9zKSB7XG4gICAgICAgICAgICB0aGlzLl9yZWVsQ2hhbmdlU3RhdGUoUmVlbFN0YXRlLlNUT1BfQk9VTkNFX0RPV04pO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBfb25TdG9wQm91bmNlRG93bihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIHRoaXMuX21vdmVSZWVsKGR0KTtcblxuICAgICAgICBjb25zdCBoYXNQYXNzZWRTeW1ib2xIZWlnaHQgPSB0aGlzLl9zeW1ib2xzQ29udGFpbmVyTm9kZS55IDwgdGhpcy5fc3ltYm9sc0NvbnRhaW5lckJhc2VZIC0gMS4yNSAqIHRoaXMuX3ZpZXdDb25maWcuc3ltYm9sLmhlaWdodDtcblxuICAgICAgICBpZiAoaGFzUGFzc2VkU3ltYm9sSGVpZ2h0KSB7XG4gICAgICAgICAgICB0aGlzLl9yZWVsQ2hhbmdlU3RhdGUoUmVlbFN0YXRlLlNUT1BfQk9VTkNFX1VQKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByaXZhdGUgX29uU3RvcEJvdW5jZVVwKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5fbW92ZVJlZWwoZHQpO1xuXG4gICAgICAgIGNvbnN0IGhhc1Bhc3NlZEJhc2VZID0gdGhpcy5fc3ltYm9sc0NvbnRhaW5lck5vZGUueSA+PSB0aGlzLl9zeW1ib2xzQ29udGFpbmVyQmFzZVk7XG5cbiAgICAgICAgaWYgKGhhc1Bhc3NlZEJhc2VZKSB7XG4gICAgICAgICAgICB0aGlzLl9zeW1ib2xzQ29udGFpbmVyTm9kZS55ID0gdGhpcy5fc3ltYm9sc0NvbnRhaW5lckJhc2VZO1xuICAgICAgICAgICAgdGhpcy5fcmVlbENoYW5nZVN0YXRlKFJlZWxTdGF0ZS5JRExFKTtcbiAgICAgICAgICAgIHRoaXMubm9kZS5lbWl0KFJlZWxFdmVudC5SRUVMX1NUT1BQRUQsIHRoaXMuX3JlZWxJbmRleCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIF9tb3ZlUmVlbChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgICAgIHRoaXMuX3N5bWJvbHNDb250YWluZXJOb2RlLnkgKz0gdGhpcy5fcmVlbFN0YXRlTW92ZUNvbmZpZy5kaXJlY3Rpb24gKiB0aGlzLl9yZWVsU3BlZWQgKiBkdDtcblxuICAgICAgICAvLyBDb3JyZWN0IHRoZSByZWVsIHNwZWVkXG4gICAgICAgIGlmICh0aGlzLl9yZWVsU3BlZWQgPCB0aGlzLl9yZWVsU3RhdGVNb3ZlQ29uZmlnLnNwZWVkKSB7XG4gICAgICAgICAgICB0aGlzLl9yZWVsU3BlZWQgKz0gdGhpcy5fcmVlbFN0YXRlTW92ZUNvbmZpZy5zcGVlZERlbHRhICogZHQ7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLl9yZWVsU3BlZWQgLT0gdGhpcy5fcmVlbFN0YXRlTW92ZUNvbmZpZy5zcGVlZERlbHRhICogZHQ7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcml2YXRlIF9yZWRyYXdTeW1ib2xzKCk6IHZvaWQge1xuICAgICAgICBjb25zdCBjb3VudCA9IDIgKiB0aGlzLl92aWV3Q29uZmlnLmV4dHJhU3ltYm9sc0NvdW50ICsgdGhpcy5zeW1ib2xzQ291bnQ7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgICAgICAgY29uc3Qgc3ltYm9sQ29tcG9uZW50ID0gdGhpcy5fc3ltYm9sc05vZGVzW2ldLmdldENvbXBvbmVudChSZWVsU3ltYm9sKTtcbiAgICAgICAgICAgIHN5bWJvbENvbXBvbmVudC5zeW1ib2xJZCA9IHRoaXMuX3JlZWxDb250YWluZXJTeW1ib2xzW2NvdW50IC0gMSAtIGldO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcHJpdmF0ZSBfZmlsbFJlZWxDb250YWluZXJTeW1ib2xzKCk6IHZvaWQge1xuICAgICAgICB0aGlzLl9yZWVsQ29udGFpbmVyU3ltYm9scyA9IHRoaXMuX2dldFJlZWxDb250YWluZXJTeW1ib2xzKHRoaXMuX3JlZWxTdHJpcFBvcywgdGhpcy5fcmVlbFN0cmlwQ3VycmVudCwgdGhpcy5zeW1ib2xzQ291bnQsIHRoaXMuX3ZpZXdDb25maWcuZXh0cmFTeW1ib2xzQ291bnQpO1xuICAgIH1cblxuICAgIHByaXZhdGUgX2dldFJlZWxDb250YWluZXJTeW1ib2xzKGN1cnJlbnRQb3M6IG51bWJlciwgc3RyaXA6IG51bWJlcltdLCB2aXNpYmxlU3ltYm9sc0NvdW50OiBudW1iZXIsIGV4dHJhU3ltYm9sc0NvdW50OiBudW1iZXIpOiBudW1iZXJbXSB7XG4gICAgICAgIGNvbnN0IGNvcnJlY3RJbmRleCA9IChpbmRleDogbnVtYmVyKTogbnVtYmVyID0+IHtcbiAgICAgICAgICAgIGlmIChpbmRleCA8IDApIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gaW5kZXggKyBzdHJpcC5sZW5ndGg7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoaW5kZXggPiBzdHJpcC5sZW5ndGggLSAxKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGluZGV4ICUgc3RyaXAubGVuZ3RoO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIGluZGV4O1xuICAgICAgICB9O1xuXG4gICAgICAgIGNvbnN0IHN5bWJvbHMgPSBbXTtcbiAgICAgICAgLy8gdG9wIHN5bWJvbHNcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBleHRyYVN5bWJvbHNDb3VudDsgaSsrKSB7XG4gICAgICAgICAgICBsZXQgaW5kZXggPSBjb3JyZWN0SW5kZXgoY3VycmVudFBvcyAtIChleHRyYVN5bWJvbHNDb3VudCAtIGkpKTtcbiAgICAgICAgICAgIHN5bWJvbHMucHVzaChzdHJpcFtpbmRleF0pO1xuICAgICAgICB9XG4gICAgICAgIC8vIHZpc2libGUgc3ltYm9sc1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHZpc2libGVTeW1ib2xzQ291bnQ7IGkrKykge1xuICAgICAgICAgICAgbGV0IGluZGV4ID0gY29ycmVjdEluZGV4KGN1cnJlbnRQb3MgKyBpKTtcbiAgICAgICAgICAgIHN5bWJvbHMucHVzaChzdHJpcFtpbmRleF0pO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gYm90dG9tIHN5bWJvbHNcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBleHRyYVN5bWJvbHNDb3VudDsgaSsrKSB7XG4gICAgICAgICAgICBsZXQgaW5kZXggPSBjb3JyZWN0SW5kZXgoY3VycmVudFBvcyArIHZpc2libGVTeW1ib2xzQ291bnQgKyBpKTtcbiAgICAgICAgICAgIHN5bWJvbHMucHVzaChzdHJpcFtpbmRleF0pO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIHN5bWJvbHM7XG4gICAgfVxufVxuIl19
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/script/view/slot/reels/events/ReelsEvent.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '327c0sX8rZJUaKfQrzLIWZc', 'ReelsEvent');
// script/view/slot/ReelsEvent.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReelsEvent = void 0;
exports.ReelsEvent = {
    REELS_STOPPED: 'REELS_STOPPED'
};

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHQvdmlldy9zbG90L1JlZWxzRXZlbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQWEsUUFBQSxVQUFVLEdBQUc7SUFDdEIsYUFBYSxFQUFFLGVBQWU7Q0FDakMsQ0FBQSIsImZpbGUiOiIiLCJzb3VyY2VSb290IjoiLyIsInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBjb25zdCBSZWVsc0V2ZW50ID0ge1xuICAgIFJFRUxTX1NUT1BQRUQ6ICdSRUVMU19TVE9QUEVEJ1xufVxuIl19
//------QC-SOURCE-SPLIT------

                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/script/view/slot/reels/reel/events/ReelEvent.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, 'a31d1P6MUdDt7lO+louMuy3', 'ReelEvent');
// script/view/slot/ReelEvent.ts

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReelEvent = void 0;
exports.ReelEvent = {
    REEL_STOPPED: 'REEL_STOPPED'
};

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHQvdmlldy9zbG90L1JlZWxFdmVudC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBYSxRQUFBLFNBQVMsR0FBRztJQUNyQixZQUFZLEVBQUUsY0FBYztDQUMvQixDQUFBIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiZXhwb3J0IGNvbnN0IFJlZWxFdmVudCA9IHtcbiAgICBSRUVMX1NUT1BQRUQ6ICdSRUVMX1NUT1BQRUQnXG59XG4iXX0=
//------QC-SOURCE-SPLIT------
