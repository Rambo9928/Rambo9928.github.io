const input = document.querySelector("#photo-input");
const gallery = document.querySelector("#gallery");
const emptyState = document.querySelector("#empty-state");
const dialog = document.querySelector("#photo-dialog");
const dialogImage = document.querySelector("#dialog-image");
const closeDialog = document.querySelector("#close-dialog");

const photoUrls = [];
const initialPhotos = [
  "IMG_1576.jpeg",
  "IMG_0197.jpeg",
  "IMG_0056.jpeg",
  "IMG_0057.jpeg",
  "IMG_0065.jpeg",
  "IMG_0063.jpeg",
  "IMG_0053.jpeg",
  "IMG_0050.jpeg",
  "IMG_0052.jpeg",
  "IMG_0049.jpeg",
  "IMG_0045.jpeg",
  "IMG_0042.jpeg",
  "IMG_0041.jpeg",
  "IMG_0043.jpeg",
  "IMG_0040.jpeg",
];

function updateEmptyState() {
  emptyState.hidden = photoUrls.length > 0;
}

function openPhoto(url) {
  dialogImage.src = url;
  dialog.showModal();
}

function addPhoto(url, name) {
  photoUrls.push(url);

  const card = document.createElement("button");
  card.type = "button";
  card.className = "photo-card";
  card.setAttribute("aria-label", `Voir ${name}`);

  const image = document.createElement("img");
  image.src = url;
  image.alt = name;

  card.append(image);
  card.addEventListener("click", () => openPhoto(url));
  gallery.append(card);
}

initialPhotos.forEach((name) => addPhoto(`photos/${name}`, name));

input.addEventListener("change", () => {
  const files = [...input.files].filter((file) => file.type.startsWith("image/"));

  files.forEach((file) => {
    const url = URL.createObjectURL(file);
    addPhoto(url, file.name);
  });

  input.value = "";
  updateEmptyState();
});

closeDialog.addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});
