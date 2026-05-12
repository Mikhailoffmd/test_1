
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