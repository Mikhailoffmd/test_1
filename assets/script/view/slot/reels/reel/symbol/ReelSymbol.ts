// Learn TypeScript:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/2.4/manual/en/scripting/life-cycle-callbacks.html

const {ccclass, property} = cc._decorator;

@ccclass
export default class ReelSymbol extends cc.Component {
    @property({
        type: cc.Integer,
        tooltip: 'Symbols width'
    })
    symbolWidth: number = 0;

    @property({
        type: cc.Integer,
        tooltip: 'Symbols height'
    })
    symbolHeight: number = 0;

    @property([cc.SpriteFrame])
    spriteFramesArray: cc.SpriteFrame[] = [];

    private _symbolId: number = -1;

    public set symbolId(value: number) {
        this._symbolId = value;

        let sprite = this.getComponent(cc.Sprite);
        sprite.spriteFrame = this.spriteFramesArray[value];
    }

    public get symbolId(): number {
        return this._symbolId;
    }
}
