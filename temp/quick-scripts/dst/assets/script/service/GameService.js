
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