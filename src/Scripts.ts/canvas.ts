

import { Gate, GateType, } from "./gate.js";
import Point from "./point.js";


enum Direction
{
	UP=-1,
	DOWN=1,
}


export default class Canvas
{
	private canvas: HTMLCanvasElement;
	private context: CanvasRenderingContext2D;
	public readonly width: number;
	public readonly height: number;
	public readonly radius: number;


	constructor()
	{
		this.canvas = document.getElementById("canvas")! as HTMLCanvasElement;
		this.context = this.canvas.getContext('2d')!;
		this.canvas.width = window.innerWidth;
		this.canvas.height = window.innerHeight;
		this.width = this.canvas.width;
		this.height = this.canvas.height;
		this.radius = 0.065 * this.height;
	}



	clear(): undefined
	{
		this.context.clearRect(0, 0, this.width, this.height);
	}


	drawGate(gate: Gate): undefined
	{
		let callback: ((position: Point, direction?: Direction) => undefined)|null = null;
		switch(gate.type)
		{
			case(GateType.AND):
			{
				callback = this.drawANDGate
				break;
			}
			case(GateType.OR):
			{
				callback = this.drawORGate
				break;
			}
		}
		const half_opening = gate.opening / 2;
		callback.bind(this)(new Point(gate.position.x, gate.position.y - half_opening), Direction.DOWN);
		callback.bind(this)(new Point(gate.position.x, gate.position.y + half_opening), Direction.UP);
	}


	drawORGates(position: Point): undefined
	{
		this.drawORGate(new Point(position.x, position.y - (2 * this.radius)), Direction.DOWN);
		this.drawORGate(new Point(position.x, position.y + (2 * this.radius)), Direction.UP);
	}


	drawORGate(position: Point, direction: Direction=Direction.DOWN): undefined
	{
		const half_radius = this.radius >> 1;
		const quarter_radius = this.radius >> 2;
		const three_quarter_radius = half_radius + quarter_radius;

		this.context.beginPath();
		const start = new Point(position.x - this.radius, position.y - (direction * this.radius));
		const left_cp1 = new Point(start.x, position.y);
		const left_cp2 = new Point(position.x - half_radius, position.y + (direction * three_quarter_radius));
		const left_end = new Point(position.x, position.y + (direction * this.radius));
		this.context.moveTo(start.x, start.y);
		// FROM: https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/bezierCurveTo
		this.context.bezierCurveTo(left_cp1.x, left_cp1.y, left_cp2.x, left_cp2.y, left_end.x, left_end.y);

		const right_end = new Point(position.x + this.radius, position.y - (direction * this.radius));
		const right_cp1 = new Point(position.x + half_radius, position.y + (direction * three_quarter_radius));
		const right_cp2 = new Point(right_end.x, position.y);
		this.context.bezierCurveTo(right_cp1.x, right_cp1.y, right_cp2.x, right_cp2.y, right_end.x, right_end.y);
		this.context.stroke();

		this.context.beginPath();
		this.context.moveTo(start.x, start.y);
		const bottom_cp1 = new Point(position.x - three_quarter_radius, position.y - (direction * quarter_radius));
		const bottom_cp2 = new Point(position.x + three_quarter_radius, position.y - (direction * quarter_radius));
		this.context.bezierCurveTo(bottom_cp1.x, bottom_cp1.y, bottom_cp2.x, bottom_cp2.y, right_end.x, right_end.y);
		this.context.stroke();
	}


	drawANDGates(position: Point): undefined
	{
		this.drawANDGate(new Point(position.x, position.y - (2 * this.radius)), Direction.DOWN);
		this.drawANDGate(new Point(position.x, position.y + (2 * this.radius)), Direction.UP);
	}


	drawANDGate(position: Point, direction: Direction=Direction.DOWN): undefined
	{
		const half_radius = this.radius >> 1;
		this.context.beginPath();
		// FROM: https://www.w3schools.com/tags/canvas_arc.asp
		this.context.arc(
			position.x,
			position.y,
			this.radius,
			direction == Direction.DOWN ? 0 : Math.PI,
			direction == Direction.DOWN ? Math.PI : 0,
		);

		this.context.moveTo(position.x + this.radius, position.y);
		this.context.lineTo(position.x + this.radius, position.y - (direction * this.radius));
		this.context.lineTo(position.x - this.radius, position.y - (direction * this.radius));
		this.context.lineTo(position.x - this.radius, position.y);
		this.context.stroke();
		this.context.closePath();

		this.context.beginPath();
		this.context.moveTo(position.x - half_radius, position.y - (direction * this.radius));
		this.context.lineTo(position.x - half_radius, direction == Direction.DOWN ? 0 : this.height);
		this.context.stroke();
		this.context.closePath();

		this.context.beginPath();
		this.context.moveTo(position.x + half_radius, position.y - (direction * this.radius));
		this.context.lineTo(position.x + half_radius, direction == Direction.DOWN ? 0 : this.height);
		this.context.stroke();
		this.context.closePath();
	}
}
