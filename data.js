// data.js

const materias = [
  // 1° Año
  { codigo: "101", nombre: "PSICOLOGIA", regimen: "Anual", anio: 1, correlativas: [] },
  { codigo: "102", nombre: "ANTROPOLOGÍA SOCIOCULTURAL", regimen: "Anual", anio: 1, correlativas: [] },
  { codigo: "104", nombre: "INTRODUCCION A LA FILOSOFIA", regimen: "Anual", anio: 1, correlativas: [] },
  { codigo: "103", nombre: "PSICOESTADISTICA", regimen: "Anual", anio: 1, correlativas: [] },
  { codigo: "115", nombre: "NEUROCIENCIAS I", regimen: "Cuatrimestral", anio: 1, correlativas: [] },
  { codigo: "126", nombre: "NEUROCIENCIAS II", regimen: "Cuatrimestral", anio: 1, correlativas: ["115"] },
  { codigo: "127", nombre: "HISTORIA DE LA PSICOLOGIA", regimen: "Cuatrimestral", anio: 1, correlativas: [] },
  { codigo: "1CI", nombre: "INGLÉS", regimen: "Cuatrimestral", anio: 1, correlativas: [] },
  { codigo: "1CC", nombre: "INFORMÁTICA", regimen: "Cuatrimestral", anio: 1, correlativas: [] },

  // 2° Año
  { codigo: "201", nombre: "PSICOLOGIA DEL DESARROLLO I", regimen: "Anual", anio: 2, correlativas: ["101"] },
  { codigo: "202", nombre: "PSICOLOGIA SOCIAL", regimen: "Anual", anio: 2, correlativas: ["101"] },
  { codigo: "203", nombre: "ANTROPOLOGIA FILOSOFICA", regimen: "Anual", anio: 2, correlativas: ["104"] },
  { codigo: "215", nombre: "SALUD PUBLICA Y COMUNITARIA", regimen: "Cuatrimestral", anio: 2, correlativas: ["101"] },
  { codigo: "226", nombre: "DINAMICA DE LOS PROCESOS PSIQUICOS", regimen: "Cuatrimestral", anio: 2, correlativas: ["101"] },
  { codigo: "204", nombre: "SOCIOLOGIA", regimen: "Anual", anio: 2, correlativas: ["102"] },
  { codigo: "217", nombre: "PSICOLOGÍA DE LA RELIGIÓN", regimen: "Cuatrimestral", anio: 2, correlativas: [] },
  { codigo: "228", nombre: "TEOLOGÍA DOGMÁTICA", regimen: "Cuatrimestral", anio: 2, correlativas: [] },

  // 3° Año
  { codigo: "301", nombre: "PSICOLOGIA DE LA PERSONALIDAD", regimen: "Anual", anio: 3, correlativas: ["201"] },
  { codigo: "302", nombre: "PSICOLOGIA DEL DESARROLLO II", regimen: "Anual", anio: 3, correlativas: ["201"] },
  { codigo: "303", nombre: "TEC. DE EXPLORACION PSIC. I", regimen: "Anual", anio: 3, correlativas: ["201", "226"] },
  { codigo: "304", nombre: "PSICOPATOLOGIA I", regimen: "Anual", anio: 3, correlativas: ["126", "226"] },
  { codigo: "318", nombre: "TEOLOGÍA MORAL", regimen: "Anual", anio: 3, correlativas: [] },
  { codigo: "315", nombre: "EPISTEMOLOGIA", regimen: "Cuatrimestral", anio: 3, correlativas: ["127"] },
  { codigo: "326", nombre: "METODOLOGIA DE LA INVESTIGACION", regimen: "Cuatrimestral", anio: 3, correlativas: ["103"] },
  { codigo: "327", nombre: "CLINICA DE LA DISCAPACIDAD", regimen: "Cuatrimestral", anio: 3, correlativas: ["201"] },

  // 4° Año
  { codigo: "401", nombre: "PSICOLOGIA EDUCACIONAL", regimen: "Anual", anio: 4, correlativas: ["302"] },
  { codigo: "402", nombre: "PSICOL. LAB. Y ORGANIZAC.", regimen: "Anual", anio: 4, correlativas: [] },
  { codigo: "403", nombre: "PSICOLOGIA JURIDICA Y FORENSE", regimen: "Anual", anio: 4, correlativas: ["303", "304"] },
  { codigo: "404", nombre: "TEC. DE EXPLORACION PSIC. II", regimen: "Anual", anio: 4, correlativas: ["301", "303"] },
  { codigo: "405", nombre: "PSICOLOGIA CLINICA", regimen: "Anual", anio: 4, correlativas: ["301", "304"] },
  { codigo: "418", nombre: "PSICOPATOLOGIA INFANTO JUVENIL", regimen: "Cuatrimestral", anio: 4, correlativas: ["304"] },
  { codigo: "406", nombre: "PSICOPATOLOGIA II", regimen: "Anual", anio: 4, correlativas: ["304"] },
  { codigo: "429", nombre: "PSICOLOGIA COGNITIVA", regimen: "Cuatrimestral", anio: 4, correlativas: [] },
  { codigo: "417", nombre: "PSICOLOGIA DE LA SALUD", regimen: "Cuatrimestral", anio: 4, correlativas: [] },
  { codigo: "515", nombre: "GESTION DE RECURSOS HUMANOS", regimen: "Cuatrimestral", anio: 5, correlativas: ["402"] },

  // 5° Año
  { codigo: "501", nombre: "METODOS Y TECNICAS PSICOTERAPEUTICAS", regimen: "Anual", anio: 5, correlativas: ["301", "304"] },
  { codigo: "502", nombre: "EVALUACION PSICOLOGICA", regimen: "Anual", anio: 5, correlativas: ["404", "405"] },
  { codigo: "513", nombre: "ORIENT. VOCAC. Y PROF.", regimen: "Cuatrimestral", anio: 5, correlativas: ["401", "405"] },
  { codigo: "514", nombre: "DEONT. Y LEGIS. PROF.", regimen: "Cuatrimestral", anio: 5, correlativas: ["403"] },
  { codigo: "527", nombre: "ESCUELA INGLESA", regimen: "Cuatrimestral", anio: 5, correlativas: ["304"] },
  { codigo: "526", nombre: "PSICOLOGIA HUMANISTA", regimen: "Cuatrimestral", anio: 5, correlativas: [] },
  { codigo: "530", nombre: "PRACTICAS PROFESIONALES SUPERVISADAS", regimen: "Cuatrimestral", anio: 5, correlativas: ["401", "402", "403", "404", "405", "406", "417", "418", "429"] },
  { codigo: "531", nombre: "TRABAJO INTEGRADOR FINAL", regimen: "Cuatrimestral", anio: 5, correlativas: [] },
];
