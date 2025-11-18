// const obj = {name: 'мечник', health: 10, level: 2, attack: 80, defence: 40}

// let arr = ['name', 'level', 'attack', 'defence', 'health'];
// let arr2 = ['name', 'level'];

export default function orderByProps(object, array) {
  let resultOfArray = [];
  let resultRest = [];
  let i = 0;
  for (const prop in object) {
    if (array.includes(prop)) {
      // console.log(prop, object[prop], array.includes(prop));
      resultOfArray[array.indexOf(prop)] = {key: prop, value: object[prop]};
    } else {
      resultRest[i] = {key: prop, value: object[prop]};
      i += 1;
    }
  }
  resultRest.sort((a,b) => {
    if (a.key > b.key) {
      return 1;
    }
    if (a.key < b.key) {
      return -1;
    }
  });
  return resultOfArray.concat(resultRest);
}

// console.log(orderByProps(obj, arr2));