// Animation System

class AnimationManager {
    constructor(character) {
        this.character = character;
        this.startTime = Date.now();
        this.duration = 1000; // Default 1 second
    }

    update() {
        const elapsed = Date.now() - this.startTime;
        const progress = Math.min(elapsed / this.duration, 1);
        return progress;
    }

    isComplete() {
        return Date.now() - this.startTime >= this.duration;
    }
}

class WaveAnimation extends AnimationManager {
    constructor(character) {
        super(character);
        this.duration = 1000;
        this.initialArmRotation = character.parts.rightArm.rotation.z;
    }

    update() {
        const progress = super.update();
        const wave = Math.sin(progress * Math.PI * 2) * 0.5;
        this.character.parts.rightArm.rotation.z = this.initialArmRotation + wave;
    }
}

class HandshakeAnimation extends AnimationManager {
    constructor(boy, girl) {
        super(boy);
        this.boy = boy;
        this.girl = girl;
        this.duration = 1500;
    }

    update() {
        const progress = super.update();
        const shake = Math.sin(progress * Math.PI * 4) * 0.1;
        this.boy.parts.rightHand.position.x += shake * 0.02;
        this.girl.parts.leftHand.position.x -= shake * 0.02;
    }
}

class HighFiveAnimation extends AnimationManager {
    constructor(boy, girl) {
        super(boy);
        this.boy = boy;
        this.girl = girl;
        this.duration = 800;
        this.initialBoyArmRotation = boy.parts.rightArm.rotation.z;
        this.initialGirlArmRotation = girl.parts.leftArm.rotation.z;
    }

    update() {
        const progress = super.update();
        if (progress < 0.5) {
            this.boy.parts.rightArm.rotation.z = this.initialBoyArmRotation - progress * 1.5;
            this.girl.parts.leftArm.rotation.z = this.initialGirlArmRotation + progress * 1.5;
        }
    }
}

class SlapAnimation extends AnimationManager {
    constructor(girl, boy) {
        super(girl);
        this.boy = boy;
        this.girl = girl;
        this.duration = 600;
        this.teared = false;
    }

    update() {
        const progress = super.update();
        if (progress < 0.3) {
            // Slap motion
            this.girl.parts.rightArm.rotation.z = -0.8 * (progress / 0.3);
        } else if (progress < 0.5) {
            // Return
            this.girl.parts.rightArm.rotation.z = -0.8 * (1 - (progress - 0.3) / 0.2);
        }

        // Tears
        if (progress > 0.5 && !this.teared) {
            this.boy.parts.leftEye.material.color.setHex(0xff6b9d);
            this.boy.parts.rightEye.material.color.setHex(0xff6b9d);
            this.teared = true;
        }
    }
}

class HugAnimation extends AnimationManager {
    constructor(boy, girl) {
        super(boy);
        this.boy = boy;
        this.girl = girl;
        this.duration = 2000;
        this.initialBoyX = boy.group.position.x;
        this.initialGirlX = girl.group.position.x;
    }

    update() {
        const progress = super.update();
        // Move closer
        if (progress < 0.5) {
            const moveProgress = progress / 0.5;
            this.boy.group.position.x = this.initialBoyX + moveProgress * 0.3;
            this.girl.group.position.x = this.initialGirlX - moveProgress * 0.3;
            this.boy.parts.rightArm.rotation.z = 0.3 - moveProgress * 1.2;
            this.girl.parts.leftArm.rotation.z = -0.3 + moveProgress * 1.2;
        } else {
            // Hug hold
            this.boy.group.position.x = this.initialBoyX + 0.3;
            this.girl.group.position.x = this.initialGirlX - 0.3;
            this.boy.parts.rightArm.rotation.z = -0.9;
            this.girl.parts.leftArm.rotation.z = 0.9;
        }

        // Blushing
        if (progress > 0.4) {
            const blushIntensity = Math.min((progress - 0.4) * 2, 1);
            this.boy.parts.leftCheek.material.opacity = blushIntensity * 0.6;
            this.boy.parts.rightCheek.material.opacity = blushIntensity * 0.6;
            this.girl.parts.leftCheek.material.opacity = blushIntensity * 0.6;
            this.girl.parts.rightCheek.material.opacity = blushIntensity * 0.6;
        }
    }
}

