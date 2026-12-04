import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

// Container
const container = document.getElementById("three-container");

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(
    40,
    container.clientWidth / container.clientHeight,
    0.1,
    100
);
camera.position.set(5, 2, 8);

// Renderer
const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
});
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.setClearColor(0x000000, 0);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
container.appendChild(renderer.domElement);

// Environment lighting
const pmremGenerator = new THREE.PMREMGenerator(renderer);
const roomEnvironment = new RoomEnvironment();
const environment = pmremGenerator.fromScene(roomEnvironment);
scene.environment = environment.texture;
roomEnvironment.dispose();
pmremGenerator.dispose();

// Cinematic lighting
const warmLight = new THREE.DirectionalLight(0xffe4c4, 1.2);
warmLight.position.set(5, 8, 5);
scene.add(warmLight);

const fillLight = new THREE.DirectionalLight(0xffffff, 0.6);
fillLight.position.set(-5, 3, -5);
scene.add(fillLight);

const ambientLight = new THREE.AmbientLight(0xfff1e0, 0.3);
scene.add(ambientLight);

// Orbit controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.enableZoom = false;
controls.enablePan = false;
controls.target.set(0, 0.7, 0);
controls.autoRotate = true;
controls.autoRotateSpeed = 0.6;
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minPolarAngle = Math.PI / 6;
controls.maxPolarAngle = Math.PI / 2.1;
controls.update();

// Model loader
let mixer;
let cityModel;

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath(
    "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/libs/draco/gltf/"
);

const loader = new GLTFLoader();
loader.setDRACOLoader(dracoLoader);

loader.load(
    "../assets/models/LittlestTokyo.glb",
    (gltf) => {
        cityModel = gltf.scene;
        cityModel.position.set(1, 1, 0);
        cityModel.scale.setScalar(0.01);
        scene.add(cityModel);

        mixer = new THREE.AnimationMixer(cityModel);
        if (gltf.animations.length > 0) {
            mixer.clipAction(gltf.animations[0]).play();
        }
        console.log("Littlest Tokyo loaded successfully!");
    },
    (progress) => {
        if (progress.total > 0) {
            console.log(
                Math.round(progress.loaded / progress.total * 100) + "% loaded"
            );
        }
    },
    (error) => {
        console.error("Error loading 3D model:", error);
    }
);

// Responsive canvas
const resizeObserver = new ResizeObserver(() => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
});
resizeObserver.observe(container);

// Optimized animation loop
const clock = new THREE.Clock(false);
let elapsed = 0;
let isVisible = false;
let isRendering = false;

function animate() {
    const delta = Math.min(clock.getDelta(), 0.05);
    elapsed += delta;
    if (mixer) {
        mixer.update(delta);
    }
    if (cityModel) {
        cityModel.position.y = 1 + Math.sin(elapsed * 0.8) * 0.12;
    }
    controls.update(delta);
    renderer.render(scene, camera);
}

// Start rendering
function startRendering() {
    if (isRendering) return;
    isRendering = true;
    clock.start();
    renderer.setAnimationLoop(animate);
}

// Stop rendering
function stopRendering() {
    if (!isRendering) return;
    isRendering = false;
    renderer.setAnimationLoop(null);
    clock.stop();
}

function updateRendering() {
    if (isVisible && !document.hidden) {
        startRendering();
    } else {
        stopRendering();
    }
}

// Detect model visibility
const modelObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        isVisible = entry.isIntersecting;
        updateRendering();
    });
}, {
    threshold: 0.1
});

modelObserver.observe(container);

// Pause when switching browser tabs
document.addEventListener("visibilitychange", updateRendering);