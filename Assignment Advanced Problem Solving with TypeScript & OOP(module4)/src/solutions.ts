const getIntersection = (arr1: number[], arr2: number[]): number[] => {


   return  arr1.filter(element => arr2.includes(element) )



}

console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7])
)