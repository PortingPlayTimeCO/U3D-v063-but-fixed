namespace SpriteKind {
    export const gun = SpriteKind.create()
    export const hud = SpriteKind.create()
    export const shotgunpickup = SpriteKind.create()
    export const empty = SpriteKind.create()
    export const s_small = SpriteKind.create()
    export const split_shot = SpriteKind.create()
    export const bulltype = SpriteKind.create()
    export const shelltype = SpriteKind.create()
    export const shotgun_bullet = SpriteKind.create()
}
sprites.onCreated(SpriteKind.shelltype, function (sprite) {
    U3D.addBillboard(
    sprite,
    U3D.getCameraX(),
    U3D.getCameraZ(),
    0,
    1
    )
})
browserEvents.P.onEvent(browserEvents.KeyEvent.Pressed, function () {
    U3D.pauseEngine()
    mySprite3 = game.askForString("Command?")
    if (mySprite3 == "Quality" || mySprite3 == "quality") {
        quality_setting = game.askForNumber("Quality 1-4", 4)
        U3D.resumeEngine()
    } else if (mySprite3 == "Help" || mySprite3 == "help") {
        game.showLongText("Help, shows all commands", DialogLayout.Full)
        game.showLongText("Quality, selects quality", DialogLayout.Full)
        U3D.resumeEngine()
    } else {
        game.showLongText("Command unknown!", DialogLayout.Full)
        U3D.resumeEngine()
    }
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (startMenu) {
        startMenu = false
        U3D.endSpin()
        U3D.setCamera(
        3,
        6,
        2,
        0
        )
    }
})
spriteutils.onSpriteKindUpdateInterval(SpriteKind.Projectile, 0, function (sprite) {
    if (U3D.getTileHeight(U3D.getBillboardX(sprite), U3D.getBillboardZ(sprite)) > U3D.getBillboardY(sprite)) {
        smoke_small = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . b b . . . . . . . 
            . . . . . b b b b b . . . . . . 
            . . . . b b b 4 4 b b . . . . . 
            . . . . b b 4 5 5 4 b b . . . . 
            . . . . . b 4 5 4 b b . . . . . 
            . . . . . b b 4 b b b . . . . . 
            . . . . . . b b b . . . . . . . 
            . . . . . . b b . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, SpriteKind.s_small)
        U3D.addBillboard(
        smoke_small,
        U3D.getBillboardX(sprite),
        U3D.getBillboardZ(sprite),
        randint(2, 3),
        randint(1, 1.5)
        )
        sprites.destroy(sprite)
    }
})
browserEvents.onMouseMove(function (x, y) {
    x = x
    Render.setViewAngleInDegree(x * 2.5)
    U3D.setCameraAngle(x * 2.5)
})
controller.menu.onEvent(ControllerButtonEvent.Pressed, function () {
    texturing = !(texturing)
    shading = !(shading)
    U3D.setTexturing(texturing)
    U3D.setLighting(shading)
})
sprites.onCreated(SpriteKind.bulltype, function (sprite) {
    U3D.addBillboard(
    sprite,
    U3D.getCameraX(),
    U3D.getCameraZ(),
    0,
    1
    )
})
browserEvents.onWheel(function (dx, dy, dz) {
    if (weaponswitch2 == 0) {
        if (dy > 0) {
            heldweapon += -1
            weaponswitch2 = 1
        } else {
            heldweapon += 1
            weaponswitch2 = 1
        }
        if (heldweapon > weapons) {
            weaponswitch = 1
            heldweapon = 0
        } else if (heldweapon < 0) {
            weaponswitch = 1
            heldweapon = weapons
        } else {
            weaponswitch = 1
        }
        timer.after(300, function () {
            weaponswitch2 = 0
        })
    }
})
sprites.onCreated(SpriteKind.Projectile, function (sprite) {
    U3D.setBillboardFlag(sprite, U3D.BillboardFlag.TerrainTracking, true)
    U3D.addBillboard(
    sprite,
    U3D.getCameraX(),
    U3D.getCameraZ(),
    U3D.getCameraY(),
    1,
    Render.getAttribute(Render.attribute.dirY) * -0.3,
    Render.getAttribute(Render.attribute.dirX) * -0.3,
    0,
    0
    )
})
let shell_cart: Sprite = null
let attacktrue = 0
let hell_ball: Sprite = null
let damager: Sprite = null
let shoot = 0
let secret_expressions = 0
let expression = 0
let shooting = 0
let hurtexpress = 0
let shootconfirm = 0
let weapon_sway = 0
let pz = 0
let px = 0
let py = 0
let weaponswitch = 0
let weaponswitch2 = 0
let smoke_small: Sprite = null
let mySprite3 = ""
let shading = false
let startMenu = false
let texturing = false
let quality_setting = 0
let heldweapon = 0
let weapons = 0
U3D.setMaps(
img`
    ffff............................................................
    ffedcba987654321................................................
    ffff............................................................
    ................................................................
    ................................................................
    ................................................................
    ...1............................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    .........................eeeeeee................................
    .........................123456e................................
    .........................eeeee7e................................
    .........................eeeee8e................................
    .........................edcba9e................................
    .........................eeeeeee................................
    ................................................................
    .........................fffffff................................
    .........................123456f................................
    .........................fffff7f................................
    .........................fffff8f................................
    .........................edcba9f................................
    .........................fffffff................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ...........ffffff...............................................
    ...........f6789f...............................................
    ...........f511af...............................................
    ...........f411bf...............................................
    ...........f311cf...............................................
    ...........ff11ff...............................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    `,
img`
    ffff............................................................
    ffedcba987654321................................................
    ffff............................................................
    ................................................................
    ................................................................
    ................................................................
    ...1............................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    .........................eeeeeee................................
    .........................123456e................................
    .........................eeeee7e................................
    .........................eeeee8e................................
    .........................edcba9e................................
    .........................eeeeeee................................
    ................................................................
    .........................fffffff................................
    .........................123456f................................
    .........................fffff7f................................
    .........................fffff8f................................
    .........................edcba9f................................
    .........................fffffff................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ...........ffffff...............................................
    ...........f6789f...............................................
    ...........f511af...............................................
    ...........f411bf...............................................
    ...........f311cf...............................................
    ...........ff11ff...............................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    ................................................................
    `,
img`
    b b b b b b b c c b b b b b b b 
    b b b b b b c b b c b b b b b b 
    b b b b b c b b b b c b b b b b 
    b b b b c b b b b b b c b b b b 
    b b b c b b b b b b b b c b b b 
    b b c b b b b b b b b b b c b b 
    b c b b b b b b b b b b b b c b 
    c b b b b b b b b b b b b b b c 
    c b b b b b b b b b b b b b b c 
    b c b b b b b b b b b b b b c b 
    b b c b b b b b b b b b b c b b 
    b b b c b b b b b b b b c b b b 
    b b b b c b b b b b b c b b b b 
    b b b b b c b b b b c b b b b b 
    b b b b b b c b b c b b b b b b 
    b b b b b b b c c b b b b b b b 
    `,
tilemap`level2`,
myTiles.tile26
)
U3D.setCamera(
3,
6,
2,
0
)
browserEvents.setKeyboardRepeatDefault(0, 0)
let mySprite2 = Render.getRenderSpriteVariable()
Render.setSpriteAttribute(Render.getRenderSpriteVariable(), RCSpriteAttribute.ZPosition, 1000000)
U3D.addBillboard(
mySprite2,
3,
6,
2,
1
)
let mySprite = sprites.create(img`
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ..................................................
    ......................f...........................
    .....................bfb..........................
    ....................b1bbb.........................
    ....................bfffb.........................
    ...................bfbbbfb........................
    ...................f1bbbbf........................
    ..................bb1bbbbbb.......................
    ..................bb1bbbbbb.......................
    ..................bb1bbbbbb.......................
    .................bbbbfbfbbbb......................
    .................bbbfffffbbb......................
    ................1bbbbbbbbbbb1.....................
    ................bbb111bbbbbbb.....................
    ................bbb11fffbbbbb.....................
    .................bf1fcccfbfb......................
    ................cbf1fcccfbfb......................
    ...............ccbfbbbbbbbfb......................
    ...............ccbf1bbbbbbfbc.....................
    ...............cccbfffffffbcc.....................
    ...............cfccbbbbbbbccc.....................
    ...............ccfccccfcccccc.....................
    ...............cccfccfccccccc.....................
    ................cccffccccccc......................
    ...............bccccccccccc.......................
    ...............bbbbbbbccccc.......................
    ..............bbbbbbbbbbbbb.......................
    .............bbbbbbbbbbbbbb.......................
    `, SpriteKind.Player)
