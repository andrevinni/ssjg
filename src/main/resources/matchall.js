const texto = `lat='2310S' latg='23' latm='10' lats="" dirlat='S'`;
const valores = [...texto.matchAll(/(\w+)=(['"])(.*?)\2/g)].map(m => m[3]);
