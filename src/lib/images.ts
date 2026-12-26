export const HERO_IMAGE_URL =
  "https://i.postimg.cc/xjHhTGC0/d6f01238158423105c009f02bdd4644c.jpg";

export const SIZE_GUIDE_IMAGES = {
  hoodies: "https://i.postimg.cc/j5PsXdRN/1798279671934.jpg",
  pants: "https://i.postimg.cc/SKwSCzb0/1798279631001.jpg",
};

export const GOTHIC_SET_IMAGES = {
  Black: "https://i.postimg.cc/02DKXP2B/1791639314105.jpg",
  Grey: "https://i.postimg.cc/Fzqx0LQg/1791638810551.jpg",
};

export const STREET_SET_IMAGES = {
  Black: "https://i.postimg.cc/bv3zVFnq/1791638710874.jpg",
  Grey: "https://i.postimg.cc/pdxJQv3c/1791638773715.jpg",
};

export const PONY_SET_IMAGES = {
  Black: "https://i.postimg.cc/3JnnRX2W/1791638896353.jpg",
  Grey: "https://i.postimg.cc/x1GK17qX/1791638887739.jpg",
};

export const GOTHIC_ZIP_VARIANTS = {
  "KV-H08": {
    color: "Black",
    image: "https://i.postimg.cc/hjZtv349/file-00000000a1b082109280a60869419eaf.png",
    preview: "gothic-zip-black",
  },
  "KV-H13": {
    color: "Grey",
    image: "https://i.postimg.cc/JnMYhZRg/1791201009919.jpg",
    preview: "gothic-zip-grey",
  },
};

export const PONY_ZIP_VARIANTS = {
  "KV-H09": {
    color: "Grey",
    image: "https://i.postimg.cc/XYgCbCD5/file-000000008eb882108c62e1ab8b15a4d8.png",
    preview: "pony-zip-grey",
  },
  "KV-H12": {
    color: "Black",
    image: "https://i.postimg.cc/jSnF3Rgd/1791201005923.jpg",
    preview: "pony-zip-black",
  },
};

export const SAV_ZIP_VARIANTS = {
  "KV-H06": {
    color: "Grey / White Logo",
    image: "https://i.postimg.cc/HLfSmTXr/IMG-20261225-WA0052.jpg",
    preview: "sav-grey-white",
  },
  "KV-H10": {
    color: "Black / White Logo",
    image: "https://i.postimg.cc/hvKkNNJz/file-000000003e2c82109f77f807a82336cb.png",
    preview: "sav-black-white",
  },
  "KV-H11": {
    color: "Grey / Black Logo",
    image: "https://i.postimg.cc/ZKwmzYxC/file-00000000a1ac81f4bf5326f8b6bba078.png",
    preview: "sav-grey-black",
  },
};

export const MONEY_TSHIRT_VIEWS = [
  { label: "Front", image: "https://i.postimg.cc/PrQxpkzr/mycaractere-14050505-134342837.jpg" },
  { label: "Back", image: "https://i.postimg.cc/154q9dwH/mycaractere-14050505-134342696.jpg" },
];