mySprite.setFlag(SpriteFlag.RelativeToCamera, true)
mySprite.setFlag(SpriteFlag.BounceOnWall, true)
mySprite.sx = 1
mySprite.sy = 1
mySprite.y = 73
mySprite.x = 1
let swayspeed = 200
weapons = 5
let playerhp = 100
heldweapon = 1
let bull = 100
let shel = 100
let heen = 100
quality_setting = 3
let armors = 1
let headhud = sprites.create(assets.image`face`, SpriteKind.Player)
headhud.sx = 1.1
headhud.sy = 1.1
headhud.setFlag(SpriteFlag.RelativeToCamera, true)
headhud.y = 112
headhud.x = 80
let arms = sprites.create(assets.image`arms`, SpriteKind.Player)
arms.sx = 1
arms.sy = 1
arms.setFlag(SpriteFlag.RelativeToCamera, true)
arms.y = 13
arms.x = 12
let healthhud = sprites.create(assets.image`health`, SpriteKind.Player)
healthhud.sx = 1
healthhud.sy = 1
healthhud.setFlag(SpriteFlag.RelativeToCamera, true)
healthhud.y = 107
healthhud.x = 12
let textSprite = textsprite.create("100", 0, 2)
textSprite.sx = 1
textSprite.sy = 1
textSprite.setFlag(SpriteFlag.RelativeToCamera, true)
textSprite.y = 106
textSprite.x = 11.5
let ammo = sprites.create(img`
    bbbbbbbbbbbbbbbbbbbbbbbb
    bddddddddddddddddddddddb
    bdbddddddddddddddddddbdb
    bddddddddddddddddddddddb
    bddddddddddddddddddddddb
    bddddddddddddddddddddddb
    bddddddddddddddddddddddb
    bddddddddddddddddddddddb
    bddddddddddddddddddddddb
    bddddddddddddddddddddddb
    bddddddddddddddddddddddb
    bddddddddddddddddddddddb
    bddddddddddddddddddddddb
    bddddddddddddddddddddddb
    bddddddddddddddddddddddb
    bddddddddddddddddddddddb
    bddddddddddddddddddddddb
    bddddddddddddddddddddddb
    bdd111d11d11d11d11d111db
    bdd1f1d1f1f1d1f1f1d1f1db
    bdd111d1d1d1d1d1d1d1d1db
    bdd1f1d1d1d1d1d1d1d1d1db
    bdd1d1d1d1d1d1d1d1d111db
    bddfdfdfdfdfdfdfdfdfffdb
    bddddddddddddddddddddddb
    bbbbbbbbbbbbbbbbbbbbbbbb
    `, SpriteKind.Player)
