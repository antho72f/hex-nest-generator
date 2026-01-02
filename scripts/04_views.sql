CREATE OR REPLACE VIEW v_libros_disponibles AS
SELECT 
    l.libro_id,
    l.isbn,
    l.titulo,
    l.autor,
    l.editorial,
    l.año_publicacion,
    l.precio,
    l.stock,
    c.nombre as categoria,
    e.nombre as estado
FROM libros l
JOIN categorias c ON l.categoria_id = c.categoria_id
JOIN estados e ON l.estado_id = e.estado_id
WHERE e.nombre = 'disponible' AND l.stock > 0;

CREATE OR REPLACE VIEW v_usuarios_con_prestamos AS
SELECT 
    u.usuario_id,
    u.nombre || ' ' || u.apellido as nombre_completo,
    u.email,
    u.telefono,
    COUNT(p.prestamo_id) as prestamos_activos,
    MAX(p.fecha_devolucion_prevista) as proxima_devolucion
FROM usuarios u
LEFT JOIN prestamos p ON u.usuario_id = p.usuario_id 
    AND p.estado_id IN (SELECT estado_id FROM estados WHERE nombre IN ('activo', 'pendiente') AND tipo = 'prestamo')
WHERE u.estado_id = (SELECT estado_id FROM estados WHERE nombre = 'activo' AND tipo = 'usuario')
GROUP BY u.usuario_id, u.nombre, u.apellido, u.email, u.telefono;