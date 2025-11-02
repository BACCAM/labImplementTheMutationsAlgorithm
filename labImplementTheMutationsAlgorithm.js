function mutation(arr) {
    let count = 0;
  
    for (let char of arr[1].toLowerCase()) {
      console.log(char);
  
      if (arr[0].toLowerCase().includes(char)) {
        count+=1;
      }else {
        count-=1;
      }
    }
  
    if(count === arr[1].length){
        return true;
      } else {
        return false;
      }
  }
  
  console.log(mutation(["hello", "hey"]));