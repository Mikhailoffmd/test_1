
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/script/view/MainCanvas.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHQvdmlldy9NYWluQ2FudmFzLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQSxvQkFBb0I7QUFDcEIsNEVBQTRFO0FBQzVFLG1CQUFtQjtBQUNuQixzRkFBc0Y7QUFDdEYsOEJBQThCO0FBQzlCLHNGQUFzRjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBR3RGLDRDQUF1QztBQUVqQyxJQUFBLEtBQXNCLEVBQUUsQ0FBQyxVQUFVLEVBQWxDLE9BQU8sYUFBQSxFQUFFLFFBQVEsY0FBaUIsQ0FBQztBQUcxQztJQUF3Qyw4QkFBWTtJQUFwRDtRQUFBLHFFQWtGQztRQS9FRyxXQUFLLEdBQVksSUFBSSxDQUFDO1FBR3RCLGNBQVEsR0FBYSxJQUFJLENBQUM7UUFHMUIsY0FBUSxHQUFhLElBQUksQ0FBQztRQUcxQixrQkFBWSxHQUFhLElBQUksQ0FBQztRQUc5QixzQkFBZ0IsR0FBYSxJQUFJLENBQUM7UUFHbEMsZ0JBQVUsR0FBYyxJQUFJLENBQUM7O0lBZ0VqQyxDQUFDO0lBOURVLHlCQUFJLEdBQVgsVUFBYSxLQUFnQjtRQUN6QixJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQyxLQUFLLENBQUMsVUFBVSxDQUFDLENBQUM7UUFDM0MsSUFBSSxDQUFDLFNBQVMsQ0FBQyxLQUFLLENBQUMsUUFBUSxDQUFDLENBQUM7SUFDbkMsQ0FBQztJQUVELHNCQUFXLHNDQUFjO2FBQXpCO1lBQ0ksT0FBTyxJQUFJLENBQUMsS0FBSyxDQUFDLFlBQVksQ0FBQyxlQUFLLENBQUMsQ0FBQztRQUMxQyxDQUFDOzs7T0FBQTtJQUVNLGtDQUFhLEdBQXBCLFVBQXFCLE9BQWdCO1FBQ2pDLElBQUksQ0FBQyxRQUFRLENBQUMsSUFBSSxDQUFDLE1BQU0sR0FBRyxPQUFPLENBQUM7SUFDeEMsQ0FBQztJQUVNLHFDQUFnQixHQUF2QjtRQUFBLGlCQWVDO1FBZEcsSUFBTSxPQUFPLEdBQVUsd0JBQXdCLENBQUM7UUFFaEQsSUFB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QURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsSUFBSSxDQUFDOzZDQUNJO0lBR3RCO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUM7Z0RBQ087SUFHMUI7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLEtBQUssQ0FBQztnREFDTztJQUcxQjtRQURDLFFBQVEsQ0FBQyxFQUFFLENBQUMsS0FBSyxDQUFDO29EQUNXO0lBRzlCO1FBREMsUUFBUSxDQUFDLEVBQUUsQ0FBQyxLQUFLLENBQUM7d0RBQ2U7SUFHbEM7UUFEQyxRQUFRLENBQUMsRUFBRSxDQUFDLE1BQU0sQ0FBQztrREFDUztJQWxCWixVQUFVO1FBRDlCLE9BQU87T0FDYSxVQUFVLENBa0Y5QjtJQUFELGlCQUFDO0NBbEZELEFBa0ZDLENBbEZ1QyxFQUFFLENBQUMsU0FBUyxHQWtGbkQ7a0JBbEZvQixVQUFVIiwiZmlsZSI6IiIsInNvdXJjZVJvb3QiOiIvIiwic291cmNlc0NvbnRlbnQiOlsiLy8gTGVhcm4gVHlwZVNjcmlwdDpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci8yLjQvbWFudWFsL2VuL3NjcmlwdGluZy90eXBlc2NyaXB0Lmh0bWxcbi8vIExlYXJuIEF0dHJpYnV0ZTpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci8yLjQvbWFudWFsL2VuL3NjcmlwdGluZy9yZWZlcmVuY2UvYXR0cmlidXRlcy5odG1sXG4vLyBMZWFybiBsaWZlLWN5Y2xlIGNhbGxiYWNrczpcbi8vICAtIGh0dHBzOi8vZG9jcy5jb2Nvcy5jb20vY3JlYXRvci8yLjQvbWFudWFsL2VuL3NjcmlwdGluZy9saWZlLWN5Y2xlLWNhbGxiYWNrcy5odG1sXG5cbmltcG9ydCB7R2FtZU1vZGVsfSBmcm9tIFwiLi4vbW9kZWwvR2FtZU1vZGVsXCI7XG5pbXBvcnQgUmVlbHMgZnJvbSBcIi4vc2xvdC9yZWVscy9SZWVsc1wiO1xuXG5jb25zdCB7Y2NjbGFzcywgcHJvcGVydHl9ID0gY2MuX2RlY29yYXRvcjtcblxuQGNjY2xhc3NcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE1haW5DYW52YXMgZXh0ZW5kcyBjYy5Db21wb25lbnQge1xuXG4gICAgQHByb3BlcnR5KGNjLk5vZGUpXG4gICAgcmVlbHM6IGNjLk5vZGUgPSBudWxsO1xuXG4gICAgQHByb3BlcnR5KGNjLkxhYmVsKVxuICAgIHdpbkxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuTGFiZWwpXG4gICAgYmV0TGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgICBiYWxhbmNlTGFiZWw6IGNjLkxhYmVsID0gbnVsbDtcblxuICAgIEBwcm9wZXJ0eShjYy5MYWJlbClcbiAgICBpbmZvTWVzc2FnZUxhYmVsOiBjYy5MYWJlbCA9IG51bGw7XG5cbiAgICBAcHJvcGVydHkoY2MuQnV0dG9uKVxuICAgIHNwaW5CdXR0b246IGNjLkJ1dHRvbiA9IG51bGw7XG5cbiAgICBwdWJsaWMgaW5pdCAobW9kZWw6IEdhbWVNb2RlbCkge1xuICAgICAgICB0aGlzLnJlZWxzQ29tcG9uZW50LmluaXQobW9kZWwucmVlbHNDb3VudCk7XG4gICAgICAgIHRoaXMudXBkYXRlQmV0KG1vZGVsLnRvdGFsQmV0KTtcbiAgICB9XG5cbiAgICBwdWJsaWMgZ2V0IHJlZWxzQ29tcG9uZW50KCk6IFJlZWxzIHtcbiAgICAgICAgcmV0dXJuIHRoaXMucmVlbHMuZ2V0Q29tcG9uZW50KFJlZWxzKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgc2V0V2luVmlzaWJsZSh2aXNpYmxlOiBib29sZWFuKTogdm9pZCB7XG4gICAgICAgIHRoaXMud2luTGFiZWwubm9kZS5hY3RpdmUgPSB2aXNpYmxlO1xuICAgIH1cblxuICAgIHB1YmxpYyBzaG93SW50cm9NZXNzYWdlKCk6IHZvaWQge1xuICAgICAgICBjb25zdCBtZXNzYWdlOnN0cmluZyA9ICdXRUxDT01FIEFORCBHT09EIExVQ0shJztcblxuICAgICAgICBjb25zdCBteU9iaiA9IHtsZW46IDB9O1xuICAgICAgICBjb25zdCBwcm9ncmVzcyA9IChzdGFydCwgZW5kLCBjdXJyZW50LCByYXRpbykgPT4ge1xuICAgICAgICAgICAgY29uc3QgY3VyTGVuID0gTWF0aC5yb3VuZChjdXJyZW50KTtcbiAgICAgICAgICAgIHRoaXMuaW5mb01lc3NhZ2VMYWJlbC5zdHJpbmcgPSBtZXNzYWdlLnN1YnN0cmluZygwLCBjdXJMZW4pO1xuICAgICAgICAgICAgcmV0dXJuIHN0YXJ0ICsgKGVuZCAtIHN0YXJ0KSAqIHJhdGlvO1xuICAgICAgICB9O1xuXG4gICAgICAgIGNjLnR3ZWVuKG15T2JqKVxuICAgICAgICAgICAgLnRvKDIsIHsgbGVuOiBtZXNzYWdlLmxlbmd0aCB9LCB7IHByb2dyZXNzIH0gKVxuICAgICAgICAgICAgLmRlbGF5KDIpXG4gICAgICAgICAgICAudG8oMiwgeyBsZW46IDAgfSwgeyBwcm9ncmVzcyB9IClcbiAgICAgICAgICAgIC5zdGFydCgpO1xuICAgIH1cblxuICAgIHB1YmxpYyB1cGRhdGVXaW4od2luOiBudW1iZXIpOnZvaWQge1xuICAgICAgICBjb25zdCBteU9iaiA9IHtjb3VudDogMH07XG5cbiAgICAgICAgY2MudHdlZW4obXlPYmopXG4gICAgICAgICAgICAudG8oMiwgeyBjb3VudDogd2luIH0sIHsgcHJvZ3Jlc3M6IChzdGFydCwgZW5kLCBjdXJyZW50LCByYXRpbykgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0IHdpblZhbHVlID0gTWF0aC5yb3VuZChjdXJyZW50KS50b1N0cmluZygpO1xuICAgICAgICAgICAgICAgIHRoaXMud2luTGFiZWwuc3RyaW5nID0gYFdJTjogJCR7d2luVmFsdWV9YDtcbiAgICAgICAgICAgICAgICByZXR1cm4gc3RhcnQgKyAoZW5kIC0gc3RhcnQpICogcmF0aW87XG4gICAgICAgICAgICAgICAgfX0pXG4gICAgICAgICAgICAuc3RhcnQoKTtcbiAgICB9XG5cbiAgICBwdWJsaWMgdXBkYXRlQmFsYW5jZSh0bzogbnVtYmVyLCBmcm9tOiBudW1iZXIgPSAwLCBhbmltYXRlOiBib29sZWFuID0gZmFsc2UpOnZvaWQge1xuICAgICAgICBpZiAoIWFuaW1hdGUpIHtcbiAgICAgICAgICAgIHRoaXMuYmFsYW5jZUxhYmVsLnN0cmluZyA9IGBCQUxBTkNFICQke3RvfWA7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjb25zdCBteU9iaiA9IHtjb3VudDogZnJvbX07XG5cbiAgICAgICAgICAgIGNjLnR3ZWVuKG15T2JqKVxuICAgICAgICAgICAgICAgIC50bygyLCB7IGNvdW50OiB0byB9LCB7IHByb2dyZXNzOiAoc3RhcnQsIGVuZCwgY3VycmVudCwgcmF0aW8pID0+IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGJhbGFuY2VWYWx1ZSA9IE1hdGgucm91bmQoY3VycmVudCkudG9TdHJpbmcoKTs7XG4gICAgICAgICAgICAgICAgICAgICAgICB0aGlzLmJhbGFuY2VMYWJlbC5zdHJpbmcgPSBgQkFMQU5DRSAkJHtiYWxhbmNlVmFsdWV9YDtcbiAgICAgICAgICAgICAgICAgICAgICAgIHJldHVybiBzdGFydCArIChlbmQgLSBzdGFydCkgKiByYXRpbztcbiAgICAgICAgICAgICAgICAgICAgfX0pXG4gICAgICAgICAgICAgICAgLnN0YXJ0KCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwdWJsaWMgdXBkYXRlQmV0KHZhbHVlOiBudW1iZXIpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5iZXRMYWJlbC5zdHJpbmcgPSBgQkVUICQke3ZhbHVlfWA7XG4gICAgfVxuXG59XG4iXX0=