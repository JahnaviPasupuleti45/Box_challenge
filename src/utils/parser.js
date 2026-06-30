export function parseDieline() {
  return [
    {
      id: "front",
      width: 2,
      height: 2,
      color: "#4FC3F7",
      position: [0, 0, 0],
      rotationAxis: "none",
    },

    {
      id: "left",
      width: 2,
      height: 2,
      color: "#81C784",
      position: [-1, 0, 0],
      rotationAxis: "y-",
    },

    {
      id: "right",
      width: 2,
      height: 2,
      color: "#FFB74D",
      position: [1, 0, 0],
      rotationAxis: "y+",
    },

    {
      id: "top",
      width: 2,
      height: 2,
      color: "#E57373",
      position: [0, 1, 0],
      rotationAxis: "x-",
    },

    {
      id: "bottom",
      width: 2,
      height: 2,
      color: "#BA68C8",
      position: [0, -1, 0],
      rotationAxis: "x+",
    },
  ];
}