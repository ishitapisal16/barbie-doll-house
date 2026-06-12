// Character Creation and Management - IMPROVED VERSION

class Character {
    constructor(x, y, z, isGirl = true) {
        this.group = new THREE.Group();
        this.isGirl = isGirl;
        this.animationQueue = [];
        this.parts = {};

        this.createBody();
        this.group.position.set(x, y, z);
        scene.add(this.group);
    }

    createBody() {
        if (this.isGirl) {
            this.createGirlBody();
        } else {
            this.createBoyBody();
        }
    }

    createGirlBody() {
        // Head
        const headGeometry = new THREE.SphereGeometry(0.25, 32, 32);
        const skinMaterial = new THREE.MeshStandardMaterial({
            color: 0xf4b8a0,
            roughness: 0.4,
            metalness: 0
        });
        this.parts.head = new THREE.Mesh(headGeometry, skinMaterial);
        this.parts.head.position.y = 1.6;
        this.parts.head.castShadow = true;
        this.group.add(this.parts.head);

        // Long Wavy Black Hair
        const hairGroup = new THREE.Group();
        hairGroup.position.y = 1.6;
        
        // Main hair volume
        const hairGeometry = new THREE.SphereGeometry(0.27, 32, 32);
        const hairMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a0f0a,
            roughness: 0.7,
            metalness: 0.1
        });
        const mainHair = new THREE.Mesh(hairGeometry, hairMaterial);
        hairGroup.add(mainHair);

        // Long hair waves down sides
        for (let i = 0; i < 12; i++) {
            const angle = (i / 12) * Math.PI * 2;
            const waveGeometry = new THREE.SphereGeometry(0.08, 16, 16);
            const wavePiece = new THREE.Mesh(waveGeometry, hairMaterial);
            wavePiece.position.set(
                Math.cos(angle) * 0.32,
                -0.2 - Math.sin(i / 6) * 0.3,
                Math.sin(angle) * 0.32
            );
            wavePiece.scale.set(1, 1.5, 1);
            hairGroup.add(wavePiece);
        }
        this.group.add(hairGroup);

        // Eyes (larger, more expressive)
        const eyeGeometry = new THREE.SphereGeometry(0.07, 20, 20);
        const eyeMaterial = new THREE.MeshStandardMaterial({
            color: 0x4a3728,
            roughness: 0.2
        });
        this.parts.leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        this.parts.leftEye.position.set(-0.08, 1.65, 0.2);
        this.group.add(this.parts.leftEye);

        this.parts.rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        this.parts.rightEye.position.set(0.08, 1.65, 0.2);
        this.group.add(this.parts.rightEye);

        // Eye highlights
        const highlightGeometry = new THREE.SphereGeometry(0.02, 8, 8);
        const highlightMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.1,
            emissive: 0x333333
        });
        const leftHighlight = new THREE.Mesh(highlightGeometry, highlightMaterial);
        leftHighlight.position.set(-0.085, 1.67, 0.24);
        this.group.add(leftHighlight);
        const rightHighlight = new THREE.Mesh(highlightGeometry, highlightMaterial);
        rightHighlight.position.set(0.085, 1.67, 0.24);
        this.group.add(rightHighlight);

        // Cheeks (for blushing)
        const cheekGeometry = new THREE.CircleGeometry(0.07, 16);
        const cheekMaterial = new THREE.MeshStandardMaterial({
            color: 0xf5a9c1,
            roughness: 0.8,
            transparent: true,
            opacity: 0
        });
        this.parts.leftCheek = new THREE.Mesh(cheekGeometry, cheekMaterial);
        this.parts.leftCheek.position.set(-0.12, 1.55, 0.22);
        this.parts.leftCheek.rotation.z = 0.3;
        this.group.add(this.parts.leftCheek);

        this.parts.rightCheek = new THREE.Mesh(cheekGeometry, cheekMaterial);
        this.parts.rightCheek.position.set(0.12, 1.55, 0.22);
        this.parts.rightCheek.rotation.z = -0.3;
        this.group.add(this.parts.rightCheek);

        // Mouth
        const mouthCurveGeometry = new THREE.BufferGeometry();
        const mouthPoints = [];
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            mouthPoints.push(new THREE.Vector3(
                t - 0.5,
                -0.05 - Math.sin(t * Math.PI) * 0.03,
                0.25
            ));
        }
        mouthCurveGeometry.setFromPoints(mouthPoints);
        const mouthMaterial = new THREE.LineBasicMaterial({ color: 0xd4697d, linewidth: 3 });
        const mouth = new THREE.Line(mouthCurveGeometry, mouthMaterial);
        mouth.position.y = 1.45;
        this.group.add(mouth);

        // NECK
        const neckGeometry = new THREE.CylinderGeometry(0.1, 0.12, 0.25, 16);
        const neckMaterial = new THREE.MeshStandardMaterial({
            color: 0xf4b8a0,
            roughness: 0.4
        });
        const neck = new THREE.Mesh(neckGeometry, neckMaterial);
        neck.position.y = 1.35;
        neck.castShadow = true;
        this.group.add(neck);

        // BODY - Pink flowy top
        const torsoGeometry = new THREE.BoxGeometry(0.32, 0.5, 0.22);
        const topMaterial = new THREE.MeshStandardMaterial({
            color: 0xf5d4e6,
            roughness: 0.5
        });
        this.parts.torso = new THREE.Mesh(torsoGeometry, topMaterial);
        this.parts.torso.position.y = 1.0;
        this.parts.torso.castShadow = true;
        this.group.add(this.parts.torso);

        // Flowy skirt effect
        const skirtGeometry = new THREE.CylinderGeometry(0.25, 0.3, 0.35, 20);
        const skirtMaterial = new THREE.MeshStandardMaterial({
            color: 0xf5d4e6,
            roughness: 0.6
        });
        this.parts.skirt = new THREE.Mesh(skirtGeometry, skirtMaterial);
        this.parts.skirt.position.y = 0.65;
        this.parts.skirt.castShadow = true;
        this.group.add(this.parts.skirt);

        // ARMS - Skin tone
        const armGeometry = new THREE.CylinderGeometry(0.055, 0.055, 0.55, 16);
        const armMaterial = new THREE.MeshStandardMaterial({
            color: 0xf4b8a0,
            roughness: 0.4
        });
        this.parts.leftArm = new THREE.Mesh(armGeometry, armMaterial);
        this.parts.leftArm.position.set(-0.22, 1.15, 0);
        this.parts.leftArm.rotation.z = -0.25;
        this.parts.leftArm.castShadow = true;
        this.group.add(this.parts.leftArm);

        this.parts.rightArm = new THREE.Mesh(armGeometry, armMaterial);
        this.parts.rightArm.position.set(0.22, 1.15, 0);
        this.parts.rightArm.rotation.z = 0.25;
        this.parts.rightArm.castShadow = true;
        this.group.add(this.parts.rightArm);

        // HANDS
        const handGeometry = new THREE.SphereGeometry(0.055, 16, 16);
        const handMaterial = new THREE.MeshStandardMaterial({
            color: 0xf4b8a0,
            roughness: 0.4
        });
        this.parts.leftHand = new THREE.Mesh(handGeometry, handMaterial);
        this.parts.leftHand.position.set(-0.24, 0.85, 0);
        this.parts.leftHand.castShadow = true;
        this.group.add(this.parts.leftHand);

        this.parts.rightHand = new THREE.Mesh(handGeometry, handMaterial);
        this.parts.rightHand.position.set(0.24, 0.85, 0);
        this.parts.rightHand.castShadow = true;
        this.group.add(this.parts.rightHand);

        // LEGS - Blue baggy jeans
        const legGeometry = new THREE.CylinderGeometry(0.1, 0.11, 0.6, 16);
        const jeansMaterial = new THREE.MeshStandardMaterial({
            color: 0x5b7eb8,
            roughness: 0.7
        });
        this.parts.leftLeg = new THREE.Mesh(legGeometry, jeansMaterial);
        this.parts.leftLeg.position.set(-0.1, 0.2, 0);
        this.parts.leftLeg.castShadow = true;
        this.group.add(this.parts.leftLeg);

        this.parts.rightLeg = new THREE.Mesh(legGeometry, jeansMaterial);
        this.parts.rightLeg.position.set(0.1, 0.2, 0);
        this.parts.rightLeg.castShadow = true;
        this.group.add(this.parts.rightLeg);

        // SHOES - White sneakers
        const shoeGeometry = new THREE.BoxGeometry(0.13, 0.1, 0.2);
        const shoeMaterial = new THREE.MeshStandardMaterial({
            color: 0xfefefe,
            roughness: 0.5
        });
        this.parts.leftShoe = new THREE.Mesh(shoeGeometry, shoeMaterial);
        this.parts.leftShoe.position.set(-0.1, -0.1, 0);
        this.parts.leftShoe.castShadow = true;
        this.group.add(this.parts.leftShoe);

        this.parts.rightShoe = new THREE.Mesh(shoeGeometry, shoeMaterial);
        this.parts.rightShoe.position.set(0.1, -0.1, 0);
        this.parts.rightShoe.castShadow = true;
        this.group.add(this.parts.rightShoe);
    }

    createBoyBody() {
        // Head
        const headGeometry = new THREE.SphereGeometry(0.26, 32, 32);
        const skinMaterial = new THREE.MeshStandardMaterial({
            color: 0xf4b8a0,
            roughness: 0.4,
            metalness: 0
        });
        this.parts.head = new THREE.Mesh(headGeometry, skinMaterial);
        this.parts.head.position.y = 1.65;
        this.parts.head.castShadow = true;
        this.group.add(this.parts.head);

        // Curly Black Hair
        const hairMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a0f0a,
            roughness: 0.8,
            metalness: 0.05
        });

        // Main hair volume
        const hairGeometry = new THREE.IcosahedronGeometry(0.29, 4);
        const mainHair = new THREE.Mesh(hairGeometry, hairMaterial);
        mainHair.position.y = 1.65;
        mainHair.castShadow = true;
        this.group.add(mainHair);

        // Curly texture - add curl shapes
        for (let i = 0; i < 15; i++) {
            const angle = (i / 15) * Math.PI * 2;
            const curlGeometry = new THREE.SphereGeometry(0.08, 12, 12);
            const curl = new THREE.Mesh(curlGeometry, hairMaterial);
            curl.position.set(
                Math.cos(angle) * 0.35,
                1.65 + Math.sin(angle * 1.5) * 0.12,
                Math.sin(angle) * 0.35
            );
            curl.castShadow = true;
            this.group.add(curl);
        }

        // Eyes
        const eyeGeometry = new THREE.SphereGeometry(0.07, 20, 20);
        const eyeMaterial = new THREE.MeshStandardMaterial({
            color: 0x4a3728,
            roughness: 0.2
        });
        this.parts.leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        this.parts.leftEye.position.set(-0.09, 1.72, 0.22);
        this.group.add(this.parts.leftEye);

        this.parts.rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        this.parts.rightEye.position.set(0.09, 1.72, 0.22);
        this.group.add(this.parts.rightEye);

        // Eye highlights
        const highlightGeometry = new THREE.SphereGeometry(0.02, 8, 8);
        const highlightMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.1,
            emissive: 0x333333
        });
        const leftHighlight = new THREE.Mesh(highlightGeometry, highlightMaterial);
        leftHighlight.position.set(-0.095, 1.75, 0.27);
        this.group.add(leftHighlight);
        const rightHighlight = new THREE.Mesh(highlightGeometry, highlightMaterial);
        rightHighlight.position.set(0.095, 1.75, 0.27);
        this.group.add(rightHighlight);

        // Cheeks (for blushing)
        const cheekGeometry = new THREE.CircleGeometry(0.07, 16);
        const cheekMaterial = new THREE.MeshStandardMaterial({
            color: 0xf5a9c1,
            roughness: 0.8,
            transparent: true,
            opacity: 0
        });
        this.parts.leftCheek = new THREE.Mesh(cheekGeometry, cheekMaterial);
        this.parts.leftCheek.position.set(-0.13, 1.6, 0.24);
        this.parts.leftCheek.rotation.z = 0.3;
        this.group.add(this.parts.leftCheek);

        this.parts.rightCheek = new THREE.Mesh(cheekGeometry, cheekMaterial);
        this.parts.rightCheek.position.set(0.13, 1.6, 0.24);
        this.parts.rightCheek.rotation.z = -0.3;
        this.group.add(this.parts.rightCheek);

        // Mouth
        const mouthCurveGeometry = new THREE.BufferGeometry();
        const mouthPoints = [];
        for (let i = 0; i <= 10; i++) {
            const t = i / 10;
            mouthPoints.push(new THREE.Vector3(
                t - 0.5,
                -0.05 - Math.sin(t * Math.PI) * 0.02,
                0.27
            ));
        }
        mouthCurveGeometry.setFromPoints(mouthPoints);
        const mouthMaterial = new THREE.LineBasicMaterial({ color: 0xb8625f, linewidth: 2 });
        const mouth = new THREE.Line(mouthCurveGeometry, mouthMaterial);
        mouth.position.y = 1.5;
        this.group.add(mouth);

        // NECK
        const neckGeometry = new THREE.CylinderGeometry(0.11, 0.13, 0.25, 16);
        const neckMaterial = new THREE.MeshStandardMaterial({
            color: 0xf4b8a0,
            roughness: 0.4
        });
        const neck = new THREE.Mesh(neckGeometry, neckMaterial);
        neck.position.y = 1.40;
        neck.castShadow = true;
        this.group.add(neck);

        // BODY - Brown and blue plaid shirt
        const torsoGeometry = new THREE.BoxGeometry(0.36, 0.55, 0.24);
        const shirtMaterial = new THREE.MeshStandardMaterial({
            color: 0x6b5550,
            roughness: 0.6
        });
        this.parts.torso = new THREE.Mesh(torsoGeometry, shirtMaterial);
        this.parts.torso.position.y = 1.0;
        this.parts.torso.castShadow = true;
        this.group.add(this.parts.torso);

        // ARMS - Shirt sleeves (brown)
        const armGeometry = new THREE.CylinderGeometry(0.06, 0.06, 0.5, 16);
        const armMaterial = new THREE.MeshStandardMaterial({
            color: 0x6b5550,
            roughness: 0.6
        });
        this.parts.leftArm = new THREE.Mesh(armGeometry, armMaterial);
        this.parts.leftArm.position.set(-0.24, 1.2, 0);
        this.parts.leftArm.rotation.z = -0.2;
        this.parts.leftArm.castShadow = true;
        this.group.add(this.parts.leftArm);

        this.parts.rightArm = new THREE.Mesh(armGeometry, armMaterial);
        this.parts.rightArm.position.set(0.24, 1.2, 0);
        this.parts.rightArm.rotation.z = 0.2;
        this.parts.rightArm.castShadow = true;
        this.group.add(this.parts.rightArm);

        // HANDS - Skin tone
        const handGeometry = new THREE.SphereGeometry(0.06, 16, 16);
        const handMaterial = new THREE.MeshStandardMaterial({
            color: 0xf4b8a0,
            roughness: 0.4
        });
        this.parts.leftHand = new THREE.Mesh(handGeometry, handMaterial);
        this.parts.leftHand.position.set(-0.26, 0.9, 0);
        this.parts.leftHand.castShadow = true;
        this.group.add(this.parts.leftHand);

        this.parts.rightHand = new THREE.Mesh(handGeometry, handMaterial);
        this.parts.rightHand.position.set(0.26, 0.9, 0);
        this.parts.rightHand.castShadow = true;
        this.group.add(this.parts.rightHand);

        // LEGS - Blue jeans
        const legGeometry = new THREE.CylinderGeometry(0.105, 0.115, 0.6, 16);
        const jeansMaterial = new THREE.MeshStandardMaterial({
            color: 0x5b7eb8,
            roughness: 0.7
        });
        this.parts.leftLeg = new THREE.Mesh(legGeometry, jeansMaterial);
        this.parts.leftLeg.position.set(-0.12, 0.2, 0);
        this.parts.leftLeg.castShadow = true;
        this.group.add(this.parts.leftLeg);

        this.parts.rightLeg = new THREE.Mesh(legGeometry, jeansMaterial);
        this.parts.rightLeg.position.set(0.12, 0.2, 0);
        this.parts.rightLeg.castShadow = true;
        this.group.add(this.parts.rightLeg);

        // SHOES - Black
        const shoeGeometry = new THREE.BoxGeometry(0.14, 0.11, 0.21);
        const shoeMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a1a1a,
            roughness: 0.6
        });
        this.parts.leftShoe = new THREE.Mesh(shoeGeometry, shoeMaterial);
        this.parts.leftShoe.position.set(-0.12, -0.1, 0);
        this.parts.leftShoe.castShadow = true;
        this.group.add(this.parts.leftShoe);

        this.parts.rightShoe = new THREE.Mesh(shoeGeometry, shoeMaterial);
        this.parts.rightShoe.position.set(0.12, -0.1, 0);
        this.parts.rightShoe.castShadow = true;
        this.group.add(this.parts.rightShoe);
    }

    update() {
        // Update character animations per frame
        if (this.animationQueue && this.animationQueue.length > 0) {
            const animation = this.animationQueue[0];
            animation.update();
            if (animation.isComplete()) {
                this.animationQueue.shift();
            }
        }
    }
}

function createGirl() {
    girlModel = new Character(-1, 0, 0, true);
}

function createBoy() {
    boyModel = new Character(1, 0, 0, false);
}
