// Character Creation and Management

class Character {
    constructor(x, y, z, isGirl = true) {
        this.group = new THREE.Group();
        this.isGirl = isGirl;
        this.position = new Vector3(x, y, z);
        this.animations = {};
        this.currentAnimation = null;
        this.isAnimating = false;
        this.animations = [];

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
        this.head = new THREE.Mesh(headGeometry, skinMaterial);
        this.head.position.y = 1.3;
        this.head.castShadow = true;
        this.group.add(this.head);

        // Hair
        const hairGeometry = new THREE.IcosahedronGeometry(0.32, 4);
        const hairMaterial = new THREE.MeshStandardMaterial({
            color: 0x2c2416,
            roughness: 0.6
        });
        this.hair = new THREE.Mesh(hairGeometry, hairMaterial);
        this.hair.position.y = 1.35;
        this.hair.castShadow = true;
        this.group.add(this.hair);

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
        this.leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        this.leftEye.position.set(-0.1, 1.35, 0.25);
        this.group.add(this.leftEye);

        this.rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        this.rightEye.position.set(0.1, 1.35, 0.25);
        this.group.add(this.rightEye);

        // Cheeks (for blushing)
        const cheekGeometry = new THREE.CircleGeometry(0.08, 16);
        const cheekMaterial = new THREE.MeshStandardMaterial({
            color: 0xffb3d9,
            roughness: 0.7,
            emissive: 0x0,
            transparent: true,
            opacity: 0
        });
        this.leftCheek = new THREE.Mesh(cheekGeometry, cheekMaterial);
        this.leftCheek.position.set(-0.15, 1.2, 0.28);
        this.leftCheek.rotation.z = 0.3;
        this.group.add(this.leftCheek);

        this.rightCheek = new THREE.Mesh(cheekGeometry, cheekMaterial);
        this.rightCheek.position.set(0.15, 1.2, 0.28);
        this.rightCheek.rotation.z = -0.3;
        this.group.add(this.rightCheek);

        // Mouth
        const mouthGeometry = new THREE.BufferGeometry();
        const mouthVertices = new Float32Array([
            -0.1, 0, 0, 0.1, 0, 0, 0, -0.05, 0
        ]);
        mouthGeometry.setAttribute('position', new THREE.BufferAttribute(mouthVertices, 3));
        const mouthMaterial = new THREE.LineBasicMaterial({ color: 0xc85a75, linewidth: 2 });
        this.mouth = new THREE.Line(mouthGeometry, mouthMaterial);
        this.mouth.position.set(0, 1.05, 0.3);
        this.group.add(this.mouth);

        // Body (Pink flowy top)
        const torsoGeometry = new THREE.BoxGeometry(0.3, 0.5, 0.25);
        const pinkTopMaterial = new THREE.MeshStandardMaterial({
            color: 0xe8a5c6,
            roughness: 0.6
        });
        this.torso = new THREE.Mesh(torsoGeometry, pinkTopMaterial);
        this.torso.position.y = 0.75;
        this.torso.castShadow = true;
        this.group.add(this.torso);

        // Flowy skirt part
        const skirtGeometry = new THREE.CylinderGeometry(0.2, 0.25, 0.3, 16);
        this.skirt = new THREE.Mesh(skirtGeometry, pinkTopMaterial);
        this.skirt.position.y = 0.45;
        this.skirt.castShadow = true;
        this.group.add(this.skirt);

        // Arms
        const armGeometry = new THREE.CylinderGeometry(0.06, 0.06, 0.5, 16);
        const armMaterial = new THREE.MeshStandardMaterial({
            color: 0xe6c5a0,
            roughness: 0.5
        });
        this.leftArm = new THREE.Mesh(armGeometry, armMaterial);
        this.leftArm.position.set(-0.2, 1, 0);
        this.leftArm.rotation.z = -0.3;
        this.leftArm.castShadow = true;
        this.group.add(this.leftArm);

        this.rightArm = new THREE.Mesh(armGeometry, armMaterial);
        this.rightArm.position.set(0.2, 1, 0);
        this.rightArm.rotation.z = 0.3;
        this.rightArm.castShadow = true;
        this.group.add(this.rightArm);

        // Hands
        const handGeometry = new THREE.SphereGeometry(0.06, 16, 16);
        const handMaterial = new THREE.MeshStandardMaterial({
            color: 0xe6c5a0,
            roughness: 0.5
        });
        this.leftHand = new THREE.Mesh(handGeometry, handMaterial);
        this.leftHand.position.set(-0.22, 0.75, 0);
        this.leftHand.castShadow = true;
        this.group.add(this.leftHand);

        this.rightHand = new THREE.Mesh(handGeometry, handMaterial);
        this.rightHand.position.set(0.22, 0.75, 0);
        this.rightHand.castShadow = true;
        this.group.add(this.rightHand);

        // Legs
        const legGeometry = new THREE.CylinderGeometry(0.08, 0.08, 0.5, 16);
        const jeansMaterial = new THREE.MeshStandardMaterial({
            color: 0x4a6fa5,
            roughness: 0.7
        });
        this.leftLeg = new THREE.Mesh(legGeometry, jeansMaterial);
        this.leftLeg.position.set(-0.1, 0.15, 0);
        this.leftLeg.castShadow = true;
        this.group.add(this.leftLeg);

        this.rightLeg = new THREE.Mesh(legGeometry, jeansMaterial);
        this.rightLeg.position.set(0.1, 0.15, 0);
        this.rightLeg.castShadow = true;
        this.group.add(this.rightLeg);

        // Shoes (white sneakers)
        const shoeGeometry = new THREE.BoxGeometry(0.12, 0.08, 0.18);
        const shoeMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.6
        });
        this.leftShoe = new THREE.Mesh(shoeGeometry, shoeMaterial);
        this.leftShoe.position.set(-0.1, -0.05, 0);
        this.leftShoe.castShadow = true;
        this.group.add(this.leftShoe);

        this.rightShoe = new THREE.Mesh(shoeGeometry, shoeMaterial);
        this.rightShoe.position.set(0.1, -0.05, 0);
        this.rightShoe.castShadow = true;
        this.group.add(this.rightShoe);
    }

    createBoyBody() {
        // Head
        const headGeometry = new THREE.SphereGeometry(0.3, 32, 32);
        const skinMaterial = new THREE.MeshStandardMaterial({
            color: 0xe6c5a0,
            roughness: 0.5,
            metalness: 0.1
        });
        this.head = new THREE.Mesh(headGeometry, skinMaterial);
        this.head.position.y = 1.3;
        this.head.castShadow = true;
        this.group.add(this.head);

        // Hair (Black curly)
        const hairGeometry = new THREE.IcosahedronGeometry(0.32, 4);
        const hairMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a1a1a,
            roughness: 0.7
        });
        this.hair = new THREE.Mesh(hairGeometry, hairMaterial);
        this.hair.position.y = 1.35;
        this.hair.castShadow = true;
        this.group.add(this.hair);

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
        this.leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        this.leftEye.position.set(-0.1, 1.35, 0.25);
        this.group.add(this.leftEye);

        this.rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
        this.rightEye.position.set(0.1, 1.35, 0.25);
        this.group.add(this.rightEye);

        // Cheeks (for blushing)
        const cheekGeometry = new THREE.CircleGeometry(0.08, 16);
        const cheekMaterial = new THREE.MeshStandardMaterial({
            color: 0xffb3d9,
            roughness: 0.7,
            emissive: 0x0,
            transparent: true,
            opacity: 0
        });
        this.leftCheek = new THREE.Mesh(cheekGeometry, cheekMaterial);
        this.leftCheek.position.set(-0.15, 1.2, 0.28);
        this.leftCheek.rotation.z = 0.3;
        this.group.add(this.leftCheek);

        this.rightCheek = new THREE.Mesh(cheekGeometry, cheekMaterial);
        this.rightCheek.position.set(0.15, 1.2, 0.28);
        this.rightCheek.rotation.z = -0.3;
        this.group.add(this.rightCheek);

        // Body (Checkered shirt - brown and dark blue)
        const torsoGeometry = new THREE.BoxGeometry(0.35, 0.55, 0.25);
        const shirtMaterial = new THREE.MeshStandardMaterial({
            color: 0x4a3a2a,
            roughness: 0.6
        });
        this.torso = new THREE.Mesh(torsoGeometry, shirtMaterial);
        this.torso.position.y = 0.75;
        this.torso.castShadow = true;
        this.group.add(this.torso);

        // Checkered pattern (visual detail)
        const checkGeometry = new THREE.PlaneGeometry(0.35, 0.55);
        const checkCanvas = document.createElement('canvas');
        checkCanvas.width = 128;
        checkCanvas.height = 128;
        const ctx = checkCanvas.getContext('2d');
        const colors = ['#3d3a4a', '#6d8fa5'];
        for (let y = 0; y < 8; y++) {
            for (let x = 0; x < 8; x++) {
                ctx.fillStyle = colors[(x + y) % 2];
                ctx.fillRect(x * 16, y * 16, 16, 16);
            }
        }
        const checkTexture = new THREE.CanvasTexture(checkCanvas);
        const checkMaterial = new THREE.MeshStandardMaterial({ map: checkTexture });
        const checkPlane = new THREE.Mesh(checkGeometry, checkMaterial);
        checkPlane.position.z = 0.13;
        checkPlane.position.y = 0.75;
        this.group.add(checkPlane);

        // Arms
        const armGeometry = new THREE.CylinderGeometry(0.06, 0.06, 0.45, 16);
        const armMaterial = new THREE.MeshStandardMaterial({
            color: 0x4a3a2a,
            roughness: 0.6
        });
        this.leftArm = new THREE.Mesh(armGeometry, armMaterial);
        this.leftArm.position.set(-0.2, 1.05, 0);
        this.leftArm.rotation.z = -0.3;
        this.leftArm.castShadow = true;
        this.group.add(this.leftArm);

        this.rightArm = new THREE.Mesh(armGeometry, armMaterial);
        this.rightArm.position.set(0.2, 1.05, 0);
        this.rightArm.rotation.z = 0.3;
        this.rightArm.castShadow = true;
        this.group.add(this.rightArm);

        // Hands
        const handGeometry = new THREE.SphereGeometry(0.06, 16, 16);
        const handMaterial = new THREE.MeshStandardMaterial({
            color: 0xe6c5a0,
            roughness: 0.5
        });
        this.leftHand = new THREE.Mesh(handGeometry, handMaterial);
        this.leftHand.position.set(-0.22, 0.8, 0);
        this.leftHand.castShadow = true;
        this.group.add(this.leftHand);

        this.rightHand = new THREE.Mesh(handGeometry, handMaterial);
        this.rightHand.position.set(0.22, 0.8, 0);
        this.rightHand.castShadow = true;
        this.group.add(this.rightHand);

        // Legs
        const legGeometry = new THREE.CylinderGeometry(0.08, 0.08, 0.5, 16);
        const jeansMaterial = new THREE.MeshStandardMaterial({
            color: 0x4a6fa5,
            roughness: 0.7
        });
        this.leftLeg = new THREE.Mesh(legGeometry, jeansMaterial);
        this.leftLeg.position.set(-0.12, 0.15, 0);
        this.leftLeg.castShadow = true;
        this.group.add(this.leftLeg);

        this.rightLeg = new THREE.Mesh(legGeometry, jeansMaterial);
        this.rightLeg.position.set(0.12, 0.15, 0);
        this.rightLeg.castShadow = true;
        this.group.add(this.rightLeg);

        // Shoes (black)
        const shoeGeometry = new THREE.BoxGeometry(0.12, 0.08, 0.18);
        const shoeMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a1a1a,
            roughness: 0.6
        });
        this.leftShoe = new THREE.Mesh(shoeGeometry, shoeMaterial);
        this.leftShoe.position.set(-0.12, -0.05, 0);
        this.leftShoe.castShadow = true;
        this.group.add(this.leftShoe);

        this.rightShoe = new THREE.Mesh(shoeGeometry, shoeMaterial);
        this.rightShoe.position.set(0.12, -0.05, 0);
        this.rightShoe.castShadow = true;
        this.group.add(this.rightShoe);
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
    girlModel.animationQueue = [];
}

function createBoy() {
    boyModel = new Character(1, 0, 0, false);
    boyModel.animationQueue = [];
}