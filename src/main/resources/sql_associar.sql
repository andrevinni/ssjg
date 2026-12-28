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
