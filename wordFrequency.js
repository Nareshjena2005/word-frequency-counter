function countFrequency(text){
  let word=text.toLowerCase().split(/\s+/);
  let freq={};
  word.forEach(element => {
    if(freq[element]===undefined){
      freq[element]=1;
    }
    else{
      freq[element]+=1;
    }
  });
  return freq;
}
const text="the quick brown fox jumps over the lazy dog the fox is quick";
console.log(countFrequency(text));