// Local backups in public/ used automatically if an external CDN image fails to load
export const LOCAL_IMAGE_FALLBACKS: Record<string, string> = {
  [HERO_IMAGE_URL]: "/hero.jpg",
  [SIZE_GUIDE_IMAGES.hoodies]: "/size-guide/hoodies.jpg",
  [SIZE_GUIDE_IMAGES.pants]: "/size-guide/pants.jpg",
  [GOTHIC_SET_IMAGES.Black]: "/products/gothic-black.jpg",
  [GOTHIC_SET_IMAGES.Grey]: "/products/gothic-grey.jpg",
  [STREET_SET_IMAGES.Black]: "/products/street-black.jpg",
  [STREET_SET_IMAGES.Grey]: "/products/street-grey.jpg",
  [PONY_SET_IMAGES.Black]: "/products/pony-black.jpg",
  [PONY_SET_IMAGES.Grey]: "/products/pony-grey.jpg",
  [GOTHIC_ZIP_VARIANTS["KV-H08"].image]: "/products/gothic-zip-black.jpg",
  [GOTHIC_ZIP_VARIANTS["KV-H13"].image]: "/products/gothic-zip-grey.jpg",
  [PONY_ZIP_VARIANTS["KV-H09"].image]: "/products/pony-zip-grey.jpg",
  [PONY_ZIP_VARIANTS["KV-H12"].image]: "/products/pony-zip-black.jpg",
  [SAV_ZIP_VARIANTS["KV-H06"].image]: "/products/sav-grey-white.jpg",
  [SAV_ZIP_VARIANTS["KV-H10"].image]: "/products/sav-black-white.jpg",
  [SAV_ZIP_VARIANTS["KV-H11"].image]: "/products/sav-grey-black.jpg",
  [MONEY_TSHIRT_VIEWS[0].image]: "/products/tshirt-money-front.jpg",
  [MONEY_TSHIRT_VIEWS[1].image]: "/products/tshirt-money-back.jpg",
  "https://i.postimg.cc/hP6QphBb/IMG-20261225-WA0057.jpg": "/products/tshirt-pony-white.jpg",
  "https://i.postimg.cc/k43nDx70/IMG-20261220-WA0347.jpg": "/products/kv-h01-black.jpg",
  "https://i.postimg.cc/pdnW20Mp/file-00000000eed481f4a134dab1e21dcd1c.png": "/products/kv-h01-navy.jpg",
  "https://i.postimg.cc/pLrVSW0r/file-00000000dc8082109d73627e447b1dec.png": "/products/kv-h01-pink.jpg",
  "https://i.postimg.cc/zf9fWsF0/file-00000000e49481f4b656db12c5baaefb.png": "/products/kv-h01-sky.jpg",
  "https://i.postimg.cc/vTyH25jV/file-000000002d5081f484faf439087f6bb7.png": "/products/kv-h01-brown.jpg",
  "https://i.postimg.cc/h4YSNWdv/IMG-20261220-WA0002.jpg": "/products/kv-h02-fearless.jpg",
  "https://i.postimg.cc/Xv6K8z8m/IMG-20261220-WA0341.jpg": "/products/kv-h03-pink.jpg",
  "https://i.postimg.cc/44Q0hzJz/file-000000001f8c8246a702e7ce3de9db2c.png": "/products/kv-h03-navy.jpg",
  "https://i.postimg.cc/Wz8fLP9Z/1797872135458.jpg": "/products/kv-h03-sky.jpg",
  "https://i.postimg.cc/HxQhzMbm/1797872120237.jpg": "/products/kv-h03-black.jpg",
  "https://i.postimg.cc/GmbRSxp7/IMG-20261220-WA0343.jpg": "/products/kv-h04-black-zip.jpg",
  "https://i.postimg.cc/wx1HZkp9/IMG-20261220-WA0006.jpg": "/products/kv-h07-stwd.jpg",
  "https://i.postimg.cc/nV9rBxMZ/IMG-20261220-WA0005.jpg": "/products/kv-p01-drowning.jpg",
  "https://i.postimg.cc/mrSLnPYr/IMG-20261220-WA0001.jpg": "/products/kv-p02-stussy.jpg",
  "https://i.postimg.cc/66CwBpy1/IMG-20260905-WA0004(3).jpg": "/products/kv-p03-dreams.jpg",
  "https://i.postimg.cc/7YXFLGDY/IMG-20261220-WA0010.jpg": "/products/kv-p04-blossom.jpg",
  "https://i.postimg.cc/1tBNHHmS/IMG-20261225-WA0056.jpg": "/products/kv-p05-baggy-grey.jpg",
  "https://i.postimg.cc/kGVYPDhK/Save-Clip-App-955049702-18091799216532556-6245047648464619150-n.jpg": "/products/kv-p06-baggy-black.jpg",
  "https://i.postimg.cc/2ytX4v6m/IMG-20261220-WA0008.jpg": "/products/kv-p07-spider.jpg",
  "https://i.postimg.cc/FshwzfvM/Save-Clip-App-958103954-18092269745532556-2101135892085765960-n.jpg": "/products/kv-p08-grey-ocs.jpg",
  "https://i.postimg.cc/fT1J7hb5/file-00000000064881f4ab77c88356d38c99.png": "/products/kv-s01-stwd-set.jpg",
};
