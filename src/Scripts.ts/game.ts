

import Canvas from "./canvas.js";
import Point from "./point.js";
import { Gate, GateType } from "./gate.js";


export default class Game
{
	private speed: number = 1;
	private canvas: Canvas;
	private clock: number = 0;
	private gates: Array<Gate>;


	constructor()
	{
		this.canvas = new Canvas();
		this.gates = [];
	}


	tick()
	{
		// let gate: Gate = new Gate(
		// 	this.canvas.height * .25,
		// 	new Point(this.canvas.width / 2, this.canvas.height / 2),
		// 	GateType.AND
		// );
		// this.canvas.drawGate(gate);

		this.clock += 1;

		this.canvas.clear();

		if(this.clock % 240 == 0)
		{
			let height: number = Math.floor(Math.random() * (this.canvas.height * .6));
			let margin = (this.canvas.height * .1);
			let point = new Point(this.canvas.width + 50, height + margin);
			let type = (height & 1) == 0 ? GateType.AND : GateType.OR;
			this.gates.push(new Gate(this.canvas.height * .25, point, type));
		}

		for(var index = 0; index < this.gates.length; index++)
		{
			this.gates[index].sub(this.speed);
			this.canvas.drawGate(this.gates[index]);
		}

		window.requestAnimationFrame(this.tick.bind(this));
	}
}
