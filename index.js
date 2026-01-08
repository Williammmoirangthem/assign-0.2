//DAY2 Conditional+Loops(lots of practice)
// A. Predict Output

for (let i=0;i<3;i++)
    setTimeout(()=>console.log(i),0);
  
for(var i=0;i<3;i++)
    setTimeout(()=>console.log(i),0);

console.log(!!"false");

console.log(false&&"hi");

console.log(true||"bye");

// B. Loop assignments
// 6. Print 1..100, but:
//  multiple of 3 ->"Fizz"
//  multiple of 5 -> "Buzz"
//  noth -> "FizzBuzz"
for (let i=1; i<= 100; i++) {
    if (i % 3 ===0 && i % 5 ===0)
        console.log("FizzBuzz");
    else if (i % 3 === 0)
        console.log("Fizz");
    else if (i % 5 === 0)
        console.log("Buzz");
    else console.log(i);
}

// 7. factorial(n) using loop 
 function factorial(n) {
 let fact = 1;
 for (let i = 1; i <= n; i++) {
    fact = fact * i;
 }
 return fact;
 }
    console.log(factorial(4));

// 8. sumToN(n) (1+2+....+n)
function sumToN(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += 1;
    }
    return sum;
}
    console.log( sumToN(8));

// 9. CountDigits(n)
function CountDigits(n) {
    let count = 0;
    while (n > 0){
        count++;
        n = Math.floor(n / 10);
    }
    return count;
}
   console.log (CountDigits(123456));

// 10. reverseNumber(n)
  function reverseNumber(n){
           let rev = 0;
           while (n > 0) {
            rev = rev * 10 + ( n % 10);
            n = Math.floor(n /10);
           }
           return rev;
  }
  console.log (reverseNumber(2345));
  
// 11. isprime(n)
   function isPrime(n) {
    if (n <= 1) return false;
    for  (let i = 2; i <= 
        Math.sqrt(n); i++) {
            if ( n % i === 0)
                return false;
        }
        return true;
   }
   console.log(isPrime(7));
   console.log(isPrime(8));

// // 12. Print all primes between 1 and 100
     for (let num = 2; num <= 100; num ++) {
        let isPrime = true;

        for(let i = 2; i <=Math.sqrt(num); i++){
            if (num % i === 0) {
                isPrime  = false;
                break;
            }
        }
        if (isPrime) {console.log(num);

        }
     }

// 13. gcd(a, b)
 function gcd(a,b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a =temp;
    }
    return a;
 }
 console.log(gcd(4, 8));

//  // 14. lcm(a, b)
   function lcm(a, b) {
     return ( a * b) / gcd(a, b);
   }
   console.log(lcm(15, 30));

// 15. Pattern printing (use loops):
//   Triangle of * height n
//   Reverse triangle
  function printTriangle(n) {
    for (let i = 1; i <= n; i++){
        console.log("*" .repeat(i));
    }
  }
  function reverseTriang(n){
   for (let i = n; i >= 1; i--) {
    console.log("*".repeat(i));
   }
  }