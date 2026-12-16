let arr=[1,2,3,4,5,1,5,4];
let dupElements=[];

for(let i=0;i<arr.length;i++)
{
    if(dupElements.indexOf(arr[i])===-1)
    {
        dupElements.push(arr[i]);
    }
}
console.log("The array with duplicates removed is: " + dupElements);