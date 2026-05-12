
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