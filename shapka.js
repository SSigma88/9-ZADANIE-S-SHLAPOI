import * as THREE from "three";
import { MindARThree } from 'mindar-face-three';
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

document.addEventListener("DOMContentLoaded", () => {
    const start = async () => {
        const mindarThree = new MindARThree({
            container: document.body,
        });

        const { renderer, scene, camera } = mindarThree;

        const anchorLight = new THREE.HemisphereLight(0xffffff, 0xffffff, 2);
        scene.add(anchorLight);

        const anchor = mindarThree.addAnchor(10);

        const loader = new GLTFLoader();
        loader.load(
            'piratehat.glb',
            (glb) => {
                const obj = glb.scene;
                obj.scale.set(1.5, 1.5, 1.5);
                obj.position.set(0, 0.3, 0.1);
                obj.rotation.set(0, -1.57, 0);
                anchor.group.add(obj);
                
                console.log("Шляпа загружена");
            },
            (xhr) => {
                console.log((xhr.loaded / xhr.total * 100) + '% loaded');
            },
            (error) => {
                console.error('Ошибка при загрузке модели:', error);
            }
        );

        await mindarThree.start();

        renderer.setAnimationLoop(() => {
            renderer.render(scene, camera);
        });
    }

    start().catch(err => console.error("Ошибка старта AR:", err));
});