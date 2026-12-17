// EDIT HERE: your pictures (inside the "images" folder) and your links
const items = {
  hero:   { image: "/STARFARM_FrontPage/WebGIS_FrontPage_Photos/Screenshot 2026-12-17 162355.png",   link: "https://mailinhloaken.github.io/STARFARM_maps_Eng/" },
  dang:   { image: "images/bear.jpg",   link: "https://example.com/polar-bears" },
  youtube:  { image: "/STARFARM_FrontPage/WebGIS_FrontPage_Photos/XFLPE8641.JPG",  link: "https://youtube.com/@chungmotkhunghinh?si=dyMaKdHI7jX7K_No" },
  dashboard:   { image: "images/farm.jpg",   link: "https://example.com/farm" },
  coffee: { image: "images/coffee.jpg", link: "https://example.com/coffee" },
};

document.querySelectorAll(".pic").forEach((a) => {
  const { image, link } = items[a.dataset.id];
  const img = a.querySelector("img");
  a.href = link;
  // Show a plain color block, not a broken icon, if a file is missing
  img.onerror = () => (img.style.visibility = "hidden");
  img.src = image;
});