class CheekKissAnimation extends AnimationManager {
    constructor(boy, girl, isBoyTarget) {
        super(boy);
        this.boy = boy;
        this.girl = girl;
        this.isBoyTarget = isBoyTarget;
        this.duration = 1200;
    }

    update() {
        const progress = super.update();
        if (this.isBoyTarget) {
            if (progress < 0.4) {
                this.girl.group.position.x += 0.05 * (progress / 0.4);
            } else if (progress < 0.6) {
                this.girl.group.position.x -= 0.05 * ((progress - 0.4) / 0.2);
            }
            if (progress > 0.3) {
                this.boy.parts.leftCheek.material.opacity = Math.min((progress - 0.3) * 3, 0.8);
                this.boy.parts.rightCheek.material.opacity = Math.min((progress - 0.3) * 3, 0.8);
            }
        } else {
            if (progress < 0.4) {
                this.boy.group.position.x -= 0.05 * (progress / 0.4);
            } else if (progress < 0.6) {
                this.boy.group.position.x += 0.05 * ((progress - 0.4) / 0.2);
            }
            if (progress > 0.3) {
                this.girl.parts.leftCheek.material.opacity = Math.min((progress - 0.3) * 3, 0.8);
                this.girl.parts.rightCheek.material.opacity = Math.min((progress - 0.3) * 3, 0.8);
            }
        }
    }
}

class NoseKissAnimation extends AnimationManager {
    constructor(boy, girl, isBoyTarget) {
        super(boy);
        this.boy = boy;
        this.girl = girl;
        this.isBoyTarget = isBoyTarget;
        this.duration = 1000;
    }

    update() {
        const progress = super.update();
        if (this.isBoyTarget) {
            if (progress < 0.4) {
                this.girl.group.position.z += 0.1 * (progress / 0.4);
            } else if (progress < 0.7) {
                this.girl.group.position.z -= 0.1 * ((progress - 0.4) / 0.3);
            }
        } else {
            if (progress < 0.4) {
                this.boy.group.position.z += 0.1 * (progress / 0.4);
            } else if (progress < 0.7) {
                this.boy.group.position.z -= 0.1 * ((progress - 0.4) / 0.3);
            }
        }
        // Blushing
        if (progress > 0.2) {
            const blushIntensity = Math.min((progress - 0.2) * 2, 1);
            this.boy.parts.leftCheek.material.opacity = blushIntensity * 0.7;
            this.boy.parts.rightCheek.material.opacity = blushIntensity * 0.7;
            this.girl.parts.leftCheek.material.opacity = blushIntensity * 0.7;
            this.girl.parts.rightCheek.material.opacity = blushIntensity * 0.7;
        }
    }
}

class HoldHandsAnimation extends AnimationManager {
    constructor(boy, girl) {
        super(boy);
        this.boy = boy;
        this.girl = girl;
        this.duration = 1500;
        this.initialBoyHandX = boy.parts.rightHand.position.x;
        this.initialGirlHandX = girl.parts.leftHand.position.x;
    }

    update() {
        const progress = super.update();
        const moveProgress = Math.min(progress / 0.6, 1);
        this.boy.parts.rightHand.position.x = this.initialBoyHandX - moveProgress * 0.2;
        this.girl.parts.leftHand.position.x = this.initialGirlHandX + moveProgress * 0.2;

        // Blushing while holding hands
        if (progress > 0.3) {
            const blushIntensity = Math.min((progress - 0.3) * 2, 0.5);
            this.boy.parts.leftCheek.material.opacity = blushIntensity;
            this.boy.parts.rightCheek.material.opacity = blushIntensity;
            this.girl.parts.leftCheek.material.opacity = blushIntensity;
            this.girl.parts.rightCheek.material.opacity = blushIntensity;
        }
    }
}

class DanceAnimation extends AnimationManager {
    constructor(boy, girl) {
        super(boy);
        this.boy = boy;
        this.girl = girl;
        this.duration = 3000;
    }

