import * as THREE from "three";

// ==========================
// 1. PENGATURAN DUNIA
// ==========================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);
scene.fog = new THREE.Fog(0x87ceeb, 25, 100);

const camera = new THREE.PerspectiveCamera(
    70,
    window.innerWidth / window.innerHeight,
    0.1,
    200
);

const renderer = new THREE.WebGLRenderer({
    antialias: true
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// PENCAHAYAAN FANTASY

const sunlight = new THREE.DirectionalLight(
    0xfff2d0, 2.5
);

sunlight.position.set(20, 30, 10);
sunlight.castShadow = true;

scene.add(sunlight);

// Cahaya lingkungan
const ambientLight = new THREE.AmbientLight(
    0xffffff, 1.2
);

scene.add(ambientLight);

// Cahaya ajaib
const magicLight = new THREE.PointLight(
    0x88ccff, 2, 30
);

magicLight.position.set(0, 5, 0);
scene.add(magicLight);

// Pengaturan warna
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;(sunlight);

scene.add(new THREE.HemisphereLight(
    0xffffff, 0x477044, 1.5
));

// ==========================
// 2. TANAH DAN DUNIA
// ==========================

// Tanah utama
const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(120, 120),
    new THREE.MeshStandardMaterial({
        color: 0x438d4c,
        roughness: 1
    })
);

ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Area rumput dekorasi

for (let i = 0; i < 100; i++) {
    const grass = new THREE.Mesh(
        new THREE.CircleGeometry(
            1 + Math.random() * 2, 12
        ),
        new THREE.MeshStandardMaterial({
            color: 0x55a950,
            roughness: 1
        })
    );

    grass.rotation.x = -Math.PI / 2;

    grass.position.set(
        (Math.random() - 0.5) * 100,
        0.015,
        (Math.random() - 0.5) * 100
    );

    scene.add(grass);
}

// Jalan setapak
for (let i = 0; i < 25; i++) {

    const stone = new THREE.Mesh(
        new THREE.CircleGeometry(0.8, 8),
        new THREE.MeshStandardMaterial({
            color: 0xb9a58b
        })
    );

    stone.rotation.x = -Math.PI / 2;
    stone.position.set(
        (Math.random() - 0.5) * 12,
        0.03,
        -i * 2
    );

    scene.add(stone);
}

// ==========================
// 3. MEMBUAT PEMAIN
// ==========================

// 3. KARAKTER PETUALANG 3D

const player = new THREE.Group();

// Material
const skinMaterial = new THREE.MeshStandardMaterial({
    color: 0xffc99b
});

const shirtMaterial = new THREE.MeshStandardMaterial({
    color: 0x2563eb
});

const pantsMaterial = new THREE.MeshStandardMaterial({
    color: 0x26334d
});

const hairMaterial = new THREE.MeshStandardMaterial({
    color: 0x39251c
});

// Badan
const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.32, 0.65, 4, 12),
    shirtMaterial
);

body.position.y = 1.15;
body.castShadow = true;
player.add(body);

// Kepala
const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 24, 24),
    skinMaterial
);

head.position.y = 1.9;
head.castShadow = true;
player.add(head);

// Rambut
const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.31, 24, 16),
    hairMaterial
);

hair.position.set(0, 2.05, -0.04);
hair.scale.set(1, 0.65, 1);
player.add(hair);

// Mata
for (let i = -1; i <= 1; i += 2) {

    const eye = new THREE.Mesh(
        new THREE.SphereGeometry(0.035, 12, 12),
        new THREE.MeshStandardMaterial({
            color: 0x222222
        })
    );

    eye.position.set(
        i * 0.11, 1.92, 0.265
    );

    player.add(eye);
}

// Tangan
for (let i = -1; i <= 1; i += 2) {

    const arm = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.11, 0.5, 4, 8),
        shirtMaterial
    );

    arm.position.set(
        i * 0.4, 1.2, 0
    );

    arm.rotation.z = i * -0.12;
    arm.castShadow = true;
    player.add(arm);
}

// Kaki
for (let i = -1; i <= 1; i += 2) {

    const leg = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.12, 0.5, 4, 8),
        pantsMaterial
    );

    leg.position.set(
        i * 0.16, 0.42, 0
    );

    leg.castShadow = true;
    player.add(leg);
}

