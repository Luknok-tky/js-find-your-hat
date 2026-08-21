const prompt = require('prompt-sync')({ sigint: true });

const hat = '^';
const hole = 'O';
const fieldCharacter = '░';
const pathCharacter = '*';

let rowIndex = 0;
let columnIndex = 0;
let validInput = 1;

class Field {
  constructor(field) {
    this.field = field;
  }

  print() {
    let fieldString = '';
    this.field.forEach((arr) => {
      fieldString += arr.join('');
      fieldString += '\n';
    });
    console.log(fieldString);
  }

  validateInput(row, col) {
    // เช็กว่าอยู่นอกขอบกระดานหรือไม่
    if (
      typeof this.field[row] !== 'undefined' &&
      typeof this.field[row][col] !== 'undefined'
    ) {
      if (this.field[row][col] === hat) {
        console.log('🎉 You found the hat! You win!');
        return 0; // จบเกม (ชนะ)
      } else if (this.field[row][col] === hole) {
        console.log('💀 You fell into a hole! Game over.');
        return 0; // จบเกม (แพ้)
      } else {
        // เดินบนพื้นที่ว่าง ให้เดินไปแล้วเดินต่อได้
        this.field[row][col] = pathCharacter;
        return 1; // เล่นต่อ
      }
    } else {
      console.log('🚫 You went out of bounds! Game over.');
      return 0; // จบเกม (ตกขอบ)
    }
  }

  static generateField(height, width) {
    let fieldArray = [];

    // สร้างกระดานโล่งๆ ก่อน
    for (let i = 0; i < height; i++) {
      let temp = [];
      for (let j = 0; j < width; j++) {
        // สุ่มว่าจะเป็นพื้นที่ว่างหรือหลุม (ปรับอัตราส่วนหลุมได้ที่นี่)
        const rand = Math.random();
        temp.push(rand > 0.2 ? fieldCharacter : hole);
      }
      fieldArray.push(temp);
    }

    // กำหนดจุดเริ่มต้นของผู้เล่นให้อยู่ที่ (0,0)
    fieldArray[0][0] = pathCharacter;

    // สุ่มวางหมวกในตำแหน่งที่ไม่ใช่จุดเริ่มต้น (0,0)
    let hatRow, hatCol;
    do {
      hatRow = Math.floor(Math.random() * height);
      hatCol = Math.floor(Math.random() * width);
    } while (hatRow === 0 && hatCol === 0);

    fieldArray[hatRow][hatCol] = hat;

    return fieldArray;
  }
}

// สร้าง Field จากระบบ Random Spawn
const myField = new Field(Field.generateField(6, 10));

function playGame() {
  while (validInput === 1) {
    // 1. Print Current Field
    myField.print();

    // 2. Get User Input
    let userInput = prompt('Which direction? (u/d/l/r) : ');

    // 3. Process User Input
    if (userInput === 'l') {
      columnIndex -= 1;
    } else if (userInput === 'r') {
      columnIndex += 1;
    } else if (userInput === 'u') {
      rowIndex -= 1;
    } else if (userInput === 'd') {
      rowIndex += 1;
    } else {
      console.log('Invalid input! Please enter u, d, l, or r.');
      continue;
    }

    // 4. Validate User Input & Update Map
    validInput = myField.validateInput(rowIndex, columnIndex);
  }
}

playGame();