SELECT
    id_elemento,
    id_cenario_simulacao,
    id_tipo_elemento,
    nome,
    id_elemento_um,
    latitude,
    longitude,
    rumo,
    veloc_avanco
FROM elemento
WHERE nome IN ('101', 'PS_101');

{
"SELECT\r\n    id_elemento,\r\n    id_cenario_simulacao,\r\n    id_tipo_elemento,\r\n    nome,\r\n    id_elemento_um,\r\n    latitude,\r\n    longitude,\r\n    rumo,\r\n    veloc_avanco\r\nFROM simulacao.elemento\r\nWHERE nome IN ('101', 'PS_101')": [
	{
		"id_elemento" : 170,
		"id_cenario_simulacao" : 1,
		"id_tipo_elemento" : 3,
		"nome" : "101",
		"id_elemento_um" : null,
		"latitude" : -1614.0000000000000,
		"longitude" : -2920.2000000000000,
		"rumo" : 0.0,
		"veloc_avanco" : 0.0
	},
	{
		"id_elemento" : 16,
		"id_cenario_simulacao" : 1,
		"id_tipo_elemento" : 2,
		"nome" : "PS_101",
		"id_elemento_um" : 170,
		"latitude" : -1614.0000000000000,
		"longitude" : -2920.2000000000000,
		"rumo" : 0.0,
		"veloc_avanco" : 0.0
	}
]}


