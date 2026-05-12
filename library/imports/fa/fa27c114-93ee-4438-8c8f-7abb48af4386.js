"use strict";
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