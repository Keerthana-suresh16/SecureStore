export default class ProductModel {
  constructor(id, name, desc, price, imageUrl) {
    this.id = id;
    this.name = name;
    this.desc = desc;
    this.price = price;
    this.imageUrl = imageUrl;
  }

  static getAll() {
    return products;
  }

  static update(productObj) {
    const index = products.findIndex(
      (p) => p.id == productObj.id
    );
    products[index] = productObj;
  }

  static delete(id) {
    const index = products.findIndex(
      (p) => p.id == id
    );
    products.splice(index, 1);
  }

  static add(name, desc, price, imageUrl) {
    let newProduct = new ProductModel(
      products.length + 1,
      name,
      desc,
      price,
      imageUrl
    );
    products.push(newProduct);
  }

  static getById(id) {
    return products.find((p) => p.id == id);
  }
}

var products = [
  new ProductModel(
    1,
    'Atoim habits',
    ' To learn how to bulid good habits',
    19.99,
    'https://m.media-amazon.com/images/I/51-nXsSRfZL._SX328_BO1,204,203,200_.jpg'
  ),
  new ProductModel(
    2,
    'IKIGAI',
    'The Japanese Secret to a Long and Happy Life',
    29.99,
    'https://m.media-amazon.com/images/I/51xwGSNX-EL._SX356_BO1,204,203,200_.jpg'
  ),
  new ProductModel(
    3,
    'Deep Work',
    ' The importance of focused',
    39.99,
    'https://m.media-amazon.com/images/I/31PBdo581fL._SX317_BO1,204,203,200_.jpg'
  ),
  new ProductModel(
    4,
    'The Secret Garden',
    'Tale of friendship and nature',
    25.99,
    'https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1692505992i/195576718.jpg'
  ),
];
