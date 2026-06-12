// Three.js Scene Setup
let scene, camera, renderer;
let houseGroup, girlModel, boyModel;

function initScene(container) {
    // Scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfae8f1);

    // Camera
    const width = container.clientWidth;
    const height = container.clientHeight;
    camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.set(0, 1.5, 4);
    camera.lookAt(0, 1, 0);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 8, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.camera.left = -10;
    directionalLight.shadow.camera.right = 10;
    directionalLight.shadow.camera.top = 10;
    directionalLight.shadow.camera.bottom = -10;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    scene.add(directionalLight);

    // House
    createHouse();

    // Characters
    createCharacters();

    // Handle window resize
    window.addEventListener('resize', onWindowResize);

    // Start animation loop
    animate();
}

function createHouse() {
    houseGroup = new THREE.Group();

    // Floor
    const floorGeometry = new THREE.PlaneGeometry(5, 4);
    const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0xd4a574,
        roughness: 0.6,
        metalness: 0.2
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    houseGroup.add(floor);

    // Back Wall
    const backWallGeometry = new THREE.PlaneGeometry(5, 3);
    const wallMaterial = new THREE.MeshStandardMaterial({
        color: 0xf5e6d3,
        roughness: 0.7
    });
    const backWall = new THREE.Mesh(backWallGeometry, wallMaterial);
    backWall.position.set(0, 1.5, -2);
    backWall.receiveShadow = true;
    houseGroup.add(backWall);

    // Roof (Triangle shape - Left)
    const roofLeftGeometry = new THREE.BufferGeometry();
    const roofLeftVertices = new Float32Array([
        -2.5, 3, -2,     // left bottom
        0, 4, -2,          // top center
        0, 3, -2           // middle center
    ]);
    roofLeftGeometry.setAttribute('position', new THREE.BufferAttribute(roofLeftVertices, 3));
    roofLeftGeometry.computeVertexNormals();
    const roofMaterial = new THREE.MeshStandardMaterial({
        color: 0xb8886f,
        roughness: 0.5,
        side: THREE.DoubleSide
    });
    const roofLeft = new THREE.Mesh(roofLeftGeometry, roofMaterial);
    roofLeft.castShadow = true;
    roofLeft.receiveShadow = true;
    houseGroup.add(roofLeft);

    // Roof (Right)
    const roofRightGeometry = new THREE.BufferGeometry();
    const roofRightVertices = new Float32Array([
        2.5, 3, -2,      // right bottom
        0, 4, -2,         // top center
        0, 3, -2          // middle center
    ]);
    roofRightGeometry.setAttribute('position', new THREE.BufferAttribute(roofRightVertices, 3));
    roofRightGeometry.computeVertexNormals();
    const roofRight = new THREE.Mesh(roofRightGeometry, roofMaterial);
    roofRight.castShadow = true;
    roofRight.receiveShadow = true;
    houseGroup.add(roofRight);

    // Decorative Roof Edge
    const edgeGeometry = new THREE.CylinderGeometry(0.08, 0.08, 5, 16);
    const edgeMaterial = new THREE.MeshStandardMaterial({
        color: 0xffd9e8,
        roughness: 0.4
    });
    const roofEdge = new THREE.Mesh(edgeGeometry, edgeMaterial);
    roofEdge.rotation.z = Math.PI / 2;
    roofEdge.position.set(0, 4, -2);
    roofEdge.castShadow = true;
    houseGroup.add(roofEdge);

    scene.add(houseGroup);
}

function createCharacters() {
    // Characters will be created in characters.js
    createGirl();
    createBoy();
}

function onWindowResize() {
    const container = document.getElementById('sceneContainer');
    if (!container) return;
    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
}

function animate() {
    requestAnimationFrame(animate);

    // Update animations
    if (girlModel) {
        girlModel.update();
    }
    if (boyModel) {
        boyModel.update();
    }

    renderer.render(scene, camera);
}

function getScene() {
    return scene;
}

function getCamera() {
    return camera;
}

function getRenderer() {
    return renderer;
}