import { cropTexture } from "./cropTexture";
import { createTexture } from "./createTexture";

export function buildTextures(image, panels) {

    if (!image) return null;

    const textures = {};

    Object.keys(panels).forEach((key) => {

        const p = panels[key];

        const canvas = document.createElement("canvas");

        canvas.width = p.width;
        canvas.height = p.height;

        const ctx = canvas.getContext("2d");

        ctx.drawImage(
            image,
            p.x,
            p.y,
            p.width,
            p.height,
            0,
            0,
            p.width,
            p.height
        );

        textures[key] = createTexture(canvas);

    });

    return textures;

}