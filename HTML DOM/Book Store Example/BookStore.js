const bookdata=[
  {image:"https://th.bing.com/th/id/OIP.-z0DA20cOrqiC-WaKXyvfgAAAA?w=161&h=209&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",price:465},
  {image:"https://th.bing.com/th/id/OIP.T8i6xFmBNiW_ejo0gphC5QAAAA?w=202&h=269&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",price:729},
  {image:"https://th.bing.com/th/id/OIP.-z0DA20cOrqiC-WaKXyvfgAAAA?w=161&h=209&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",price:465},
  {image:"https://th.bing.com/th/id/OIP.T8i6xFmBNiW_ejo0gphC5QAAAA?w=202&h=269&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",price:729},
  {image:"https://th.bing.com/th/id/OIP.-z0DA20cOrqiC-WaKXyvfgAAAA?w=161&h=209&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",price:465},
  {image:"https://th.bing.com/th/id/OIP.T8i6xFmBNiW_ejo0gphC5QAAAA?w=202&h=269&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",price:729}
];
function Book(data){

const div=document.createElement("div");
div.setAttribute("class","book");
const image = document.createElement("img");
image.setAttribute("src",data.image);
image.setAttribute("height","100px");
image.setAttribute("width","100px");
const heading=document.createElement("h2");
heading.innerText="Price"+data.price+"₹";
const bt=document.createElement("button");
bt.innerText="AddToCart";
div.appendChild(image);
div.appendChild(heading);
div.appendChild(bt);
return div;
}
const bookstore=bookdata.map((i)=>(
  Book(i)
))
const parent = document.getElementById("root");
for(b of bookstore){
parent.appendChild(b);
}