"use strict";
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