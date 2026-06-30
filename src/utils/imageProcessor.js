export async function loadImage(file) {
  return new Promise((resolve) => {

    const img = new Image();

    img.onload = () => resolve(img);

    img.src = URL.createObjectURL(file);

  });
}