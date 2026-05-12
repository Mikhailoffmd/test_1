"use strict";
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