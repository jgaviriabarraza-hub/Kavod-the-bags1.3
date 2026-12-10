
-- ==========================================
-- 1. CREAR BASE DE DATOS
-- ==========================================

CREATE DATABASE IF NOT EXISTS tienda_bolsos;
USE tienda_bolsos;


-- ==========================================
-- 2. TABLA USUARIO
-- ==========================================

CREATE TABLE Usuario (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(45) NOT NULL,
    correo VARCHAR(45) NOT NULL,
    telefono VARCHAR(45)
);


-- ==========================================
-- 3. TABLA PRODUCTO
-- ==========================================

CREATE TABLE Producto (
    idProducto INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(45) NOT NULL,
    categoria VARCHAR(45),
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL,
    protocolo VARCHAR(45)
);


-- ==========================================
-- 4. TABLA PEDIDO
-- ==========================================

CREATE TABLE Pedido (
    id_pedido INT AUTO_INCREMENT PRIMARY KEY,
    id_cliente VARCHAR(45),
    fecha_pedido DATETIME,
    estado VARCHAR(45),
    total DECIMAL(10,2),
    id_usuario INT,

    FOREIGN KEY (id_usuario)
    REFERENCES Usuario(id_usuario)
);


-- ==========================================
-- 5. TABLA DETALLE_PEDIDO
-- ==========================================

CREATE TABLE Detalle_pedido (
    id_detalle INT AUTO_INCREMENT PRIMARY KEY,
    cantidad INT NOT NULL,
    precio_unitario DECIMAL(10,2) NOT NULL,
    id_pedido INT,
    id_producto INT,

    FOREIGN KEY (id_pedido)
    REFERENCES Pedido(id_pedido),

    FOREIGN KEY (id_producto)
    REFERENCES Producto(idProducto)
);


-- ==========================================
-- 6. TABLA PAGO
-- ==========================================

CREATE TABLE Pago (
    id_pago INT AUTO_INCREMENT PRIMARY KEY,
    id_pedido INT NOT NULL,
    fecha_pago DATETIME,
    metodo VARCHAR(45),
    monto DECIMAL(10,2),
    estado VARCHAR(45),

    FOREIGN KEY (id_pedido)
    REFERENCES Pedido(id_pedido)
);


-- ==========================================
-- 7. VERIFICAR TABLAS CREADAS
-- ==========================================

SHOW TABLES;


-- ==========================================
-- 8. VER COLUMNAS DE LAS TABLAS
-- ==========================================

DESCRIBE Usuario;
DESCRIBE Producto;
DESCRIBE Pedido;
DESCRIBE Detalle_pedido;
DESCRIBE Pago;
