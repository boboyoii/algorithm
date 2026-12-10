function solution(bridge_length, weight, truck_weights) {
    let bridge = Array(bridge_length).fill(0);
    
    let second = 0;
    let startIndex = 0;
    let currentTrucksWeight = 0;
    let currentTrucksCount = 0;
    let completTruck = 0;
    let currentTruckNum = 0;
        
    while(completTruck < truck_weights.length){
        second += 1;
        
        //한 바퀴 다 돌았을때 내리기 
        if(bridge[startIndex] !== 0) {
            currentTrucksWeight -= bridge[startIndex];
            currentTrucksCount -= 1;
            bridge[startIndex] = 0;
            completTruck += 1;
        }
        
        
        //다음 차례인 트럭이 탈 수 있다면 타기 아니라면 도로 이동만 
        if(
            currentTrucksWeight + truck_weights[currentTruckNum] <= weight &&
            currentTrucksCount + 1 <= bridge_length
        ){
            bridge[startIndex] = truck_weights[currentTruckNum];
            currentTrucksWeight += truck_weights[currentTruckNum];
            currentTrucksCount += 1;
            currentTruckNum += 1;
        }
        
        startIndex = (startIndex+1) % bridge_length;        
    }
    
    return second;
    
}