// Sepatu
for (let i = -1; i <= 1; i += 2) {

    const shoe = new THREE.Mesh(
        new THREE.BoxGeometry(0.23, 0.12, 0.32),
        new THREE.MeshStandardMaterial({
            color: 0x34251c
        })
    );

    shoe.position.set(
        i * 0.16, 0.12, 0.04
    );

    player.add(shoe);
}

// Posisi awal
player.position.set(0, 0, 0);

scene.add(player);

// ==========================
// 4. DATA BUNGA
// ==========================

const flowers = [
    { name: "Sunflower", color: 0xffdd00, rarity: "Common" },
    { name: "Tulip", color: 0xff5555, rarity: "Common" },
    { name: "Rose", color: 0xff0088, rarity: "Common" },
    { name: "Bluebell", color: 0x3366ff, rarity: "Uncommon" },
    { name: "Lavender", color: 0xaa66ff, rarity: "Uncommon" },
    { name: "Orchid", color: 0xff77dd, rarity: "Rare" },
    { name: "Moonflower", color: 0x99ddff, rarity: "Rare" },
    { name: "Ghost Lily", color: 0xffffff, rarity: "Epic" },
    { name: "Crystal Rose", color: 0x00ffff, rarity: "Epic" },
    { name: "Golden Lotus", color: 0xffaa00, rarity: "Legendary" },
    { name: "Star Blossom", color: 0xffffaa, rarity: "Legendary" },
    { name: "Rainbow Flower", color: 0xff00ff, rarity: "Legendary" }
];

// Data bunga yang sudah ditemukan
let collected = JSON.parse(
    localStorage.getItem("flowerCollection") || "[]"
);

const flowerObjects = [];

// ==========================
// 5. MEMBUAT BUNGA 3D
// ==========================

function createFlower(data, x, z) {
    const group = new THREE.Group();

    const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.7),
        new THREE.MeshStandardMaterial({
            color: 0x16803b
        })
    );

    stem.position.y = 0.35;
    group.add(stem);

    const petals = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 12, 12),
        new THREE.MeshStandardMaterial({
            color: data.color,
            emissive: data.color,
            emissiveIntensity: 0.15
        })
    );

    petals.position.y = 0.8;
    group.add(petals);

    const center = new THREE.Mesh(
        new THREE.SphereGeometry(0.08, 10, 10),
        new THREE.MeshStandardMaterial({
            color: 0xffdd44
        })
    );

    center.position.y = 0.8;
    group.add(center);

    group.position.set(x, 0, z);

    group.userData = data;
    scene.add(group);

    flowerObjects.push(group);
}

// Membuat bunga tersebar di dunia
flowers.forEach((flower, index) => {
    const x = (Math.random() - 0.5) * 70;
    const z = (Math.random() - 0.5) * 70;

    createFlower(flower, x, z);
});

// ==========================
// 6. MEMBUAT POHON
// ==========================

function createTree(x, z) {
    const tree = new THREE.Group();

    const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.3, 0.4, 2),
        new THREE.MeshStandardMaterial({
            color: 0x80502c
        })
    );

    trunk.position.y = 1;
    tree.add(trunk);

    const leaves = new THREE.Mesh(
        new THREE.SphereGeometry(1.3, 12, 12),
        new THREE.MeshStandardMaterial({
            color: 0x168b42
        })
    );

    leaves.position.y = 2.7;
    tree.add(leaves);

    tree.position.set(x, 0, z);
    scene.add(tree);
}

for (let i = 0; i < 25; i++) {
    createTree(
        (Math.random() - 0.5) * 90,
        (Math.random() - 0.5) * 90
    );
}

// 7. KRISTAL AJAIB FANTASY

function createCrystal(x, z, color) {

    const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.8, 0),
        new THREE.MeshStandardMaterial({
            color: color,
            emissive: color,
            emissiveIntensity: 0.7,
            metalness: 0.3,
            roughness: 0.2
        })
    );

    crystal.position.set(x, 1.2, z);
    crystal.castShadow = true;

    scene.add(crystal);

    crystalObjects.push(crystal);
}

// Tempat menyimpan kristal
const crystalObjects = [];

const crystalColors = [
    0x33ddff,
    0xbb55ff,
    0xff55aa,
    0x55ffbb
];

