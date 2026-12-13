export function calculate(v){
 const fields=['height','weight','bodyFat','waist','ankle','elbow','knee','years','frequency','low','mid','high','customFFMI','customBF'];
 for(const f of fields){if(!Number.isFinite(Number(v[f])))throw new Error(`Invalid or missing ${f}.`);}
 const h=Number(v.height)/100,w=Number(v.weight),bf=Number(v.bodyFat);
 if(h<=0||w<=0||bf<2||bf>=70)throw new Error('Check height, weight and body-fat values.');
 const ffm=w*(1-bf/100),ffmi=ffm/(h*h);
 const presets=[['Conservative',v.low],['Middle',v.mid],['High',v.high]].map(([label,t])=>({label,targetFFMI:Number(t),targetFFM:Number(t)*h*h,difference:Number(t)*h*h-ffm}));
 if(!(presets[0].targetFFMI<=presets[1].targetFFMI&&presets[1].targetFFMI<=presets[2].targetFFMI))throw new Error('Preset FFMI targets must be in ascending order.');
 const targetFFM=Number(v.customFFMI)*h*h,targetBF=Number(v.customBF);
 if(targetBF<2||targetBF>=70)throw new Error('Custom body fat must be between 2 and 70%.');
 return {current:{ffm,fat:w-ffm,ffmi,waistHeight:Number(v.waist)/Number(v.height)},presets,custom:{label:String(v.customLabel||'My Custom Projection').slice(0,45),targetFFMI:Number(v.customFFMI),targetBF,targetFFM,targetWeight:targetFFM/(1-targetBF/100),differenceFFM:targetFFM-ffm},input:v};
}
