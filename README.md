# JavaScript Shopping Cart System

A simple Shopping Cart System built using JavaScript.

## Features

- Add items to cart
- Increase quantity if item already exists
- Remove items from cart
- Calculate total amount
- Display all cart items

## Concepts Used

- Arrays
- Objects
- Functions
- Default Parameters
- find()
- filter()
- reduce()
- forEach()
- Template Literals

## Example

```javascript
addItem("Pen", 40, 3);
addItem("Notebook", 50, 2);
addItem("Notebook", 50);

show();

removeItem("Pen");

show();
```

### Output

```
Name : Pen * 3 120
Name : Notebook * 3 150
Total amount = 270

---------

Name : Notebook * 3 150
Total amount = 150
```

## Author

**Naresh Kumar Jena**

Learning JavaScript and building mini projects.