ammo.sx = 1
ammo.sy = 1
ammo.setFlag(SpriteFlag.RelativeToCamera, true)
ammo.y = 13
ammo.x = 148
let textSprite3 = textsprite.create("", 0, 2)
textSprite3.sx = 1
textSprite3.sy = 1
textSprite3.setFlag(SpriteFlag.RelativeToCamera, true)
textSprite3.y = 12
textSprite3.x = 140
let armor = sprites.create(assets.image`armortab`, SpriteKind.Player)
armor.sx = 1
armor.sy = 1
armor.setFlag(SpriteFlag.RelativeToCamera, true)
armor.y = 107
armor.x = 148
let textSprite2 = textsprite.create("", 0, 2)
textSprite2.sx = 1
textSprite2.sy = 1
textSprite2.setFlag(SpriteFlag.RelativeToCamera, true)
textSprite2.y = 106
textSprite2.x = 139
let blank = sprites.create(img`
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    bdddddd22dddddddddddd88dddddddddddd55dddddddb
    bdbdddd22dddddddddddd88dddddddddddd55dddddbdb
    bdddddd22dddddddddddd88dddddddddddd55dddddddb
    bdddccccccccddddddccccccccddddddccccccccddddb
    bdddcbbbbbbcddddddcbbbbbbcddddddcbbbbbbcddddb
    bdddcbbbbbbcddddddcbbbbbbcddddddcbbbbbbcddddb
    bdddcbbbbbbcddddddcbbbbbbcddddddcbbbbbbcddddb
    bdddcbbbbbbcddddddcbbbbbbcddddddcbbbbbbcddddb
    bdddcbbbbbbcddddddcbbbbbbcddddddcbbbbbbcddddb
    bdddcbbbbbbcddddddcbbbbbbcddddddcbbbbbbcddddb
    bdddcbbbbbbcddddddcbbbbbbcddddddcbbbbbbcddddb
    bdddccccccccddddddccccccccddddddccccccccddddb
    bdddddd22dddddddddddd88dddddddddddd55dddddddb
    bdbdddd22dddddddddddd88dddddddddddd55dddddbdb
    bdddddd22dddddddddddd88dddddddddddd55dddddddb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    `, SpriteKind.Player)
blank.sx = 1.08
blank.sy = 1
blank.setFlag(SpriteFlag.RelativeToCamera, true)
blank.y = 112
blank.x = 48
let items = sprites.create(img`
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    bdddddddddddddddddddddddddddddddddddddddddddb
    bdbdddddddddddddddddddddddddddddddddddddddbdb
    bdddddddddddddddddddddddddddddddddddddddddddb
    bdddddddddddddddddddddddddddddddddddddddddddb
    bdddddddddddddddddddddddddddddddddddddddddddb
    bdddddddddddddddddddddddddddddddddddddddddddb
    bdddddddddddddddddddddddddddddddddddddddddddb
    bdddddddddddddddddddddddddddddddddddddddddddb
    bdddddddddddddddddddddddddddddddddddddddddddb
    bdddddddddddddddddddddddddddddddddddddddddddb
    bdddddddddddddddddddddddddddddddddddddddddddb
    bdddddddddddddddddddddddddddddddddddddddddddb
    bdddddddddddddddddddddddddddddddddddddddddddb
    bdbdddddddddddddddddddddddddddddddddddddddbdb
    bdddddddddddddddddddddddddddddddddddddddddddb
    bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
    `, SpriteKind.Player)
