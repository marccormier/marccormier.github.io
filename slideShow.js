slideShow=document.createElement('style');
slideShow.innerHTML=".slideshow-container {position: relative; width: 100%; max-width: 600px; height: 400px; overflow: hidden; border-radius: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.15); background-color: #FFF;} .slideshow-container img {width: 100%; height: 100%; /* object-fit: cover; */ object-fit: contain; transition: opacity 0.8s ease-in-out; opacity: 0; position: absolute; top: 0; left: 0;} .slideshow-container img.active {opacity: 1;} ";
document.head.appendChild(slideShow);
        const folderPath = 'img/informatique/';
        const images = ['html.png', 'logiciel-sur-mesure.jpg', 'RAM.png', 'equipement-informatique-large.jpg', 'information.jpg', 'Sans titre6.png', 'Sans titre7.png', 'Sans titre8.png', 'intel.png', 'cisco.png', 'dell.png', 'Acer.jpg', 'nvidia.jpg', 'wallpaper.jpg', 'microsoft.jpg', 'microsoftEvolution.jpg', 'lenovo.png', 'IBM.png', 'linuxKernel.jpg',
 '103692973_10213718725402310_616220319482507454_n.jpg', '2020-12-10-1.jpg', '20201205_130307.jpg', '20201217_123933.jpg', '20201217_124008.jpg', '20201217_124035.jpg', 'pixelMe.png', '20210605_154212.jpg', '49005482_10210432596931152_2475375281171333120_n.jpg', '49210930_10210432596611144_6432835173649219584_n.jpg', '502676008_10222990414508743_6810867733056046108_n.jpg', 'Fotolia_25828130_S_page42.jpg', 'IMG_1967.JPG', 'IMG_1968.JPG',
         'pcXT1981.jpg', 'usbCconnector.jpg', 'RJ45connector.jpg', 'arpanet1980.jpg', 'arpanet1971.jpg', 'books.jpg'];
        const imgElement = document.getElementById('slideshow-image');
        let lastIndex = -1;
       
        function showRandomImage() {
            if (images.length === 0) return;
            let randomIndex;
            do {
                randomIndex = Math.floor(Math.random() * images.length);
            } while (randomIndex === lastIndex && images.length > 1);
            lastIndex = randomIndex;
            imgElement.style.opacity = 0;
            setTimeout(() => {
                imgElement.src = folderPath + images[randomIndex];
                imgElement.style.opacity = 1;
            }, 400); 
        }
        showRandomImage();
        setInterval(showRandomImage, 3000);
/** */
/**
const folder = "img/informatique/";
let images = [];
let index = 0;

async function loadImages() {
  const response = await fetch(folder);
  images = await response.json();
  console.log(images);
}

loadImages();
*/