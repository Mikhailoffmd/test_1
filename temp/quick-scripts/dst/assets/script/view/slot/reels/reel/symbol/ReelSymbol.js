
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/assets/script/view/slot/reels/reel/symbol/ReelSymbol.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}"use strict";
cc._RF.push(module, '27df0TCD+BCB7sawDuRo5rs', 'ReelSymbol');
// script/view/slot/ReelSymbol.ts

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
var _a = cc._decorator, ccclass = _a.ccclass, property = _a.property;
var ReelSymbol = /** @class */ (function (_super) {
    __extends(ReelSymbol, _super);
    function ReelSymbol() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.symbolWidth = 0;
        _this.symbolHeight = 0;
        _this.spriteFramesArray = [];
        _this._symbolId = -1;
        return _this;
    }
    Object.defineProperty(ReelSymbol.prototype, "symbolId", {
        get: function () {
            return this._symbolId;
        },
        set: function (value) {
            this._symbolId = value;
            var sprite = this.getComponent(cc.Sprite);
            sprite.spriteFrame = this.spriteFramesArray[value];
        },
        enumerable: false,
        configurable: true
    });
    __decorate([
        property({
            type: cc.Integer,
            tooltip: 'Symbols width'
        })
    ], ReelSymbol.prototype, "symbolWidth", void 0);
    __decorate([
        property({
            type: cc.Integer,
            tooltip: 'Symbols height'
        })
    ], ReelSymbol.prototype, "symbolHeight", void 0);
    __decorate([
        property([cc.SpriteFrame])
    ], ReelSymbol.prototype, "spriteFramesArray", void 0);
    ReelSymbol = __decorate([
        ccclass
    ], ReelSymbol);
    return ReelSymbol;
}(cc.Component));
exports.default = ReelSymbol;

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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFzc2V0cy9zY3JpcHQvdmlldy9zbG90L1JlZWxTeW1ib2wudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7OztBQUFBLG9CQUFvQjtBQUNwQiw0RUFBNEU7QUFDNUUsbUJBQW1CO0FBQ25CLHNGQUFzRjtBQUN0Riw4QkFBOEI7QUFDOUIsc0ZBQXNGOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFFaEYsSUFBQSxLQUFzQixFQUFFLENBQUMsVUFBVSxFQUFsQyxPQUFPLGFBQUEsRUFBRSxRQUFRLGNBQWlCLENBQUM7QUFHMUM7SUFBd0MsOEJBQVk7SUFBcEQ7UUFBQSxxRUE0QkM7UUF2QkcsaUJBQVcsR0FBVyxDQUFDLENBQUM7UUFNeEIsa0JBQVksR0FBVyxDQUFDLENBQUM7UUFHekIsdUJBQWlCLEdBQXFCLEVBQUUsQ0FBQztRQUVqQyxlQUFTLEdBQVcsQ0FBQyxDQUFDLENBQUM7O0lBWW5DLENBQUM7SUFWRyxzQkFBVyxnQ0FBUTthQU9uQjtZQUNJLE9BQU8sSUFBSSxDQUFDLFNBQVMsQ0FBQztRQUMxQixDQUFDO2FBVEQsVUFBb0IsS0FBYTtZQUM3QixJQUFJLENBQUMsU0FBUyxHQUFHLEtBQUssQ0FBQztZQUV2QixJQUFJLE1BQU0sR0FBRyxJQUFJLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsQ0FBQztZQUMxQyxNQUFNLENBQUMsV0FBVyxHQUFHLElBQUksQ0FBQyxpQkFBaUIsQ0FBQyxLQUFLLENBQUMsQ0FBQztRQUN2RCxDQUFDOzs7T0FBQTtJQWxCRDtRQUpDLFFBQVEsQ0FBQztZQUNOLElBQUksRUFBRSxFQUFFLENBQUMsT0FBTztZQUNoQixPQUFPLEVBQUUsZUFBZTtTQUMzQixDQUFDO21EQUNzQjtJQU14QjtRQUpDLFFBQVEsQ0FBQztZQUNOLElBQUksRUFBRSxFQUFFLENBQUMsT0FBTztZQUNoQixPQUFPLEVBQUUsZ0JBQWdCO1NBQzVCLENBQUM7b0RBQ3VCO0lBR3pCO1FBREMsUUFBUSxDQUFDLENBQUMsRUFBRSxDQUFDLFdBQVcsQ0FBQyxDQUFDO3lEQUNjO0lBZHhCLFVBQVU7UUFEOUIsT0FBTztPQUNhLFVBQVUsQ0E0QjlCO0lBQUQsaUJBQUM7Q0E1QkQsQUE0QkMsQ0E1QnVDLEVBQUUsQ0FBQyxTQUFTLEdBNEJuRDtrQkE1Qm9CLFVBQVUiLCJmaWxlIjoiIiwic291cmNlUm9vdCI6Ii8iLCJzb3VyY2VzQ29udGVudCI6WyIvLyBMZWFybiBUeXBlU2NyaXB0OlxuLy8gIC0gaHR0cHM6Ly9kb2NzLmNvY29zLmNvbS9jcmVhdG9yLzIuNC9tYW51YWwvZW4vc2NyaXB0aW5nL3R5cGVzY3JpcHQuaHRtbFxuLy8gTGVhcm4gQXR0cmlidXRlOlxuLy8gIC0gaHR0cHM6Ly9kb2NzLmNvY29zLmNvbS9jcmVhdG9yLzIuNC9tYW51YWwvZW4vc2NyaXB0aW5nL3JlZmVyZW5jZS9hdHRyaWJ1dGVzLmh0bWxcbi8vIExlYXJuIGxpZmUtY3ljbGUgY2FsbGJhY2tzOlxuLy8gIC0gaHR0cHM6Ly9kb2NzLmNvY29zLmNvbS9jcmVhdG9yLzIuNC9tYW51YWwvZW4vc2NyaXB0aW5nL2xpZmUtY3ljbGUtY2FsbGJhY2tzLmh0bWxcblxuY29uc3Qge2NjY2xhc3MsIHByb3BlcnR5fSA9IGNjLl9kZWNvcmF0b3I7XG5cbkBjY2NsYXNzXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBSZWVsU3ltYm9sIGV4dGVuZHMgY2MuQ29tcG9uZW50IHtcbiAgICBAcHJvcGVydHkoe1xuICAgICAgICB0eXBlOiBjYy5JbnRlZ2VyLFxuICAgICAgICB0b29sdGlwOiAnU3ltYm9scyB3aWR0aCdcbiAgICB9KVxuICAgIHN5bWJvbFdpZHRoOiBudW1iZXIgPSAwO1xuXG4gICAgQHByb3BlcnR5KHtcbiAgICAgICAgdHlwZTogY2MuSW50ZWdlcixcbiAgICAgICAgdG9vbHRpcDogJ1N5bWJvbHMgaGVpZ2h0J1xuICAgIH0pXG4gICAgc3ltYm9sSGVpZ2h0OiBudW1iZXIgPSAwO1xuXG4gICAgQHByb3BlcnR5KFtjYy5TcHJpdGVGcmFtZV0pXG4gICAgc3ByaXRlRnJhbWVzQXJyYXk6IGNjLlNwcml0ZUZyYW1lW10gPSBbXTtcblxuICAgIHByaXZhdGUgX3N5bWJvbElkOiBudW1iZXIgPSAtMTtcblxuICAgIHB1YmxpYyBzZXQgc3ltYm9sSWQodmFsdWU6IG51bWJlcikge1xuICAgICAgICB0aGlzLl9zeW1ib2xJZCA9IHZhbHVlO1xuXG4gICAgICAgIGxldCBzcHJpdGUgPSB0aGlzLmdldENvbXBvbmVudChjYy5TcHJpdGUpO1xuICAgICAgICBzcHJpdGUuc3ByaXRlRnJhbWUgPSB0aGlzLnNwcml0ZUZyYW1lc0FycmF5W3ZhbHVlXTtcbiAgICB9XG5cbiAgICBwdWJsaWMgZ2V0IHN5bWJvbElkKCk6IG51bWJlciB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zeW1ib2xJZDtcbiAgICB9XG59XG4iXX0=