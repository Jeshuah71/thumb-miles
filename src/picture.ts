// Makes the result picture and shares it

const SITE = "thumb-miles.netlify.app";
const WIDTH = 1080;
const HEIGHT = 1350;   // the tall shape that looks big on phones

type Result = { distance: string; everests: string; rank: string };

// Turns the thumb on the page into an image we can paint with
async function loadThumb() {
  const svg = document.querySelector(".thumb svg")!.cloneNode(true) as SVGElement;
  svg.setAttribute("viewBox", "-4 -4 132 168");   // a bit of extra space, so the helmet fits
  svg.setAttribute("width", "528");
  svg.setAttribute("height", "672");
  const code = new XMLSerializer().serializeToString(svg);

  const image = new Image();
  image.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(code);
  await image.decode();   // wait until it's ready
  return image;
}

async function makePicture(result: Result) {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d")!;

  // Space at the top, blue sky at the bottom
  const sky = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  sky.addColorStop(0, "#0a1a3f");
  sky.addColorStop(0.55, "#2363a8");
  sky.addColorStop(1, "#9edcf7");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Stars, only in the dark part
  ctx.fillStyle = "white";
  for (let i = 0; i < 90; i++) {
    ctx.globalAlpha = 0.3 + Math.random() * 0.7;
    ctx.beginPath();
    ctx.arc(Math.random() * WIDTH, Math.random() * 620, 1 + Math.random() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Writes one centered line
  function write(text: string, y: number, size: number, color: string, weight = 700) {
    ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText(text, WIDTH / 2, y);
  }

  write("In 2026, my thumb climbed", 150, 56, "white");
  write(result.distance, 350, 200, "#ffc83d", 900);
  write(`That's about ${result.everests} Mount Everests.`, 450, 46, "white");
  write("I never left the couch.", 512, 46, "white");

  // The rope, with the thumb holding it
  ctx.fillStyle = "#c98a4b";
  ctx.fillRect(646, 560, 18, HEIGHT - 560);
  ctx.drawImage(await loadThumb(), 270, 560, 456, 580);

  // The rank and the address, at the bottom
  ctx.fillStyle = "#14213d";
  ctx.beginPath();
  ctx.roundRect(140, 1160, WIDTH - 280, 140, 40);
  ctx.fill();
  write(result.rank, 1222, 50, "white", 900);
  write(`How far did yours go? ${SITE}`, 1272, 32, "#9edcf7");

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("No picture"))), "image/png");
  });
}

export async function sharePicture(result: Result) {
  const blob = await makePicture(result);
  const file = new File([blob], "thumb-miles.png", { type: "image/png" });

  // Phones: open the share menu
  const isPhone = window.matchMedia("(pointer: coarse)").matches;
  if (isPhone && navigator.canShare?.({ files: [file] })) {
    await navigator.share({ files: [file] });
    return;
  }

  // Computers: download it
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "thumb-miles.png";
  link.click();
  URL.revokeObjectURL(link.href);
}
