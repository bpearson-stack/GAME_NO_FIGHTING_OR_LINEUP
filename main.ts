namespace SpriteKind {
    export const UI = SpriteKind.create()
    export const Follow = SpriteKind.create()
}
namespace StatusBarKind {
    export const RED = StatusBarKind.create()
}
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    Lord_Me,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . . . 3 . . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . d c 3 . . . . . . . . 
        . . . . . c c . 3 . . . . . . . 
        . . . d c c c c d . . . . . . . 
        . . a d c c c c d . . . . . . . 
        . . a d c c c c d . . . . . . . 
        . . a d c c c c d a . . . . . . 
        . . a a d d d d b a 1 1 1 1 . . 
        . . . a d d d d . a . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . . . . d . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . 3 . . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . d 3 3 . . . . . . . . 
        . . . . . d c 3 . . . . . . . . 
        . . . . . c c . . . . . . . . . 
        . . . d c c c c d . . . . . . . 
        . . a d c c c c d . . . . . . . 
        . . a d c c c c d . . . . . . . 
        . . a d c c c c d a . . . . . . 
        . . a a d d d d b a 1 1 1 1 . . 
        . . . a d d d d . a . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . 3 . . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . c c 3 . . . . . . . . 
        . . . d c c c c d . . . . . . . 
        . . a d c c c c d . . . . . . . 
        . . a d c c c c d . . . . . . . 
        . . a d c c c c d a . . . . . . 
        . . a a d d d d b a 1 1 1 1 . . 
        . . . a d d d d . a . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . . . . d . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . 3 . . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . . c 3 . . . . . . . . 
        . . . d c c c c d . . . . . . . 
        . . a d c c c c d . . . . . . . 
        . . a d c c c c d . . . . . . . 
        . . a d c c c c d a . . . . . . 
        . . a a d d d d b a 1 1 1 1 . . 
        . . . a d d d d . a . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `],
    500,
    true
    )
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (poss_true == 0) {
        if (CUR_LOCATION_LR <= 4) {
            CUR_SPOT += -20
            CUR_LOCATION_LR += 1
        } else {
            CUR_SPOT = 65
            CUR_LOCATION_LR = 1
        }
    } else if (poss_true == 1) {
        CUR_SPOT += -20
        CUR_LOCATION_UD += 1
    }
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (CUR_LOCATION_LR == 1) {
    	
    }
    if (CUR_LOCATION_LR == 2) {
        game.splash("To Formation!")
    }
    if (CUR_LOCATION_LR == 3) {
        if (poss_true == 0) {
            poss_true = 1
            CUR_LOCATION_UD = 1
            CUR_SPOT = 25
        } else if (poss_true == 1) {
            POSS_UP.setPosition(5000, 5000)
            POSS_DOWN.setPosition(5000, 5000)
            POSS_LEFT.setPosition(5000, 5000)
            POSS_RIGHT.setPosition(5000, 5000)
            poss_true = 0
            CUR_SPOT = 25
            CUR_LOCATION_LR = 3
            if (CUR_LOCATION_UD == 1) {
            	
            }
            if (CUR_LOCATION_UD == 2) {
            	
            }
            if (CUR_LOCATION_UD == 3) {
            	
            }
            if (CUR_LOCATION_UD == 4) {
            	
            }
        }
    }
})
controller.down.onEvent(ControllerButtonEvent.Released, function () {
    animation.runImageAnimation(
    Lord_Me,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . 3 3 . . . . . . . . . . 
        . . . 3 3 c c c . . . . . . . . 
        . . . 3 . 2 2 2 . . . . . . . . 
        . . . . . c 2 c . . . . . . . . 
        . . . . . c c . . 1 . . . . . . 
        . . . d c c c c d 1 . . . . . . 
        . . a a c c c c d 1 . . . . . . 
        . a b b a c c c d 1 . . . . . . 
        . a 3 b a c c c a a a . . . . . 
        . a b b a d d d d b . . . . . . 
        . . a a d d d d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . 3 3 . . . . . . . . . . 
        . . 3 3 3 c c c . . . . . . . . 
        . . . . . 2 2 2 . . . . . . . . 
        . . . . . c 2 c . . . . . . . . 
        . . . . . c c . . 1 . . . . . . 
        . . . d c c c c d 1 . . . . . . 
        . . a a c c c c d 1 . . . . . . 
        . a b b a c c c d 1 . . . . . . 
        . a 3 b a c c c a a a . . . . . 
        . a b b a d d d d b . . . . . . 
        . . a a d d d d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . 3 3 . . . . . . . . . . 
        . . . 3 3 c c c . . . . . . . . 
        . . . 3 . 2 2 2 . . . . . . . . 
        . . . . . c 2 c . . . . . . . . 
        . . . . . c c . . 1 . . . . . . 
        . . . d c c c c d 1 . . . . . . 
        . . a a c c c c d 1 . . . . . . 
        . a b b a c c c d 1 . . . . . . 
        . a 3 b a c c c a a a . . . . . 
        . a b b a d d d d b . . . . . . 
        . . a a d d d d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . 3 3 . . . . . . . . . . 
        . . . . 3 c c c . . . . . . . . 
        . . . 3 3 2 2 2 . . . . . . . . 
        . . . 3 . c 2 c . . . . . . . . 
        . . . . . c c . . 1 . . . . . . 
        . . . d c c c c d 1 . . . . . . 
        . . a a c c c c d 1 . . . . . . 
        . a b b a c c c d 1 . . . . . . 
        . a 3 b a c c c a a a . . . . . 
        . a b b a d d d d b . . . . . . 
        . . a a d d d d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `],
    500,
    true
    )
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    Lord_Me,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . 3 3 3 . . . . . 
        . . . . . . . c c d 3 3 . . . . 
        . . . . . . . 2 2 d . 3 . . . . 
        . . . . . . . 2 c d . . . . . . 
        . . . . . . . c c . . . . . . . 
        . . . . . d c c c c d . . . . . 
        . . . . . d c c c a a a . . . . 
        . . . . . d c c a b b b a . . . 
        . . . . a d c c a b 3 b a . . . 
        . 1 1 1 a b d d a b b b a . . . 
        . . . . a . d d d a b a . . . . 
        . . . . . . d . . d a . . . . . 
        . . . . . . d . . d . . . . . . 
        . . . . . . d . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . 3 3 3 . . . . . 
        . . . . . . . c c d 3 . . . . . 
        . . . . . . . 2 2 d 3 3 . . . . 
        . . . . . . . 2 c d . 3 . . . . 
        . . . . . . . c c . . . . . . . 
        . . . . . d c c c c d . . . . . 
        . . . . . d c c c a a a . . . . 
        . . . . . d c c a b b b a . . . 
        . . . . a d c c a b 3 b a . . . 
        . 1 1 1 a b d d a b b b a . . . 
        . . . . a . d d d a b a . . . . 
        . . . . . . d . . d a . . . . . 
        . . . . . . d . . d . . . . . . 
        . . . . . . . . . d . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . 3 3 3 . . . . . 
        . . . . . . . c c d 3 . . . . . 
        . . . . . . . 2 2 d 3 3 . . . . 
        . . . . . . . 2 c d . . . . . . 
        . . . . . . . c c . . . . . . . 
        . . . . . d c c c c d . . . . . 
        . . . . . d c c c a a a . . . . 
        . . . . . d c c a b b b a . . . 
        . . . . a d c c a b 3 b a . . . 
        . 1 1 1 a b d d a b b b a . . . 
        . . . . a . d d d a b a . . . . 
        . . . . . . d . . d a . . . . . 
        . . . . . . d . . d . . . . . . 
        . . . . . . d . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . 3 3 3 . . . . . 
        . . . . . . . c c d 3 3 . . . . 
        . . . . . . . 2 2 d . 3 3 . . . 
        . . . . . . . 2 c d . . . . . . 
        . . . . . . . c c . . . . . . . 
        . . . . . d c c c c d . . . . . 
        . . . . . d c c c a a a . . . . 
        . . . . . d c c a b b b a . . . 
        . . . . a d c c a b 3 b a . . . 
        . 1 1 1 a b d d a b b b a . . . 
        . . . . a . d d d a b a . . . . 
        . . . . . . d . . d a . . . . . 
        . . . . . . d . . d . . . . . . 
        . . . . . . . . . d . . . . . . 
        . . . . . . . . . . . . . . . . 
        `],
    500,
    true
    )
})
controller.right.onEvent(ControllerButtonEvent.Released, function () {
    animation.runImageAnimation(
    Lord_Me,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . . 3 3 . . . . . . . . . 
        . . . . 3 3 d c c . . . . . . . 
        . . . . 3 . d 2 2 . . . . . . . 
        . . . . . . d c 2 . . . . . . . 
        . . . . . . c c . . . . . . . . 
        . . . . . d c c c d . . . . . . 
        . . . . a a a c c d . . . . . . 
        . . . a b b b a c d . . . . . . 
        . . . a b 3 b a c d a . . . . . 
        . . . a b b b a d b a 1 1 1 1 . 
        . . . . a b a d d . a . . . . . 
        . . . . . a . . d . . . . . . . 
        . . . . . d . . d . . . . . . . 
        . . . . . d . . d . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . 3 3 . . . . . . . . . 
        . . . 3 3 3 d c c . . . . . . . 
        . . . . . . d 2 2 . . . . . . . 
        . . . . . . d c 2 . . . . . . . 
        . . . . . . c c . . . . . . . . 
        . . . . . d c c c d . . . . . . 
        . . . . a a a c c d . . . . . . 
        . . . a b b b a c d . . . . . . 
        . . . a b 3 b a c d a . . . . . 
        . . . a b b b a d b a 1 1 1 1 . 
        . . . . a b a d d . a . . . . . 
        . . . . . a . . d . . . . . . . 
        . . . . . d . . d . . . . . . . 
        . . . . . d . . d . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . 3 3 . . . . . . . . . 
        . . . . . 3 d c c . . . . . . . 
        . . . . 3 3 d 2 2 . . . . . . . 
        . . . . 3 . d c 2 . . . . . . . 
        . . . . . . c c . . . . . . . . 
        . . . . . d c c c d . . . . . . 
        . . . . a a a c c d . . . . . . 
        . . . a b b b a c d . . . . . . 
        . . . a b 3 b a c d a . . . . . 
        . . . a b b b a d b a 1 1 1 1 . 
        . . . . a b a d d . a . . . . . 
        . . . . . a . . d . . . . . . . 
        . . . . . d . . d . . . . . . . 
        . . . . . d . . d . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . 3 3 . . . . . . . . . 
        . . . 3 3 3 d c c . . . . . . . 
        . . . 3 . . d 2 2 . . . . . . . 
        . . . . . . d c 2 . . . . . . . 
        . . . . . . c c . . . . . . . . 
        . . . . . d c c c d . . . . . . 
        . . . . a a a c c d . . . . . . 
        . . . a b b b a c d . . . . . . 
        . . . a b 3 b a c d a . . . . . 
        . . . a b b b a d b a 1 1 1 1 . 
        . . . . a b a d d . a . . . . . 
        . . . . . a . . d . . . . . . . 
        . . . . . d . . d . . . . . . . 
        . . . . . d . . d . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `],
    500,
    true
    )
})
controller.left.onEvent(ControllerButtonEvent.Released, function () {
    animation.runImageAnimation(
    Lord_Me,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . 3 3 3 . . . . . 
        . . . . . . . c c d 3 3 . . . . 
        . . . . . . . 2 2 d . 3 . . . . 
        . . . . . . . 2 c d . . . . . . 
        . . . . . . . c c . . . . . . . 
        . . . . . d c c c c d . . . . . 
        . . . . . d c c c a a a . . . . 
        . . . . . d c c a b b b a . . . 
        . . . . a d c c a b 3 b a . . . 
        . 1 1 1 a b d d a b b b a . . . 
        . . . . a . d d d a b a . . . . 
        . . . . . . d . . d a . . . . . 
        . . . . . . d . . d . . . . . . 
        . . . . . . d . . d . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . 3 3 3 . . . . . 
        . . . . . . . c c d 3 . . . . . 
        . . . . . . . 2 2 d 3 3 . . . . 
        . . . . . . . 2 c d . 3 . . . . 
        . . . . . . . c c . . . . . . . 
        . . . . . d c c c c d . . . . . 
        . . . . . d c c c a a a . . . . 
        . . . . . d c c a b b b a . . . 
        . . . . a d c c a b 3 b a . . . 
        . 1 1 1 a b d d a b b b a . . . 
        . . . . a . d d d a b a . . . . 
        . . . . . . d . . d a . . . . . 
        . . . . . . d . . d . . . . . . 
        . . . . . . d . . d . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . 3 3 3 . . . . . 
        . . . . . . . c c d 3 . . . . . 
        . . . . . . . 2 2 d 3 3 . . . . 
        . . . . . . . 2 c d . . . . . . 
        . . . . . . . c c . . . . . . . 
        . . . . . d c c c c d . . . . . 
        . . . . . d c c c a a a . . . . 
        . . . . . d c c a b b b a . . . 
        . . . . a d c c a b 3 b a . . . 
        . 1 1 1 a b d d a b b b a . . . 
        . . . . a . d d d a b a . . . . 
        . . . . . . d . . d a . . . . . 
        . . . . . . d . . d . . . . . . 
        . . . . . . d . . d . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . 3 3 3 . . . . . 
        . . . . . . . c c d 3 3 . . . . 
        . . . . . . . 2 2 d . 3 3 . . . 
        . . . . . . . 2 c d . . . . . . 
        . . . . . . . c c . . . . . . . 
        . . . . . d c c c c d . . . . . 
        . . . . . d c c c a a a . . . . 
        . . . . . d c c a b b b a . . . 
        . . . . a d c c a b 3 b a . . . 
        . 1 1 1 a b d d a b b b a . . . 
        . . . . a . d d d a b a . . . . 
        . . . . . . d . . d a . . . . . 
        . . . . . . d . . d . . . . . . 
        . . . . . . d . . d . . . . . . 
        . . . . . . . . . . . . . . . . 
        `],
    500,
    true
    )
})
function Menue_Stuff () {
    ATTA = sprites.create(img`
        3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 a a 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 a a 5 5 5 5 5 5 5 5 5 3 
        3 5 b b a a 1 1 1 1 1 1 1 1 5 3 
        3 5 b b a a 1 1 1 1 1 1 1 1 5 3 
        3 5 5 5 a a 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 a a 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 3 2 3 3 3 2 3 3 2 3 3 3 2 3 3 
        3 2 3 2 3 2 2 2 2 2 2 3 2 3 2 3 
        3 2 2 2 3 3 2 3 3 2 3 3 2 2 2 3 
        3 2 3 2 3 3 2 3 3 2 3 3 2 3 2 3 
        `, SpriteKind.UI)
    CALL = sprites.create(img`
        3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 a a a a a a a 5 5 5 5 5 5 3 
        3 5 5 3 3 4 3 3 5 5 3 3 3 5 5 3 
        3 5 5 3 4 3 4 3 5 c c d 3 5 5 3 
        3 5 5 5 3 3 3 5 5 2 2 d 3 3 5 3 
        3 5 5 5 5 b 5 5 5 2 c d 5 5 5 3 
        3 5 5 5 5 b 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 3 3 3 2 3 3 2 3 3 2 3 2 3 3 3 
        3 3 3 2 3 3 2 3 2 3 2 3 2 3 3 3 
        3 3 3 2 3 3 2 2 2 3 2 3 2 3 3 3 
        3 3 3 3 2 3 2 3 2 3 2 3 2 3 3 3 
        `, SpriteKind.UI)
    POSS = sprites.create(img`
        3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 3 3 3 5 5 5 5 3 3 3 5 5 3 
        3 5 c c d 3 5 5 5 c c d 3 5 5 3 
        3 5 2 2 d 3 3 5 5 2 2 d 3 3 5 3 
        3 5 2 c d 5 5 5 5 2 c d 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 3 2 2 3 3 2 3 3 3 2 3 3 2 3 3 
        3 3 2 2 3 2 3 2 3 2 3 3 2 3 3 3 
        3 3 2 3 3 2 3 2 3 3 2 3 3 2 3 3 
        3 3 2 3 3 3 2 3 3 2 3 3 2 3 3 3 
        `, SpriteKind.UI)
    ATDF = sprites.create(img`
        3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 1 5 5 5 5 d 5 5 5 5 5 3 
        3 5 5 5 1 5 5 5 d 5 5 5 5 5 5 3 
        3 5 5 5 1 5 5 5 d 5 5 a a a 5 3 
        3 5 5 5 1 5 5 5 d 5 5 a 3 a 5 3 
        3 5 5 a a a 5 5 d 5 5 a a a 5 3 
        3 5 5 5 b 5 5 d 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 3 2 3 3 3 2 3 3 3 2 3 2 2 3 3 
        3 2 3 2 3 2 2 2 3 2 3 3 2 3 2 3 
        3 2 2 2 3 3 2 3 3 2 3 3 2 3 2 3 
        3 2 3 2 3 3 2 3 2 3 3 3 2 2 3 3 
        `, SpriteKind.UI)
    CUR_SPOT = 65
    CUR_LOCATION_LR = 1
    POSS_UP = sprites.create(img`
        3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 d d d d d d 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 d d d d d d 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 d d 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 d d 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 
        `, SpriteKind.UI)
    POSS_DOWN = sprites.create(img`
        3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 d d 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 d d 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 d d d d d d 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 d d d d d d 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 
        `, SpriteKind.UI)
    POSS_LEFT = sprites.create(img`
        3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 d 5 d 5 5 5 5 5 5 5 3 
        3 5 5 5 5 d 5 d 5 5 5 5 5 5 5 3 
        3 5 5 5 5 d 5 d 5 d d 5 5 5 5 3 
        3 5 5 5 5 d 5 d 5 d d 5 5 5 5 3 
        3 5 5 5 5 d 5 d 5 5 5 5 5 5 5 3 
        3 5 5 5 5 d 5 d 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 
        `, SpriteKind.UI)
    POSS_RIGHT = sprites.create(img`
        3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 d 5 d 5 5 5 5 3 
        3 5 5 5 5 5 5 5 d 5 d 5 5 5 5 3 
        3 5 5 5 5 d d 5 d 5 d 5 5 5 5 3 
        3 5 5 5 5 d d 5 d 5 d 5 5 5 5 3 
        3 5 5 5 5 5 5 5 d 5 d 5 5 5 5 3 
        3 5 5 5 5 5 5 5 d 5 d 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 5 5 5 5 5 5 5 5 5 5 5 5 5 5 3 
        3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 3 
        `, SpriteKind.UI)
    CUR = sprites.create(img`
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
        1 . . . . . . . . . . . . . . 1 
        1 . . . . . . . . . . . . . . 1 
        1 . . . . . . . . . . . . . . 1 
        1 . . . . . . . . . . . . . . 1 
        1 . . . . . . . . . . . . . . 1 
        1 . . . . . . . . . . . . . . 1 
        1 . . . . . . . . . . . . . . 1 
        1 . . . . . . . . . . . . . . 1 
        1 . . . . . . . . . . . . . . 1 
        1 . . . . . . . . . . . . . . 1 
        1 . . . . . . . . . . . . . . 1 
        1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 
        `, SpriteKind.UI)
    CUR.setPosition(65, 45)
}
statusbars.onZero(StatusBarKind.Health, function (status) {
    game.gameOver(false)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    Lord_Me,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . . 3 3 . . . . . . . . . 
        . . . . 3 3 d c c . . . . . . . 
        . . . . 3 . d 2 2 . . . . . . . 
        . . . . . . d c 2 . . . . . . . 
        . . . . . . c c . . . . . . . . 
        . . . . . d c c c d . . . . . . 
        . . . . a a a c c d . . . . . . 
        . . . a b b b a c d . . . . . . 
        . . . a b 3 b a c d a . . . . . 
        . . . a b b b a d b a 1 1 1 1 . 
        . . . . a b a d d . a . . . . . 
        . . . . . a . . d . . . . . . . 
        . . . . . d . . d . . . . . . . 
        . . . . . d . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . 3 3 . . . . . . . . . 
        . . . 3 3 3 d c c . . . . . . . 
        . . . . . . d 2 2 . . . . . . . 
        . . . . . . d c 2 . . . . . . . 
        . . . . . . c c . . . . . . . . 
        . . . . . d c c c d . . . . . . 
        . . . . a a a c c d . . . . . . 
        . . . a b b b a c d . . . . . . 
        . . . a b 3 b a c d a . . . . . 
        . . . a b b b a d b a 1 1 1 1 . 
        . . . . a b a d d . a . . . . . 
        . . . . . a . . d . . . . . . . 
        . . . . . d . . d . . . . . . . 
        . . . . . . . . d . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . 3 3 . . . . . . . . . 
        . . . . . 3 d c c . . . . . . . 
        . . . . 3 3 d 2 2 . . . . . . . 
        . . . . 3 . d c 2 . . . . . . . 
        . . . . . . c c . . . . . . . . 
        . . . . . d c c c d . . . . . . 
        . . . . a a a c c d . . . . . . 
        . . . a b b b a c d . . . . . . 
        . . . a b 3 b a c d a . . . . . 
        . . . a b b b a d b a 1 1 1 1 . 
        . . . . a b a d d . a . . . . . 
        . . . . . a . . d . . . . . . . 
        . . . . . d . . d . . . . . . . 
        . . . . . d . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . 3 3 . . . . . . . . . 
        . . . 3 3 3 d c c . . . . . . . 
        . . . 3 . . d 2 2 . . . . . . . 
        . . . . . . d c 2 . . . . . . . 
        . . . . . . c c . . . . . . . . 
        . . . . . d c c c d . . . . . . 
        . . . . a a a c c d . . . . . . 
        . . . a b b b a c d . . . . . . 
        . . . a b 3 b a c d a . . . . . 
        . . . a b b b a d b a 1 1 1 1 . 
        . . . . a b a d d . a . . . . . 
        . . . . . a . . d . . . . . . . 
        . . . . . d . . d . . . . . . . 
        . . . . . . . . d . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `],
    500,
    true
    )
})
function Front_line_stuff () {
    Front_1 = sprites.create(img`
        f f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f f 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . f f . . . . . . . 
        . . . . . . f f f . . . . . . . 
        . . . . . . f . f . . . . . . . 
        . . . . . . . . f . . . . . . . 
        . . . . . . . . f . . . . . . . 
        . . . . . . . . f . . . . . . . 
        . . . . . . f f f f . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        f f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f f 
        `, SpriteKind.Follow)
    Front_2 = sprites.create(img`
        f f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f f 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . f f . . . . . . . 
        . . . . . . f f f . . . . . . . 
        . . . . . . f . f . . . . . . . 
        . . . . . . . . f . . . . . . . 
        . . . . . . . f f . . . . . . . 
        . . . . . . f f . . . . . . . . 
        . . . . . . f f f f . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        f f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f f 
        `, SpriteKind.Follow)
    Front_3 = sprites.create(img`
        f f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f f 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . f f . . . . . . . 
        . . . . . . f f f . . . . . . . 
        . . . . . . f . f . . . . . . . 
        . . . . . . . . f . . . . . . . 
        . . . . . . . f f . . . . . . . 
        . . . . . f . . f . . . . . . . 
        . . . . . . f f f . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        f f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f f 
        `, SpriteKind.Follow)
    Front_4 = sprites.create(img`
        f f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f f 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . f . . . f . . . . . . . 
        . . . . f . . . f . . . . . . . 
        . . . . . f f f f . . . . . . . 
        . . . . . . . . f . . . . . . . 
        . . . . . . . . f . . . . . . . 
        . . . . . . . . f . . . . . . . 
        . . . . . . . . f . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        f f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f f 
        `, SpriteKind.Follow)
    Front_4 = sprites.create(img`
        f f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f f 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . f f f f . . . . . 
        . . . . . . . f . . . . . . . . 
        . . . . . . . f f f . . . . . . 
        . . . . . . . . . . f . . . . . 
        . . . . . . . . . . f . . . . . 
        . . . . . . . f . . f . . . . . 
        . . . . . . . . f f . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        f f f f f f f f f f f f f f f f 
        f f f f f f f f f f f f f f f f 
        `, SpriteKind.Follow)
}
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Player, function (sprite, otherSprite) {
    EVIL_JIM = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . f f . . . . . . . . . 
        . . . . f f d c c . . . . . . . 
        . . . . f . d 2 2 . . . . . . . 
        . . . . . . d c 2 . . . . . . . 
        . . . . . b b b c . . . . . . . 
        . . . . . b f b c d . . . . . . 
        . . . . . b b b c d b . . . . . 
        . . . . . . d d d a b 1 1 1 . . 
        . . . . . . d . d . b . . . . . 
        . . . . . . d . d . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Enemy)
    EVIL_JIM.setPosition(1000, 600)
    EVIL_JIM.follow(Lord_Me, 70)
    statusbar.value += -1
})
controller.up.onEvent(ControllerButtonEvent.Released, function () {
    animation.runImageAnimation(
    Lord_Me,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . . . 3 . . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . d c 3 . . . . . . . . 
        . . . . . c c . 3 . . . . . . . 
        . . . d c c c c d . . . . . . . 
        . . a d c c c c d . . . . . . . 
        . . a d c c c c d . . . . . . . 
        . . a d c c c c d a . . . . . . 
        . . a a d d d d b a 1 1 1 1 . . 
        . . . a d d d d . a . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . 3 . . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . d 3 3 . . . . . . . . 
        . . . . . d c 3 . . . . . . . . 
        . . . . . c c . . . . . . . . . 
        . . . d c c c c d . . . . . . . 
        . . a d c c c c d . . . . . . . 
        . . a d c c c c d . . . . . . . 
        . . a d c c c c d a . . . . . . 
        . . a a d d d d b a 1 1 1 1 . . 
        . . . a d d d d . a . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . 3 . . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . c c 3 . . . . . . . . 
        . . . d c c c c d . . . . . . . 
        . . a d c c c c d . . . . . . . 
        . . a d c c c c d . . . . . . . 
        . . a d c c c c d a . . . . . . 
        . . a a d d d d b a 1 1 1 1 . . 
        . . . a d d d d . a . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . . . 3 . . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . d 3 c . . . . . . . . 
        . . . . . . c 3 . . . . . . . . 
        . . . d c c c c d . . . . . . . 
        . . a d c c c c d . . . . . . . 
        . . a d c c c c d . . . . . . . 
        . . a d c c c c d a . . . . . . 
        . . a a d d d d b a 1 1 1 1 . . 
        . . . a d d d d . a . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `],
    500,
    true
    )
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function () {
    animation.runImageAnimation(
    Lord_Me,
    [img`
        . . . . . . . . . . . . . . . . 
        . . . . 3 3 . . . . . . . . . . 
        . . . 3 3 c c c . . . . . . . . 
        . . . 3 . 2 2 2 . . . . . . . . 
        . . . . . c 2 c . . . . . . . . 
        . . . . . c c . . 1 . . . . . . 
        . . . d c c c c d 1 . . . . . . 
        . . a a c c c c d 1 . . . . . . 
        . a b b a c c c d 1 . . . . . . 
        . a 3 b a c c c a a a . . . . . 
        . a b b a d d d d b . . . . . . 
        . . a a d d d d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . . . . d . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . 3 3 . . . . . . . . . . 
        . . 3 3 3 c c c . . . . . . . . 
        . . . . . 2 2 2 . . . . . . . . 
        . . . . . c 2 c . . . . . . . . 
        . . . . . c c . . 1 . . . . . . 
        . . . d c c c c d 1 . . . . . . 
        . . a a c c c c d 1 . . . . . . 
        . a b b a c c c d 1 . . . . . . 
        . a 3 b a c c c a a a . . . . . 
        . a b b a d d d d b . . . . . . 
        . . a a d d d d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . 3 3 . . . . . . . . . . 
        . . . 3 3 c c c . . . . . . . . 
        . . . 3 . 2 2 2 . . . . . . . . 
        . . . . . c 2 c . . . . . . . . 
        . . . . . c c . . 1 . . . . . . 
        . . . d c c c c d 1 . . . . . . 
        . . a a c c c c d 1 . . . . . . 
        . a b b a c c c d 1 . . . . . . 
        . a 3 b a c c c a a a . . . . . 
        . a b b a d d d d b . . . . . . 
        . . a a d d d d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . . . . d . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `,img`
        . . . . . . . . . . . . . . . . 
        . . . . 3 3 . . . . . . . . . . 
        . . . . 3 c c c . . . . . . . . 
        . . . 3 3 2 2 2 . . . . . . . . 
        . . . 3 . c 2 c . . . . . . . . 
        . . . . . c c . . 1 . . . . . . 
        . . . d c c c c d 1 . . . . . . 
        . . a a c c c c d 1 . . . . . . 
        . a b b a c c c d 1 . . . . . . 
        . a 3 b a c c c a a a . . . . . 
        . a b b a d d d d b . . . . . . 
        . . a a d d d d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . d . . . . . . . . 
        . . . . d . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `],
    500,
    true
    )
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Player, function (sprite2, otherSprite2) {
    otherSprite2.unfollow()
    timer.after(500, function () {
        if (sprite2.overlapsWith(otherSprite2)) {
            otherSprite2.unfollow()
        } else {
            timer.after(1, function () {
                otherSprite2.follow(sprite2, 90)
            })
        }
    })
})
function SET_THE_GAME_UP () {
    Lord_Me = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . 3 3 . . . . . . . . . 
        . . . . 3 3 d c c . . . . . . . 
        . . . . 3 . d 2 2 . . . . . . . 
        . . . . . . d c 2 . . . . . . . 
        . . . . . . c c . . . . . . . . 
        . . . . . d c c c d . . . . . . 
        . . . . a a a c c d . . . . . . 
        . . . a b b b a c d . . . . . . 
        . . . a b 3 b a c d a . . . . . 
        . . . a b b b a d b a 1 1 1 1 . 
        . . . . a b a d d . a . . . . . 
        . . . . . a . . d . . . . . . . 
        . . . . . d . . d . . . . . . . 
        . . . . . d . . d . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Player)
    Lord_Me.setPosition(1000, 600)
    statusbar = statusbars.create(18, 4, StatusBarKind.Health)
    controller.moveSprite(Lord_Me, 100, 100)
    statusbar.setColor(3, 2)
    statusbar.attachToSprite(Lord_Me)
    tiles.setCurrentTilemap(tilemap`level1`)
    scene.cameraFollowSprite(Lord_Me)
    HomeKnight1 = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . 3 3 . . . . . . . . . 
        . . . . 3 3 d c c . . . . . . . 
        . . . . 3 . d 2 2 . . . . . . . 
        . . . . . . d c 2 . . . . . . . 
        . . . . . b b b c . . . . . . . 
        . . . . . b 3 b c d . . . . . . 
        . . . . . b b b c d b . . . . . 
        . . . . . . d d d a b 1 1 1 . . 
        . . . . . . d . d . b . . . . . 
        . . . . . . d . d . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Player)
    HomeKnight1.follow(Lord_Me, 80)
    HomeKnight1.setPosition(1000, 600)
    HomeKnight2 = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . 3 3 . . . . . . . . . 
        . . . . 3 3 d c c . . . . . . . 
        . . . . 3 . d 2 2 . . . . . . . 
        . . . . . . d c 2 . . . . . . . 
        . . . . . b b b c . . . . . . . 
        . . . . . b 3 b c d . . . . . . 
        . . . . . b b b c d b . . . . . 
        . . . . . . d d d a b 1 1 1 . . 
        . . . . . . d . d . b . . . . . 
        . . . . . . d . d . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Player)
    HomeKnight2.setPosition(1000, 600)
    HomeKnight3 = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . 3 3 . . . . . . . . . 
        . . . . 3 3 d c c . . . . . . . 
        . . . . 3 . d 2 2 . . . . . . . 
        . . . . . . d c 2 . . . . . . . 
        . . . . . b b b c . . . . . . . 
        . . . . . b 3 b c d . . . . . . 
        . . . . . b b b c d b . . . . . 
        . . . . . . d d d a b 1 1 1 . . 
        . . . . . . d . d . b . . . . . 
        . . . . . . d . d . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Player)
    HomeKnight3.setPosition(1000, 600)
    HomeKnight4 = sprites.create(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . 3 3 . . . . . . . . . 
        . . . . 3 3 d c c . . . . . . . 
        . . . . 3 . d 2 2 . . . . . . . 
        . . . . . . d c 2 . . . . . . . 
        . . . . . b b b c . . . . . . . 
        . . . . . b 3 b c d . . . . . . 
        . . . . . b b b c d b . . . . . 
        . . . . . . d d d a b 1 1 1 . . 
        . . . . . . d . d . b . . . . . 
        . . . . . . d . d . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, SpriteKind.Player)
    HomeKnight4.setPosition(1000, 600)
}
let HomeKnight4: Sprite = null
let HomeKnight3: Sprite = null
let HomeKnight2: Sprite = null
let HomeKnight1: Sprite = null
let statusbar: StatusBarSprite = null
let EVIL_JIM: Sprite = null
let Front_4: Sprite = null
let Front_3: Sprite = null
let Front_2: Sprite = null
let Front_1: Sprite = null
let CUR: Sprite = null
let ATDF: Sprite = null
let POSS: Sprite = null
let CALL: Sprite = null
let ATTA: Sprite = null
let POSS_RIGHT: Sprite = null
let POSS_LEFT: Sprite = null
let POSS_DOWN: Sprite = null
let POSS_UP: Sprite = null
let CUR_LOCATION_UD = 0
let CUR_SPOT = 0
let CUR_LOCATION_LR = 0
let poss_true = 0
let Lord_Me: Sprite = null
SET_THE_GAME_UP()
Menue_Stuff()
Front_line_stuff()
game.onUpdate(function () {
    ATTA.setPosition(Lord_Me.x - 65, Lord_Me.y + 45)
    CALL.setPosition(Lord_Me.x - 45, Lord_Me.y + 45)
    POSS.setPosition(Lord_Me.x - 25, Lord_Me.y + 45)
    ATDF.setPosition(Lord_Me.x - 5, Lord_Me.y + 45)
    if (poss_true == 0) {
        CUR.setPosition(Lord_Me.x - CUR_SPOT, Lord_Me.y + 45)
    }
    if (poss_true == 1) {
        CUR.setPosition(Lord_Me.x - 25, Lord_Me.y + CUR_SPOT)
    }
})
game.onUpdate(function () {
    if (poss_true == 1) {
        POSS_RIGHT.setPosition(Lord_Me.x - 25, Lord_Me.y + 25)
        POSS_LEFT.setPosition(Lord_Me.x - 25, Lord_Me.y + 5)
        POSS_DOWN.setPosition(Lord_Me.x - 25, Lord_Me.y + -15)
        POSS_UP.setPosition(Lord_Me.x - 25, Lord_Me.y + -35)
    }
})
game.onUpdate(function () {
    ATTA.setPosition(Lord_Me.x - 65, Lord_Me.y + 45)
})
