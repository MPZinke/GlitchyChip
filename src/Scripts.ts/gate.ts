

import Point from "./point.js";
import { GateType } from "./Types.d.js";


class Gate
{
	public readonly opening: number;
	public readonly position: Point;
	public readonly type: GateType;


	constructor(opening: number, position: Point, type: GateType=GateType.AND)
	{
		this.opening = opening;
		this.position = position;
		this.type = type;
	}
}
