"use strict";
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