    update() {
        const progress = super.update();
        const danceWave = Math.sin(progress * Math.PI * 4);

        // Girl swings around boy's index finger (simulated)
        const swingAngle = danceWave * 0.5;
        this.girl.group.position.x = 1 + Math.sin(swingAngle) * 0.5;
        this.girl.group.position.z = Math.cos(swingAngle) * 0.3;
        this.girl.group.rotation.y = swingAngle;

        // Boy sways
        this.boy.group.rotation.z = danceWave * 0.1;
        this.boy.parts.rightArm.rotation.z = 0.3 + danceWave * 0.3;

        // Smiling (eyes get slightly squinted, cheerful)
        if (progress > 0.2) {
            const smileIntensity = Math.min((progress - 0.2) * 2, 1);
            this.boy.parts.leftCheek.material.opacity = smileIntensity * 0.4;
            this.boy.parts.rightCheek.material.opacity = smileIntensity * 0.4;
            this.girl.parts.leftCheek.material.opacity = smileIntensity * 0.4;
            this.girl.parts.rightCheek.material.opacity = smileIntensity * 0.4;
        }
    }
}

function playAnimation(action, controlCharacter) {
    if (controlCharacter === 'nyanesh') {
        // Nyanesh controls the boy
        const targetCharacter = boyModel;
        const otherCharacter = girlModel;

        switch (action) {
            case 'wave':
                targetCharacter.animationQueue.push(new WaveAnimation(targetCharacter));
                break;
            case 'handshake':
                targetCharacter.animationQueue.push(new HandshakeAnimation(targetCharacter, otherCharacter));
                break;
            case 'highfive':
                targetCharacter.animationQueue.push(new HighFiveAnimation(targetCharacter, otherCharacter));
                break;
            case 'slap':
                targetCharacter.animationQueue.push(new SlapAnimation(otherCharacter, targetCharacter));
                break;
            case 'hug':
                targetCharacter.animationQueue.push(new HugAnimation(targetCharacter, otherCharacter));
                break;
            case 'cheek-kiss':
                targetCharacter.animationQueue.push(new CheekKissAnimation(targetCharacter, otherCharacter, true));
                break;
            case 'nose-kiss':
                targetCharacter.animationQueue.push(new NoseKissAnimation(targetCharacter, otherCharacter, true));
                break;
            case 'hold-hands':
                targetCharacter.animationQueue.push(new HoldHandsAnimation(targetCharacter, otherCharacter));
                break;
            case 'dance':
                targetCharacter.animationQueue.push(new DanceAnimation(targetCharacter, otherCharacter));
                break;
        }
    } else if (controlCharacter === 'ishita') {
        // Ishita controls the girl
        const targetCharacter = girlModel;
        const otherCharacter = boyModel;

        switch (action) {
            case 'wave':
                targetCharacter.animationQueue.push(new WaveAnimation(targetCharacter));
                break;
            case 'handshake':
                targetCharacter.animationQueue.push(new HandshakeAnimation(otherCharacter, targetCharacter));
                break;
            case 'highfive':
                targetCharacter.animationQueue.push(new HighFiveAnimation(otherCharacter, targetCharacter));
                break;
            case 'slap':
                targetCharacter.animationQueue.push(new SlapAnimation(targetCharacter, otherCharacter));
                break;
            case 'hug':
                targetCharacter.animationQueue.push(new HugAnimation(otherCharacter, targetCharacter));
                break;
            case 'cheek-kiss':
                targetCharacter.animationQueue.push(new CheekKissAnimation(otherCharacter, targetCharacter, false));
                break;
            case 'nose-kiss':
                targetCharacter.animationQueue.push(new NoseKissAnimation(otherCharacter, targetCharacter, false));
                break;
            case 'hold-hands':
                targetCharacter.animationQueue.push(new HoldHandsAnimation(otherCharacter, targetCharacter));
                break;
            case 'dance':
                targetCharacter.animationQueue.push(new DanceAnimation(otherCharacter, targetCharacter));
                break;
        }
    }
}