const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");
const clear = document.getElementById("clear");
const tool = document.getElementById("tool");
const fillToggle = document.getElementById("fillToggle");

let isDrawing = false;
let startX = 0;
let startY = 0;
let path = [];

canvas.addEventListener("mousedown", (e) => {
  isDrawing = true;
  startX = e.offsetX;
  startY = e.offsetY;

  ctx.beginPath();
  ctx.moveTo(startX, startY);
  path = [[startX, startY]];
});

canvas.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;

  const currentX = e.offsetX;
  const currentY = e.offsetY;

  const currentTool = tool.value;
  const isEraser = currentTool === "eraser";

  ctx.strokeStyle = isEraser ? "#ffffff" : colorPicker.value;
  ctx.lineWidth = brushSize.value;

  if (currentTool === "pen" || isEraser) {
    ctx.lineTo(currentX, currentY);
    ctx.stroke();
    path.push([currentX, currentY]);
  }
});

canvas.addEventListener("mouseup", (e) => {
  if (!isDrawing) return;
  isDrawing = false;

  const endX = e.offsetX;
  const endY = e.offsetY;
  const fill = fillToggle.checked;
  const currentTool = tool.value;
  const isEraser = currentTool === "eraser";

  ctx.strokeStyle = isEraser ? "#ffffff" : colorPicker.value;
  ctx.fillStyle = isEraser ? "#ffffff" : colorPicker.value;
  ctx.lineWidth = brushSize.value;

  if (currentTool === "line") {
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    fill ? ctx.fill() : ctx.stroke();
  } else if (currentTool === "rectangle") {
    const width = endX - startX;
    const height = endY - startY;
    fill ? ctx.fillRect(startX, startY, width, height) : ctx.strokeRect(startX, startY, width, height);
  } else if (currentTool === "circle") {
    const radius = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));
    ctx.beginPath();
    ctx.arc(startX, startY, radius, 0, Math.PI * 2);
    fill ? ctx.fill() : ctx.stroke();
  } else if ((currentTool === "pen" || isEraser) && fill && !isEraser) {
    // Fill closed freehand shape (pen only, not eraser)
    ctx.beginPath();
    ctx.moveTo(path[0][0], path[0][1]);
    for (let i = 1; i < path.length; i++) {
      ctx.lineTo(path[i][0], path[i][1]);
    }
    ctx.closePath();
    ctx.fill();
  }
});

clear.addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});
