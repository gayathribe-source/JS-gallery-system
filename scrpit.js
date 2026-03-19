let images=[
"https://i.pinimg.com/736x/a8/c0/e2/a8c0e234fbebe377fddca94957b7155d.jpg",
"https://i.pinimg.com/736x/c7/7f/08/c77f08a9ac3fcb1c0d637f1ff1bc780c.jpg",
"https://i.pinimg.com/736x/d8/3e/c1/d83ec1a5dbda9fb8637e91492358126d.jpg",
"https://i.pinimg.com/1200x/2e/98/c3/2e98c326563ca12547502867bb039733.jpg",
"https://i.pinimg.com/1200x/97/61/07/9761074ccb553a5d6b3a145cf80400e7.jpg",
"https://i.pinimg.com/736x/b4/f4/34/b4f434cc53324622e959eb106be85bfd.jpg"
];

let index=0;

function nextImage(){

index++;

if(index>=images.length){
index=0;
}

document.getElementById("galleryImage").src=images[index];

}

function previousImage(){

index--;

if(index<0){
index=images.length-1;
}

document.getElementById("galleryImage").src=images[index];

}