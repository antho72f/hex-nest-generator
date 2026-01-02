CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

DROP TABLE IF EXISTS prestamos CASCADE;
DROP TABLE IF EXISTS libros CASCADE;
DROP TABLE IF EXISTS usuarios CASCADE;
DROP TABLE IF EXISTS estados CASCADE;
DROP TABLE IF EXISTS categorias CASCADE;

CREATE TABLE categorias (
    categoria_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre VARCHAR(100) NOT NULL UNIQUE,
    descripcion TEXT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE categorias IS 'Almacena las categorías de libros';

CREATE TABLE estados (
    estado_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre VARCHAR(50) NOT NULL,
    descripcion VARCHAR(200),
    tipo VARCHAR(30) NOT NULL CHECK (tipo IN ('usuario', 'libro', 'prestamo')),
    UNIQUE(nombre, tipo)
);

COMMENT ON TABLE estados IS 'Almacena los diferentes estados del sistema';

CREATE TABLE usuarios (
    usuario_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    telefono VARCHAR(20),
    direccion TEXT,
    estado_id UUID NOT NULL REFERENCES estados(estado_id),
    fecha_registro DATE DEFAULT CURRENT_DATE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE usuarios IS 'Almacena información de los usuarios/clientes de la librería';

CREATE TABLE libros (
    libro_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    isbn VARCHAR(20) UNIQUE,
    titulo VARCHAR(255) NOT NULL,
    autor VARCHAR(255) NOT NULL,
    editorial VARCHAR(100),
    año_publicacion INTEGER CHECK (año_publicacion > 1500 AND año_publicacion <= EXTRACT(YEAR FROM CURRENT_DATE)),
    precio DECIMAL(10,2) CHECK (precio >= 0),
    stock INTEGER DEFAULT 0 CHECK (stock >= 0),
    categoria_id UUID NOT NULL REFERENCES categorias(categoria_id),
    estado_id UUID NOT NULL REFERENCES estados(estado_id),
    fecha_ingreso DATE DEFAULT CURRENT_DATE,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE libros IS 'Almacena información de los libros disponibles';

CREATE TABLE prestamos (
    prestamo_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    libro_id UUID NOT NULL REFERENCES libros(libro_id),
    usuario_id UUID NOT NULL REFERENCES usuarios(usuario_id),
    fecha_prestamo DATE DEFAULT CURRENT_DATE,
    fecha_devolucion_prevista DATE,
    fecha_devolucion_real DATE,
    estado_id UUID NOT NULL REFERENCES estados(estado_id),
    observaciones TEXT,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CHECK (fecha_prestamo <= COALESCE(fecha_devolucion_real, fecha_devolucion_prevista))
);

COMMENT ON TABLE prestamos IS 'Registro de préstamos de libros a usuarios';