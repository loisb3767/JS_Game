class Sprite{
    constructor({position, velocity, image, frames = { max : 1}}){
        this.position = position
        this.image = image
        this.frames = {...frames, val : 0, elapsed: 0}

        this.image.onload = () => {
            this.width = this.image.width / this.frames.max
            this.height = this.image.height
        }
        
    }

    draw(){
        c.drawImage(
            this.image,
            this.frames.val * this.width,
            0,
            this.image.width / this.frames.max, // -> largeur perso
            this.image.height, // -> hauteur perso
            this.position.x + 275, // -> position en x écran
            this.position.y - 130, // -> position en y écran
            this.image.width / this.frames.max , // -> largeur perso
            this.image.height // -> hauteur perso
        )

        if(this.frames.max > 1){
            this.frames.elapsed++
        }
        if(this.frames.elapsed % 8 === 0){
            if(this.frames.val < this.frames.max - 1) this.frames.val ++
            else this.frames.val = 0
        }

    }
}

class Boundary{
    static width = 75
    static height = 75
    constructor({position}){
        this.position = position
        this.width = 75
        this.height = 75
    }

    draw(){
        c.fillStyle = 'rgba(255, 0, 0, 0)'
        c.fillRect(this.position.x, this.position.y, this.width, this.height)
    }
}