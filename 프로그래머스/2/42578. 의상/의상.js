function solution(clothes) {
    const clothesByType = {};
    clothes.forEach(([name,type]) => {
        if(type in clothesByType) 
            clothesByType[type].push(name);
        else 
            clothesByType[type] = [name]
    })
    
    
    const count = Object.keys(clothesByType).reduce((acc,type) => (
        acc * (clothesByType[type].length+1)
    ), 1)
        
    return count-1;
    
}