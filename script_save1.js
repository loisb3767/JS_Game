const canvas = document.querySelector('canvas')
const c = canvas.getContext('2d')

canvas.width = 1024
canvas.height = 576

const collisionsMap = []
for (let i = 0; i < collisions.length; i+= 50){
    collisionsMap.push(collisions.slice(i, i + 50))
}

class Boundary{
    static width = 76
    static height = 76
    constructor({position}){
        this.position = position
        this.width = 76
        this.height = 76
    }

    draw(){
        c.fillStyle = 'red'
        c.fillRect(this.position.x, this.position.y, this.width, this.height)
    }
}

const boundaries = []
const offset = {
    x: -1280,
    y: -1074
}
collisionsMap.forEach((row, i) => {
    row.forEach((symbol, j) => {
        if (symbol == 521)
            boundaries.push(
                new Boundary({
                    position:{
                    x: j * Boundary.width -1264,
                    y: i * Boundary.height -1064
                    }
                })
            )
    })
})


const image = new Image()
image.src = '/img/game_map.png'

const playerImage = new Image()
playerImage.src = '/img/p_down.png'

class Sprite{
    constructor({position, velocity, image}){
        this.position = position
        this.image = image
    }

    draw(){
        c.drawImage(this.image, this.position.x, this.position.y)
            c.drawImage(
                playerImage,
                140,
                0,
                52,
                playerImage.height,
                canvas.width / 3.2 ,
                canvas.height / 1.3,
                52,
                playerImage.height
            )
    }
}

const background = new Sprite({
    position: {
        x: offset.x,
        y: offset.y
    },
    image: image
})

const keys = {
    z: {
        pressed: false
    },
    s: {
        pressed: false
    },
    q: {
        pressed: false
    },
    d: {
        pressed: false
    }
}

const testBoundary = new Boundary({
    position: {
        x: 400,
        y: 400
    }
})

const movables = [background, testBoundary]

function animate(){
    window.requestAnimationFrame(animate)
    c.clearRect(0, 0, canvas.width, canvas.height)
    background.draw()
    /*boundaries.forEach(boundary => {
        boundary.draw()
    })*/
   testBoundary.draw()


    //if(player.position.x + player.width)

    if(keys.z.pressed){ movables.forEach(movable => {movable.position.y += 3})} 
    if(keys.s.pressed){ movables.forEach(movable => {movable.position.y -= 3})} 
    if(keys.q.pressed){ movables.forEach(movable => {movable.position.x += 3})} 
    if(keys.d.pressed){ movables.forEach(movable => {movable.position.x -= 3})} 
}
animate()

window.addEventListener('keydown', (e) => {
    switch(e.key){
        case 'z':
            keys.z.pressed = true
            break
        case 's':
            keys.s.pressed = true
            break
        case 'q':
            keys.q.pressed = true
            break
        case 'd':
            keys.d.pressed = true
            break
    }
})

window.addEventListener('keyup', (e) => {
    switch(e.key){
        case 'z':
            keys.z.pressed = false
            break
        case 's':
            keys.s.pressed = false
            break
        case 'q':
            keys.q.pressed = false
            break
        case 'd':
            keys.d.pressed = false
            break
    }
})