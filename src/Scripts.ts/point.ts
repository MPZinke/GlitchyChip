

export default class Point
{
	public readonly x: number;
	public readonly y: number;


	constructor(x: number, y: number)
	{
		this.x = x;
		this.y = y;
	}


	sub(decrement: number): Point
	{
		return new Point(this.x-decrement, this.y);
	}
}
