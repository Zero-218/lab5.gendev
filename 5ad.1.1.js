function seq(...args) {
const functions = [...args];

  const a = (...Args) => {
    if (typeof Args[0] === "function") {
      functions.push(...Args);
      return a;
    } 
    else {
      return functions.reduceRight((result, fn) => fn(result),Args[0]);
    }
  };
  return a;
}

seq(x => x + 7)
   (x => x * 2)(5)

seq(x => x * 2)
   (x => x + 7)(5)

seq(x => x + 1)
   (x => x * 2)
   (x => x / 3)
   (x => x - 4)(7)

console.log(seq((x) => x + 7)((x) => x * 2)(5));
console.log(seq((x) => x * 2)((x) => x + 7)(5));
console.log(seq((x) => x + 1)((x) => x * 2)((x) => x / 3)((x) => x - 4)(7));