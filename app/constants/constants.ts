interface Iintro {
  createdAt: string;
  createdBy: number;
  greet: string;
  id: number;
  isDeleted: number;
  name: string;
  updatedAt: string;
  updatedBy: number;
}

interface Iimages {
  id: number;
  image: string;
  imageId: number;
  createdAt: string;
  createdBy: number;
  updatedAt: string;
  updatedBy: number;
  isDeleted: number;
}

interface IsocialMedia {
  id: number;
  name: string;
  createdAt: string;
  createdBy: number;
  updatedAt: string;
  updatedBy: number;
  isDeleted: number;
}

interface Icategories {
  id: number;
  name: string;
  createdAt: string;
  createdBy: number;
  updatedAt: string;
  updatedBy: number;
  isDeleted: number;
}

interface Iproducts {
  id: number;
  categoryId: number;
  item: string;
  description: string;
  price: string;
  createdAt: string;
  createdBy: number;
  updatedAt: string;
  updatedBy: number;
  isDeleted: number;
}
interface Igallery {
  id: number;
  image: string;
  orderNumber: number;
  createdAt: string;
  createdBy: number;
  updatedAt: string;
  updatedBy: number;
  isDeleted: number;
}

interface Iclients {
  id: number;
  image: string;
  name: string;
  address: string;
  description: string;
  createdAt: string;
  createdBy: number;
  updatedAt: string;
  updatedBy: number;
  isDeleted: number;
}

interface Ifooter {
  id: number;
  location: string;
  contactEmail: string;
  contactPhone: string;
  weekDayStart: number;
  weekDayEnd: number;
  weekEndStart: number;
  weekEndEnd: number;
  createdAt: string;
  createdBy: number;
  updatedAt: string;
  updatedBy: number;
  isDeleted: number;
}

// type Tdetails = {
//   name: string,
//   age: number,
//   isMarried: boolean,
// }

interface Iicons {
  id: number;
  footerId: number;
  icon: string;
  createdAt: string;
  createdBy: number;
  updatedAt: string;
  updatedBy: number;
  isDeleted: number;
}
interface IadditionalInfo {
  id: number;
  copyright: string;
  design: string;
  distribution: string;
  createdAt: string;
  createdBy: number;
  updatedAt: string;
  updatedBy: number;
  isDeleted: number;
}

interface Isubscription {
  id: number;
  message: string;
  email: string;
  subscriptionButton: string;
  createdAt: string;
  createdBy: number;
  updatedAt: string;
  updatedBy: number;
  isDeleted: number;
}
interface InavLinks {
  id: number;
  label: string;
  href: string;
  sortOrder: number;
  createdAt: string;
  createdBy: number;
  updatedAt: string;
  updatedBy: number;
  isDeleted: number;
}

interface Iabout {
  id: number;
  heading: string;
  image: string;
  description: string;
  createdAt: string;
  createdBy: number;
  updatedAt: string;
  updatedBy: number;
  isDeleted: number;
}

export type {
  Iintro,
  Iimages,
  IsocialMedia,
  Icategories,
  Iproducts,
  Igallery,
  Iclients,
  Ifooter,
  Iicons,
  IadditionalInfo,
  Isubscription,
  InavLinks,
  Iabout,
};
