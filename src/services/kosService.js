// DUMMY DATA KOS (PASTI MUNCUL)
const kosData = [
  {
    id: "1",
    name: "Kos Mawar",
    price: 750000,
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
    description: "Kos bersih, dekat kampus",
  },
  {
    id: "2",
    name: "Kos Melati",
    price: 900000,
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    description: "AC, kamar mandi dalam",
  },
];

export const subscribeKos = (callback) => {
  callback(kosData);
  return () => {};
};

export const getKosById = async (id) => {
  return kosData.find((k) => k.id === id) || null;
};
