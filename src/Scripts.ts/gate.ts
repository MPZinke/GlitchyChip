

import Point from "./point.js";


export enum GateType
{
	AND,
	OR,
}


export class Gate
{
	public readonly opening: number;
	public position: Point;
	public readonly type: GateType;


	constructor(opening: number, position: Point, type: GateType=GateType.AND)
	{
		this.opening = opening;
		this.position = position;
		this.type = type;
	}


	sub(decrement: number)
	{
		this.position = this.position.sub(decrement);
	}
}
