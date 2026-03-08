const canvas = document.querySelector('canvas')
const c = canvas.getContext('2d')

canvas.width = 1024
canvas.height = 576

const collisionsMap = []
for (let i = 0; i < collisions.length; i+= 50){
    collisionsMap.push(collisions.slice(i, i + 50))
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
                    x: j * Boundary.width -1368,
                    y: i * Boundary.height -1040
                    }
                })
            )
    })
})


const image = new Image()
image.src = '/img/game_map.png'

const foregroundImage = new Image()
foregroundImage.src = '/img/foreground_objects.png'

const playerImage = new Image()
playerImage.src = '/img/map.png'

//canvas.width / 3.2 ,
//canvas.height / 1.3,

const player = new Sprite({
    position: {
        x:canvas.width / 3.5,//3.2,
        y:canvas.height / 1.1
    },
    image: playerImage,
    frames: {
        max: 6
    }
})

const background = new Sprite({
    position: {
        x: offset.x,
        y: offset.y
    },
    image: image
})

const foreground = new Sprite({
    position: {
        x: offset.x,
        y: offset.y
    },
    image: foregroundImage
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


const movables = [background, ...boundaries, foreground]

function rectangularCollision({ rectangle1, rectangle2 }){
    return(rectangle1.position.x + rectangle1.width >= rectangle2.position.x              //colide si joueur joueur dépasse ligne verticale bloc
        && rectangle1.position.x <= rectangle2.position.x + rectangle2.width    // si joueur à droite du bloc -> no collide
        && rectangle1.position.y + 20 <= rectangle2.position.y + rectangle2.height   // si joueur en bas du bloc -> no collide
        && rectangle1.position.y -38 + rectangle1.height >= rectangle2.position.y     // si joueur au dessus du bloc -> no collide
    )
}

function animate(){
    window.requestAnimationFrame(animate)
    c.clearRect(0, 0, canvas.width, canvas.height)
    background.draw()
    boundaries.forEach(boundary => {
        boundary.draw()
    })
    player.draw()
    foreground.draw()


    let moving = true
    if(keys.z.pressed){
        for(let i = 0; i < boundaries.length; i++){
            const boundary = boundaries[i]
            if(
                rectangularCollision({
                    rectangle1: player,
                    rectangle2: {...boundary, position:{
                        x: boundary.position.x,
                        y: boundary.position.y + 3
                    }}
                })
            ){      
            console.log('colliding')
            moving = false
            break
            }
        }
        if(moving)
            movables.forEach(movable => {movable.position.y += 3})
    } 
        
    if(keys.s.pressed){ 
        for(let i = 0; i < boundaries.length; i++){
            const boundary = boundaries[i]
            if(
                rectangularCollision({
                    rectangle1: player,
                    rectangle2: {...boundary, position:{
                        x: boundary.position.x,
                        y: boundary.position.y - 3
                    }}
                })
            ){      
            console.log('colliding')
            moving = false
            break
            }
        }
        if(moving)
            movables.forEach(movable => {movable.position.y -= 3})
    } 
    if(keys.q.pressed){ 
        for(let i = 0; i < boundaries.length; i++){
            const boundary = boundaries[i]
            if(
                rectangularCollision({
                    rectangle1: player,
                    rectangle2: {...boundary, position:{
                        x: boundary.position.x + 3,
                        y: boundary.position.y
                    }}
                })
            ){      
            console.log('colliding')
            moving = false
            break
            }
        }
        if(moving)
            movables.forEach(movable => {movable.position.x += 3})
    } 
    if(keys.d.pressed){ 
        for(let i = 0; i < boundaries.length; i++){
            const boundary = boundaries[i]
            if(
                rectangularCollision({
                    rectangle1: player,
                    rectangle2: {...boundary, position:{
                        x: boundary.position.x - 3,
                        y: boundary.position.y
                    }}
                })
            ){      
            console.log('colliding')
            moving = false
            break
            }
        }
        if(moving)
            movables.forEach(movable => {movable.position.x -= 3})} 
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