items.sx = 1.08
items.sy = 1
items.setFlag(SpriteFlag.RelativeToCamera, true)
items.y = 112
items.x = 113
let shotgun = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . b b . . . . . . . . b 
    . . . e e e b b b b b b b b b b 
    . e e e e b b b b b e e e e b . 
    e e e e . . . . . . . . . . . . 
    . e e . . . . . . . . . . . . . 
    `, SpriteKind.shotgunpickup)
let shotgun2 = 0
tiles.placeOnTile(shotgun, tiles.getTileLocation(9, 61))
let level = 1.1
let song = 1
let RNG = randint(3, 15)
let RNGtimer = randint(500, 5000)
let explode = sprites.create(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.empty)
timer.background(function () {
    sprites.destroy(explode)
})
texturing = true
startMenu = true
shading = true
U3D.setGroundedTiles([
assets.tile`transparency8`,
assets.tile`tile12`,
assets.tile`tile13`,
assets.tile`tile14`,
assets.tile`tile15`,
assets.tile`tile16`,
assets.tile`tile17`,
assets.tile`tile18`,
assets.tile`tile19`,
assets.tile`tile20`,
assets.tile`tile21`,
assets.tile`transparency8`,
assets.tile`tile23`,
assets.tile`transparency8`,
sprites.castle.tileGrass2,
sprites.castle.tilePath5,
sprites.castle.tileGrass1
])
U3D.setTexturing(true)
U3D.setHeightCollision(99999)
U3D.setVerticalScale(0.5)
U3D.setStepHeight(2)
U3D.setCameraMovement(true)
U3D.setTurnSpeed(0)
U3D.setSkyColor(1)
U3D.setRenderDistance(U3D.RenderDistance.High)
U3D.setFOV(0.77)
U3D.spinAround(
32,
32,
10,
0.5
)
U3D.start()
game.onUpdate(function () {
    py = U3D.getCameraY()
    px = U3D.getCameraX()
    pz = U3D.getCameraZ()
})
forever(function () {
    let dead = 0
    if (dead == 0) {
        if (browserEvents.Shift.isPressed()) {
            U3D.setMoveSpeed(0.12)
        } else {
            U3D.setMoveSpeed(0.08)
        }
    }
})
forever(function () {
    if (quality_setting == 1) {
        U3D.setRenderDistance(U3D.RenderDistance.Low)
    } else if (quality_setting == 2) {
        U3D.setRenderDistance(U3D.RenderDistance.Normal)
    } else if (quality_setting == 3) {
        U3D.setRenderDistance(U3D.RenderDistance.High)
    } else if (quality_setting == 3) {
        U3D.setRenderDistance(U3D.RenderDistance.Extreme)
    }
})
forever(function () {
    if (weapon_sway > 12) {
        weapon_sway = 1
    }
    if (shootconfirm == 0) {
        if ((browserEvents.W.isPressed() || browserEvents.S.isPressed() || (browserEvents.A.isPressed() || browserEvents.D.isPressed())) && weaponswitch == 0) {
            timer.throttle("sway", swayspeed, function () {
                if (weapon_sway == 1) {
                    mySprite.x = 84
                    mySprite.y = 82
                    weapon_sway += 1
                } else if (weapon_sway == 2) {
                    mySprite.x = 86
                    mySprite.y = 80
                    weapon_sway += 1
                } else if (weapon_sway == 3) {
                    mySprite.x = 88
                    mySprite.y = 78
                    weapon_sway += 1
                } else if (weapon_sway == 4) {
                    mySprite.x = 86
                    mySprite.y = 80
                    weapon_sway += 1
                } else if (weapon_sway == 5) {
                    mySprite.x = 84
                    mySprite.y = 82
                    weapon_sway += 1
                } else if (weapon_sway == 6) {
                    mySprite.x = 82
                    mySprite.y = 80
                    weapon_sway += 1
                } else if (weapon_sway == 7) {
                    mySprite.x = 80
                    mySprite.y = 78
                    weapon_sway += 1
                } else if (weapon_sway == 8) {
                    mySprite.x = 82
                    mySprite.y = 80
                    weapon_sway = 1
                } else if (weapon_sway == 9) {
                	
                } else if (weapon_sway == 10) {
                	
                } else if (weapon_sway == 11) {
                	
                } else if (weapon_sway == 12) {
                	
                } else if (weapon_sway >= 13) {
                	
                } else {
                	
                }
            })
        } else {
            if (weaponswitch == 0) {
                mySprite.x = 84
                mySprite.y = 80
                weapon_sway = 1
            } else {
                for (let index = 0; index < 50; index++) {
                    mySprite.y += 0.1
                }
                timer.after(250, function () {
                    weaponswitch = 0
                    if (heldweapon == 0) {
                        mySprite.setImage(assets.image`hand`)
                    } else if (heldweapon == 1) {
                        mySprite.setImage(assets.image`pistol`)
                    } else if (heldweapon == 2) {
                        mySprite.setImage(assets.image`shotgun`)
                    } else if (heldweapon == 3) {
                        mySprite.setImage(assets.image`chain gun`)
                    } else if (heldweapon == 4) {
                        mySprite.setImage(assets.image`hell gun`)
                    } else if (false) {
                    	
                    } else if (false) {
                    	
                    }
                })
            }
        }
    } else {
        mySprite.x = 84
        mySprite.y = 80
    }
})
forever(function () {
    U3D.setBillboardX(mySprite2, U3D.getCameraX())
    U3D.setBillboardZ(mySprite2, U3D.getCameraZ())
    U3D.setBillboardY(mySprite2, U3D.getCameraY())
    U3D.setBillboardFlag(mySprite2, U3D.BillboardFlag.Invisible, true)
    U3D.setBillboardFlag(mySprite2, U3D.BillboardFlag.Ghost, true)
    U3D.setBillboardFlag(mySprite2, U3D.BillboardFlag.TerrainTracking, true)
})
forever(function () {
	
})
forever(function () {
    if (playerhp >= 75) {
        hurtexpress = 1
    } else if (playerhp >= 50 && playerhp < 75) {
        hurtexpress = 2
    } else if (playerhp >= 25 && playerhp < 50) {
        hurtexpress = 3
    } else if (playerhp <= 25) {
        hurtexpress = 4
    } else {
        hurtexpress = 5
    }
    if (playerhp > 0) {
        if (shooting < 3) {
            if (expression == 0) {
                if (hurtexpress == 1) {
                    headhud.setImage(assets.image`hurt1`)
                } else if (hurtexpress == 2) {
                	
                } else if (hurtexpress == 3) {
                    headhud.setImage(assets.image`hurt3`)
                } else if (hurtexpress == 4) {
                    headhud.setImage(assets.image`hurt4`)
                } else {
                    headhud.setImage(img`
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f d d d d d d d d f f f 1 
                        1 f f f d f d d d d d d f f f 1 
                        1 f f d d d f d d f f d d f f 1 
                        1 f f d d f 1 d d f 1 d d f f 1 
                        1 f f d d d d d d d d d d f f 1 
                        1 f f d d d d f f d d d d f f 1 
                        1 f f f d d d d d d d d f f f 1 
                        1 f f f d d f f f f d d f f f 1 
                        1 f f f f d d d d d d f f f f 1 
                        1 f f f f f d d d d f f f f f 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        `)
                }
            } else if (expression == 1) {
                if (hurtexpress == 1) {
                    headhud.setImage(img`
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 f f f e e e e e e f f f f f 1 
                        1 f f e e e e e e e e f f f f 1 
                        1 f f d d e d d d d d f f f f 1 
                        1 f f d d d d d d f d f f f f 1 
                        1 f f d f f d d f d d d f f f 1 
                        1 f f d 1 f d d 1 f d d f f f 1 
                        1 f f d d d d d d d d d f f f 1 
                        1 f f d d d f f d d d d f f f 1 
                        1 f f d d d d 2 d d d f f f f 1 
                        1 f f d d f f f f d d f f f f 1 
                        1 f f f d d d d d d f f f f f 1 
                        1 f f f f d d d d f f f f f f 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        `)
                } else if (hurtexpress == 2) {
                    headhud.setImage(img`
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 f f f e e e e e e f f f f f 1 
                        1 f f e e e e e e e e f f f f 1 
                        1 f f d d e e d d d d f f f f 1 
                        1 f f d d d d d d f d f f f f 1 
                        1 f f d f f d d f d d d f f f 1 
                        1 f f d 2 f d d 2 f d d f f f 1 
                        1 f f d d d d d d d d d f f f 1 
                        1 f f d d d f f d d d d f f f 1 
                        1 f f d d d d 2 d d d f f f f 1 
                        1 f f d d 2 f f f d d f f f f 1 
                        1 f f f d d d d d d f f f f f 1 
                        1 f f f f d d d d f f f f f f 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        `)
                } else if (hurtexpress == 3) {
                    headhud.setImage(img`
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 f f f e e e e e e f f f f f 1 
                        1 f f e e e e e e e e f f f f 1 
                        1 f f e e e e e e e e f f f f 1 
                        1 f f e d e e e d e d f f f f 1 
                        1 f f d d d d e d f d d f f f 1 
                        1 f f d f f d d f d d d f f f 1 
                        1 f f d 2 f d d 2 f d d f f f 1 
                        1 f f d d d d d d d d d f f f 1 
                        1 f f d d d f f d d d f f f f 1 
                        1 f f d d d d 2 d d d f f f f 1 
                        1 f f f d 2 f f 2 d f f f f f 1 
                        1 f f f f d 2 d d f f f f f f 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        `)
                } else if (hurtexpress == 4) {
                    headhud.setImage(img`
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 f f f f f e e e e e e f f f 1 
                        1 f f f f e e e e e e e e f f 1 
                        1 f f f f e e e e e e e e f f 1 
                        1 f f f f d e 2 e e e 2 e f f 1 
                        1 f f f d d 2 d e d d 2 d f f 1 
                        1 f f f d d d d d d d 2 d f f 1 
                        1 f f f d d 3 f d d 3 f d f f 1 
                        1 f f f d d d d d d d 2 d f f 1 
                        1 f f f f d 2 d f f d 2 d f f 1 
                        1 f f f f 2 d d d 2 d 2 d f f 1 
                        1 f f f f f 2 2 f f 2 d f f f 1 
                        1 f f f f f f d 2 2 d f f f f 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        `)
                } else {
                    headhud.setImage(img`
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f d d d d d d d d f f f 1 
                        1 f f f d d d d d d f d f f f 1 
                        1 f f d d f f d d f d d d f f 1 
                        1 f f d d 1 f d d 1 f d d f f 1 
                        1 f f d d d d d d d d d d f f 1 
                        1 f f d d d d f f d d d d f f 1 
                        1 f f f d d d d d d d d f f f 1 
                        1 f f f d d f f f f d d f f f 1 
                        1 f f f f d d d d d d f f f f 1 
                        1 f f f f f d d d d f f f f f 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        `)
                }
            } else if (expression == 2) {
                if (hurtexpress == 1) {
                    headhud.setImage(img`
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f d d e d d d d d f f f 1 
                        1 f f f d d d d d d d d f f f 1 
                        1 f f d d f f d d f f d d f f 1 
                        1 f f d d 1 f d d f 1 d d f f 1 
                        1 f f d d d d d d d d d d f f 1 
                        1 f f d d d d f f d d d d f f 1 
                        1 f f f d d d d 2 d d d f f f 1 
                        1 f f f d d f f f f d d f f f 1 
                        1 f f f f d d d d d d f f f f 1 
                        1 f f f f f d d d d f f f f f 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        `)
                } else if (hurtexpress == 2) {
                    headhud.setImage(img`
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f d d e e d d d d f f f 1 
                        1 f f f d d d d d d d d f f f 1 
                        1 f f d d f f d d f f d d f f 1 
                        1 f f d d 2 f d d f 2 d d f f 1 
                        1 f f d d d d d d d d d d f f 1 
                        1 f f d d d d f f d d d d f f 1 
                        1 f f f d d d d 2 d d d f f f 1 
                        1 f f f d d 2 f f f d d f f f 1 
                        1 f f f f d d d d d d f f f f 1 
                        1 f f f f f d d d d f f f f f 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        `)
                } else if (hurtexpress == 3) {
                    headhud.setImage(img`
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f d e d e e e d e f f f 1 
                        1 f f d d d d e d d d d d f f 1 
                        1 f f d d f f d d f f d d f f 1 
                        1 f f d d 2 f d d f 2 d d f f 1 
                        1 f f d d d d d d d d d d f f 1 
                        1 f f f d d d f f d d d f f f 1 
                        1 f f f d d d d 2 d d d f f f 1 
                        1 f f f f d 2 f f 2 d f f f f 1 
                        1 f f f f f d 2 d d f f f f f 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        `)
                } else if (hurtexpress == 4) {
                    headhud.setImage(img`
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f d e 2 e e e 2 e f f f 1 
                        1 f f d d 2 d e d d 2 d d f f 1 
                        1 f f d d d d d d d 2 d d f f 1 
                        1 f f d d 3 f d d f 3 d d f f 1 
                        1 f f d d d d d d d 2 d d f f 1 
                        1 f f f d 2 d f f d 2 d f f f 1 
                        1 f f f 2 d d d 2 d 2 d f f f 1 
                        1 f f f f 2 2 f f 2 d f f f f 1 
                        1 f f f f f d 2 2 d f f f f f 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        `)
                } else {
                    headhud.setImage(assets.image`face middle`)
                }
            } else if (expression == 3) {
                expression = 0
            } else if (expression == 4) {
                if (hurtexpress == 1) {
                    headhud.setImage(img`
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f d d e d d d d d f f f 1 
                        1 f f f d f d d d d f d f f f 1 
                        1 f f d d d f d d f d d d f f 1 
                        1 f f d d 1 f d d f 1 d d f f 1 
                        1 f f d d d d d d d d d d f f 1 
                        1 f f d d d d f f d d d d f f 1 
                        1 f f f d d d d 2 d d d f f f 1 
                        1 f f f d d 1 1 1 1 d d f f f 1 
                        1 f f f f d d 1 1 d d f f f f 1 
                        1 f f f f f d d d d f f f f f 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        `)
                } else if (hurtexpress == 2) {
                    headhud.setImage(img`
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f d d e e d d d d f f f 1 
                        1 f f f d f d d d d f d f f f 1 
                        1 f f d d d f d d f d d d f f 1 
                        1 f f d d 2 f d d f 2 d d f f 1 
                        1 f f d d d d d d d d d d f f 1 
                        1 f f d d d d f f d d d d f f 1 
                        1 f f f d d d d 2 d d d f f f 1 
                        1 f f f d d 1 1 1 1 d d f f f 1 
                        1 f f f f d d 1 1 d d f f f f 1 
                        1 f f f f f d d d d f f f f f 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        `)
                } else if (hurtexpress == 3) {
                    headhud.setImage(img`
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f d d d e e e d d f f f 1 
                        1 f f f d f d e d d f d f f f 1 
                        1 f f d d d f d d f d d d f f 1 
                        1 f f d d 2 f d d f 2 d d f f 1 
                        1 f f d d d d d d d d d d f f 1 
                        1 f f d d d d f f d d d d f f 1 
                        1 f f f d d d d 2 d d d f f f 1 
                        1 f f f d d 1 1 1 1 d d f f f 1 
                        1 f f f f d 2 1 1 2 d f f f f 1 
                        1 f f f f f d 2 d d f f f f f 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        `)
                } else if (hurtexpress == 4) {
                    headhud.setImage(img`
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f e e e e e e e e f f f 1 
                        1 f f f d e d e e e e e f f f 1 
                        1 f f f d f 2 e d d f d f f f 1 
                        1 f f d d 2 f d d f 2 d d f f 1 
                        1 f f d d 3 f d d f 3 d d f f 1 
                        1 f f d d d d d d d 2 d d f f 1 
                        1 f f d d d d f f d 2 d d f f 1 
                        1 f f f d 2 d d d d 2 d f f f 1 
                        1 f f f 2 d 1 1 1 1 2 d f f f 1 
                        1 f f f f 2 2 1 1 d d f f f f 1 
                        1 f f f f f d 2 2 d f f f f f 1 
                        1 f f f f f f f f f f f f f f 1 
                        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                        `)
                } else {
                    headhud.setImage(assets.image`happy`)
                }
            } else if (secret_expressions == 0) {
                headhud.setImage(img`
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 f f f 8 8 8 f f 8 8 8 f f f 1 
                    1 f f f 8 8 8 8 8 8 8 8 f f f 1 
                    1 f f 8 8 8 f f f f 8 8 8 f f 1 
                    1 f f 8 8 f 5 5 5 5 f 8 8 f f 1 
                    1 f f 8 8 f 5 5 5 5 f 8 8 f f 1 
                    1 f f 8 8 f 5 5 5 5 f 8 8 f f 1 
                    1 f f 8 8 f 5 5 5 5 f 8 8 f f 1 
                    1 f f f 8 8 f f f f 8 8 f f f 1 
                    1 f f f 8 8 8 8 8 8 8 8 f f f 1 
                    1 f f f f f 8 8 8 8 f f f f f 1 
                    1 f f f f f 6 6 6 6 f f f f f 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    `)
            } else if (secret_expressions == 1) {
                headhud.setImage(img`
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 f f f e e e e e e e e f f f 1 
                    1 f f f e e e e e e e e f f f 1 
                    1 f f f 5 5 5 5 5 5 5 5 f f f 1 
                    1 f f f 5 7 5 5 5 5 5 5 f f f 1 
                    1 f f 5 5 5 7 5 5 2 2 5 5 f f 1 
                    1 f f 5 5 7 7 5 5 2 2 5 5 f f 1 
                    1 f f 5 5 5 5 5 5 5 5 5 5 f f 1 
                    1 f f 5 5 5 5 e e 5 5 5 5 f f 1 
                    1 f f f 5 5 5 5 5 5 5 5 f f f 1 
                    1 f f f 5 5 2 2 2 2 5 5 f f f 1 
                    1 f f f f 5 5 5 5 5 5 f f f f 1 
                    1 f f f f f 5 5 5 5 f f f f f 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    `)
            } else if (secret_expressions == 2) {
                headhud.setImage(img`
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 f f e e e e e e e e e e f f 1 
                    1 f f e e e e e e e e e e f f 1 
                    1 f f e d d d d d d d d e f f 1 
                    1 f f d d f d d d d d d d f f 1 
                    1 f f d d d f d d f f d d f f 1 
                    1 f f d d 8 1 d d 8 1 d d f f 1 
                    1 f f d d d d e e d d d d f f 1 
                    1 f f d d d f d d f d d d f f 1 
                    1 f f d d d f f f f d d d f f 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    `)
            } else if (secret_expressions == 3) {
                headhud.setImage(img`
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 f f f 6 6 6 6 6 6 6 6 f f f 1 
                    1 f f f 6 6 6 6 6 6 6 6 f f f 1 
                    1 f f f 6 9 9 9 9 9 9 6 f f f 1 
                    1 f f f 6 6 9 9 9 9 9 6 f f f 1 
                    1 f f 6 9 9 6 9 9 6 6 9 6 f f 1 
                    1 f f 6 9 6 8 9 9 6 8 9 6 f f 1 
                    1 f f 6 9 9 9 9 9 9 9 9 6 f f 1 
                    1 f f 6 9 9 9 6 6 9 9 9 6 f f 1 
                    1 f f f 6 9 9 9 9 9 9 6 f f f 1 
                    1 f f f 6 9 6 6 6 6 9 6 f f f 1 
                    1 f f f f 6 9 9 9 9 6 f f f f 1 
                    1 f f f f f 6 6 6 6 f f f f f 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    `)
            }
        } else {
            if (hurtexpress == 1) {
                headhud.setImage(img`
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 f f f f e e e e e e f f f f 1 
                    1 f f f e e e e e e e e f f f 1 
                    1 f f f e e e e e e e e f f f 1 
                    1 f f f d d e d d d d d f f f 1 
                    1 f f f d f d d d d f d f f f 1 
                    1 f f d d d f d d f d d d f f 1 
                    1 f f d d 1 f d d f 1 d d f f 1 
                    1 f f d d d d d d d d d d f f 1 
                    1 f f d d d d f f d d d d f f 1 
                    1 f f f d d d d 2 d d d f f f 1 
                    1 f f f d d f 1 1 f d d f f f 1 
                    1 f f f f d 1 1 1 1 d f f f f 1 
                    1 f f f f f d d d d f f f f f 1 
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    `)
            } else if (hurtexpress == 2) {
                headhud.setImage(img`
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 f f f f e e e e e e f f f f 1 
                    1 f f f e e e e e e e e f f f 1 
                    1 f f f e e e e e e e e f f f 1 
                    1 f f f d d e e d d d d f f f 1 
                    1 f f f d f d d d d f d f f f 1 
                    1 f f d d d f d d f d d d f f 1 
                    1 f f d d 2 f d d f 2 d d f f 1 
                    1 f f d d d d d d d d d d f f 1 
                    1 f f d d d d f f d d d d f f 1 
                    1 f f f d d d d 2 d d d f f f 1 
                    1 f f f d d f 1 1 f d d f f f 1 
                    1 f f f f d 1 1 1 1 d f f f f 1 
                    1 f f f f f d d d d f f f f f 1 
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    `)
            } else if (hurtexpress == 3) {
                headhud.setImage(img`
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 f f f f e e e e e e f f f f 1 
                    1 f f f e e e e e e e e f f f 1 
                    1 f f f e e e e e e e e f f f 1 
                    1 f f f d d d e e e d d f f f 1 
                    1 f f f d f d e d d f d f f f 1 
                    1 f f d d d f d d f d d d f f 1 
                    1 f f d d 2 f d d f 2 d d f f 1 
                    1 f f d d d d d d d d d d f f 1 
                    1 f f d d d d f f d d d d f f 1 
                    1 f f f d d d d 2 d d d f f f 1 
                    1 f f f d d f 1 1 f d d f f f 1 
                    1 f f f f d 1 1 1 1 d f f f f 1 
                    1 f f f f f d 2 d d f f f f f 1 
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    `)
            } else if (hurtexpress == 4) {
                headhud.setImage(img`
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 f f f f e e e e e e f f f f 1 
                    1 f f f e e e e e e e e f f f 1 
                    1 f f f e e e e e e e e f f f 1 
                    1 f f f d e d e e e e e f f f 1 
                    1 f f f d f 2 e d d f d f f f 1 
                    1 f f d d 2 f d d f 2 d d f f 1 
                    1 f f d d 3 f d d f 3 d d f f 1 
                    1 f f d d d d d d d 2 d d f f 1 
                    1 f f d d d d f f d 2 d d f f 1 
                    1 f f f d 2 d d d d 2 d f f f 1 
                    1 f f f 2 d f 1 1 f 2 d f f f 1 
                    1 f f f f 2 1 1 1 1 d f f f f 1 
                    1 f f f f f d 2 2 d f f f f f 1 
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    `)
            } else {
                headhud.setImage(img`
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    1 f f f f f f f f f f f f f f 1 
                    1 f f f f e e e e e e f f f f 1 
                    1 f f f e e e e e e e e f f f 1 
                    1 f f f e e e e e e e e f f f 1 
                    1 f f f d d d d d d d d f f f 1 
                    1 f f d d f d d d d f d d f f 1 
                    1 f f d d d f d d f d d d f f 1 
                    1 f f d d 1 f d d f 1 d d f f 1 
                    1 f f d d d d d d d d d d f f 1 
                    1 f f f d d d f f d d d f f f 1 
                    1 f f f d d d d d d d d f f f 1 
                    1 f f f d d f 1 1 f d d f f f 1 
                    1 f f f f d 1 1 1 1 d f f f f 1 
                    1 f f f f f d d d d f f f f f 1 
                    1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
                    `)
            }
        }
        if (expression < 4) {
            timer.throttle("action", randint(500, 1000), function () {
                expression = randint(0, 3)
                if (Math.percentChance(1)) {
                    secret_expressions += 1
                    expression = -1
                }
            })
        }
        if (expression == 3) {
            expression = 0
        }
        if (secret_expressions > 3) {
            secret_expressions = -1
        }
    } else {
        headhud.setImage(assets.image`dead`)
    }
})
forever(function () {
    textSprite3.setText("" + bull)
    textSprite2.setText("" + armors + "%")
})
forever(function () {
    if (browserEvents.MouseLeft.isPressed()) {
        shooting = 1
    } else {
        timer.after(100, function () {
            shooting = 0
        })
    }
})
forever(function () {
    if (browserEvents.MouseLeft.isPressed()) {
        if (weaponswitch2 == 0) {
            let shooting2 = 0
            if (shooting2 == 1) {
            	
            }
            if (shoot == 0) {
                if (heldweapon == 0) {
                    let onwall = 0
                    if (onwall == 1) {
                    	
                    }
                } else if (heldweapon == 1) {
                    if (shoot == 0) {
                        if (bull > 0) {
                            timer.background(function () {
                                music.play(music.melodyPlayable(music.thump), music.PlaybackMode.InBackground)
                                music.play(music.melodyPlayable(music.knock), music.PlaybackMode.InBackground)
                                music.play(music.melodyPlayable(music.footstep), music.PlaybackMode.InBackground)
                            })
                            damager = sprites.create(assets.image`bullet`, SpriteKind.Projectile)
                        }
                    }
                } else if (heldweapon == 2) {
                    if (shoot == 0) {
                        if (shel > 0) {
                            timer.background(function () {
                                music.play(music.melodyPlayable(music.thump), music.PlaybackMode.InBackground)
                                music.play(music.melodyPlayable(music.knock), music.PlaybackMode.InBackground)
                                music.play(music.melodyPlayable(music.bigCrash), music.PlaybackMode.InBackground)
                                music.play(music.melodyPlayable(music.knock), music.PlaybackMode.InBackground)
                                music.play(music.melodyPlayable(music.thump), music.PlaybackMode.InBackground)
                                timer.after(300, function () {
                                    music.play(music.melodyPlayable(music.knock), music.PlaybackMode.InBackground)
                                    timer.after(100, function () {
                                        music.play(music.melodyPlayable(music.knock), music.PlaybackMode.InBackground)
                                    })
                                })
                            })
                            damager = sprites.create(assets.image`bullet`, SpriteKind.shotgun_bullet)
                            U3D.addBillboard(
                            damager,
                            U3D.getCameraX(),
                            U3D.getCameraZ(),
                            0,
                            1
                            )
                        }
                    }
                } else if (heldweapon == 3) {
                    if (shoot == 0) {
                        if (bull > 0) {
                            timer.background(function () {
                                music.play(music.melodyPlayable(music.thump), music.PlaybackMode.InBackground)
                                music.play(music.melodyPlayable(music.knock), music.PlaybackMode.InBackground)
                                music.play(music.melodyPlayable(music.footstep), music.PlaybackMode.InBackground)
                            })
                            damager = sprites.createProjectileFromSprite(img`
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . 5 5 . . . . . . . 
                                . . . . . . . 5 5 . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                `, Render.getRenderSpriteInstance(), Render.getAttribute(Render.attribute.dirX) * 500 + randint(-35, 0), Render.getAttribute(Render.attribute.dirY) * 500 + randint(-35, 0))
                        }
                    }
                } else if (heldweapon == 4) {
                    if (shoot == 0) {
                        if (heen > 0) {
                            timer.background(function () {
                                music.play(music.melodyPlayable(music.zapped), music.PlaybackMode.InBackground)
                                music.play(music.melodyPlayable(music.buzzer), music.PlaybackMode.InBackground)
                                music.play(music.melodyPlayable(music.spooky), music.PlaybackMode.InBackground)
                            })
                            hell_ball = sprites.create(img`
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . 5 5 5 . . . . . . . 
                                . . . . . 5 5 5 5 5 . . . . . . 
                                . . . . . 5 5 5 5 5 . . . . . . 
                                . . . . . 5 5 5 5 5 . . . . . . 
                                . . . . . . 5 5 5 . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                . . . . . . . . . . . . . . . . 
                                `, SpriteKind.split_shot)
                        }
                    }
                } else {
                	
                }
                if (heldweapon == 0) {
                    if (shoot == 0) {
                        attacktrue = 1
                        shooting += 1
                        shootconfirm = 1
                        shoot = 1
                        animation.runImageAnimation(
                        mySprite,
                        assets.animation`punch`,
                        150,
                        false
                        )
                        timer.after(750, function () {
                            attacktrue = 0
                        })
                        timer.after(850, function () {
                            shoot = 0
                            shootconfirm = 0
                        })
                    }
                } else if (heldweapon == 1) {
                    if (shoot == 0) {
                        if (weaponswitch == 0) {
                            if (bull > 0) {
                                attacktrue = 1
                                shooting += 1
                                bull += -1
                                shootconfirm = 1
                                shoot = 1
                                animation.runImageAnimation(
                                mySprite,
                                assets.animation`pistol shoot`,
                                115,
                                false
                                )
                                timer.after(450, function () {
                                    shell_cart = sprites.create(img`
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . 2 2 . . . . . . . 
                                        . . . . . . . 2 2 . . . . . . . 
                                        . . . . . . . 2 2 . . . . . . . 
                                        . . . . . . . 5 5 . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        `, SpriteKind.bulltype)
                                })
                                timer.after(100, function () {
                                    attacktrue = 0
                                })
                                timer.after(500, function () {
                                    shoot = 0
                                    shootconfirm = 0
                                })
                                timer.background(function () {
                                    color.Brighten.startScreenEffect(75)
                                    timer.after(50, function () {
                                        color.startFadeFromCurrent(color.originalPalette, 75)
                                    })
                                })
                            } else {
                                animation.runImageAnimation(
                                mySprite,
                                assets.animation`pistolammo`,
                                150,
                                false
                                )
                            }
                        }
                    }
                } else if (heldweapon == 2) {
                    if (shoot == 0) {
                        if (weaponswitch == 0) {
                            if (shel > 0) {
                                attacktrue = 1
                                shooting += 1
                                shel += -1
                                shootconfirm = 1
                                shoot = 1
                                animation.runImageAnimation(
                                mySprite,
                                assets.animation`shotgun shot`,
                                150,
                                false
                                )
                                timer.after(600, function () {
                                    shell_cart = sprites.create(img`
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . 2 2 . . . . . . . 
                                        . . . . . . . 2 2 . . . . . . . 
                                        . . . . . . . 2 2 . . . . . . . 
                                        . . . . . . . 5 5 . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        . . . . . . . . . . . . . . . . 
                                        `, SpriteKind.shelltype)
                                })
                                timer.after(100, function () {
                                    attacktrue = 0
                                })
                                timer.after(1000, function () {
                                    shoot = 0
                                    shootconfirm = 0
                                })
                                timer.background(function () {
                                    color.Brighten.startScreenEffect(100)
                                    timer.after(50, function () {
                                        color.startFadeFromCurrent(color.originalPalette, 100)
                                    })
                                })
                            } else {
                                animation.runImageAnimation(
                                mySprite,
                                assets.animation`shotgunammo`,
                                150,
                                false
                                )
                            }
                        }
                    }
                } else if (heldweapon == 3) {
                    if (shoot == 0) {
                        if (weaponswitch == 0) {
                            if (bull > 0) {
                                attacktrue = 1
                                shooting += 1
                                bull += -1
                                shootconfirm = 1
                                shoot = 1
                                animation.runImageAnimation(
                                mySprite,
                                assets.animation`chaingun shot`,
                                125,
                                false
                                )
                                timer.after(100, function () {
                                    attacktrue = 0
                                })
                                timer.after(150, function () {
                                    shoot = 0
                                    shootconfirm = 0
                                })
                                timer.background(function () {
                                    color.Brighten.startScreenEffect(75)
                                    timer.after(50, function () {
                                        color.startFadeFromCurrent(color.originalPalette, 75)
                                    })
                                })
                            } else {
                                animation.runImageAnimation(
                                mySprite,
                                assets.animation`chaingunammo`,
                                125,
                                false
                                )
                            }
                        }
                    }
                } else if (heldweapon == 4) {
                    if (shoot == 0) {
                        if (weaponswitch == 0) {
                            if (heen > 0) {
                                attacktrue = 1
                                shooting += 1
                                heen += -1
                                shootconfirm = 1
                                shoot = 1
                                animation.runImageAnimation(
                                mySprite,
                                assets.animation`hellgun shot`,
                                150,
                                false
                                )
                                timer.after(100, function () {
                                    attacktrue = 0
                                })
                                timer.after(1500, function () {
                                    shoot = 0
                                    shootconfirm = 0
                                })
                                timer.background(function () {
                                    color.Brighten.startScreenEffect(200)
                                    timer.after(50, function () {
                                        color.startFadeFromCurrent(color.originalPalette, 100)
                                    })
                                })
                            } else {
                                animation.runImageAnimation(
                                mySprite,
                                assets.animation`hellgunammo`,
                                150,
                                false
                                )
                            }
                        }
                    }
                } else {
                	
                }
            }
        }
    }
})
