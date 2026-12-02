function getFthofResult(backfire,DF,BS,inputCalls) {
let results = [ ];
calls = inputCalls.slice(3);
    
    for (let change = 0; change <= 1; change++) {
        if (backfire == 0) {
            let pool = [ ];
            pool.push("frenzy","lucky");
            if (DF == 0) pool.push("click frenzy");
            if (calls[0+change] < 0.1) pool.push("storm","storm","blab");
            if (BS == 0 && calls[1+change] < 0.25) pool.push("building special");
            if (calls[2+change-BS] < 0.15) pool = ["cookie storm drop"];
            if (calls[3+change-BS] < 0.0001) pool.push("sweet");
            results.push(pool[Math.floor(calls[4+change-BS]*pool.length)]);
        }
        else {
            let pool = [ ];
            pool.push("clot","ruin");
            if (calls[0+change] < 0.1) pool.push ("cursed finger","elder frenzy");
            if (calls[1+change] < 0.003) pool.push ("sweet");
            if (calls[2+change] < 0.1) pool = ["blab"];
            results.push(pool[Math.floor(calls[3+change]*pool.length)]);
        }
    }

    return results;
}

let call3posts = [0,0.1,1];
let call4posts = [0,0.003,0.1,0.15,0.25,1];
let call5posts = [0,0.0001,0.003,0.1,0.15,0.25,1];
let call6posts = [0,0.0001,0.1,1/7,0.15,1/6,1/5,1/4,2/7,1/3,2/5,3/7,1/2,4/7,3/5,2/3,5/7,3/4,4/5,5/6,6/7,1];
let call7posts = [0,0.0001,1/8,1/7,1/6,1/5,1/4,2/7,1/3,3/8,2/5,3/7,1/2,4/7,3/5,5/8,2/3,5/7,3/4,4/5,5/6,6/7,7/8,1];
let call8posts = [0,1/8,1/7,1/6,1/5,1/4,2/7,1/3,3/8,2/5,3/7,1/2,4/7,3/5,5/8,2/3,5/7,3/4,4/5,5/6,6/7,7/8,1];

function getAllResults(inputCalls) {
    return [...getFthofResult(0,0,0,inputCalls),...getFthofResult(1,0,0,inputCalls),...getFthofResult(0,1,0,inputCalls),...getFthofResult(0,0,1,inputCalls),...getFthofResult(0,1,1,inputCalls)].join();
}

let allSpells = [ ];
let allOdds = [ ];

for (let i3 = 0; i3 < call3posts.length-1; i3++) {
for (let i4 = 0; i4 < call4posts.length-1; i4++) {
for (let i5 = 0; i5 < call5posts.length-1; i5++) {
for (let i6 = 0; i6 < call6posts.length-1; i6++) {
for (let i7 = 0; i7 < call7posts.length-1; i7++) {
for (let i8 = 0; i8 < call8posts.length-1; i8++) {
    let res = getAllResults([0,0,0, (call3posts[i3]+call3posts[i3+1])/2, (call4posts[i4]+call4posts[i4+1])/2, (call5posts[i5]+call5posts[i5+1])/2, (call6posts[i6]+call6posts[i6+1])/2, (call7posts[i7]+call7posts[i7+1])/2, (call8posts[i8]+call8posts[i8+1])/2]);
    if (!allSpells.includes(res)) {
        allSpells.push(res);
        allOdds.push(0);
    }
    allOdds[allSpells.indexOf(res)] += (call3posts[i3+1]-call3posts[i3])*(call4posts[i4+1]-call4posts[i4])*(call5posts[i5+1]-call5posts[i5])*(call6posts[i6+1]-call6posts[i6])*(call7posts[i7+1]-call7posts[i7])*(call8posts[i8+1]-call8posts[i8]);
}}}}}}
