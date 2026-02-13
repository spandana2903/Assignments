interface customerDetails {
    customerName:string,
    creditScore:number,
    income:number,
    isEmloyed:boolean,
    debtToIncomeRatio:number
}
let creditScore:number=720; 
let income:number=55000; 
let isEmloyed:boolean=true;
let debtToIncomeRatio:number=35.0;
if (creditScore>750)
{
    console.log("loan is automatically approved");
}
else if((creditScore>=650) && (income>=50000) && (isEmloyed=true) && (debtToIncomeRatio<40))
{
   console.log("loan is approved with additional checks");
}
else
{
 console.log("loan is denied");
}