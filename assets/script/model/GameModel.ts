import {SpinResponse} from "../service/GameService";

export class GameModel {
    private _reelsCount: number;
    private _reelHeight: number;
    private _reels: number[][];
    private _reelStrips: number[][];
    private _spinResponse: SpinResponse;
    private _balance: number;
    private _previousBalance: number;
    private _totalBet: number;

    public constructor() {
    }

    public get reelsCount(): number {
        return this._reelsCount;
    }

    public set reelsCount(value: number) {
        this._reelsCount = value;
    }

    public get reelHeight(): number {
        return this._reelHeight;
    }

    public set reelHeight(value: number) {
        this._reelHeight = value;
    }

    public get reels(): number[][] {
        return this._reels;
    }

    public set reels(value: number[][])  {
        this._reels = value;
    }

    public get balance(): number {
        return this._balance;
    }

    public set balance(value: number) {
        this._balance = value;
    }

    public get spinResponse(): SpinResponse {
        return this._spinResponse;
    }

    public set spinResponse(value: SpinResponse) {
        this._spinResponse = value;
    }

    public get totalBet(): number {
        return this._totalBet;
    }

    public set totalBet(value: number) {
        this._totalBet = value;
    }

    public get reelStrips(): number[][] {
        return this._reelStrips;
    }

    public set reelStrips(value: number[][]) {
        this._reelStrips = value;
    }

    public get previousBalance(): number {
        return this._previousBalance;
    }

    public set previousBalance(value: number) {
        this._previousBalance = value;
    }
}
