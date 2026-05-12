"use strict";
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