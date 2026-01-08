

import Point from "./point.js";


export default class Canvas
{
	private canvas: HTMLCanvasElement;
	private context: CanvasRenderingContext2D;
	public readonly width: number;
	public readonly height: number;


	constructor()
	{
		this.canvas = document.getElementById("canvas")! as HTMLCanvasElement;
		this.context = this.canvas.getContext('2d')!;
		this.canvas.width = window.innerWidth;
		this.canvas.height = window.innerHeight;
		this.width = this.canvas.width;
		this.height = this.canvas.height;
	}



	clear(): undefined
	{
		this.context.clearRect(0, 0, this.width, this.height);
	}


	drawANDGate(position: Point, scale=1): undefined
	{
		const radius = 50 * scale;

		this.context.beginPath();
		// FROM: https://www.w3schools.com/tags/canvas_arc.asp
		this.context.arc(position.x, position.y, radius, Math.PI, 0);

		this.context.moveTo(position.x+radius, position.y);
		this.context.lineTo(position.x+radius, position.y + (radius / 2));
		this.context.lineTo(position.x-radius, position.y + (radius / 2));
		this.context.lineTo(position.x-radius, position.y);

		this.context.stroke();
		this.context.closePath();
	}
}
