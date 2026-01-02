INSERT INTO estados (nombre, descripcion, tipo) VALUES
('activo', 'Usuario activo en el sistema', 'usuario'),
('inactivo', 'Usuario inactivo temporalmente', 'usuario'),
('suspendido', 'Usuario suspendido por incumplimiento', 'usuario'),
('disponible', 'Libro disponible para préstamo/venta', 'libro'),
('prestado', 'Libro actualmente prestado', 'libro'),
('reservado', 'Libro reservado por un usuario', 'libro'),
('agotado', 'Libro agotado en inventario', 'libro'),
('mantenimiento', 'Libro en reparación o mantenimiento', 'libro'),
('pendiente', 'Préstamo pendiente de aprobación', 'prestamo'),
('activo', 'Préstamo activo', 'prestamo'),
('devuelto', 'Libro devuelto satisfactoriamente', 'prestamo'),
('vencido', 'Préstamo vencido', 'prestamo'),
('perdido', 'Libro perdido por el usuario', 'prestamo')
ON CONFLICT (nombre, tipo) DO NOTHING;

INSERT INTO categorias (nombre, descripcion) VALUES
('Ficción', 'Novelas de ficción y literatura imaginativa'),
('Ciencia Ficción', 'Libros de ciencia ficción y fantasía'),
('Misterio', 'Novelas de misterio y suspenso'),
('Biografía', 'Biografías y autobiografías'),
('Historia', 'Libros de historia y eventos históricos'),
('Ciencia', 'Libros de ciencia y divulgación científica'),
('Infantil', 'Libros para niños y jóvenes'),
('Autoayuda', 'Libros de desarrollo personal y autoayuda'),
('Tecnología', 'Libros de tecnología, programación y TI')
ON CONFLICT (nombre) DO NOTHING;

INSERT INTO usuarios (nombre, apellido, email, telefono, direccion, estado_id)
VALUES
('María', 'González', 'maria.gonzalez@email.com', '555-0101', 'Calle Principal 123', 
    (SELECT estado_id FROM estados WHERE nombre='activo' AND tipo='usuario')),
('Carlos', 'Rodríguez', 'carlos.rodriguez@email.com', '555-0102', 'Avenida Central 456',
    (SELECT estado_id FROM estados WHERE nombre='activo' AND tipo='usuario')),
('Ana', 'Martínez', 'ana.martinez@email.com', '555-0103', 'Plaza Mayor 789',
    (SELECT estado_id FROM estados WHERE nombre='activo' AND tipo='usuario')),
('Luis', 'Fernández', 'luis.fernandez@email.com', '555-0104', 'Boulevard Norte 321',
    (SELECT estado_id FROM estados WHERE nombre='inactivo' AND tipo='usuario')),
('Sofía', 'López', 'sofia.lopez@email.com', '555-0105', 'Calle Sur 654',
    (SELECT estado_id FROM estados WHERE nombre='activo' AND tipo='usuario'))
ON CONFLICT (email) DO NOTHING;

INSERT INTO libros (isbn, titulo, autor, editorial, año_publicacion, precio, stock, categoria_id, estado_id)
VALUES
('978-0451524935', '1984', 'George Orwell', 'Penguin Books', 1949, 12.99, 5, 
    (SELECT categoria_id FROM categorias WHERE nombre='Ficción'),
    (SELECT estado_id FROM estados WHERE nombre='disponible' AND tipo='libro')),
('978-0061120084', 'Cien años de soledad', 'Gabriel García Márquez', 'HarperCollins', 1967, 15.50, 3,
    (SELECT categoria_id FROM categorias WHERE nombre='Ficción'),
    (SELECT estado_id FROM estados WHERE nombre='disponible' AND tipo='libro')),
('978-8408264399', 'El código Da Vinci', 'Dan Brown', 'Planeta', 2003, 18.75, 8,
    (SELECT categoria_id FROM categorias WHERE nombre='Misterio'),
    (SELECT estado_id FROM estados WHERE nombre='disponible' AND tipo='libro')),
('978-0134685991', 'Clean Code', 'Robert C. Martin', 'Pearson', 2008, 45.99, 2,
    (SELECT categoria_id FROM categorias WHERE nombre='Tecnología'),
    (SELECT estado_id FROM estados WHERE nombre='disponible' AND tipo='libro')),
('978-8478884452', 'Harry Potter y la piedra filosofal', 'J.K. Rowling', 'Salamandra', 1997, 22.50, 10,
    (SELECT categoria_id FROM categorias WHERE nombre='Ciencia Ficción'),
    (SELECT estado_id FROM estados WHERE nombre='disponible' AND tipo='libro')),
('978-8426418197', 'El principito', 'Antoine de Saint-Exupéry', 'Salamandra', 1943, 9.99, 15,
    (SELECT categoria_id FROM categorias WHERE nombre='Infantil'),
    (SELECT estado_id FROM estados WHERE nombre='disponible' AND tipo='libro')),
('978-8445000664', 'El señor de los anillos', 'J.R.R. Tolkien', 'Minotauro', 1954, 29.99, 0,
    (SELECT categoria_id FROM categorias WHERE nombre='Ciencia Ficción'),
    (SELECT estado_id FROM estados WHERE nombre='agotado' AND tipo='libro'))
ON CONFLICT (isbn) DO NOTHING;

DO $$
DECLARE
    v_libro_1984 UUID;
    v_libro_clean_code UUID;
    v_usuario_maria UUID;
    v_usuario_carlos UUID;
    v_estado_prestamo_activo UUID;
BEGIN
    SELECT libro_id INTO v_libro_1984 FROM libros WHERE titulo='1984' LIMIT 1;
    SELECT libro_id INTO v_libro_clean_code FROM libros WHERE titulo='Clean Code' LIMIT 1;
    SELECT usuario_id INTO v_usuario_maria FROM usuarios WHERE email='maria.gonzalez@email.com' LIMIT 1;
    SELECT usuario_id INTO v_usuario_carlos FROM usuarios WHERE email='carlos.rodriguez@email.com' LIMIT 1;
    SELECT estado_id INTO v_estado_prestamo_activo FROM estados WHERE nombre='activo' AND tipo='prestamo' LIMIT 1;

    IF v_libro_1984 IS NOT NULL AND v_usuario_maria IS NOT NULL AND v_estado_prestamo_activo IS NOT NULL THEN
        INSERT INTO prestamos (libro_id, usuario_id, fecha_prestamo, fecha_devolucion_prevista, estado_id)
        VALUES (v_libro_1984, v_usuario_maria, CURRENT_DATE - INTERVAL '5 days', CURRENT_DATE + INTERVAL '7 days', v_estado_prestamo_activo);
    END IF;

    IF v_libro_clean_code IS NOT NULL AND v_usuario_carlos IS NOT NULL AND v_estado_prestamo_activo IS NOT NULL THEN
        INSERT INTO prestamos (libro_id, usuario_id, fecha_prestamo, fecha_devolucion_prevista, estado_id)
        VALUES (v_libro_clean_code, v_usuario_carlos, CURRENT_DATE - INTERVAL '2 days', CURRENT_DATE + INTERVAL '12 days', v_estado_prestamo_activo);
    END IF;
END $$;
