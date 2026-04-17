import * as THREE from "three"
import {getParticleSystem} from "./getParticleSystem.js"
const scene = new THREE.Scene()
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const rendrer = new THREE.WebGLRenderer();
rendrer.setSize(window.innerWidth, window.innerHeight);
document.body.append(rendrer.domElement);


const geometry = new THREE.BoxGeometry(2,2,2);
const material = new THREE.MeshStandardMaterial( {color : "green"});
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);
const smoke = getParticleSystem({
    camera,
    emitter : cube,
    parent : scene,
    rate : 10, 
    texture : "35564.jpg"
})
const hemLight = new THREE.HemisphereLight("white", "brown", 2);
scene.add(hemLight);
camera.position.z = 5;

function animate(time){
    requestAnimationFrame(animate);
    smoke.update(0.016);
    cube.rotation.y = time / 3000;
    rendrer.render(scene, camera); 
}
animate();
function handleResize(){
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    rendrer.setSize(window.innerWidth,window.innerHeight);
}
window.addEventListener("resize", handleResize);