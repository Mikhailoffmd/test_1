
                (function() {
                    var nodeEnv = typeof require !== 'undefined' && typeof process !== 'undefined';
                    var __module = nodeEnv ? module : {exports:{}};
                    var __filename = 'preview-scripts/__qc_index__.js';
                    var __require = nodeEnv ? function (request) {
                        return cc.require(request);
                    } : function (request) {
                        return __quick_compile_project__.require(request, __filename);
                    };
                    function __define (exports, require, module) {
                        if (!nodeEnv) {__quick_compile_project__.registerModule(__filename, module);}
require('./assets/script/Game');
require('./assets/script/controller/WinPresentationManager');
require('./assets/script/model/GameModel');
require('./assets/script/service/GameService');
require('./assets/script/view/MainCanvas');
require('./assets/script/view/slot/reels/Reels');
require('./assets/script/view/slot/reels/events/ReelsEvent');
require('./assets/script/view/slot/reels/reel/Reel');
require('./assets/script/view/slot/reels/reel/events/ReelEvent');
require('./assets/script/view/slot/reels/reel/symbol/ReelSymbol');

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