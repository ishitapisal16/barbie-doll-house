// Character Creation and Management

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
        const headGeometry = new THREE.SphereGeometry(0.3, 32, 32);
        const skinMaterial = new THREE.MeshStandardMaterial({
            color: 0xe6c5a0,
            roughness: 0.5,
            metalness: 0.1
        });
        this.parts.head = new THREE.Mesh(headGeometry, skinMaterial);
        this.parts.head.position.y = 1.3;
        this.parts.head.castShadow = true;
        this.group.add(this.parts.head);

        // Hair
        const hairGeometry = new THREE.IcosahedronGeometry(0.32, 4);
        const hairMaterial = new THREE.MeshStandardMaterial({
            color: 0x2c2416,
            roughness: 0.6
        });
        this.parts.hair = new THREE.Mesh(hairGeometry, hairMaterial);
        this.parts.hair.position.y = 1.35;
        this.parts.hair.castShadow = true;
        this.group.add(this.parts.hair);

        // Hair Curls (Wavy effect)
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const curveGeometry = new THREE.SphereGeometry(0.06, 16, 16);
            const curl = new THREE.Mesh(curveGeometry, hairMaterial);
            curl.position.set(
                Math.cos(angle) * 0.35,
                1.2 + Math.sin(angle * 2) * 0.15,
                Math.sin(angle) * 0.35
            );
            curl.castShadow = true;
            this.group.add(curl);
        }

        // Eyes
        const eyeGeometry = new THREE.SphereGeometry(0.08, 16, 16);
        const eyeMaterial = new THREE.MeshStandardMaterial({
            color: 0x5c3d2e,
            roughness: 0.3
        });
        this.parts.leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        this.parts.leftEye.position.set(-0.1, 1.35, 0.25);
        this.group.add(this.parts.leftEye);

        this.parts.rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        this.parts.rightEye.position.set(0.1, 1.35, 0.25);
        this.group.add(this.parts.rightEye);

        // Cheeks (for blushing)
        const cheekGeometry = new THREE.CircleGeometry(0.08, 16);
        const cheekMaterial = new THREE.MeshStandardMaterial({
            color: 0xffb3d9,
            roughness: 0.7,
            emissive: 0x0,
            transparent: true,
            opacity: 0
        });
        this.parts.leftCheek = new THREE.Mesh(cheekGeometry, cheekMaterial);
        this.parts.leftCheek.position.set(-0.15, 1.2, 0.28);
        this.parts.leftCheek.rotation.z = 0.3;
        this.group.add(this.parts.leftCheek);

        this.parts.rightCheek = new THREE.Mesh(cheekGeometry, cheekMaterial);
        this.parts.rightCheek.position.set(0.15, 1.2, 0.28);
        this.parts.rightCheek.rotation.z = -0.3;
        this.group.add(this.parts.rightCheek);

        // Body (Pink flowy top)
        const torsoGeometry = new THREE.BoxGeometry(0.3, 0.5, 0.25);
        const pinkTopMaterial = new THREE.MeshStandardMaterial({
            color: 0xe8a5c6,
            roughness: 0.6
        });
        this.parts.torso = new THREE.Mesh(torsoGeometry, pinkTopMaterial);
        this.parts.torso.position.y = 0.75;
        this.parts.torso.castShadow = true;
        this.group.add(this.parts.torso);

        // Flowy skirt part
        const skirtGeometry = new THREE.CylinderGeometry(0.2, 0.25, 0.3, 16);
        this.parts.skirt = new THREE.Mesh(skirtGeometry, pinkTopMaterial);
        this.parts.skirt.position.y = 0.45;
        this.parts.skirt.castShadow = true;
        this.group.add(this.parts.skirt);

        // Arms
        const armGeometry = new THREE.CylinderGeometry(0.06, 0.06, 0.5, 16);
        const armMaterial = new THREE.MeshStandardMaterial({
            color: 0xe6c5a0,
            roughness: 0.5
        });
        this.parts.leftArm = new THREE.Mesh(armGeometry, armMaterial);
        this.parts.leftArm.position.set(-0.2, 1, 0);
        this.parts.leftArm.rotation.z = -0.3;
        this.parts.leftArm.castShadow = true;
        this.group.add(this.parts.leftArm);

        this.parts.rightArm = new THREE.Mesh(armGeometry, armMaterial);
        this.parts.rightArm.position.set(0.2, 1, 0);
        this.parts.rightArm.rotation.z = 0.3;
        this.parts.rightArm.castShadow = true;
        this.group.add(this.parts.rightArm);

        // Hands
        const handGeometry = new THREE.SphereGeometry(0.06, 16, 16);
        const handMaterial = new THREE.MeshStandardMaterial({
            color: 0xe6c5a0,
            roughness: 0.5
        });
        this.parts.leftHand = new THREE.Mesh(handGeometry, handMaterial);
        this.parts.leftHand.position.set(-0.22, 0.75, 0);
        this.parts.leftHand.castShadow = true;
        this.group.add(this.parts.leftHand);

        this.parts.rightHand = new THREE.Mesh(handGeometry, handMaterial);
        this.parts.rightHand.position.set(0.22, 0.75, 0);
        this.parts.rightHand.castShadow = true;
        this.group.add(this.parts.rightHand);

        // Legs
        const legGeometry = new THREE.CylinderGeometry(0.08, 0.08, 0.5, 16);
        const jeansMaterial = new THREE.MeshStandardMaterial({
            color: 0x4a6fa5,
            roughness: 0.7
        });
        this.parts.leftLeg = new THREE.Mesh(legGeometry, jeansMaterial);
        this.parts.leftLeg.position.set(-0.1, 0.15, 0);
        this.parts.leftLeg.castShadow = true;
        this.group.add(this.parts.leftLeg);

        this.parts.rightLeg = new THREE.Mesh(legGeometry, jeansMaterial);
        this.parts.rightLeg.position.set(0.1, 0.15, 0);
        this.parts.rightLeg.castShadow = true;
        this.group.add(this.parts.rightLeg);

        // Shoes (white sneakers)
        const shoeGeometry = new THREE.BoxGeometry(0.12, 0.08, 0.18);
        const shoeMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.6
        });
        this.parts.leftShoe = new THREE.Mesh(shoeGeometry, shoeMaterial);
        this.parts.leftShoe.position.set(-0.1, -0.05, 0);
        this.parts.leftShoe.castShadow = true;
        this.group.add(this.parts.leftShoe);

        this.parts.rightShoe = new THREE.Mesh(shoeGeometry, shoeMaterial);
        this.parts.rightShoe.position.set(0.1, -0.05, 0);
        this.parts.rightShoe.castShadow = true;
        this.group.add(this.parts.rightShoe);
    }

    createBoyBody() {
        // Head
        const headGeometry = new THREE.SphereGeometry(0.3, 32, 32);
        const skinMaterial = new THREE.MeshStandardMaterial({
            color: 0xe6c5a0,
            roughness: 0.5,
            metalness: 0.1
        });
        this.parts.head = new THREE.Mesh(headGeometry, skinMaterial);
        this.parts.head.position.y = 1.3;
        this.parts.head.castShadow = true;
        this.group.add(this.parts.head);

        // Hair (Black curly)
        const hairGeometry = new THREE.IcosahedronGeometry(0.32, 4);
        const hairMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a1a1a,
            roughness: 0.7
        });
        this.parts.hair = new THREE.Mesh(hairGeometry, hairMaterial);
        this.parts.hair.position.y = 1.35;
        this.parts.hair.castShadow = true;
        this.group.add(this.parts.hair);

        // Curly hair details
        for (let i = 0; i < 10; i++) {
            const angle = (i / 10) * Math.PI * 2;
            const curveGeometry = new THREE.SphereGeometry(0.08, 16, 16);
            const curl = new THREE.Mesh(curveGeometry, hairMaterial);
            curl.position.set(
                Math.cos(angle) * 0.33,
                1.25 + Math.sin(angle * 1.5) * 0.1,
                Math.sin(angle) * 0.33
            );
            curl.castShadow = true;
            this.group.add(curl);
        }

        // Eyes
        const eyeGeometry = new THREE.SphereGeometry(0.08, 16, 16);
        const eyeMaterial = new THREE.MeshStandardMaterial({
            color: 0x5c3d2e,
            roughness: 0.3
        });
        this.parts.leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        this.parts.leftEye.position.set(-0.1, 1.35, 0.25);
        this.group.add(this.parts.leftEye);

        this.parts.rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        this.parts.rightEye.position.set(0.1, 1.35, 0.25);
        this.group.add(this.parts.rightEye);

        // Cheeks (for blushing)
        const cheekGeometry = new THREE.CircleGeometry(0.08, 16);
        const cheekMaterial = new THREE.MeshStandardMaterial({
            color: 0xffb3d9,
            roughness: 0.7,
            emissive: 0x0,
            transparent: true,
            opacity: 0
        });
        this.parts.leftCheek = new THREE.Mesh(cheekGeometry, cheekMaterial);
        this.parts.leftCheek.position.set(-0.15, 1.2, 0.28);
        this.parts.leftCheek.rotation.z = 0.3;
        this.group.add(this.parts.leftCheek);

        this.parts.rightCheek = new THREE.Mesh(cheekGeometry, cheekMaterial);
        this.parts.rightCheek.position.set(0.15, 1.2, 0.28);
        this.parts.rightCheek.rotation.z = -0.3;
        this.group.add(this.parts.rightCheek);

        // Body (Checkered shirt - brown and dark blue)
        const torsoGeometry = new THREE.BoxGeometry(0.35, 0.55, 0.25);
        const shirtMaterial = new THREE.MeshStandardMaterial({
            color: 0x4a3a2a,
            roughness: 0.6
        });
        this.parts.torso = new THREE.Mesh(torsoGeometry, shirtMaterial);
        this.parts.torso.position.y = 0.75;
        this.parts.torso.castShadow = true;
        this.group.add(this.parts.torso);

        // Arms
        const armGeometry = new THREE.CylinderGeometry(0.06, 0.06, 0.45, 16);
        const armMaterial = new THREE.MeshStandardMaterial({
            color: 0x4a3a2a,
            roughness: 0.6
        });
        this.parts.leftArm = new THREE.Mesh(armGeometry, armMaterial);
        this.parts.leftArm.position.set(-0.2, 1.05, 0);
        this.parts.leftArm.rotation.z = -0.3;
        this.parts.leftArm.castShadow = true;
        this.group.add(this.parts.leftArm);

        this.parts.rightArm = new THREE.Mesh(armGeometry, armMaterial);
        this.parts.rightArm.position.set(0.2, 1.05, 0);
        this.parts.rightArm.rotation.z = 0.3;
        this.parts.rightArm.castShadow = true;
        this.group.add(this.parts.rightArm);

        // Hands
        const handGeometry = new THREE.SphereGeometry(0.06, 16, 16);
        const handMaterial = new THREE.MeshStandardMaterial({
            color: 0xe6c5a0,
            roughness: 0.5
        });
        this.parts.leftHand = new THREE.Mesh(handGeometry, handMaterial);
        this.parts.leftHand.position.set(-0.22, 0.8, 0);
        this.parts.leftHand.castShadow = true;
        this.group.add(this.parts.leftHand);

        this.parts.rightHand = new THREE.Mesh(handGeometry, handMaterial);
        this.parts.rightHand.position.set(0.22, 0.8, 0);
        this.parts.rightHand.castShadow = true;
        this.group.add(this.parts.rightHand);

        // Legs
        const legGeometry = new THREE.CylinderGeometry(0.08, 0.08, 0.5, 16);
        const jeansMaterial = new THREE.MeshStandardMaterial({
            color: 0x4a6fa5,
            roughness: 0.7
        });
        this.parts.leftLeg = new THREE.Mesh(legGeometry, jeansMaterial);
        this.parts.leftLeg.position.set(-0.12, 0.15, 0);
        this.parts.leftLeg.castShadow = true;
        this.group.add(this.parts.leftLeg);

        this.parts.rightLeg = new THREE.Mesh(legGeometry, jeansMaterial);
        this.parts.rightLeg.position.set(0.12, 0.15, 0);
        this.parts.rightLeg.castShadow = true;
        this.group.add(this.parts.rightLeg);

        // Shoes (black)
        const shoeGeometry = new THREE.BoxGeometry(0.12, 0.08, 0.18);
        const shoeMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a1a1a,
            roughness: 0.6
        });
        this.parts.leftShoe = new THREE.Mesh(shoeGeometry, shoeMaterial);
        this.parts.leftShoe.position.set(-0.12, -0.05, 0);
        this.parts.leftShoe.castShadow = true;
        this.group.add(this.parts.leftShoe);

        this.parts.rightShoe = new THREE.Mesh(shoeGeometry, shoeMaterial);
        this.parts.rightShoe.position.set(0.12, -0.05, 0);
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