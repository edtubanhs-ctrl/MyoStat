export const kgToLb = kg => kg * 2.2046226218;
export function calculateProfile(v) {
  const h = Number(v.height) / 100, weight = Number(v.weight), bf = Number(v.bodyFat);
  const ffm = weight * (1 - bf / 100);
  const fat = weight - ffm;
  const ffmi = ffm / (h * h);
  return { heightM: h, ffm, fat, ffmi, waistHeight: Number(v.waist) / Number(v.height) };
}
export function calculatePresets(v, current) {
  return [
    { label: 'Conservative', target: Number(v.low) },
    { label: 'Middle', target: Number(v.mid) },
    { label: 'High', target: Number(v.high) }
  ].map(s => {
    const targetFFM = s.target * current.heightM ** 2;
    return {...s, targetFFM, difference: targetFFM-current.ffm};
  });
}
export function calculateCustom(v, current) {
  const targetFFM = Number(v.customFFMI) * current.heightM ** 2;
  const targetBF = Number(v.customBF);
  const targetWeight = targetFFM / (1-targetBF/100);
  return {
    label: v.customLabel.trim() || 'My Custom Projection',
    targetFFMI: Number(v.customFFMI), targetBF, targetFFM,
    targetWeight, differenceFFM: targetFFM-current.ffm,
    weightDifference: targetWeight-Number(v.weight)
  };
}
export function validate(v) {
  const ranges = [
    ['height',100,250,'Height'],['weight',30,300,'Weight'],['bodyFat',2,70,'Body-fat percentage'],
    ['waist',30,200,'Waist'],['ankle',10,50,'Ankle'],['elbow',3,15,'Elbow breadth'],
    ['knee',5,20,'Knee breadth'],['years',0,60,'Training years'],['frequency',0,14,'Weekly sessions']
  ];
  for (const [key,min,max,label] of ranges) {
    const n=Number(v[key]); if (!Number.isFinite(n)||n<min||n>max) return `${label} must be between ${min} and ${max}.`;
  }
  if (!v.experience) return 'Choose your training experience level.';
  const targets=[Number(v.low),Number(v.mid),Number(v.high)];
  if (targets.some(n=>!Number.isFinite(n)||n<10||n>35)) return 'Preset FFMI targets must be between 10 and 35.';
  if (!(targets[0]<=targets[1]&&targets[1]<=targets[2])) return 'Preset targets must be in ascending order.';
  if (!Number.isFinite(Number(v.customFFMI))||Number(v.customFFMI)<10||Number(v.customFFMI)>35) return 'Custom target FFMI must be between 10 and 35.';
  if (!Number.isFinite(Number(v.customBF))||Number(v.customBF)<2||Number(v.customBF)>70) return 'Custom target body fat must be between 2 and 70%.';
  if (Number(v.frequency)>14) return 'Weekly sessions cannot exceed 14.';
  return '';
}
