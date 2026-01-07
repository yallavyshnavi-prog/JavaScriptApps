//apply method
const studentInfo={
    sDetails:function(mbleNo,branch){
        return this.sno+" "+this.sName+" "+mbleNo+" "+branch;
    },
};
console.log(studentInfo.sDetails(9866750131,"CSE"));
const stu={
    sno:101,
    sName:"vikram"
};
console.log(studentInfo.sDetails.apply(stu,[9866750131,"CSE"]));
