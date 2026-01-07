//bind method
const mviInfo={
    mvieDetails:function(){
        return this.hero+" "+this.villan;
    },
};
const pushpa={
    hero:"AA",
    villan:"fahadh fassil"
};
let result=mviInfo.mvieDetails.bind(pushpa);
console.log(result());
