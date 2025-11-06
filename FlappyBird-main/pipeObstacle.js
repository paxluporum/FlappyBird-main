//Uppercase p for the class name, lowercase for file name.
//This class draws the pipe obstacle on the screen.
export class PipeObstacle {

    x = 300;
    y = 150;
    height = 500;
    width = 100;
    canvas;
    pencil;
    speed = 10;
    gap = 50;

    //pipe parts
    topPipe;
    bottomPipe;

    constructor(canvas, pencil) {
        this.pencil = pencil;
        this.canvas = canvas;
    }

    draw() {
        //top pipe
        this.pencil.fillStyle = 'blue'; // Set the fill color
        this.pencil.fillRect(
            this.x, 
            this.y - this.height, 
            width, 
            this.height
        ); // x, y, w, h

        //bottom pipe
        this.pencil.fillStyle = 'violet'; // Set the fill color
        this.pencil.fillRect(
            this.x, 
            this.y + this.gap, 
            width,
            this.height); // x, y, w, h
    }

    move() {
        this.x -= this.speed;

        if(this.x < -this.width) {
            this.x = this.canvas.width;
        }
    }



}