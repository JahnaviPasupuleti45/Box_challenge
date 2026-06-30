import * as THREE from "three";

export function createTexture(canvas) {

    const texture = new THREE.CanvasTexture(canvas);

    texture.flipY = false;

    texture.needsUpdate = true;

    return texture;

}