for (let i = 0; i < 20; i++) {

    const x = (Math.random() - 0.5) * 90;
    const z = (Math.random() - 0.5) * 90;

    const color = crystalColors[
        Math.floor(Math.random() * crystalColors.length)
    ];

    createCrystal(x, z, color);
}

// ==========================
// 8. SISTEM MENGAMBIL BUNGA
// ==========================

function collectFlower() {
    let nearest = null;
    let minDistance = 2;

    flowerObjects.forEach(object => {
        const distance = player.position.distanceTo(
            object.position
        );

        if (distance < minDistance) {
            nearest = object;
            minDistance = distance;
        }
    });

    const message = document.getElementById("message");

    if (nearest) {
        const data = nearest.userData;

        if (!collected.includes(data.name)) {
            collected.push(data.name);

            localStorage.setItem(
                "flowerCollection",
                JSON.stringify(collected)
            );

            message.innerText =
                "🌸 Kamu menemukan " + data.name +
                " (" + data.rarity + ")!";

            updateIndex();

            if (collected.length === flowers.length) {
                message.innerText =
                    "🎉 SELAMAT! Flower Index 100%!";
            }
        } else {
            message.innerText =
                data.name + " sudah ada di koleksimu!";
        }
    } else {
        message.innerText =
            "Dekati bunga terlebih dahulu!";
    }
}

window.addEventListener("keydown", event => {
    if (event.key.toLowerCase() === "e") {
        collectFlower();
    }
});

// ==========================
// 9. GERAKAN PEMAIN
// ==========================

const keys = {};

window.addEventListener("keydown", event => {
    keys[event.key.toLowerCase()] = true;
});

window.addEventListener("keyup", event => {
    keys[event.key.toLowerCase()] = false;
});

function movePlayer() {
    let speed = keys["shift"] ? 0.16 : 0.09;

    if (keys["w"]) player.position.z -= speed;
    if (keys["s"]) player.position.z += speed;
    if (keys["a"]) player.position.x -= speed;
    if (keys["d"]) player.position.x += speed;

    player.position.x = THREE.MathUtils.clamp(
        player.position.x, -48, 48
    );

    player.position.z = THREE.MathUtils.clamp(
        player.position.z, -48, 48
    );
}

// 10. KAMERA MENGIKUTI PEMAIN

let cameraAngle = 0;
let cameraHeight = 0.4;

let dragging = false;
let lastMouseX = 0;
let lastMouseY = 0;

// Klik dan tahan mouse
renderer.domElement.addEventListener(
    "pointerdown", (e) => {
        dragging = true;
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;

        renderer.domElement.setPointerCapture(
            e.pointerId
        );
    }
);

// Lepaskan mouse
renderer.domElement.addEventListener(
    "pointerup", () => {
        dragging = false;
    }
);

// Gerakkan kamera
renderer.domElement.addEventListener(
    "pointermove", (e) => {

        if (!dragging) return;

        const movementX = e.clientX - lastMouseX;
        const movementY = e.clientY - lastMouseY;

        cameraAngle -= movementX * 0.005;
        cameraHeight -= movementY * 0.003;

        cameraHeight = THREE.MathUtils.clamp(
            cameraHeight, -0.2, 1.2
        );

        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
    }
);

// Kamera mengikuti pemain
function followCamera() {

    const distance = 8;

    const target = new THREE.Vector3(
        player.position.x,
        player.position.y + 1,
        player.position.z
    );

    const offset = new THREE.Vector3(
        Math.sin(cameraAngle) * distance,
        4 + cameraHeight * 5,
        Math.cos(cameraAngle) * distance
    );

    camera.position.copy(
        target.clone().add(offset)
    );

    camera.lookAt(target);
}

// ==========================
// 11. JALANKAN GAME
// ==========================

function animate() {
    requestAnimationFrame(animate);

    movePlayer();
    followCamera();

    flowerObjects.forEach(flower => {
        flower.rotation.y += 0.01;
    });

// Animasi kristal ajaib

crystalObjects.forEach((crystal, index) => {

    crystal.rotation.y += 0.015;

    crystal.position.y =
        1.2 + Math.sin(Date.now() * 0.002 + index) * 0.15;

});
}
