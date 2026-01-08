

import Canvas from "./canvas.js";
import Point from "./point.js";


export default class Game
{
	private speed: number = 1;
	private canvas: Canvas;
	private clock: number = 0;
	private gates: Array<Point>;


	constructor()
	{
		this.canvas = new Canvas();
		this.gates = [];
	}


	tick()
	{
		this.clock += 1;

		this.canvas.clear();

		if(this.clock % 240 == 0)
		{
			let height = Math.floor(Math.random() * this.canvas.height)
			let point = new Point(this.canvas.width + 50, height);
			console.log(point.x, point.y);
			this.gates.push(point);
		}

		for(var index = 0; index < this.gates.length; index++)
		{
			this.gates[index] = this.gates[index].sub(this.speed);
			this.canvas.drawANDGate(this.gates[index]);
		}

		window.requestAnimationFrame(this.tick.bind(this));
	}
}
