"use strict";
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