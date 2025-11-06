// Mockdata: กติกาวันครบรอบปีนี้เท่านั้น
// กำหนดให้รหัสถูกต้องเป็น '0608' + พ.ศ.ปีปัจจุบัน
// เช่น ปี พ.ศ. 2568 => 06082568
function getCorrectPassword(){
  const buddhistYear = new Date().getFullYear() + 543;
  return `0608${buddhistYear}`;
}
