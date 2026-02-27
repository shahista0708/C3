// JavaScript practice: loops and conditions

function q1PrintOneToTen() {
  console.log('1) Numbers from 1 to 10');
  for (let i = 1; i <= 10; i++) {
    console.log(i);
  }
}

function q2PrintEvenOneToTwenty() {
  console.log('\n2) Even numbers from 1 to 20');
  for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
      console.log(i);
    }
  }
}

function q3PrintGreaterThanTen() {
  console.log('\n3) Numbers greater than 10');
  const nums = [3, 7, 10, 15, 22];
  for (const n of nums) {
    if (n > 10) {
      console.log(n);
    }
  }
}

function q4CountVowels() {
  console.log('\n4) Count vowels in "javascript"');
  const text = 'javascript';
  let count = 0;

  for (const ch of text.toLowerCase()) {
    if ('aeiou'.includes(ch)) {
      count++;
    }
  }

  console.log(`Vowel count: ${count}`);
}

function q5PassFail() {
  console.log('\n5) Pass/Fail for marks');
  const marks = [35, 80, 67, 90, 40];

  for (const mark of marks) {
    const result = mark >= 40 ? 'Pass' : 'Fail';
    console.log(`${mark}: ${result}`);
  }
}

function q6WhileFiveToOne() {
  console.log('\n6) Numbers from 5 down to 1 (while loop)');
  let i = 5;

  while (i >= 1) {
    console.log(i);
    i--;
  }
}

function q7MinorOrAdult() {
  console.log('\n7) Minor or Adult');
  const user = { name: 'Ali', age: 17, isStudent: true };

  if (user.age < 18) {
    console.log('Minor');
  } else {
    console.log('Adult');
  }
}

function q8FirstDivisibleBySeven() {
  console.log('\n8) First number divisible by 7 between 1 and 50');
  for (let i = 1; i <= 50; i++) {
    if (i % 7 === 0) {
      console.log(i);
      break;
    }
  }
}

function q9SkipFive() {
  console.log('\n9) Print 1 to 10, skip 5');
  for (let i = 1; i <= 10; i++) {
    if (i === 5) {
      continue;
    }
    console.log(i);
  }
}

function q10AddTax() {
  console.log('\n10) Add 10% tax to prices');
  const prices = [100, 250, 80, 400];

  for (const price of prices) {
    const finalPrice = price * 1.1;
    console.log(finalPrice.toFixed(2));
  }
}

function runAll() {
  q1PrintOneToTen();
  q2PrintEvenOneToTwenty();
  q3PrintGreaterThanTen();
  q4CountVowels();
  q5PassFail();
  q6WhileFiveToOne();
  q7MinorOrAdult();
  q8FirstDivisibleBySeven();
  q9SkipFive();
  q10AddTax();
}

runAll();
