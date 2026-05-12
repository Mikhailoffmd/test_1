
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