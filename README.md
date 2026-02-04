Alquiler de coche eléctrico basado en Blockchain
================================================

Este proyecto es una prueba de concepto que demuestra cómo controlar el 
acceso a un coche eléctrico utilizando contratos inteligentes de Ethereum 
y una red local configurada con Hardhat. El modelo se centra en la 
combinación de una “autoridad de tráfico” que emite licencias y un 
operador de flota que gestiona coches y fianzas para permitir un alquiler 
“cero intervención” en una sola transacción.

Tecnologías utilizadas
----------------------

- **Hardhat**: Entorno de desarrollo para Ethereum que permite compilar, 
desplegar, testear y depurar contratos inteligentes.[web:119][web:122]
- **Solidity**: Lenguaje de programación usado para implementar los 
contratos `LicenseRegistry` y `CarRental`.
- **Node.js / npm**: Entorno de ejecución y gestor de paquetes para 
ejecutar Hardhat y los scripts.[web:123][web:125]
- **Git y GitHub**: Control de versiones y alojamiento del 
repositorio.[web:126][web:130]

Estructura del proyecto
-----------------------

```text
car-rental-ssi-poc/
├── contracts/
│   ├── LicenseRegistry.sol
│   └── CarRental.sol
├── scripts/
│   ├── deploy.js
│   ├── setup-license.js
│   └── rent-car.js
├── hardhat.config.js
└── package.json

