// src/data/brg.ts
// NIKON
import item1 from "../image/nikon.jpg";
import item5 from "../image/nikon1.jpg";
import item6 from "../image/nikon2.jpg";
// LENSA CANON
import item2 from "../image/canon.jpg";
import item3 from "../image/canon1.jpg";
import item4 from "../image/canon2.jpg";
// EOS 100D
import item7 from "../image/100d1.png";
import item8 from "../image/100d2.jpg";
import item9 from "../image/100d3.jpg";
// LENSA TAMRON
import item10 from "../image/Tamron1.jpg";
import item11 from "../image/Tamron2.jpg";
// LENSA SONY
import item12 from "../image/Sony1.jpg";
import item13 from "../image/Sony2.jpg";
// LENSA MICRO
import item14 from "../image/micro1.jpg";
import item15 from "../image/micro2.jpg";
// CAM Canon miror
import item16 from "../image/m501.jpg";
import item17 from "../image/m502.jpg";
// CAMCORD
import item18 from "../image/cam1.jpg";
import item19 from "../image/cam2.jpg";
// REFLEKTOR
import item20 from "../image/reflek.jpg";
// Lighting
import item21 from "../image/godox1.jpg";
import item22 from "../image/godox2.jpg";
// Action Cam
import item23 from "../image/go1.jpg";
import item24 from "../image/go2.jpg";
// Cinema Cam
import item25 from "../image/Cinema1.jpg";
import item26 from "../image/Cinema2.jpg";
// On-Camera Light
import item27 from "../image/cube1.png";
import item28 from "../image/cube2.jpg";
// Gimbal
import item29 from "../image/gimbal1.jpg";
import item30 from "../image/gimbal2.jpg";
// Tripod
import item31 from "../image/tripod1.jpg";
import item32 from "../image/tripod2.jpg";
// Drone
import item33 from "../image/dji1.jpg";
import item34 from "../image/dji2.jpg";
import item35 from "../image/dj3.jpg";
// Shotgun Mic
import item36 from "../image/rode.jpg";
// SD CARD
import item37 from "../image/card1.jpg";
import item38 from "../image/card2.jpg";



export interface Product {
  image: string;
  gallery?: string[];
  title: string;
  name: string;
  price: string;
  include: string[];
}

export const products: Product[] = [
  {
    image: item2,
    gallery: [item3, item4],
    title: "Lensa Tele Photo",
    name: "Canon EF 70-200mm f/2.8L IS III USM",
    price: "175k/hari",
    include: ["Penutup depan & Belakang", "Soft pouch", "UV Filter", "Tas Lensa"],
  },
  {
    image: item1,
    gallery: [item5, item6],
    title: "Kamera DSLR",
    name: "Nikon D3100",
    price: "95k/hari",
    include: ["1 Battery", "Charger", "16GB SD Card","Tas Kamera", "Lensa Kit"],
  },
  {
    image: item7,
    gallery: [ item8, item9],
    title: "Kamera DSLR",
    name: "Canon EOS 100D",
    price: "90k/hari",
    include: ["1 Battery", "Charger", "32GB SD Card", "Strap", "Lensa Kit", "Tas Kamera"],
  },
  {
    image: item10,
    gallery: [item11],
    title: "Lensa Fix",
    name: "Tamron 20mm F2.8 Di III RXD",
    price: "175k/hari",
    include: ["Penutup depan & Belakang", "Soft pouch", "UV Filter", "Tas Lensa"],
  },
  {
    image: item12,
    gallery: [item13],
    title: "Kamera Mirrorless",
    name: "Sony A7",
    price: "165k/hari",
    include: ["2 Battery", "Charger", "64GB SD Card", "Strap", "Tas Kamera"],
  },
  {
    image: item14,
    gallery: [item15],
    title: "Lensa Makro",
    name: "Nikon AF-S 105mm f/2.8G VR Macro",
    price: "125k/hari",
    include: ["Penutup depan & Belakang", "Soft pouch", "UV Filter", "Tas Lensa"],
  },
  {
    image: item16,
    gallery: [item17],
    title: "Kamera Mirrorless",
    name: " Canon EOS M50 Mark II",
    price: "150k/hari",
    include: ["2 Battery", "Charger", "64GB SD Card", "Strap", "Tas Kamera", "Lensa"],
  },
  {
    image: item18,
    gallery: [item19],
    title: "Camcorder",
    name: " Sony AX700",
    price: "275k/hari",
    include: ["Baterai NP‑FV70A", "Lens hood", "64GB SD Card", "Lens cap & UV"],
  },
  {
    image: item20,
    gallery: [],
    title: "Reflektor",
    name: " Reflektor 43 inch",
    price: "20k/hari",
    include: ["Tas Lengkung"],
  },
  {
    image: item21,
    gallery: [item22],
    title: "Lighting",
    name: " Lighting GODOX SL-60W",
    price: "125k/hari",
    include: ["Kabel Power", "Lamp Cover", "Light Stand"],
  },
  {
    image: item23,
    gallery: [item24],
    title: "Action Cam",
    name: " GoPro Hero11",
    price: "200k/hari",
    include: ["1  Battery", "Charger", "MicroSD 16 GB"],
  },
  {
    image: item25,
    gallery: [item26],
    title: "Cinema Camera",
    name: " Blackmagic Pocket 6K",
    price: "675k/hari",
    include: ["2 Battery", "Charger", "64GB SD Card", "Strap"],
  },
  {
    image: item27,  
    gallery: [item28],
    title: " On-Camera Light ",
    name: " Lighting Lume Cube",
    price: "125k/hari",
    include: ["2 Battery", "AC Adapter + USB-C Charger", "Carrying case"],
  },
  {
    image: item29,
    gallery: [item30],
    title: " Gimbal ",
    name: " DJI Ronin SC",
    price: "180k/hari",
    include: [" 1 baterai + charger USB‑C", "Hardcase",],
  },
  {
    image: item31,
    gallery: [item32],
    title: "Tripod  ",
    name: " Manfrotto",
    price: "60k/hari",
    include: ["Tas"],
  },
  {
    image: item33,
    gallery: [item34, item35],
    title: "Drone  ",
    name: " Mavic Air 2",
    price: "500k/hari",
    include: ["2 Battery", "Charger Hub", "Remote control", "microSD 64 GB", "Carrying case"],
  },
  {
    image: item36,
    gallery: [],
    title: " Shotgun Mic  ",
    name: " Rode VideoMic Pro ",
    price: "120k/hari",
    include: ["2 Battery", "Kabel audio 3.5mm TRS", "Foam Windscreen"],
  },
  {
    image: item37,
    gallery: [item38],
    title: " SD Card  ",
    name: " SD card ",
    price: "200k/hari",
    include: ["SD Card"],
  },
];
